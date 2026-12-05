import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageShell from "../layout/PageShell";
import { useFranchiseModal } from "../common/FranchiseModal";
import { useLanguage } from "../../context/LanguageContext";
import { prefersReducedMotion, MOTION } from "../../utils/motion";

gsap.registerPlugin(ScrollTrigger);

export interface LegalHighlight {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface LegalSectionItem {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: Array<{
    label?: string;
    text: string;
  }>;
  callout?: {
    title: string;
    text: string;
  };
}

export interface LegalPageLayoutProps {
  badgeText: string;
  badgeIcon: React.ReactNode;
  breadcrumbLabel: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  highlights: LegalHighlight[];
  tocTitle: string;
  sections: LegalSectionItem[];
  siblingPage: {
    label: string;
    path: string;
    caption: string;
  };
  supportCard: {
    title: string;
    description: string;
  };
  bottomBanner: {
    eyebrow: string;
    title: string;
    description: string;
  };
}

function ChevronRightIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function MailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ArrowUpIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

export default function LegalPageLayout({
  badgeText,
  badgeIcon,
  breadcrumbLabel,
  titleLead,
  titleAccent,
  subtitle,
  highlights,
  tocTitle,
  sections,
  siblingPage,
  supportCard,
  bottomBanner,
}: LegalPageLayoutProps) {
  const { language, t } = useLanguage();
  const { openModal } = useFranchiseModal();
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");
  const [readProgress, setReadProgress] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const documentSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveId(sections[0]?.id || "");
  }, [sections]);

  // Smooth reading progress indicator across the document section
  useEffect(() => {
    const updateProgress = () => {
      const el = documentSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.5);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
      setReadProgress(Math.min(100, Math.round((passed / total) * 100)));
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  // Track currently visible clause for sticky Table of Contents & mobile jump pills
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || sections.length === 0) return;

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-120px 0px -60% 0px",
        threshold: [0.05, 0.25],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  // Smooth entrance & scroll-reveal transitions matching CakeStory homepage motion language
  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".legal-hero-elem",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: MOTION.ease.default,
          clearProps: "opacity,transform",
        }
      );

      gsap.fromTo(
        ".legal-highlight-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.09,
          delay: 0.12,
          ease: MOTION.ease.default,
          clearProps: "opacity,transform",
        }
      );

      gsap.utils.toArray<HTMLElement>(".legal-clause-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: MOTION.ease.default,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      const bottomBannerEl = containerRef.current?.querySelector(".legal-bottom-reveal");
      if (bottomBannerEl) {
        gsap.fromTo(
          bottomBannerEl,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: MOTION.ease.default,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: bottomBannerEl,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [breadcrumbLabel]);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;
    const navOffset = 104;
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navOffset);
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  };

  return (
    <PageShell noTopPadding>
      <div
        ref={containerRef}
        className="w-full min-h-screen bg-[#160f15] text-[#2a1d2e] overflow-x-clip"
      >
        {/* =========================================================
            1. ROYAL PLUM-NOIR HERO HEADER WITH CURVED SILK TRANSITION
        ========================================================= */}
        <section className="w-full min-h-[56vh] sm:min-h-[62vh] lg:min-h-[68vh] flex flex-col justify-center bg-gradient-to-b from-[#1b0a1d] via-[#140716] to-[#0f0511] text-white pt-28 sm:pt-34 lg:pt-36 pb-24 sm:pb-28 lg:pb-32 relative overflow-hidden">
          {/* Ambient Royal Lighting Blobs */}
          <div
            className="absolute -top-32 -left-32 w-80 sm:w-[440px] h-80 sm:h-[440px] bg-rose-600/18 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute top-1/3 -right-28 w-72 sm:w-96 h-72 sm:h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(rgba(251, 191, 36, 0.75) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
            aria-hidden="true"
          />

          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="legal-hero-elem flex items-center flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-7 text-xs sm:text-sm font-medium text-rose-200/80"
            >
              <Link to="/" className="hover:text-amber-300 transition-colors">
                {t("nav.home")}
              </Link>
              <ChevronRightIcon className="w-3.5 h-3.5 text-rose-400/60" />
              <span className="text-rose-200/70">
                {language === "mr" ? "कायदेशीर माहिती" : "Legal"}
              </span>
              <ChevronRightIcon className="w-3.5 h-3.5 text-rose-400/60" />
              <span className="text-amber-300 font-semibold">{breadcrumbLabel}</span>
            </nav>

            {/* Executive Legal Header */}
            <div className="max-w-4xl space-y-4 sm:space-y-5">
              {/* Gold Jewel Capsule */}
              <div className="legal-hero-elem inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-amber-500/10 border border-amber-400/40 text-amber-200 text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.16em] shadow-md">
                <span className="text-amber-300">{badgeIcon}</span>
                <span>{badgeText}</span>
              </div>

              {/* Stately Main Headline */}
              <h1 className="legal-hero-elem font-display text-3xl xs:text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.12]">
                <span className="text-white">{titleLead} </span>
                <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-amber-300 bg-clip-text text-transparent drop-shadow-sm">
                  {titleAccent}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="legal-hero-elem text-[15px] sm:text-base lg:text-[17.5px] text-rose-100/85 leading-[1.7] max-w-2xl font-normal">
                {subtitle}
              </p>

              {/* Cross-Navigation Pill Only */}
              <div className="legal-hero-elem pt-3 flex flex-wrap items-center">
                <Link
                  to={siblingPage.path}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400/20 to-rose-500/20 hover:from-amber-400/30 hover:to-rose-500/30 border border-amber-300/45 text-amber-100 hover:text-white text-xs sm:text-sm font-semibold shadow-md transition-all duration-300 cursor-pointer"
                >
                  <span>{siblingPage.label}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Smooth Curved Wave Divider Transition into Cream Editorial Body */}
          <div
            className="absolute bottom-0 inset-x-0 w-full leading-none pointer-events-none z-10 -mb-px"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-9 sm:h-12 md:h-14 block"
            >
              <path
                d="M0 72L1440 72L1440 24C1180 62 920 8 620 26C360 42 160 6 0 38L0 72Z"
                fill="#d49b57"
                fillOpacity="0.16"
              />
              <path
                d="M0 72L1440 72L1440 42C1220 12 960 60 660 40C380 22 180 54 0 30L0 72Z"
                fill="#fdf9f3"
              />
            </svg>
          </div>
        </section>

        {/* =========================================================
            2. CHAMPAGNE-CREAM EDITORIAL DOCUMENT AREA
        ========================================================= */}
        <section
          ref={documentSectionRef}
          className="w-full bg-gradient-to-b from-[#fdf9f3] via-[#faf5ec] to-[#f8efe2] pt-8 sm:pt-12 lg:pt-14 pb-0 relative"
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* At-A-Glance Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-8 sm:mb-12">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="legal-highlight-card rounded-[22px] sm:rounded-[26px] bg-gradient-to-b from-[#fffefc] to-[#fdf7ec] border border-[#e5cda5]/80 p-5 sm:p-6 shadow-[0_10px_30px_-12px_rgba(82,9,27,0.08)] hover:shadow-[0_16px_38px_-12px_rgba(82,9,27,0.13)] hover:-translate-y-0.5 transition-all duration-400 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#52091c] text-amber-200 flex items-center justify-center shrink-0 shadow-md">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif-luxury text-base sm:text-[17px] font-bold text-[#3f0918] leading-snug mb-1.5">
                      {item.title}
                    </h2>
                    <p className="font-sans text-[13.5px] sm:text-[14px] text-[#45353d] leading-[1.65] font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile & Tablet Horizontal Clause Jump Strip + Progress */}
            <div className="lg:hidden mb-6 -mx-4 px-4 pt-2.5 pb-2 sticky top-[58px] sm:top-[64px] z-20 bg-[#fdf9f3]/94 backdrop-blur-md border-y border-[#e6cfa8]/60 shadow-xs">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? "bg-[#52091c] text-amber-200 border-[#52091c] shadow-sm font-semibold"
                          : "bg-white/95 text-[#3e2f37] border-[#e4cca2] hover:border-[#b88641]"
                      }`}
                    >
                      <span className="opacity-75 mr-1">{section.number}.</span>
                      <span>{section.title}</span>
                    </button>
                  );
                })}
              </div>
              <div className="w-full h-[2px] bg-[#ead9bd]/60 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-gradient-to-r from-[#961b3c] to-[#d49b57] transition-all duration-200"
                  style={{ width: `${readProgress}%` }}
                />
              </div>
            </div>

            {/* Main Responsive Two-Column Document Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start pb-12 sm:pb-16">
              {/* Left Sticky Navigation & Compliance Sidebar (Desktop) */}
              <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-5">
                {/* Table of Contents Card */}
                <div className="rounded-[26px] bg-white/92 backdrop-blur-md border border-[#e5cda5]/85 p-6 shadow-[0_14px_40px_-14px_rgba(82,9,27,0.09)]">
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#efe0c6]">
                    <h2 className="font-serif-luxury text-base font-bold text-[#3f0918] tracking-tight">
                      {tocTitle}
                    </h2>
                    <span className="text-[11px] font-bold tracking-widest uppercase text-[#a87532]">
                      {sections.length} {language === "mr" ? "कलमे" : "Clauses"}
                    </span>
                  </div>

                  {/* Subtle Reading Progress Bar */}
                  <div className="w-full h-1 bg-[#f3e7d3] rounded-full overflow-hidden mb-3.5">
                    <div
                      className="h-full bg-gradient-to-r from-[#8f1738] to-[#d49b57] transition-all duration-200"
                      style={{ width: `${readProgress}%` }}
                    />
                  </div>

                  <nav aria-label={tocTitle} className="space-y-1">
                    {sections.map((section) => {
                      const isActive = activeId === section.id;
                      return (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() => scrollToSection(section.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-[13.5px] transition-all duration-300 flex items-center gap-2.5 cursor-pointer ${
                            isActive
                              ? "bg-gradient-to-r from-[#52091c] to-[#7d1532] text-white font-semibold shadow-sm translate-x-0.5"
                              : "text-[#42323a] hover:bg-[#faf2e4] hover:text-[#3f0918] font-medium"
                          }`}
                        >
                          <span
                            className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md shrink-0 transition-colors duration-300 ${
                              isActive
                                ? "bg-amber-300/20 text-amber-200"
                                : "bg-[#f4e8d4] text-[#8d5f24]"
                            }`}
                          >
                            {section.number}
                          </span>
                          <span className="truncate">{section.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Compliance Contact & Sibling Link Card */}
                <div className="rounded-[26px] bg-gradient-to-br from-[#1b0a1d] via-[#150716] to-[#260c20] text-white p-6 border border-amber-500/25 shadow-xl space-y-4">
                  <div>
                    <div className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-amber-300 mb-1">
                      {language === "mr" ? "संपर्क व सहाय्य" : "SUPPORT & INQUIRIES"}
                    </div>
                    <h3 className="font-serif-luxury text-lg font-bold text-white">
                      {supportCard.title}
                    </h3>
                    <p className="font-sans text-[13px] text-rose-100/85 leading-relaxed mt-1.5">
                      {supportCard.description}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs pt-1">
                    <a
                      href="mailto:contact@cakestorydesserts.in"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-rose-100 hover:text-amber-200 transition-colors"
                    >
                      <MailIcon className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="truncate font-medium">contact@cakestorydesserts.in</span>
                    </a>
                    <a
                      href="tel:+919881914444"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-rose-100 hover:text-amber-200 transition-colors"
                    >
                      <PhoneIcon className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="font-medium">+91 98819 14444</span>
                    </a>
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <p className="text-[11.5px] text-rose-200/75 mb-2.5 leading-relaxed">
                      {siblingPage.caption}
                    </p>
                    <Link
                      to={siblingPage.path}
                      className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#e63971] to-[#b31b51] hover:from-[#ff4d88] hover:to-[#c9205b] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all duration-300"
                    >
                      <span>{siblingPage.label}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Right Legal Clauses Canvas */}
              <div className="lg:col-span-8 space-y-6 sm:space-y-7">
                {sections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="legal-clause-card scroll-mt-28 rounded-[22px] sm:rounded-[28px] bg-gradient-to-b from-[#ffffff] via-[#fffdf9] to-[#fdf7ec] border border-[#e6cfa8]/85 p-6 sm:p-8 lg:p-9 shadow-[0_12px_34px_-14px_rgba(82,9,27,0.08)] hover:border-[#d4ab68] hover:shadow-[0_18px_44px_-14px_rgba(82,9,27,0.12)] transition-all duration-500 ease-out"
                  >
                    {/* Clause Header */}
                    <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 pb-4 mb-5 border-b border-[#efe1c9]">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#52091c] text-amber-200 font-display font-bold text-sm sm:text-base flex items-center justify-center shrink-0 shadow-sm">
                        {section.number}
                      </div>
                      <h2 className="font-serif-luxury text-lg sm:text-xl lg:text-[23px] font-bold text-[#3f0918] leading-snug">
                        {section.title}
                      </h2>
                    </div>

                    {/* Paragraphs — Generous airy line-height & crisp contrast */}
                    <div className="space-y-4 font-sans text-[15.5px] sm:text-[16.5px] text-[#35262d] leading-[1.82] max-w-[68ch]">
                      {section.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>

                    {/* Bullet List */}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-5 space-y-3 max-w-[68ch]">
                        {section.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 font-sans text-[15px] sm:text-[15.5px] text-[#3a2a32] leading-[1.75]"
                          >
                            <span
                              className="w-2 h-2 rounded-full bg-gradient-to-r from-[#b31b51] to-[#d49b57] mt-[10px] shrink-0"
                              aria-hidden="true"
                            />
                            <span>
                              {b.label && (
                                <strong className="font-semibold text-[#3f0918]">
                                  {b.label}:{" "}
                                </strong>
                              )}
                              {b.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Optional Highlighted Callout Box */}
                    {section.callout && (
                      <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#fff6e8] via-[#fff8ef] to-[#fff1f5] border border-[#e3c28d]/80 p-4 sm:p-5">
                        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8d5b18] mb-1.5">
                          {section.callout.title}
                        </div>
                        <p className="font-sans text-[14px] sm:text-[14.5px] text-[#422f37] leading-[1.7] font-medium">
                          {section.callout.text}
                        </p>
                      </div>
                    )}
                  </article>
                ))}

                {/* Mobile & Tablet Support Card */}
                <div className="lg:hidden rounded-[24px] bg-gradient-to-br from-[#1b0a1d] via-[#150716] to-[#260c20] text-white p-6 border border-amber-500/25 shadow-xl space-y-4">
                  <div>
                    <div className="text-[10.5px] font-bold tracking-[0.2em] uppercase text-amber-300 mb-1">
                      {language === "mr" ? "संपर्क व सहाय्य" : "SUPPORT & INQUIRIES"}
                    </div>
                    <h3 className="font-serif-luxury text-lg font-bold text-white">
                      {supportCard.title}
                    </h3>
                    <p className="font-sans text-[13.5px] text-rose-100/85 leading-relaxed mt-1.5">
                      {supportCard.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <a
                      href="mailto:contact@cakestorydesserts.in"
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.06] border border-white/10 text-rose-100"
                    >
                      <MailIcon className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="truncate font-medium">contact@cakestorydesserts.in</span>
                    </a>
                    <a
                      href="tel:+919881914444"
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.06] border border-white/10 text-rose-100"
                    >
                      <PhoneIcon className="w-4 h-4 text-amber-300 shrink-0" />
                      <span className="font-medium">+91 98819 14444</span>
                    </a>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <Link
                      to={siblingPage.path}
                      className="flex-1 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#e63971] to-[#b31b51] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <span>{siblingPage.label}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="py-2.5 px-4 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ArrowUpIcon className="w-3.5 h-3.5" />
                      <span>{language === "mr" ? "वर जा" : "Back to Top"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
              SMOOTH CURVED SILK WAVE INTO BOTTOM PLUM CTA (NO FLAT SEAM)
          ========================================================= */}
          <div className="relative w-full pointer-events-none select-none overflow-hidden leading-none" aria-hidden="true">
            <svg
              viewBox="0 0 1440 84"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-12 sm:h-16 md:h-20 block -mb-px"
            >
              <path
                d="M0 84L1440 84L1440 22C1160 72 860 10 580 34C320 56 140 14 0 42L0 84Z"
                fill="#c9a46a"
                fillOpacity="0.22"
              />
              <path
                d="M0 84L1440 84L1440 42C1200 10 920 68 620 46C340 26 160 66 0 36L0 84Z"
                fill="#1b0a1d"
              />
            </svg>
          </div>
        </section>

        {/* =========================================================
            3. SEAMLESS DARK ROYAL TRANSITION BAND INTO FOOTER
        ========================================================= */}
        <section className="w-full bg-gradient-to-b from-[#1b0a1d] via-[#180c19] to-[#160f15] text-white pt-10 sm:pt-14 pb-14 sm:pb-18 relative overflow-hidden">
          {/* Warm Ambient Lighting Glows Blending Downward */}
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_10%,rgba(230,57,113,0.14),transparent_70%)] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[540px] h-40 bg-[#c9a46a]/8 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="legal-bottom-reveal max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-5">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 sm:w-12 bg-amber-400/50" />
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-amber-300">
                {bottomBanner.eyebrow}
              </span>
              <span className="h-[1px] w-8 sm:w-12 bg-amber-400/50" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              {bottomBanner.title}
            </h2>

            <p className="font-sans text-[15px] sm:text-base text-rose-100/85 max-w-xl mx-auto leading-[1.7]">
              {bottomBanner.description}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={openModal}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#e63971] via-[#d42d65] to-[#b31b51] hover:from-[#ff4a86] hover:to-[#c7225c] text-white font-bold text-sm shadow-xl shadow-rose-950/50 hover:scale-[1.03] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t("hero.ctaPrimary")}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>

              <Link
                to={siblingPage.path}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-amber-300/35 text-amber-100 hover:text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>{siblingPage.label}</span>
              </Link>
            </div>
          </div>

          {/* Seamless Bottom Gradient Feather Matching Footer Top (#160f15) */}
          <div
            className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-[#160f15] pointer-events-none"
            aria-hidden="true"
          />
        </section>
      </div>
    </PageShell>
  );
}
