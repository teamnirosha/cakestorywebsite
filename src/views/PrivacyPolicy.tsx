import { useMemo } from "react";
import LegalPageLayout, {
  LegalHighlight,
  LegalSectionItem,
} from "../components/legal/LegalPageLayout";
import { useLanguage } from "../context/LanguageContext";
import { useSEO, PRIMARY_DOMAIN } from "../utils/seo";

function ShieldCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LockIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function EyeOffIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );
}

function UserCheckIcon({ className = "w-5 h-5" }: { className?: string }) {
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  );
}

export default function PrivacyPolicy() {
  const { language } = useLanguage();
  const isMr = language === "mr";

  useSEO(
    {
      title: isMr
        ? "गोपनीयता धोरण | केकस्टोरी डेझर्ट्स (CakeStory Desserts)"
        : "Privacy Policy | CakeStory Desserts",
      description: isMr
        ? "केकस्टोरी डेझर्ट्सचे अधिकृत गोपनीयता धोरण. आम्ही तुमची वैयक्तिक माहिती कशी गोळा करतो, वापरतो आणि सुरक्षित ठेवतो ते जाणून घ्या."
        : "Read the official Privacy Policy of CakeStory Desserts. Understand how we collect, use, and protect your personal information when you visit our website.",
      canonical: `${PRIMARY_DOMAIN}/privacy-policy`,
      robots: "index, follow",
      ogType: "website",
      jsonLdId: "cakestory-privacy-schema",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${PRIMARY_DOMAIN}/privacy-policy#webpage`,
            url: `${PRIMARY_DOMAIN}/privacy-policy`,
            name: isMr
              ? "गोपनीयता धोरण | केकस्टोरी डेझर्ट्स (CakeStory Desserts)"
              : "Privacy Policy | CakeStory Desserts",
            description: isMr
              ? "केकस्टोरी डेझर्ट्सचे अधिकृत गोपनीयता धोरण. आम्ही तुमची वैयक्तिक माहिती कशी गोळा करतो, वापरतो आणि सुरक्षित ठेवतो ते जाणून घ्या."
              : "Read the official Privacy Policy of CakeStory Desserts. Understand how we collect, use, and protect your personal information when you visit our website.",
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
              "@id": `${PRIMARY_DOMAIN}/privacy-policy#breadcrumb`,
            },
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${PRIMARY_DOMAIN}/privacy-policy#breadcrumb`,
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
                name: isMr ? "गोपनीयता धोरण" : "Privacy Policy",
                item: `${PRIMARY_DOMAIN}/privacy-policy`,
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
              icon: <LockIcon className="w-5 h-5" />,
              title: "सुरक्षित माहिती संकलन",
              description:
                "वेबसाइट फॉर्म किंवा संपर्काद्वारे दिलेली वैयक्तिक माहिती केवळ आवश्यक सेवा पुरवण्यासाठी सुरक्षित ठेवली जाते.",
            },
            {
              icon: <EyeOffIcon className="w-5 h-5" />,
              title: "डेटा विक्री नाही",
              description:
                "आम्ही कधीही तुमची वैयक्तिक माहिती कोणत्याही बाह्य जाहिरातदाराला किंवा संस्थेला विकत नाही किंवा भाड्याने देत नाही.",
            },
            {
              icon: <UserCheckIcon className="w-5 h-5" />,
              title: "तुमचे गोपनीयता अधिकार",
              description:
                "तुम्ही तुमच्या माहितीची पाहणी, दुरुस्ती किंवा ती हटवण्याची विनंती कधीही आमच्याशी संपर्क साधून करू शकता.",
            },
          ]
        : [
            {
              icon: <LockIcon className="w-5 h-5" />,
              title: "Respectful Data Collection",
              description:
                "We only collect personal details you voluntarily submit through our forms or direct communications.",
            },
            {
              icon: <EyeOffIcon className="w-5 h-5" />,
              title: "No Sale of Personal Data",
              description:
                "We never sell, rent, or trade your personal information to third-party advertisers or data brokers.",
            },
            {
              icon: <UserCheckIcon className="w-5 h-5" />,
              title: "Transparent User Rights",
              description:
                "You may request access to, updates to, or deletion of your personal records at any time.",
            },
          ],
    [isMr]
  );

  const sections: LegalSectionItem[] = useMemo(
    () =>
      isMr
        ? [
            {
              id: "introduction",
              number: "01",
              title: "परिचय आणि व्याप्ती",
              paragraphs: [
                "हे गोपनीयता धोरण केकस्टोरी डेझर्ट्स ('आम्ही', 'आमचे', 'कंपनी') द्वारे संचालित वेबसाइटला भेट देताना किंवा आमच्या सेवा वापरताना तुमची माहिती कशी गोळा केली जाते, वापरली जाते आणि सुरक्षित ठेवली जाते याचे वर्णन करते.",
                "आमच्या वेबसाइटचा वापर करून तुम्ही या गोपनीयता धोरणात वर्णन केलेल्या पद्धतींना संमती देता.",
              ],
            },
            {
              id: "information-collected",
              number: "02",
              title: "आम्ही गोळा करत असलेली माहिती",
              paragraphs: [
                "तुम्ही आमच्या वेबसाइटशी संवाद साधता तेव्हा आम्ही खालील प्रकारची माहिती गोळा करू शकतो:",
              ],
              bullets: [
                {
                  label: "वैयक्तिक संपर्क तपशील",
                  text: "तुम्ही चौकशी फॉर्म भरता, संदेश पाठवता किंवा आमच्याशी संपर्क साधता तेव्हा दिलेले नाव, ईमेल पत्ता, फोन क्रमांक आणि पसंतीचे शहर.",
                },
                {
                  label: "वापर आणि डिव्हाइस माहिती",
                  text: "ब्राउझर प्रकार, डिव्हाइस माहिती, पाहिलेली पृष्ठे, आयपी पत्ता आणि वेबसाइटचा अनुभव सुधारण्यासाठी आवश्यक तांत्रिक नोंदी.",
                },
                {
                  label: "संप्रेषण तपशील",
                  text: "तुम्ही ग्राहक सेवा किंवा व्यावसायिक चौकशीसाठी पाठवलेल्या ईमेल किंवा संदेशांमधील माहिती.",
                },
              ],
            },
            {
              id: "use-of-information",
              number: "03",
              title: "माहितीचा वापर कसा केला जातो",
              paragraphs: [
                "आम्ही गोळा केलेल्या माहितीचा वापर खालील सामान्य उद्देशांसाठी करतो:",
              ],
              bullets: [
                {
                  label: "चौकशींना प्रतिसाद देणे",
                  text: "तुमच्या प्रश्नांची उत्तरे देणे, विनंती केलेली माहिती पुरवणे आणि सेवा सहाय्य देणे.",
                },
                {
                  label: "वेबसाइट चालवणे आणि सुधारणे",
                  text: "वेबसाइटची कार्यक्षमता, वेग, सुरक्षितता आणि वापरकर्ता अनुभव सतत अधिक चांगला ठेवणे.",
                },
                {
                  label: "संभाषण आणि सूचना",
                  text: "तुम्ही विनंती केलेल्या सेवांविषयी महत्त्वाचे अपडेट्स किंवा प्रशासकीय संदेश पाठवणे.",
                },
                {
                  label: "कायदेशीर पूर्तता",
                  text: "प्रचलित कायदे व नियमांचे पालन करणे आणि फसवणुकीपासून संरक्षण करणे.",
                },
              ],
            },
            {
              id: "cookies-tracking",
              number: "04",
              title: "कुकीज आणि तत्सम तंत्रज्ञान",
              paragraphs: [
                "तुमची पसंती (जसे की भाषा निवड) लक्षात ठेवण्यासाठी आणि वेबसाइटचा वापर समजून घेण्यासाठी आम्ही कुकीज व ब्राउझर स्टोरेज वापरू शकतो.",
                "तुम्ही तुमच्या ब्राउझर सेटिंग्जद्वारे कुकीज नाकारू शकता किंवा साफ करू शकता; तथापि त्यामुळे वेबसाइटची काही वैशिष्ट्ये मर्यादित होऊ शकतात.",
              ],
            },
            {
              id: "sharing-disclosure",
              number: "05",
              title: "माहितीची देवाणघेवाण",
              paragraphs: [
                "आम्ही तुमची वैयक्तिक माहिती तृतीय पक्षांना विकत नाही. ती फक्त खालील आवश्यक परिस्थितींमध्ये शेअर केली जाऊ शकते:",
              ],
              bullets: [
                {
                  label: "सेवा पुरवठादार",
                  text: "वेबसाइट होस्टिंग, तांत्रिक देखभाल आणि विश्लेषणासाठी मदत करणारे विश्वसनीय भागीदार, जे गोपनीयतेचे पालन करण्यास बांधील असतात.",
                },
                {
                  label: "अंतर्गत टीम",
                  text: "तुमच्या विनंतीवर योग्य कार्यवाही करण्यासाठी संबंधित विभागांशी संपर्क साधणे.",
                },
                {
                  label: "कायदेशीर बंधने",
                  text: "कायदेशीर प्रक्रिया, न्यायालयीन आदेश किंवा सरकारी अधिकारांची पूर्तता करण्यासाठी आवश्यक असल्यास.",
                },
              ],
              callout: {
                title: "डेटा गोपनीयता हमी",
                text: "तुमच्या वैयक्तिक माहितीचा वापर केवळ कायदेशीर, पारदर्शक आणि सेवा-केंद्रित कारणांसाठीच केला जातो.",
              },
            },
            {
              id: "data-security",
              number: "06",
              title: "डेटा सुरक्षितता आणि साठवणूक",
              paragraphs: [
                "तुमची माहिती अनधिकृत प्रवेश, बदल, प्रकटीकरण किंवा नुकसानापासून वाचवण्यासाठी आम्ही योग्य तांत्रिक आणि संघटनात्मक सुरक्षा उपाययोजना वापरतो.",
                "आम्ही वैयक्तिक डेटा केवळ या धोरणात नमूद केलेले उद्देश पूर्ण करण्यासाठी आवश्यक असलेल्या कालावधीपर्यंतच ठेवतो, जोपर्यंत कायद्याने अधिक कालावधी आवश्यक नसतो.",
              ],
            },
            {
              id: "third-party-links",
              number: "07",
              title: "तृतीय-पक्ष वेबसाइट्सचे दुवे",
              paragraphs: [
                "आमच्या वेबसाइटवर नकाशे, सोशल मीडिया किंवा बाह्य सेवांचे दुवे असू शकतात. आम्ही त्या बाह्य वेबसाइट्सच्या गोपनीयता पद्धती किंवा सामग्रीसाठी जबाबदार नाही. अशा वेबसाइट्सना भेट देताना त्यांची स्वतंत्र गोपनीयता धोरणे वाचण्याचा सल्ला दिला जातो.",
              ],
            },
            {
              id: "user-rights",
              number: "08",
              title: "तुमचे अधिकार आणि निवडी",
              paragraphs: [
                "लागू कायद्यानुसार तुम्हाला तुमच्या वैयक्तिक माहितीसंदर्भात खालील अधिकार आहेत:",
              ],
              bullets: [
                {
                  label: "प्रवेश व दुरुस्ती",
                  text: "तुमच्याबद्दल साठवलेल्या माहितीची प्रत मागणे किंवा चुकीची माहिती दुरुस्त करण्याची विनंती करणे.",
                },
                {
                  label: "माहिती हटवणे",
                  text: "जेव्हा माहितीची आवश्यकता उरत नाही तेव्हा ती हटवण्याची विनंती करणे.",
                },
                {
                  label: "संपर्क रद्द करणे",
                  text: "भविष्यातील माहितीपूर्ण संदेश नको असल्यास ते बंद करण्याची विनंती करणे.",
                },
              ],
            },
            {
              id: "children-updates",
              number: "09",
              title: "मुलांची गोपनीयता आणि धोरणातील बदल",
              paragraphs: [
                "ही वेबसाइट सामान्य प्रेक्षकांसाठी आहे आणि आम्ही जाणीवपूर्वक १३ वर्षांखालील मुलांकडून वैयक्तिक माहिती गोळा करत नाही.",
                "आम्ही वेळोवेळी हे गोपनीयता धोरण अद्यतनित करू शकतो. कोणताही बदल या पृष्ठावर सुधारित तारखेसह प्रकाशित केला जाईल.",
              ],
            },
            {
              id: "contact-us",
              number: "10",
              title: "संपर्क करा",
              paragraphs: [
                "या गोपनीयता धोरणाबाबत किंवा तुमच्या डेटा अधिकारांबाबत काही प्रश्न असल्यास कृपया संपर्क साधा:",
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
              id: "introduction",
              number: "01",
              title: "Introduction & Scope",
              paragraphs: [
                "This Privacy Policy describes how CakeStory Desserts ('we', 'us', or 'our') collects, uses, stores, and protects personal information provided when you browse our website, interact with our content, or submit an enquiry.",
                "By accessing or using this website, you acknowledge the practices described in this Privacy Policy. If you do not agree with these terms, please refrain from submitting personal details through our platform.",
              ],
            },
            {
              id: "information-collected",
              number: "02",
              title: "Information We Collect",
              paragraphs: [
                "We may collect information that you provide directly as well as standard technical details generated automatically while browsing:",
              ],
              bullets: [
                {
                  label: "Contact & Enquiry Information",
                  text: "Details you voluntarily enter into our forms, such as your name, telephone number, email address, city or region, and message details.",
                },
                {
                  label: "Usage & Technical Data",
                  text: "General device and browser information, pages visited, referral links, approximate region, and session timestamps used to keep the website reliable.",
                },
                {
                  label: "Communication Records",
                  text: "Information contained in direct emails, phone enquiries, or messages sent to our official support channels.",
                },
              ],
            },
            {
              id: "use-of-information",
              number: "03",
              title: "How We Use Your Information",
              paragraphs: [
                "Information collected through our website is used strictly for legitimate operational, communication, and service improvement purposes:",
              ],
              bullets: [
                {
                  label: "Responding to Requests",
                  text: "Answering questions, processing customer or partner enquiries, and providing timely follow-up support.",
                },
                {
                  label: "Operating & Improving Services",
                  text: "Maintaining site security, diagnosing technical issues, remembering language preferences, and improving layout responsiveness across devices.",
                },
                {
                  label: "Administrative Communications",
                  text: "Sharing updates related to your specific inquiry or changes to our policies and website availability.",
                },
                {
                  label: "Legal & Safety Obligations",
                  text: "Preventing misuse, protecting platform integrity, and fulfilling applicable statutory requirements.",
                },
              ],
            },
            {
              id: "cookies-tracking",
              number: "04",
              title: "Cookies & Browser Storage",
              paragraphs: [
                "Our website may use cookies, local browser storage, and standard analytics tools to preserve preferences (such as selected language) and measure aggregate site traffic.",
                "You can disable or clear cookies anytime through your browser preferences. Note that disabling essential storage may affect certain interface preferences.",
              ],
            },
            {
              id: "sharing-disclosure",
              number: "05",
              title: "Information Sharing & Disclosure",
              paragraphs: [
                "We do not sell, rent, or trade your personal information to third parties. Information may only be shared in limited, necessary situations:",
              ],
              bullets: [
                {
                  label: "Service Providers",
                  text: "Trusted hosting, infrastructure, and communication providers acting strictly on our behalf under appropriate confidentiality safeguards.",
                },
                {
                  label: "Internal & Regional Teams",
                  text: "Authorized team members or local outlet representatives needed to fulfill your requested service or enquiry.",
                },
                {
                  label: "Legal Compliance",
                  text: "When disclosure is required by applicable law, court order, or valid governmental request.",
                },
              ],
              callout: {
                title: "Privacy Commitment",
                text: "All personal contact details submitted on this website are kept confidential and are never shared with external ad brokers or unsolicited marketers.",
              },
            },
            {
              id: "data-security",
              number: "06",
              title: "Data Retention & Security",
              paragraphs: [
                "We maintain reasonable administrative, technical, and physical safeguards—including encrypted HTTPS transport and restricted system access—designed to protect your personal information against unauthorized access or loss.",
                "We retain personal records only as long as reasonably necessary to fulfill the purpose for which they were collected or as required by applicable law.",
              ],
            },
            {
              id: "third-party-links",
              number: "07",
              title: "Third-Party Links & External Websites",
              paragraphs: [
                "This website may contain links to third-party platforms such as maps, messaging apps, or social media profiles. Once you leave our website, those third-party sites operate under their own privacy policies and terms, for which we assume no responsibility.",
              ],
            },
            {
              id: "user-rights",
              number: "08",
              title: "Your Privacy Rights & Choices",
              paragraphs: [
                "Subject to applicable data protection laws, you may exercise the following choices regarding your personal information:",
              ],
              bullets: [
                {
                  label: "Access & Correction",
                  text: "Request confirmation of personal details held about you and ask for inaccurate entries to be updated.",
                },
                {
                  label: "Deletion",
                  text: "Request removal of personal enquiry details when no longer needed for active communication.",
                },
                {
                  label: "Opt-Out",
                  text: "Withdraw consent for future follow-up communications at any time by contacting us.",
                },
              ],
            },
            {
              id: "children-updates",
              number: "09",
              title: "Children's Privacy & Policy Updates",
              paragraphs: [
                "Our website is intended for a general audience and is not directed to children under the age of 13. We do not knowingly collect personal information from minors.",
                "We may update this Privacy Policy periodically to reflect operational or legal changes. Updates become effective when posted on this page with an updated revision date.",
              ],
            },
            {
              id: "contact-us",
              number: "10",
              title: "Contact Information",
              paragraphs: [
                "If you have any questions, requests, or concerns regarding this Privacy Policy or how we handle personal information, please reach out to us:",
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
      badgeText={isMr ? "गोपनीयता व डेटा संरक्षण" : "PRIVACY & DATA PROTECTION"}
      badgeIcon={<ShieldCheckIcon className="w-4 h-4" />}
      breadcrumbLabel={isMr ? "गोपनीयता धोरण" : "Privacy Policy"}
      titleLead={isMr ? "तुमची गोपनीयता," : "Privacy"}
      titleAccent={isMr ? "आमची जबाबदारी." : "Policy."}
      subtitle={
        isMr
          ? "केकस्टोरी डेझर्ट्स वेबसाइट वापरताना तुमची वैयक्तिक माहिती कशी सुरक्षित, गोपनीय आणि पारदर्शकपणे हाताळली जाते, याची संपूर्ण माहिती."
          : "Clear information about how we collect, handle, and protect your personal details across our website and communication channels."
      }
      highlights={highlights}
      tocTitle={isMr ? "धोरणाची अनुक्रमणिका" : "Policy Contents"}
      sections={sections}
      siblingPage={{
        label: isMr ? "अटी व शर्ती वाचा" : "Read Terms & Conditions",
        path: "/terms-and-conditions",
        caption: isMr
          ? "वेबसाइट वापर आणि सेवेच्या अटी व शर्ती पहा:"
          : "Review our Terms & Conditions governing website usage:",
      }}
      supportCard={{
        title: isMr ? "माहितीबद्दल प्रश्न आहेत?" : "Questions About Privacy?",
        description: isMr
          ? "तुमचा डेटा पाहण्यासाठी, दुरुस्त करण्यासाठी किंवा हटवण्यासाठी आमच्याशी संपर्क साधा."
          : "Contact our team to review, update, or remove your submitted contact records.",
      }}
      bottomBanner={{
        eyebrow: isMr ? "विश्वासार्ह संवाद" : "TRANSPARENT STANDARDS",
        title: isMr
          ? "अधिक माहितीसाठी आमच्याशी संपर्क साधा"
          : "Have Questions or Want to Connect?",
        description: isMr
          ? "कोणतीही शंका किंवा व्यावसायिक चौकशी असल्यास आमची टीम आपल्या मदतीसाठी सदैव तत्पर आहे."
          : "Reach out to our team anytime for assistance, store enquiries, or partnership conversations.",
      }}
    />
  );
}
