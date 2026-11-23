#!/usr/bin/env node

/**
 * fetch-outlets-snapshot.mjs
 * Fetches active outlet records from Supabase cloud database exactly once per build,
 * validates data integrity (IDs, slugs, canonical routes, image files, schema completeness),
 * and writes a deterministic ephemeral snapshot to .cache/outlets-snapshot.json.
 *
 * Consumed by:
 * - scripts/generate-sitemap.mjs
 * - scripts/prerender-routes.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Migration baseline check: exactly 48 active outlets verified in Supabase
const EXPECTED_MIGRATION_OUTLET_COUNT = 48;

function loadEnvCredentials() {
  let url = process.env.VITE_SUPABASE_URL;
  let key = process.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !key) {
    const envFile = path.join(rootDir, '.env');
    if (fs.existsSync(envFile)) {
      const content = fs.readFileSync(envFile, 'utf8');
      const urlMatch = content.match(/VITE_SUPABASE_URL\s*=\s*(.*)/);
      const keyMatch = content.match(/VITE_SUPABASE_ANON_KEY\s*=\s*(.*)/);
      if (urlMatch) url = urlMatch[1].trim();
      if (keyMatch) key = keyMatch[1].trim();
    }
  }

  if (!url || !key || url.includes('your-project') || key.includes('your-anon-key')) {
    throw new Error(
      '[snapshot] Fatal Error: Supabase credentials (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY) are missing or invalid in the build environment.'
    );
  }

  return { supabaseUrl: url, supabaseKey: key };
}

function slugify(text) {
  if (!text) return '';
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function fetchFromSupabase(supabaseUrl, supabaseKey) {
  const endpoint = `${supabaseUrl}/rest/v1/franchises?select=*&active=eq.true&order=name&limit=1000`;
  const res = await fetch(endpoint, {
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Accept': 'application/json'
    }
  });

  if (!res.ok) {
    const errorBody = await res.text().catch(() => '');
    throw new Error(`[snapshot] Supabase request failed: HTTP ${res.status} ${res.statusText}. ${errorBody}`);
  }

  const data = await res.json();
  if (!Array.isArray(data)) {
    throw new Error('[snapshot] Invalid response format from Supabase (expected JSON array).');
  }

  return data;
}

function validateRecords(records) {
  console.log(`[snapshot] Validating ${records.length} fetched outlet records...`);

  if (records.length === 0) {
    throw new Error('[snapshot] Validation Error: Supabase returned 0 active outlets.');
  }

  if (records.length !== EXPECTED_MIGRATION_OUTLET_COUNT) {
    throw new Error(
      `[snapshot] Validation Error: Expected ${EXPECTED_MIGRATION_OUTLET_COUNT} active outlets during migration baseline, but Supabase returned ${records.length}.`
    );
  }

  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenCanonicalUrls = new Set();

  for (const r of records) {
    // 1. Required identifier validations
    if (!r.id || typeof r.id !== 'string' || !r.id.trim()) {
      throw new Error(`[snapshot] Validation Error: Record missing valid ID: ${JSON.stringify(r)}`);
    }
    if (seenIds.has(r.id)) {
      throw new Error(`[snapshot] Validation Error: Duplicate outlet ID detected: ${r.id}`);
    }
    seenIds.add(r.id);

    // 2. Required slug validations
    if (!r.slug || typeof r.slug !== 'string' || !r.slug.trim()) {
      throw new Error(`[snapshot] Validation Error: Record ${r.id} missing valid slug.`);
    }
    const cleanSlug = r.slug.trim().toLowerCase();
    if (seenSlugs.has(cleanSlug)) {
      throw new Error(`[snapshot] Validation Error: Duplicate outlet slug detected: ${cleanSlug} (record ${r.id})`);
    }
    seenSlugs.add(cleanSlug);

    // 3. Name, city, zone validations
    if (!r.name || !r.name.trim()) throw new Error(`[snapshot] Validation Error: Record ${r.id} missing name.`);
    if (!r.city || !r.city.trim()) throw new Error(`[snapshot] Validation Error: Record ${r.id} missing city.`);
    if (!r.zone || !r.zone.trim()) throw new Error(`[snapshot] Validation Error: Record ${r.id} missing zone.`);

    // 4. City slug & Canonical URL construction validation
    const citySlug = (r.city_slug || (r.city ? slugify(r.city) : 'pune')).toLowerCase().trim();
    const canonicalPath = `/outlets/${citySlug}/${cleanSlug}`;
    if (seenCanonicalUrls.has(canonicalPath)) {
      throw new Error(`[snapshot] Validation Error: Duplicate canonical URL detected: ${canonicalPath}`);
    }
    seenCanonicalUrls.add(canonicalPath);

    // 5. Image path validation against physical assets in public/
    if (!r.image || typeof r.image !== 'string' || !r.image.trim()) {
      throw new Error(`[snapshot] Validation Error: Record ${r.id} missing image path.`);
    }
    const cleanImagePath = r.image.startsWith('/') ? r.image.slice(1) : r.image;
    const physicalImagePath = path.join(rootDir, 'public', cleanImagePath);
    if (!fs.existsSync(physicalImagePath)) {
      throw new Error(
        `[snapshot] Validation Error: Record ${r.id} references non-existent physical image: ${r.image} (expected at ${physicalImagePath})`
      );
    }

    // 6. Coordinates and phone validation
    const lat = Number(r.latitude);
    const lng = Number(r.longitude);
    if (isNaN(lat) || isNaN(lng) || lat === 0 || lng === 0) {
      throw new Error(`[snapshot] Validation Error: Record ${r.id} has invalid coordinates: [${r.latitude}, ${r.longitude}]`);
    }
    if (!r.phone || !r.phone.trim()) {
      throw new Error(`[snapshot] Validation Error: Record ${r.id} missing phone.`);
    }
  }

  console.log(`[snapshot] ✓ All ${records.length} outlets passed structural, canonical, and physical asset validation.`);
}

async function main() {
  console.log('==================================================');
  console.log('[snapshot] Initializing Supabase Outlets Snapshot...');
  console.log('==================================================');

  try {
    const { supabaseUrl, supabaseKey } = loadEnvCredentials();
    const records = await fetchFromSupabase(supabaseUrl, supabaseKey);
    validateRecords(records);

    // Write to .cache/outlets-snapshot.json
    const cacheDir = path.join(rootDir, '.cache');
    if (!fs.existsSync(cacheDir)) {
      fs.mkdirSync(cacheDir, { recursive: true });
    }

    const snapshotFile = path.join(cacheDir, 'outlets-snapshot.json');
    const payload = {
      snapshotVersion: '1.0',
      timestamp: new Date().toISOString(),
      source: 'supabase:public.franchises',
      count: records.length,
      outlets: records
    };

    fs.writeFileSync(snapshotFile, JSON.stringify(payload, null, 2), 'utf8');
    console.log(`[snapshot] ✓ Successfully wrote snapshot with ${records.length} outlets to ${snapshotFile}`);
    console.log('==================================================\n');
  } catch (err) {
    console.error(`\n[snapshot] FATAL BUILD ERROR: ${err.message}`);
    console.error('[snapshot] Aborting build. Build will not proceed with stale or invalid data.\n');
    process.exit(1);
  }
}

main();

