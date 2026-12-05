import { useMemo } from "react";
import LegalPageLayout, {
  LegalHighlight,
  LegalSectionItem,
} from "../components/legal/LegalPageLayout";
import { useLanguage } from "../context/LanguageContext";
import { useSEO, PRIMARY_DOMAIN } from "../utils/seo";

function ScaleIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </svg>
  );
}

function FileCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

function AwardBadgeIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function BuildingIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  );
}

export default function TermsAndConditions() {
  const { language } = useLanguage();
  const isMr = language === "mr";

  useSEO(
    {
      title: isMr
        ? "अटी व शर्ती | केकस्टोरी डेझर्ट्स (CakeStory Desserts)"
        : "Terms & Conditions | CakeStory Desserts",
      description: isMr
        ? "केकस्टोरी डेझर्ट्स वेबसाइट वापरण्यासाठी, सेवा घेण्यासाठी आणि संपर्कासाठी लागू असलेल्या अधिकृत अटी आणि शर्ती."
        : "Read the official Terms & Conditions governing website access, content, intellectual property, and enquiries on CakeStory Desserts.",
      canonical: `${PRIMARY_DOMAIN}/terms-and-conditions`,
      robots: "index, follow",
      ogType: "website",
      jsonLdId: "cakestory-terms-schema",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${PRIMARY_DOMAIN}/terms-and-conditions#webpage`,
            url: `${PRIMARY_DOMAIN}/terms-and-conditions`,
            name: isMr
              ? "अटी व शर्ती | केकस्टोरी डेझर्ट्स (CakeStory Desserts)"
              : "Terms & Conditions | CakeStory Desserts",
            description: isMr
              ? "केकस्टोरी डेझर्ट्स वेबसाइट वापरण्यासाठी, सेवा घेण्यासाठी आणि संपर्कासाठी लागू असलेल्या अधिकृत अटी आणि शर्ती."
              : "Read the official Terms & Conditions governing website access, content, intellectual property, and enquiries on CakeStory Desserts.",
            inLanguage: isMr ? "mr-IN" : "en-IN",
            datePublished: "2026-12-01",
            dateModified: "2026-12-05",
            isPartOf: {
              "@type": "WebSite",
              "@id": `${PRIMARY_DOMAIN}/#website`,
              name: "CakeStory Desserts",
              url: `${PRIMARY_DOMAIN}/`,
            },
            publisher: {
              "@type": "Bakery",
              "@id": `${PRIMARY_DOMAIN}/#organization`,
              name: "CakeStory Desserts",
              url: `${PRIMARY_DOMAIN}/`,
              logo: {
                "@type": "ImageObject",
                url: `${PRIMARY_DOMAIN}/assets/logo/cs-final-logo.png`,
              },
              telephone: "+919881914444",
              email: "contact@cakestorydesserts.in",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Saswad, Pune",
                addressRegion: "Maharashtra",
                postalCode: "412301",
                addressCountry: "IN",
              },
            },
            breadcrumb: {
              "@id": `${PRIMARY_DOMAIN}/terms-and-conditions#breadcrumb`,
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${PRIMARY_DOMAIN}/terms-and-conditions#breadcrumb`,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: isMr ? "मुख्यपृष्ठ" : "Home",
                item: `${PRIMARY_DOMAIN}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: isMr ? "अटी आणि शर्ती" : "Terms & Conditions",
                item: `${PRIMARY_DOMAIN}/terms-and-conditions`,
              },
            ],
          },
        ],
      },
    },
    [isMr]
  );

  const highlights: LegalHighlight[] = useMemo(
    () =>
      isMr
        ? [
            {
              icon: <FileCheckIcon className="w-5 h-5" />,
              title: "नियम आणि पारदर्शकता",
              description:
                "या वेबसाइटचा वापर केल्यास तुम्ही येथे नमूद केलेल्या अटी व शर्ती आणि गोपनीयता धोरणास संमती देता.",
            },
            {
              icon: <AwardBadgeIcon className="w-5 h-5" />,
              title: "बौद्धिक संपदा संरक्षण",
              description:
                "वेबसाइटवरील सर्व लोगो, मजकूर, डिझाइन आणि छायाचित्रे कॉपीराइट व ट्रेडमार्क कायद्याने संरक्षित आहेत.",
            },
            {
              icon: <BuildingIcon className="w-5 h-5" />,
              title: "कायदा व कार्यक्षेत्र",
              description:
                "या अटींचे नियम भारतीय कायद्यांनुसार लागू राहतील आणि सर्व विवाद पुणे न्यायालयाच्या कार्यक्षेत्रात येतील.",
            },
          ]
        : [
            {
              icon: <FileCheckIcon className="w-5 h-5" />,
              title: "Clear Usage Terms",
              description:
                "Accessing or browsing this website indicates your agreement to comply with these Terms & Conditions.",
            },
            {
              icon: <AwardBadgeIcon className="w-5 h-5" />,
              title: "Protected Brand Assets",
              description:
                "All trademarks, logos, imagery, copy, and website designs are protected intellectual property.",
            },
            {
              icon: <BuildingIcon className="w-5 h-5" />,
              title: "Governing Jurisdiction",
              description:
                "These terms are governed by applicable Indian law with exclusive jurisdiction in Pune, Maharashtra.",
            },
          ],
    [isMr]
  );

  const sections: LegalSectionItem[] = useMemo(
    () =>
      isMr
        ? [
            {
              id: "acceptance",
              number: "01",
              title: "अटींची स्वीकृती",
                paragraphs: [
                  "या वेबसाइटवर प्रवेश करून किंवा तिचा वापर करून, तुम्ही या अटी व शर्ती आणि आमच्या गोपनीयता धोरणाचे पालन करण्यास सहमती देता.",
                  "जर तुम्ही या अटींमधील कोणत्याही भागाशी असहमत असाल, तर कृपया या वेबसाइटचा वापर थांबवावा.",
                ],
            },
            {
              id: "website-use",
              number: "02",
              title: "वेबसाइटचा वापर आणि पात्रता",
              paragraphs: [
                "तुम्ही ही वेबसाइट केवळ कायदेशीर आणि वैयक्तिक किंवा वैध व्यावसायिक माहितीच्या उद्देशाने वापरण्यास सहमती देता:",
              ],
              bullets: [
                {
                  label: "योग्य आचरण",
                  text: "वेबसाइटच्या कामकाजात अडथळा आणणारे, सर्व्हरवर अनावश्यक भार टाकणारे किंवा सुरक्षितता भंग करणारे कोणतेही कृत्य करू नये.",
                },
                {
                  label: "अचूक माहिती",
                  text: "कोणत्याही चौकशी किंवा संपर्क फॉर्ममध्ये अचूक व खरी माहिती सादर करणे आवश्यक आहे.",
                },
                {
                  label: "पात्रता",
                  text: "व्यावसायिक किंवा ऑर्डरविषयक संपर्क साधण्यासाठी वापरकर्ता कायदेशीररीत्या सक्षम असावा.",
                },
              ],
            },
            {
              id: "products-services",
              number: "03",
              title: "उत्पादने, माहिती आणि उपलब्धता",
              paragraphs: [
                "आम्ही वेबसाइटवरील सर्व माहिती अचूक आणि अद्ययावत ठेवण्याचा प्रयत्न करतो; तरीही काही तपशील बदलू शकतात:",
              ],
              bullets: [
                {
                  label: "माहितीचा उद्देश",
                  text: "वेबसाइटवरील उत्पादने, चित्रे आणि सेवांचे वर्णन हे सामान्य माहितीसाठी आहे आणि वास्तविक उत्पादनात किंचित फरक असू शकतो.",
                },
                {
                  label: "उपलब्धता आणि दर",
                  text: "उत्पादनांची उपलब्धता, वेळ आणि लागू दर स्थानिक आऊटलेटनुसार बदलू शकतात आणि पूर्वसूचनेशिवाय सुधारित केले जाऊ शकतात.",
                },
              ],
            },
            {
              id: "enquiries-agreements",
              number: "04",
              title: "चौकशी आणि औपचारिक करार",
              paragraphs: [
                "वेबसाइटवरील कोणताही संपर्क किंवा फ्रँचायझी अर्ज भरणे म्हणजे कंपनीसोबत अंतिम करार झाला असा होत नाही.",
              ],
              bullets: [
                {
                  label: "लेखी करार आवश्यक",
                  text: "कोणत्याही व्यावसायिक भागीदारीच्या अटी, शुल्क आणि जबाबदाऱ्या केवळ दोन्ही पक्षांनी स्वाक्षरी केलेल्या स्वतंत्र लेखी कराराद्वारेच निश्चित होतात.",
                },
                {
                  label: "पडताळणी",
                  text: "अधिकृत संवादासाठी नेहमी आमच्या अधिकृत ईमेल किंवा संपर्क क्रमांकावर खात्री करून घ्यावी.",
                },
              ],
              callout: {
                title: "महत्त्वाची सूचना",
                text: "वेबसाइटवरील सामान्य माहिती ही मार्गदर्शक असून तिचा अर्थ कोणत्याही कायदेशीर हमी किंवा बंधनकारक कराराच्या स्वरूपात घेऊ नये.",
              },
            },
            {
              id: "intellectual-property",
              number: "05",
              title: "बौद्धिक संपदा हक्क",
              paragraphs: [
                "या वेबसाइटवरील सर्व मजकूर, ट्रेडमार्क, लोगो, छायाचित्रे, डिझाइन्स आणि सॉफ्टवेअर हे केकस्टोरी डेझर्ट्स किंवा त्यांच्या परवानाधारकांच्या मालकीचे आहेत.",
                "आमच्या पूर्व लेखी परवानगीशिवाय कोणत्याही सामग्रीची नक्कल, पुनर्प्रकाशन किंवा व्यावसायिक वापर करण्यास सक्त मनाई आहे.",
              ],
            },
            {
              id: "prohibited-activities",
              number: "06",
              title: "प्रतिबंधित कृती",
              paragraphs: [
                "या वेबसाइटचा वापर करताना खालील कृती करण्यास परवानगी नाही:",
              ],
              bullets: [
                {
                  label: "स्वयंचलित डेटा संकलन",
                  text: "लेखी परवानगीशिवाय बॉट्स किंवा स्क्रॅपिंग टूल्स वापरून वेबसाइटवरून डेटा गोळा करणे.",
                },
                {
                  label: "दिशाभूल करणारा वापर",
                  text: "कंपनीची खोटी ओळख वापरणे किंवा चुकीची संपर्क माहिती सादर करणे.",
                },
                {
                  label: "तांत्रिक हस्तक्षेप",
                  text: "वेबसाइटच्या प्रणालीमध्ये, सर्व्हरमध्ये किंवा नेटवर्कमध्ये अनधिकृत प्रवेशाचा प्रयत्न करणे.",
                },
              ],
            },
            {
              id: "third-party-links",
              number: "07",
              title: "तृतीय-पक्ष दुवे",
              paragraphs: [
                "तुमच्या सोयीसाठी आमच्या वेबसाइटवर नकाशे किंवा बाह्य वेबसाइट्सचे दुवे असू शकतात. या तृतीय-पक्ष सेवांच्या सामग्रीसाठी, अचूकतेसाठी किंवा धोरणांसाठी आम्ही जबाबदार नाही.",
              ],
            },
            {
              id: "disclaimers-liability",
              number: "08",
              title: "अस्वीकरण आणि दायित्वाची मर्यादा",
              paragraphs: [
                "ही वेबसाइट 'जशी आहे तशी' आणि 'उपलब्धतेनुसार' प्रदान केली जाते. वेबसाइट अखंडित किंवा त्रुटीमुक्त असेल याची आम्ही कोणतीही स्पष्ट किंवा गर्भित हमी देत नाही.",
                "कायद्याने अनुमती असलेल्या कमाल मर्यादेपर्यंत, वेबसाइटच्या वापरामुळे किंवा वापरातील अडथळ्यांमुळे होणाऱ्या कोणत्याही अप्रत्यक्ष किंवा परिणामी नुकसानीसाठी आम्ही जबाबदार राहणार नाही.",
              ],
            },
            {
              id: "indemnification-changes",
              number: "09",
              title: "नुकसानभरपाई आणि अटींमधील बदल",
              paragraphs: [
                "तुम्ही या अटींचे उल्लंघन केल्यास उद्भवणाऱ्या कोणत्याही दाव्यापासून किंवा खर्चापासून कंपनीस सुरक्षित ठेवण्यास सहमती देता.",
                "आम्ही कोणत्याही वेळी या अटी व शर्तींमध्ये सुधारणा करू शकतो. सुधारित अटी या पृष्ठावर प्रकाशित केल्यापासून लागू होतील.",
              ],
            },
            {
              id: "governing-law-contact",
              number: "10",
              title: "लागू कायदा आणि संपर्क",
              paragraphs: [
                "या अटी आणि शर्ती भारताच्या कायद्यांनुसार नियंत्रित केल्या जातील आणि कोणत्याही वादासाठी पुणे, महाराष्ट्र येथील न्यायालयांचे विशेष अधिकारक्षेत्र लागू राहील.",
              ],
              bullets: [
                {
                  label: "ईमेल",
                  text: "contact@cakestorydesserts.in",
                },
                {
                  label: "फोन",
                  text: "+91 98819 14444",
                },
                {
                  label: "पत्ता",
                  text: "सासवड, पुणे, महाराष्ट्र ४१२३०१, भारत",
                },
              ],
            },
          ]
        : [
            {
              id: "acceptance",
              number: "01",
              title: "Acceptance of Terms",
              paragraphs: [
                "By accessing, browsing, or using this website, you agree to comply with and be bound by these Terms & Conditions together with our Privacy Policy.",
                "If you do not agree with any part of these terms, please discontinue use of this website immediately.",
              ],
            },
            {
              id: "website-use",
              number: "02",
              title: "Use of Website & Eligibility",
              paragraphs: [
                "You agree to use this website solely for lawful purposes and in a manner that does not infringe the rights of others or restrict anyone's access to the platform:",
              ],
              bullets: [
                {
                  label: "Lawful Conduct",
                  text: "You must not misuse the platform, attempt unauthorized access, or disrupt website performance and security.",
                },
                {
                  label: "Accurate Submissions",
                  text: "Any information entered in contact or enquiry forms must be truthful, current, and accurate.",
                },
                {
                  label: "Capacity",
                  text: "Users submitting enquiries or commercial requests represent that they have the legal authority to do so.",
                },
              ],
            },
            {
              id: "products-services",
              number: "03",
              title: "Products, Information & Availability",
              paragraphs: [
                "We strive to present clear and accurate information across our website; however, content is provided for general informational reference:",
              ],
              bullets: [
                {
                  label: "Illustrative Content",
                  text: "Product images, visuals, and descriptions are illustrative and actual items or packaging may vary slightly.",
                },
                {
                  label: "Availability & Pricing",
                  text: "Availability of menu items, store hours, and applicable prices may vary by location and are subject to change without prior notice.",
                },
              ],
            },
            {
              id: "enquiries-agreements",
              number: "04",
              title: "Enquiries & Formal Agreements",
              paragraphs: [
                "Submitting a contact form, business enquiry, or request on this website does not constitute a binding offer, reservation, or contract.",
              ],
              bullets: [
                {
                  label: "Written Agreements Govern",
                  text: "Any commercial partnership, franchise arrangement, or service commitment is governed solely by a separate written agreement signed by authorized parties.",
                },
                {
                  label: "Official Verification",
                  text: "Always verify official communications through our published helpline or domain email address.",
                },
              ],
              callout: {
                title: "Informational Notice",
                text: "Nothing on this website creates a binding commercial warranty or guarantee outside of an executed formal agreement.",
              },
            },
            {
              id: "intellectual-property",
              number: "05",
              title: "Intellectual Property Rights",
              paragraphs: [
                "All content on this website—including brand names, logos, graphics, photographs, text, layout design, and source code—is the intellectual property of CakeStory Desserts or its licensors and is protected under applicable copyright and trademark laws.",
                "You may not reproduce, modify, distribute, or commercially exploit any portion of this website without prior written authorization.",
              ],
            },
            {
              id: "prohibited-activities",
              number: "06",
              title: "Prohibited Activities",
              paragraphs: [
                "While accessing this website, users are strictly prohibited from engaging in the following actions:",
              ],
              bullets: [
                {
                  label: "Automated Scraping",
                  text: "Using automated scripts, crawlers, or bots to extract website data or contact listings without written consent.",
                },
                {
                  label: "Misrepresentation",
                  text: "Impersonating any person or entity or submitting false contact details via website forms.",
                },
                {
                  label: "Security Interference",
                  text: "Probing, scanning, or testing system vulnerabilities or attempting to bypass security controls.",
                },
              ],
            },
            {
              id: "third-party-links",
              number: "07",
              title: "Third-Party Links & Services",
              paragraphs: [
                "This website may include links to external websites, maps, or third-party platforms for user convenience. We do not control those external resources and are not responsible for their content, availability, or privacy practices.",
              ],
            },
            {
              id: "disclaimers-liability",
              number: "08",
              title: "Disclaimers & Limitation of Liability",
              paragraphs: [
                "This website and its content are provided on an 'as-is' and 'as-available' basis without warranties of any kind, whether express or implied, including uninterrupted availability or fitness for a particular purpose.",
                "To the fullest extent permitted by law, CakeStory Desserts shall not be liable for any indirect, incidental, or consequential damages arising from your access to or inability to use this website.",
              ],
            },
            {
              id: "indemnification-changes",
              number: "09",
              title: "Indemnification & Amendments",
              paragraphs: [
                "You agree to indemnify and hold harmless CakeStory Desserts, its officers, employees, and partners from any claims, liabilities, or expenses resulting from your violation of these Terms & Conditions.",
                "We reserve the right to update or modify these Terms & Conditions at any time. Continued use of the website following any revision constitutes acceptance of the updated terms.",
              ],
            },
            {
              id: "governing-law-contact",
              number: "10",
              title: "Governing Law & Contact",
              paragraphs: [
                "These Terms & Conditions are governed by and construed in accordance with the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts located in Pune, Maharashtra.",
              ],
              bullets: [
                {
                  label: "Email",
                  text: "contact@cakestorydesserts.in",
                },
                {
                  label: "Phone",
                  text: "+91 98819 14444",
                },
                {
                  label: "Address",
                  text: "CakeStory Desserts, Saswad, Pune, Maharashtra 412301, India",
                },
              ],
            },
          ],
    [isMr]
  );

  return (
    <LegalPageLayout
      badgeText={isMr ? "अटी आणि शर्ती" : "TERMS & CONDITIONS"}
      badgeIcon={<ScaleIcon className="w-4 h-4" />}
      breadcrumbLabel={isMr ? "अटी आणि शर्ती" : "Terms & Conditions"}
      titleLead={isMr ? "अटी आणि" : "Terms &"}
      titleAccent={isMr ? "शर्ती." : "Conditions."}
      subtitle={
        isMr
          ? "केकस्टोरी डेझर्ट्सची वेबसाइट वापरण्यासाठी, माहिती पाहण्यासाठी आणि संपर्कासाठी लागू असलेल्या सामान्य अटी व शर्ती."
          : "Standard terms governing access to our website, informational content, intellectual property, and user communications."
      }
      highlights={highlights}
      tocTitle={isMr ? "कलमांची अनुक्रमणिका" : "Terms Contents"}
      sections={sections}
      siblingPage={{
        label: isMr ? "गोपनीयता धोरण वाचा" : "Read Privacy Policy",
        path: "/privacy-policy",
        caption: isMr
          ? "तुमची वैयक्तिक माहिती कशी सुरक्षित ठेवली जाते ते पहा:"
          : "Learn how we handle and protect your personal details:",
      }}
      supportCard={{
        title: isMr ? "अटींविषयी मदत हवी आहे?" : "Questions About Terms?",
        description: isMr
          ? "या अटी व शर्तींविषयी अधिक माहितीसाठी आमच्या संपर्क केंद्राशी बोला."
          : "Get in touch with our team for any clarifications regarding these terms.",
      }}
      bottomBanner={{
        eyebrow: isMr ? "स्पष्ट आणि पारदर्शक" : "CLEAR & TRANSPARENT",
        title: isMr
          ? "आमच्याशी थेट संवाद साधायचा आहे का?"
          : "Have Questions or Want to Connect?",
        description: isMr
          ? "कोणतीही शंका किंवा व्यावसायिक चौकशी असल्यास आमची टीम आपल्या मदतीसाठी सदैव तत्पर आहे."
          : "Reach out to our team anytime for store information, assistance, or partnership conversations.",
      }}
    />
  );
}
