import * as React from "react";
import { ArrowLeft, ArrowUp, ArrowUpRight, ChevronDown } from "lucide-react";
import { FlippedWingMark } from "../hermes/pixel-icons";

export type LegalDocKind = "privacy" | "terms";

interface TocItem {
  id: string;
  label: string;
}

const PRIVACY_TOC: TocItem[] = [
  { id: "pp-overview", label: "Overview" },
  { id: "pp-collect", label: "Information we collect" },
  { id: "pp-use", label: "How we use information" },
  { id: "pp-disclosures", label: "Disclosures" },
  { id: "pp-third-party-ai", label: "Third-party AI models" },
  { id: "pp-connected", label: "Connected accounts" },
  { id: "pp-google", label: "Google user data" },
  { id: "pp-cookies", label: "Cookies and analytics" },
  { id: "pp-minors", label: "Minors" },
  { id: "pp-security", label: "Security" },
  { id: "privacy-mode", label: "Privacy choices & opt-out" },
  { id: "pp-no-action", label: "Unfulfilled requests" },
  { id: "pp-other-sites", label: "Other websites" },
  { id: "pp-changes", label: "Changes to this policy" },
  { id: "pp-contact", label: "Contact us" },
];

const TERMS_TOC: TocItem[] = [
  { id: "tos-intro", label: "Introduction" },
  { id: "tos-1", label: "1. Definitions" },
  { id: "tos-2", label: "2. Authority" },
  { id: "tos-3", label: "3. Modifications to Terms" },
  { id: "tos-4", label: "4. Our Responsibilities" },
  { id: "tos-5", label: "5. Using the Services" },
  { id: "tos-6", label: "6. Payment" },
  { id: "tos-7", label: "7. Your Data" },
  { id: "tos-8", label: "8. Services" },
  { id: "tos-9", label: "9. Data Processing" },
  { id: "tos-10", label: "10. Restrictions" },
  { id: "tos-11", label: "11. Privacy" },
  { id: "tos-12", label: "12. Intellectual Property" },
  { id: "tos-13", label: "13. Third-Party Services" },
  { id: "tos-14", label: "14. Disclaimers" },
  { id: "tos-15", label: "15. Indemnification" },
  { id: "tos-16", label: "16. Limitation of Liability" },
  { id: "tos-17", label: "17. Termination" },
  { id: "tos-18", label: "18. Governing Law" },
  { id: "tos-19", label: "19. General Provisions" },
];

const DEFINITIONS: Array<{ term: string; text: string }> = [
  {
    term: "Account",
    text: "the primary means for accessing and using the ynlinix's Services, subject to payment of a Fee designated in the selected Plan.",
  },
  {
    term: "Authorization",
    text: "the set of rights and privileges on the Web Site assigned to a User by you.",
  },
  {
    term: "Client",
    text: "a natural or legal person who has accepted these Terms with ynlinix's.",
  },
  {
    term: "Connected Account",
    text: "an account with a Third-Party Service that you or a User has connected to the ynlinix's Services.",
  },
  {
    term: "Your Data",
    text: "files and any other digital data and information, which is subjected to the ynlinix's Services or otherwise inserted to the System by you (including the specific Users, persons, Organizations, partners, associated with you).",
  },
  {
    term: "Content",
    text: "any data and information available through ynlinix's Services or contained within the structure of the System, articles, documents, brochures, presentations, pictures, images, audiovisual works, other informational materials and any comments.",
  },
  {
    term: "Fee",
    text: "regular payment for using the activated Account.",
  },
  {
    term: "Free Trial",
    text: "temporary access for the purposes of trying out the Web Site and ynlinix's Services in accordance with any selected Plan without paying a Fee.",
  },
  {
    term: "Guidelines",
    text: "additional guidelines or rules applicable to specific features, applications, products, or services which may be posted from time to time on the Platform or otherwise made available on or through the ynlinix's Services.",
  },
  {
    term: "Organization",
    text: "legal persons (such as companies) and other entities that are partners or potential partners of a Client.",
  },
  {
    term: "ynlinix's Materials",
    text: "the visual interfaces, graphics, design, systems, methods, information, computer code, software, services, “look and feel,” organization, compilation of the content, code, data, and all other elements of the ynlinix's Services.",
  },
  {
    term: "ynlinix's",
    text: "ynlinix's, a corporation established under the laws of the State of Delaware (United States of America).",
  },
  {
    term: "Plan",
    text: "various criteria related to the use and functionality of the ynlinix's Services and on which the Fee is based.",
  },
  {
    term: "Platform",
    text: "the ynlinix's Portal application; the ynlinix's Inference API; the ynlinix's Forge application; the ynlinix's chat interface available at perfelynix.com/app; and the ynlinix's merchandise store available at ynlinix.com.",
  },
  {
    term: "Special Terms",
    text: "any particulars, specifications and conditions by which you and we have agreed to deviate from these Terms.",
  },
  {
    term: "System",
    text: "the integrated cloud computing solution for providing the ynlinix's Services, including applications, software, hardware, databases, interfaces, associated media, documentation, updates, new releases and other components or materials provided therewith.",
  },
  {
    term: "Third-Party Service",
    text: "any third-party model, service, application, account or integration made available through or connected to the ynlinix's Services, including Third-Party Sign-In Services.",
  },
  {
    term: "Third-Party Terms",
    text: "the terms of service, usage policies, privacy policies and other terms of a Third-Party Service provider that apply to your use of that Third-Party Service.",
  },
  {
    term: "User",
    text: "a natural person granted with the Authorization to use the Account on behalf of a Client.",
  },
  {
    term: "Web Site",
    text: "the compilation of all web documents (including images, php and html files) made available via ynlinix.com or its subdomains or domains with identical names under other top domains and owned by ynlinix's (including without limitation portal.ynlinix.com and perfelynix.com).",
  },
];

function scrollToAnchor(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function LegalDocumentShell({
  doc,
  title,
  eyebrow,
  lastUpdated,
  toc,
  onSwitchDoc,
  children,
}: {
  doc: LegalDocKind;
  title: string;
  eyebrow: string;
  lastUpdated: string;
  toc: TocItem[];
  onSwitchDoc: (next: LegalDocKind) => void;
  children: React.ReactNode;
}) {
  const topRef = React.useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = React.useState<string>(toc[0]?.id ?? "");
  const [mobileTocOpen, setMobileTocOpen] = React.useState(false);

  React.useEffect(() => {
    setActiveId(toc[0]?.id ?? "");
    setMobileTocOpen(false);
  }, [toc]);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -68% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [toc]);

  const handleJump = (id: string) => {
    setActiveId(id);
    setMobileTocOpen(false);
    scrollToAnchor(id);
  };

  return (
    <div ref={topRef} className="w-full max-w-[1040px] text-[#FAF9F5]">
      {/* Document Header */}
      <header className="border-b border-[#E5E2D9]/12 pb-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="hw-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#E39476]">
            {eyebrow}
          </div>
          <nav
            aria-label="Legal documents"
            className="flex items-center gap-5 text-xs"
          >
            <button
              type="button"
              onClick={() => onSwitchDoc("privacy")}
              className={`pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                doc === "privacy"
                  ? "border-[#E39476] text-[#FAF9F5] font-medium"
                  : "border-transparent text-[#B8B5AB]/62 hover:text-[#FAF9F5]"
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onSwitchDoc("terms")}
              className={`pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                doc === "terms"
                  ? "border-[#E39476] text-[#FAF9F5] font-medium"
                  : "border-transparent text-[#B8B5AB]/62 hover:text-[#FAF9F5]"
              }`}
            >
              Terms of Service
            </button>
          </nav>
        </div>

        <h1 className="font-[family-name:var(--font-heading)] text-[42px] sm:text-[54px] font-light leading-[0.98] tracking-[-0.025em] text-[#FAF9F5]">
          {title}
        </h1>

        <p className="text-[13px] text-[#B8B5AB]/68 tabular-nums">
          Last updated: {lastUpdated} · ynlinix&apos;s · perfelyniX&apos;s
        </p>
      </header>

      {/* Mobile / Compact Jump Index */}
      <div className="xl:hidden border-b border-[#E5E2D9]/12 py-3.5">
        <button
          type="button"
          onClick={() => setMobileTocOpen((prev) => !prev)}
          aria-expanded={mobileTocOpen}
          className="flex w-full items-center justify-between text-left text-xs font-medium text-[#E4E1D7]/86 cursor-pointer py-1"
        >
          <span className="hw-mono text-[10.5px] tracking-[0.09em] text-[#E39476]">
            On this page · {toc.find((t) => t.id === activeId)?.label ?? toc[0]?.label}
          </span>
          <ChevronDown
            className={`size-4 text-[#B8B5AB]/70 transition-transform duration-150 ${
              mobileTocOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {mobileTocOpen && (
          <nav
            aria-label="Table of contents"
            className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pb-1"
          >
            {toc.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className={`text-left text-[12.5px] py-1 transition-colors cursor-pointer truncate ${
                    active
                      ? "text-[#E39476] font-medium"
                      : "text-[#B8B5AB]/66 hover:text-[#FAF9F5]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Two-Column Editorial Body */}
      <div className="pt-9 grid gap-12 xl:grid-cols-[216px_minmax(0,1fr)] xl:items-start">
        <aside className="hidden xl:block sticky top-8 max-h-[calc(100vh-5rem)] overflow-y-auto portal-scroll pr-3">
          <div className="hw-mono text-[10px] font-semibold tracking-[0.12em] text-[#B8B5AB]/52 mb-3.5">
            Contents
          </div>
          <nav aria-label="Table of contents" className="border-l border-[#E5E2D9]/12 space-y-0.5">
            {toc.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className={`block w-full text-left pl-3.5 py-1.5 -ml-px border-l text-[12.5px] leading-snug transition-colors cursor-pointer ${
                    active
                      ? "border-[#E39476] text-[#FAF9F5] font-medium"
                      : "border-transparent text-[#B8B5AB]/58 hover:text-[#E4E1D7] hover:border-[#E5E2D9]/30"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <article className="min-w-0 max-w-[70ch] space-y-10 text-[14.5px] leading-[1.76] text-[#E4E1D7]/84">
          {children}

          <div className="border-t border-[#E5E2D9]/12 pt-7 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B8B5AB]/66">
            <span>Last updated: {lastUpdated}</span>
            <button
              type="button"
              onClick={() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="inline-flex items-center gap-1.5 text-[#E4E1D7]/82 hover:text-[#E39476] transition-colors cursor-pointer"
            >
              <ArrowUp className="size-3.5" />
              <span>Back to top</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

const sectionClass = "scroll-mt-24 space-y-4 border-t border-[#E5E2D9]/10 pt-8 first:border-t-0 first:pt-0";
const h2Class =
  "font-[family-name:var(--font-heading)] text-[26px] sm:text-[30px] font-light leading-[1.12] tracking-[-0.015em] text-[#FAF9F5]";
const h3Class = "text-[14.5px] font-semibold tracking-[0.005em] text-[#FAF9F5] pt-2";
const listClass = "list-disc pl-5 space-y-2.5 marker:text-[#E39476]/75";
const inlineLinkClass =
  "text-[#EDB59E] underline decoration-[#E39476]/45 underline-offset-3 hover:text-[#FAF9F5] hover:decoration-[#E39476] transition-colors cursor-pointer";
const legalCapsClass =
  "text-[13px] leading-[1.72] tracking-[0.01em] text-[#E4E1D7]/78 border-l-2 border-[#D97757]/70 pl-4";

export function PrivacyPolicyContent({
  onSwitchDoc,
  onOpenPolicies,
}: {
  onSwitchDoc: (next: LegalDocKind) => void;
  onOpenPolicies?: () => void;
}) {
  return (
    <LegalDocumentShell
      doc="privacy"
      eyebrow="Legal · Privacy"
      title="Privacy Policy"
      lastUpdated="November 10, 2026"
      toc={PRIVACY_TOC}
      onSwitchDoc={onSwitchDoc}
    >
      <section id="pp-overview" className={sectionClass}>
        <p>
          This Privacy Policy (“Policy”) describes the kind of information ynlinix&apos;s (“ynlinix&apos;s,” “we,” “us,” or “our”) may collect or otherwise process during your visit to or use of our websites and tools, including:
        </p>
        <ul className={listClass}>
          <li>The ynlinix&apos;s Portal platform;</li>
          <li>
            perfelyniX&apos;s and other AI models, agents, and inference tools made available by ynlinix&apos;s, including perfelyniX&apos;s Agent;
          </li>
          <li>
            Connectors that let you connect your perfelyniX&apos;s Agent to your accounts on third-party platforms or services;
          </li>
          <li>ynlinix&apos;s APIs, developer tools, and related integrations;</li>
          <li>Our websites, including ynlinix.com, perfelynix.com, and related subdomains;</li>
          <li>Community, support, research, and account management interactions; and</li>
          <li>Related online and offline interactions with ynlinix&apos;s and our products and services</li>
        </ul>
        <p>(collectively, the “Services”).</p>
        <p>
          By using the Services, you agree to our collection and use of personal information as described in this Policy and in our{" "}
          <button type="button" onClick={() => onSwitchDoc("terms")} className={inlineLinkClass}>
            Terms of Service
          </button>
          .
        </p>
        <p>
          This Privacy Policy does not cover the personal information we collect about employees and independent contractors or job applicants.
        </p>
      </section>

      <section id="pp-collect" className={sectionClass}>
        <h2 className={h2Class}>Personal Information We Collect – Sources and Types</h2>
        <p>
          When you interact with our Services, we collect your personal information from you when you visit our websites, request information from us, create an account, submit prompts, inputs, or other content, interact with our AI models or APIs, make purchases, or otherwise interact with us through the Services.
        </p>
        <p>The information we collect through the Services may include:</p>
        <ul className={listClass}>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">Personal identifiers and account information</strong>, such as name, username, email address, telephone number, billing address, account credentials, payment-related information, organization or company affiliation, and other information provided when creating or managing an account or communicating with us;
          </li>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">Commercial and transaction information</strong>, such as records of subscriptions, purchases, payment history, account activity, pricing tier selections, and related transaction details;
          </li>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">AI workflow data</strong>, such as prompts, instructions, messages, uploads, inputs, outputs, responses, conversation history, tool interactions, inference requests, API calls, telemetry, usage logs, and related interaction data generated through use of the Services;
          </li>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">AI usage data</strong>, such as records regarding how models, agents, tools, or workflows interact with prompts, systems, APIs, environments, or tools, including intermediate actions, tool usage patterns, execution metadata, and related operational or diagnostic information;
          </li>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">Internet or other electronic activity information</strong>, such as IP address, browser type, device identifiers, operating system, device characteristics, referral URLs, interaction with our Services, approximate location derived from IP address, pages viewed, links clicked, session activity, and information regarding interaction with advertisements or analytics tools;
          </li>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">Communications and support information</strong>, such as contents of communications sent to us, support inquiries, survey responses, feedback, bug reports, community interactions, and related records;
          </li>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">Audio, visual, or similar information</strong>, such as profile images, recordings of support interactions, or other content provided; and
          </li>
          <li>
            <strong className="font-semibold text-[#FAF9F5]">Data from accounts that you have connected to the Services</strong>.
          </li>
        </ul>
        <p>
          We may also collect information from third-party services, integrations, analytics providers, payment processors, authentication providers, and infrastructure providers in connection with use of the Services.
        </p>
        <p>
          If you create or access your account using a sign-in service provided by a third-party (a “Third-Party Sign-In Service”), we receive the information that service shares with us, such as your name, email address, profile picture and an identifier for your account with that service. We use this information to create, link, authenticate and secure your account and to prevent fraud, and we treat the email address as your account contact. The sign-in provider&apos;s collection and use of your information is governed by its own terms of use and privacy policy.
        </p>
      </section>

      <section id="pp-use" className={sectionClass}>
        <h2 className={h2Class}>How We Use Your Personal Information</h2>
        <p>
          We use the personal information obtained through the Services to provide, operate, maintain, support, and improve the Services and related products, features, and functionality; to provide information, products, and services requested or purchased; to authenticate users and administer accounts; to process transactions and payments; and to communicate regarding accounts, use of the Services, customer support matters, required notices, updates, security alerts, and other administrative or operational communications. We may also use personal information to provide advertisements, marketing communications, newsletters, promotional materials, and information about products, services, research initiatives, or offerings that may be of interest, including those offered by us or our affiliates. We never use Google user data for advertising, marketing, or promotional purposes.
        </p>
        <p>
          We also use personal information about use of our Services to monitor and improve our Services; for internal business analysis; to prevent fraud, activities that violate our Terms of Service or that are illegal; and to protect our rights and the rights and safety of our users or others.
        </p>
      </section>

      <section id="pp-disclosures" className={sectionClass}>
        <h2 className={h2Class}>Disclosures of Your Personal Information</h2>
        <p>
          We may disclose personal information collected through the Services with service providers that help us operate our business, including through payment processing, verifying customer information, managing customer information and providing customer service, facilitating email communications, providing security services and cloud-based data storage, hosting our websites and assistance with other IT-related functions, advertising and marketing of our products and those of our affiliates, and providing analytics information. We may also disclose personal information, other than Google user data, with providers that support the operation, development, evaluation, training, fine-tuning, testing, or improvement of artificial intelligence and machine learning technologies and related products and services.
        </p>
        <p>
          Additionally, we may disclose personal information and Service-related data, including prompts, inputs, outputs, usage data, telemetry, trace data, and related interaction information, but excluding Google user data, with affiliates, business partners, research collaborators, infrastructure providers, analytics providers, model providers, and other third parties for purposes consistent with this Privacy Policy, including to provide, operate, improve, develop, analyze, train, fine-tune, evaluate, secure, and support the Services and related technologies. We may also generate, use, disclose, license, distribute, or otherwise make available aggregated, anonymized, de-identified, synthetic, derivative, or similar data, datasets, analytics, insights, models, or related materials generated from use of the Services for research, analytics, commercial, operational, product development, artificial intelligence training, or other lawful business purposes, provided such information is not intended to identify particular users and is not generated from Google user data. Information we obtain from a third-party account you connect, or that we receive through a Third-Party Sign-In Service or your subscription or account with that service, is used and disclosed as described in the{" "}
          <button type="button" onClick={() => scrollToAnchor("pp-connected")} className={inlineLinkClass}>
            Connected Accounts and Integrations
          </button>{" "}
          and{" "}
          <button type="button" onClick={() => scrollToAnchor("pp-third-party-ai")} className={inlineLinkClass}>
            Third-Party AI Models and Service Providers
          </button>{" "}
          sections below and as permitted by the applicable provider&apos;s terms.
        </p>
        <p>
          We may also disclose personal information as required or permitted by law to comply with a subpoena or similar legal process or government request, or when we believe in good faith that disclosure is legally required or otherwise necessary to protect our or others&apos; rights, property, or safety, including to law enforcement agencies, and judicial and regulatory authorities. Additionally, we may disclose personal information to third parties to help detect and protect against fraud or data security vulnerabilities. And we may transfer or disclose personal information to a third party in the event of an actual or proposed sale, merger, reorganization of our entity or other restructuring.
        </p>
      </section>

      <section id="pp-third-party-ai" className={sectionClass}>
        <h2 className={h2Class}>Third-Party AI Models and Service Providers</h2>
        <p>
          Certain Services may utilize third-party artificial intelligence models, infrastructure providers, or other service providers to provide requested functionality. As a result, prompts, inputs, outputs, and related interaction data may be shared with such providers in connection with delivering the Services. These third parties may process such information in accordance with their own terms and privacy policies.
        </p>
        <p>
          Where your use of the Services includes Google user data, we restrict that data from being shared with any third-party AI model provider whose terms permit training or improving its models on such data.
        </p>
        <p>
          If a Third-Party Sign-In Service enables you to use your subscription or account with that service to access certain AI models or features through our Services, your prompts and inputs are sent to that provider under your account with it, and we receive responses along with usage information and remaining-usage notices. Your provider&apos;s own terms, privacy policy, and training opt-out controls govern how it processes those requests. We retain usage records as necessary to operate the feature, manage billing or limits, and investigate disputes, fraud, or misuse.
        </p>
      </section>

      <section id="pp-connected" className={sectionClass}>
        <h2 className={h2Class}>Connected Accounts and Integrations</h2>
        <p>
          Certain Services allow you to connect third-party accounts—such as email, calendar, code-hosting, messaging, and productivity services—to perfelyniX&apos;s Agent or ynlinix&apos;s Portal. When you connect a third-party account, we and our integration service providers receive and store access credentials, your account identifier, information retrieved from that account as needed to perform actions you direct or fulfill event subscriptions you configure, and logs of connected-account actions. We use this information solely to provide, secure, and support the connected-account features you enable.
        </p>
        <p>
          You may disconnect a connected account at any time in perfelyniX&apos;s Agent, in your ynlinix&apos;s Portal account settings, or directly through the third-party provider&apos;s security or permissions settings (for Google accounts, at{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
            className={`${inlineLinkClass} inline-flex items-center gap-0.5`}
          >
            <span>myaccount.google.com/permissions</span>
            <ArrowUpRight className="size-3 shrink-0" />
          </a>
          ). When you disconnect an account, we delete the connection and its stored credentials and request that the third-party provider revoke access.
        </p>
      </section>

      <section id="pp-google" className={sectionClass}>
        <h2 className={h2Class}>Google User Data</h2>
        <p>
          To the extent this section conflicts with any other provision of this Privacy Policy or our Terms of Service, this section controls with respect to personal information and content obtained through Google APIs (“Google user data”).
        </p>

        <h3 className={h3Class}>What we access</h3>
        <p>
          We access Google user data only after you connect a Google account and approve Google&apos;s consent screen, and only when your use of perfelyniX&apos;s Agent or the Services requires it to execute a task or respond to an event you configured. We do not perform background copying or indexing of your Google account contents.
        </p>

        <h3 className={h3Class}>AI and machine learning</h3>
        <p>
          We do not use content returned by Google tools or APIs to develop, train, fine-tune, or improve generalized or non-personalized artificial intelligence or machine learning models—whether our own or those of any third party—and we do not transfer Google user data to any third party that uses it to train artificial intelligence or machine learning models.
        </p>

        <h3 className={h3Class}>How we share it</h3>
        <p>We share Google user data only in the following narrow circumstances:</p>
        <ul className={listClass}>
          <li>
            With integration service providers that securely store Google access credentials and execute requests to Google APIs on your behalf;
          </li>
          <li>
            With the AI model provider generating your conversation response, solely as needed to generate that response and strictly subject to the restrictions in the{" "}
            <button type="button" onClick={() => scrollToAnchor("pp-third-party-ai")} className={inlineLinkClass}>
              Third-Party AI Models and Service Providers
            </button>{" "}
            section above; and
          </li>
          <li>
            As required to comply with applicable law, to investigate security incidents or abuse, or in connection with a merger, acquisition, or sale of assets only after obtaining your explicit prior consent.
          </li>
        </ul>
        <p>
          We never sell or transfer Google user data to advertising platforms, data brokers, or information resellers.
        </p>

        <h3 className={h3Class}>Retention and deletion</h3>
        <p>
          We retain Google user data only for as long as necessary to provide the features you requested, unless a longer retention period is required by law. When you request deletion of your ynlinix&apos;s account, deletion takes effect 7 days after your request. Following account deletion, connected Google accounts are deleted, stored credentials are revoked, and relevant records are deleted within 1 day, retaining only the limited records required by applicable law.
        </p>
        <p>
          You may also request deletion of your connected-account data at any time by emailing{" "}
          <a href="mailto:privacy@ynlinix.com" className={inlineLinkClass}>
            privacy@ynlinix.com
          </a>{" "}
          or managing your connected accounts directly in{" "}
          {onOpenPolicies ? (
            <button type="button" onClick={onOpenPolicies} className={inlineLinkClass}>
              ynlinix&apos;s Portal account settings
            </button>
          ) : (
            <span className="text-[#FAF9F5]">portal.ynlinix.com/help/connected-data</span>
          )}
          .
        </p>

        <h3 className={h3Class}>Limited Use</h3>
        <p>
          ynlinix&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className={`${inlineLinkClass} inline-flex items-center gap-0.5`}
          >
            <span>Google API Services User Data Policy</span>
            <ArrowUpRight className="size-3 shrink-0" />
          </a>
          , including the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes"
            target="_blank"
            rel="noopener noreferrer"
            className={`${inlineLinkClass} inline-flex items-center gap-0.5`}
          >
            <span>Limited Use requirements</span>
            <ArrowUpRight className="size-3 shrink-0" />
          </a>
          .
        </p>
      </section>

      <section id="pp-cookies" className={sectionClass}>
        <h2 className={h2Class}>Cookies and Analytics</h2>
        <p>
          Cookies are small data files placed on your browser or device when you visit a website. Most web browsers allow you to manage cookie preferences, block cookies, or delete stored cookies through your browser settings. Please note that disabling certain cookies may affect how parts of the Services operate.
        </p>
        <p>
          We and our partners may use cookies, pixels, web beacons, and similar tracking technologies to recognize your browser or device, remember preferences, measure performance, conduct analytics, and—where permitted and excluding Google user data—personalize advertising. These technologies may collect information such as referring URLs, pages viewed, links clicked, session activity, browser and device characteristics, approximate location derived from IP address, and online identifiers. We may also use analytics services such as Google Analytics to understand how visitors engage with our websites and improve the Services.
        </p>
      </section>

      <section id="pp-minors" className={sectionClass}>
        <h2 className={h2Class}>Personal Information of Minors</h2>
        <p>
          The Services are not directed to children under 13 years of age (or any higher age of digital consent required under applicable law in your jurisdiction), and we do not knowingly collect personal information from children under that age. If we become aware that we have inadvertently collected personal information from a child under the applicable minimum age without required authorization, we will take reasonable steps to delete that information or deactivate the associated account.
        </p>
      </section>

      <section id="pp-security" className={sectionClass}>
        <h2 className={h2Class}>How We Keep Your Personal Information Secure</h2>
        <p>
          We maintain reasonable administrative, physical, and technical safeguards designed to protect personal information we collect and process, including Google user data, against unauthorized access, disclosure, alteration, loss, or destruction. However, no method of transmission over the Internet or method of electronic storage is completely secure, and no safeguard can guarantee the prevention of all security breaches.
        </p>
      </section>

      <section id="privacy-mode" className={sectionClass}>
        <h2 className={h2Class}>Your Privacy Choices and Opt-Out Rights</h2>
        <p>
          We offer <strong className="font-semibold text-[#FAF9F5]">Privacy Mode</strong> so that you can opt out of having your inference payloads stored or used by ynlinix&apos;s for our training, product improvement, and support purposes. To enable Privacy Mode:
        </p>
        <ol className="list-decimal pl-5 space-y-2 marker:text-[#E39476]/80 tabular-nums">
          <li>
            Log in to your account at <span className="text-[#FAF9F5]">portal.ynlinix.com</span>.
          </li>
          <li>
            Navigate to <span className="text-[#FAF9F5]">Policies</span> / <span className="text-[#FAF9F5]">Account Settings</span>.
          </li>
          <li>
            Locate the <span className="text-[#FAF9F5]">Privacy Settings</span> section.
          </li>
          <li>Review the available provider retention and training options.</li>
          <li>
            Enable <span className="text-[#FAF9F5]">No training</span> or <span className="text-[#FAF9F5]">Zero data retention</span> to activate <span className="text-[#FAF9F5]">Privacy Mode</span>.
          </li>
        </ol>
        {onOpenPolicies && (
          <div className="pt-1">
            <button
              type="button"
              onClick={onOpenPolicies}
              className="inline-flex items-center gap-2 rounded-[3px] border border-[#E39476]/40 bg-[#222220] px-3.5 py-2 text-xs font-medium text-[#FAF9F5] hover:border-[#E39476] hover:bg-[#2B2B28] transition-colors cursor-pointer"
            >
              <span>Open Policies settings</span>
              <ArrowUpRight className="size-3.5 text-[#E39476]" />
            </button>
          </div>
        )}
        <p>
          When enabled, Privacy Mode limits our storage and use of prompts, inputs, uploads, messages, outputs, and responses, except as reasonably necessary to maintain the security, integrity, and operation of the Services, comply with applicable law, or prevent fraud and abuse. Privacy Mode does not prevent the collection or retention of operational metadata needed for routing, debugging, billing, rate limiting, and security.
        </p>
        <p>
          Privacy Mode governs only ynlinix&apos;s own storage and use of inference payloads; it does not override the independent privacy policies of third-party services or suppress connected-account action logs required to run your integrations. Enabling or disabling Privacy Mode applies prospectively and may affect certain product functionality, debugging assistance, or personalization features.
        </p>
      </section>

      <section id="pp-no-action" className={sectionClass}>
        <h2 className={h2Class}>When We Do Not Act on a Request</h2>
        <p>
          If we decline or are unable to act on a privacy request you submit—for example, where retention or processing is required to comply with applicable legal obligations, protect security, or verify identity—we will inform you of our reasons for not taking action.
        </p>
      </section>

      <section id="pp-other-sites" className={sectionClass}>
        <h2 className={h2Class}>Other Websites and Social Media Buttons</h2>
        <p>
          Our Services may contain links to third-party websites, repositories, or social media services (such as Discord, GitHub, X, and TikTok). We do not control and are not responsible for the privacy practices, security, or content of those external websites or services. We encourage you to review the privacy policies of any third-party site you visit.
        </p>
      </section>

      <section id="pp-changes" className={sectionClass}>
        <h2 className={h2Class}>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. When we make changes, we will post the updated Policy on our website with a revised “Last updated” date. If we make material changes, we will provide additional notice via our website or Portal interface as appropriate.
        </p>
      </section>

      <section id="pp-contact" className={sectionClass}>
        <h2 className={h2Class}>Contact Us</h2>
        <p>
          If you have any questions, concerns, or requests regarding this Privacy Policy or our handling of personal information, please contact us at{" "}
          <a href="mailto:privacy@ynlinix.com" className={inlineLinkClass}>
            privacy@ynlinix.com
          </a>
          .
        </p>
      </section>
    </LegalDocumentShell>
  );
}

export function TermsOfServiceContent({
  onSwitchDoc,
}: {
  onSwitchDoc: (next: LegalDocKind) => void;
}) {
  return (
    <LegalDocumentShell
      doc="terms"
      eyebrow="Legal · Terms"
      title="Terms of Service"
      lastUpdated="November 10, 2026"
      toc={TERMS_TOC}
      onSwitchDoc={onSwitchDoc}
    >
      <section id="tos-intro" className={sectionClass}>
        <p>
          Welcome to <span className="text-[#FAF9F5]">portal.ynlinix.com</span>. These Terms of Service contain the terms and conditions that govern all use of our Platform (as defined below) and Services (as defined below) and all content, services and/or products available on or through the Platform (collectively, the “ynlinix&apos;s Services”).
        </p>
        <p>
          The ynlinix&apos;s Services are offered to you subject to your acceptance, without modification (other than Special Terms (as defined below) agreed by the parties pursuant to these Terms of Service), of all of the terms and conditions contained herein and all other operating rules, policies (including, without limitation, our Privacy Policy at{" "}
          <button type="button" onClick={() => onSwitchDoc("privacy")} className={inlineLinkClass}>
            portal.ynlinix.com/privacy
          </button>
          ), the Guidelines (as defined below) and any future modifications thereof, and procedures that may be published from time to time on the Platform or made available to you on or through the ynlinix&apos;s Services (collectively, the “Terms”). When accepted by you, these Terms form a legally binding contract between you and ynlinix&apos;s (as defined below). If you are entering into these Terms on behalf of an entity, such as your employer or the company you work for, you represent that you have the legal authority to bind that entity.
        </p>
        <p>
          You must be 13 years or older to use the ynlinix&apos;s Services. If you are between the ages of 13 and 18, you may use the ynlinix&apos;s Services only with the appropriate permission and under their direct supervision of a parent or legal guardian who is the owner of the Account (as defined below), and that parent or legal guardian is responsible for their and your compliance with these Terms of Service. Furthermore, all financial information on the account, such as credit card credentials, must be that of the parent or legal guardian. If you are under 13, you are not permitted to use the ynlinix&apos;s Services.
        </p>
        <p className={legalCapsClass}>
          PLEASE READ THESE TERMS CAREFULLY. BY REGISTERING FOR, ACCESSING, BROWSING, AND/OR OTHERWISE USING THE YNLINIX&apos;S SERVICES, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE BOUND BY THESE TERMS. IF YOU DO NOT AGREE TO BE BOUND BY THESE TERMS, DO NOT ACCESS, BROWSE OR OTHERWISE USE THE PLATFORM OR THE YNLINIX&apos;S SERVICES.
        </p>
        <p className={legalCapsClass}>
          PLEASE NOTE THAT SECTION 18 OF THE TERMS BELOW CONTAINS A BINDING ARBITRATION AGREEMENT. BY AGREEING TO THE TERMS, YOU AND WE AGREE TO SUBMIT ANY DISPUTES BETWEEN US EXCLUSIVELY TO INDIVIDUAL ARBITRATION.
        </p>
        <p>
          ynlinix&apos;s may, in its sole discretion, elect to suspend or terminate access to, or use of the ynlinix&apos;s Services to anyone who violates these Terms.
        </p>
        <p>
          If you register for a free trial of the ynlinix&apos;s Services, the applicable provisions of these Terms will govern that free trial.
        </p>
      </section>

      <section id="tos-1" className={sectionClass}>
        <h2 className={h2Class}>1. Definitions</h2>
        <dl className="divide-y divide-[#E5E2D9]/10 border-y border-[#E5E2D9]/10">
          {DEFINITIONS.map((item) => (
            <div key={item.term} className="py-3.5 grid gap-1 sm:grid-cols-[175px_minmax(0,1fr)] sm:gap-5">
              <dt className="font-semibold text-[#FAF9F5]">{item.term}:</dt>
              <dd className="text-[#E4E1D7]/82">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="tos-2" className={sectionClass}>
        <h2 className={h2Class}>2. Authority to Enter Into These Terms with ynlinix&apos;s</h2>
        <p>
          The use of the ynlinix&apos;s Services is subject to acceptance of these Terms. To accept these Terms for itself or on behalf of a Client (including you), a person must have the legal capacity to do so. In the case of an individual, the individual must be at least 18 years of age, or at least 13 years of age (or the applicable age of digital consent in your jurisdiction, if higher) and using the Account of a parent or legal guardian as described above. In the case of a legal entity, the entity must be duly incorporated and in good standing.
        </p>
        <p>The Terms are accepted as soon as one of the following occurs first:</p>
        <ul className={listClass}>
          <li>
            The person has received the confirmation of the creation of the Account and necessary credentials from ynlinix&apos;s in order to log in to his/her/its Account; or
          </li>
          <li>
            For those ynlinix&apos;s Services and parts of the Web Site the use of which is not dependent on creating an Account, upon gaining access to such services.
          </li>
        </ul>
        <p>
          You may not, without ynlinix&apos;s prior written consent, access the ynlinix&apos;s Services (i) if you are a competitor of ynlinix&apos;s, or (ii) to monitor the availability, performance or functionality of the ynlinix&apos;s Services.
        </p>
        <p>Once accepted, these Terms remain effective until terminated as provided for herein.</p>
      </section>

      <section id="tos-3" className={sectionClass}>
        <h2 className={h2Class}>3. Modifications to Terms</h2>
        <p>
          ynlinix&apos;s reserves the right, at its sole discretion, to change, modify, add, or remove portions of the Terms at any time by posting such changes on or through the Platform or the ynlinix&apos;s Services. Please check these Terms periodically for changes. Your continued use of the ynlinix&apos;s Services after such changes have been posted as provided above constitutes your binding acceptance of such changes. Such amended Terms will automatically be effective upon the earlier of (i) your continued use of the ynlinix&apos;s Services, or (ii) 30 days from posting of such modified Terms on or through the Platform. Notwithstanding the foregoing, the resolution of any dispute that arises between you and ynlinix&apos;s will be governed by the Terms in effect at the time such dispute arose.
        </p>
      </section>

      <section id="tos-4" className={sectionClass}>
        <h2 className={h2Class}>4. Our Responsibilities</h2>

        <h3 className={h3Class}>4.1. Provision of ynlinix&apos;s Services.</h3>
        <p>
          ynlinix&apos;s will (a) make the ynlinix&apos;s Services and Content available to you pursuant to these Terms, (b) provide applicable standard support for the ynlinix&apos;s Services to you at no additional charge, and/or upgraded support (for an additional charge, if applicable), (c) use commercially reasonable efforts to make the ynlinix&apos;s Services available 24 hours a day, 7 days a week, except for: (i) planned downtime (of which ynlinix&apos;s shall attempt to give advance electronic notice as provided in the Guidelines), and (ii) any unavailability caused by circumstances beyond ynlinix&apos;s reasonable control, including, for example, an act of God, act of government, flood, fire, earthquake, civil unrest, act of terror, strike or other labor problem, Internet service provider failure or delay, or denial of service attack.
        </p>

        <h3 className={h3Class}>4.2. Protection of Your Data.</h3>
        <p>
          ynlinix&apos;s will maintain administrative, physical, and technical safeguards for protection of the security, confidentiality and integrity of Your Data, as described in the Guidelines. Those safeguards will include, but will not be limited to, measures for preventing access, use, modification or disclosure of Your Data by ynlinix&apos;s personnel except (a) to provide the ynlinix&apos;s Services and prevent or address service or technical problems, (b) as compelled by law in accordance with Section 7.4 (Compelled Disclosure) below, or (c) as you expressly permit in writing, including pursuant to these Terms.
        </p>
      </section>

      <section id="tos-5" className={sectionClass}>
        <h2 className={h2Class}>5. Using the ynlinix&apos;s Services</h2>

        <h3 className={h3Class}>5.1 Establishing an Account.</h3>
        <p>
          Certain features, functions, parts or elements of the ynlinix&apos;s Services can be used or accessed only by holders of an Account. If you wish to create an Account, you must:
        </p>
        <ul className={listClass}>
          <li>complete the sign-up form on the Web Site; and</li>
          <li>accept these Terms by clicking “Sign up” or other similar button.</li>
        </ul>
        <p>
          Each Client may have only one Account. If several persons need to use an Account on your behalf, you must designate such persons as Users. Each such User shall be subject to the restrictions set forth in these Terms, and you will be responsible for each User&apos;s compliance with these Terms.
        </p>
        <p>
          If you have designated Users and granted them Authorization, such Users will be deemed to be authorized to act on behalf of you when using your Account. ynlinix&apos;s is not responsible for and shall have no liability for verifying the validity of Authorization of any User. However, ynlinix&apos;s may, in its discretion, request additional information or proof of the User&apos;s credentials. If ynlinix&apos;s is not certain if a User has been granted Authorization, ynlinix&apos;s may, in its sole discretion, prevent such User from accessing the ynlinix&apos;s Services. You are finally responsible and liable for all activity that occurs on or through your Account, whether or not ynlinix&apos;s suspected that the activity occurred by a User without Authorization.
        </p>
        <p>
          A User may be associated with multiple Clients and Accounts. Deleting a User from one Account will not remove the User from the Platform if he/she is connected to multiple Accounts.
        </p>
        <p>
          You and any User associated with your Account must provide ynlinix&apos;s with true, accurate, current, and complete information about you, your Users or your Account and keep such information up to date.
        </p>

        <h3 className={h3Class}>5.2 Logging Into an Account.</h3>
        <p>
          ynlinix&apos;s shall provide you with a username and password (“Login Credentials”) to be used to log in to your Account, unless you use a sign-in method provided by a Third-Party Service (a “Third-Party Sign-In Service”). Login Credentials must not be used by multiple persons. If you have designated several Users, each User will be provided with separate Login Credentials. You and each of your Users are responsible for keeping confidential all Login Credentials associated with your Account. You must promptly notify ynlinix&apos;s:
        </p>
        <ul className={listClass}>
          <li>of any disclosure, loss or unauthorized use of any Login Credentials;</li>
          <li>of a User&apos;s departure from your organization;</li>
          <li>of a change in a User&apos;s role in your organization; and</li>
          <li>of any termination of a User&apos;s Authorization for any reason.</li>
        </ul>
        <p>
          If you use a Third-Party Sign-In Service: (i) you authorize ynlinix&apos;s to receive the account information that service shares with us and to use it to create, link and secure your Account; (ii) your use of that service is governed by and subject to its Third-Party Terms; (iii) you may disconnect the service in your Account settings or with the provider; and (iv) if the service becomes unavailable or your account with the provider is suspended or closed, ynlinix&apos;s may require you to establish Login Credentials to keep using your Account. A Third-Party Sign-In Service may also enable you to use your subscription or account with that service to access certain features of the ynlinix&apos;s Services. You remain responsible for your use of that subscription or account, including any subscription costs or fees resulting from such use. ynlinix&apos;s may suspend or discontinue the availability of a Third-Party Sign-In Service or any feature that relies on such a service at any time.
        </p>

        <h3 className={h3Class}>5.3 Termination of Account.</h3>
        <p>
          You may terminate these Terms at any time as provided in Section 17. ynlinix&apos;s shall permanently delete your Account within six months of the effective date of the termination.
        </p>

        <h3 className={h3Class}>5.4 Fees.</h3>
        <p>
          The use of an Account is subject to a Fee. Upon sign-up for an Account, you must select a Plan. Different rates apply to different Plans. The applicable Fee is charged in advance on monthly or annual payment intervals, unless agreed otherwise between you and us. All Fees are non-refundable. Without limiting the foregoing, there are no refunds or credits for periods where you did not use your Account, used it only partially, or deactivated your Account or terminated these Terms during an ongoing payment interval. If, after signing up, you elect to upgrade to a more expensive Plan, the unused portion of any prepaid Fees shall be applied to the Fee of the more expensive Plan.
        </p>
        <p>
          All Fees are exclusive of all taxes, levies or duties applicable under any applicable law, unless otherwise stated herein. You are solely responsible for the payment of such taxes, levies or duties.
        </p>

        <h3 className={h3Class}>5.5 Changing Plans.</h3>
        <p>
          You have the right to upgrade or downgrade a current Plan at any time by selecting a new Plan among the collection of Plans made available by ynlinix&apos;s. In such an event, your credit card on file with ynlinix&apos;s will automatically be charged with a Fee for the next payment interval with the rate stipulated in the new Plan.
        </p>
        <p>
          Downgrading of the current Plan may cause the loss of features or capacity of the Account, as well as the loss of Your Data.
        </p>

        <h3 className={h3Class}>5.6 Free Trial.</h3>
        <p>
          You may be entitled to a Free Trial, unless you have applied for the Account as a result of an ongoing marketing campaign organized by ynlinix&apos;s in co-operation with its partners. You are not required to provide any credit card information during the period of Free Trial. If the period of Free Trial has expired, your Account will be automatically deactivated. In order to prevent deactivation or to reactivate the Account, you are required to select a suitable Plan and pay the first Fee. If you do not pay the first Fee within 2 weeks as of the expiry of the Free Trial, ynlinix&apos;s has the right to permanently delete the Account, including all Your Data therein. Free Trials and promotional credits are limited to one per person or entity unless we state otherwise. ynlinix&apos;s may require identity or payment-method verification before granting a Free Trial or credits, and may revoke or reverse any Free Trial, credits or other benefit obtained through multiple Accounts, automated sign-ups or other conduct inconsistent with their intended purpose.
        </p>
        <p>
          In addition to the current collection of Plans, ynlinix&apos;s may offer special discounts and motivation schemes (for example, finder&apos;s fees, etc.).
        </p>

        <h3 className={h3Class}>5.7 Referral Program.</h3>
        <p>
          We may offer certain referral programs, details of which can be found at <span className="text-[#FAF9F5]">portal.ynlinix.com/referrals</span> (the “Referral Program”). Note that the information in our Referral Program may change at any time at our sole discretion, without notice. All payouts in connection with the Referral Program, if any, will be calculated and paid at our sole discretion.
        </p>
        <p>
          You may not refer yourself, refer accounts you own or control, or otherwise engage in self-referral activity. For purposes of this section, “self-referral” includes, without limitation, creating multiple accounts to obtain referral benefits, referring an account over which you exercise direct or indirect control, or coordinating with others to artificially generate referral rewards. Whether any activity constitutes self-referral or referral manipulation shall be determined by us in our sole discretion.
        </p>
        <p>
          We reserve the right, in our sole discretion, to void, reverse, claw back, or withhold any referral rewards, credits, fee reductions, or other benefits obtained through self-referral, manipulation, fraud, or any conduct we determine to be inconsistent with the intended purpose of the Referral Program. Violation of this section may result in forfeiture of all accumulated referral benefits and immediate suspension or termination of your account. We reserve the right to modify or cancel our Referral Program at any time, with or without notice.
        </p>
        <p>
          In case of a dispute about payouts or funds due in connection with the Referral Program, we will review and render a decision at our sole discretion. You agree to be bound by such a decision and hold harmless ynlinix&apos;s and its affiliates, and their respective directors, officers, employees and agents from any and all liability associated with the Referral Program.
        </p>
        <p className={legalCapsClass}>
          YOU HEREBY HOLD HARMLESS YNLINIX&apos;S AND ITS AFFILIATES, AND THEIR RESPECTIVE DIRECTORS, OFFICERS, EMPLOYEES, AND AGENTS FROM ANY LOSSES OR DAMAGES YOU MAY SUFFER AS A RESULT OF THE REFERRAL PROGRAM, THE DECISIONS WE MAKE WITH RESPECT TO IT, AND ANY INFORMATION WE PROVIDE ABOUT IT, EVEN IF INACCURATE.
        </p>
      </section>

      <section id="tos-6" className={sectionClass}>
        <h2 className={h2Class}>6. Payment</h2>
        <p>
          The following provisions are applicable only if you purchase access to the ynlinix&apos;s Services directly from ynlinix&apos;s.
        </p>

        <h3 className={h3Class}>6.1 Payment Card Authorization.</h3>
        <p>
          ynlinix&apos;s may seek pre-authorization of your payment card account prior to your purchase of ynlinix&apos;s Services in order to verify that the card is valid and has the necessary funds or credit available to cover your purchase. You authorize such payment card account to pay any amounts described herein, and authorize ynlinix&apos;s to charge all sums described in these Terms to such card account. You agree to provide ynlinix&apos;s updated information regarding your payment card account upon ynlinix&apos;s request and any time the information earlier provided is no longer valid.
        </p>

        <h3 className={h3Class}>6.2 Direct Debit Payments.</h3>
        <p>
          In some markets ynlinix&apos;s may, if you wish to enable direct debit payments, request that you complete a direct debit mandate. In such cases ynlinix&apos;s shall comply with all applicable national rules and regulations related to direct debit payments.
        </p>

        <h3 className={h3Class}>6.3 Electronic Invoice.</h3>
        <p>
          If ynlinix&apos;s has not sought pre-authorization of your payment card, then before the end of each payment interval, you will be issued an electronic invoice for payment of the Fee of the next payment interval. You must pay the invoice by the due date indicated on the invoice.
        </p>

        <h3 className={h3Class}>6.4 Overage Charges.</h3>
        <p>
          Upon delay with any payments, ynlinix&apos;s may require you to pay interest on the delay (penalty for late payment) for the period as of the time the payment obligation falls due until conforming performance is rendered. The interest rate of penalty for late payment due shall be 1% per month; provided, however, if any interest paid to ynlinix&apos;s is determined to be in excess of the then-legal maximum rate, then that portion of each interest payment representing an amount in excess of the then legal maximum rate shall be deemed a payment of amounts owing under Section 6.2. Upon calculation of the penalty for late payment, one year shall be deemed to contain three hundred and sixty-five (365) calendar days.
        </p>
      </section>

      <section id="tos-7" className={sectionClass}>
        <h2 className={h2Class}>7. Your Data</h2>

        <h3 className={h3Class}>7.1 Uploading Your Data to the Platform.</h3>
        <p>
          If you upload Your Data to the Platform, Your Data and any processing of Your Data will be in compliance with these Terms and applicable law. All rights, title and interest in and to Your Data belong to you or any applicable third persons (including Users, persons and Organizations) whether posted and/or uploaded by you or made available on or through the ynlinix&apos;s Services by ynlinix&apos;s. By uploading Your Data to the Platform, you authorize ynlinix&apos;s to process Your Data. You are responsible for ensuring that:
        </p>
        <ul className={listClass}>
          <li>
            you, and any of your Users, do not create, transmit, display or make otherwise available any of Your Data that violates the terms of these Terms, the rights of ynlinix&apos;s, other Clients or Users, persons or Organizations or is harmful (for example viruses, worms, malware and other destructive codes), offensive, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, invasive of another&apos;s privacy, hateful or otherwise unlawful; and
          </li>
          <li>
            you, and all of your Users, have the necessary rights to use Your Data, including to insert it into the Platform and process it by means of the Account.
          </li>
        </ul>

        <h3 className={h3Class}>7.2 No Guarantee of Accuracy.</h3>
        <p>
          ynlinix&apos;s does not guarantee any accuracy with respect to any information contained in any of Your Data, and strongly recommends that you think carefully about what you transmit, submit or post to or through the ynlinix&apos;s Services. You understand that all information contained in Your Data is the sole responsibility of the person from whom Your Data originated. This means that you, and not ynlinix&apos;s, are entirely responsible for Your Data, as well as for any actions taken by ynlinix&apos;s or other Clients or Users as a result of such Your Data.
        </p>

        <h3 className={h3Class}>7.3 Unlawful Your Data.</h3>
        <p>
          ynlinix&apos;s is not obliged to pre-screen, monitor or filter Your Data or acts of its processing by you in order to discover any unlawful nature therein. However, if Your Data or the action of its processing is discovered to be unlawful or brought to the attention of ynlinix&apos;s or if there is reason to believe that certain of Your Data is unlawful, ynlinix&apos;s has the right to:
        </p>
        <ul className={listClass}>
          <li>notify you of such unlawful Your Data;</li>
          <li>deny its publication on the Web Site or its insertion to the System;</li>
          <li>demand that you bring the unlawful elements of Your Data into compliance with these Terms and applicable law;</li>
          <li>temporarily or permanently remove the unlawful elements of Your Data from the Web Site or Account, restrict access to it or delete it.</li>
        </ul>
        <p>
          If ynlinix&apos;s is presented convincing evidence that Your Data is not unlawful, ynlinix&apos;s may, at its sole discretion, restore Your Data, which was removed from the Web Site or Account or access to which was restricted.
        </p>
        <p>
          In addition, in the event ynlinix&apos;s believes in its sole discretion Your Data violates applicable laws, rules or regulations or these Terms, ynlinix&apos;s may (but has no obligation), to remove Your Data at any time with or without notice.
        </p>
        <p>
          Without limiting the generality of the preceding sentence, ynlinix&apos;s complies with the Digital Millennium Copyright Act, and will remove Your Data from the Platform upon receipt of a compliant takedown notice.
        </p>

        <h3 className={h3Class}>7.4 Compelled Disclosure.</h3>
        <p>
          ynlinix&apos;s may disclose your confidential information to the extent compelled by law to do so. In such an instance, ynlinix&apos;s will use commercially reasonable efforts to provide you with prior notice of the compelled disclosure (to the extent legally permitted) and you shall provide reasonable assistance, at your cost, if you wish to contest the disclosure. If ynlinix&apos;s is compelled by law to disclose your confidential information as part of a civil proceeding to which ynlinix&apos;s is a party, and you are not contesting the disclosure, you will reimburse ynlinix&apos;s for its reasonable cost of compiling and providing secure access to that confidential information.
        </p>
      </section>

      <section id="tos-8" className={sectionClass}>
        <h2 className={h2Class}>8. Services</h2>

        <h3 className={h3Class}>8.1 Use of the ynlinix&apos;s Services.</h3>
        <p>
          Subject to these Terms, and the payment of the applicable service Fee, ynlinix&apos;s grants you and your Users a non-exclusive, non-transferable, non-sub-licensable license to use the ynlinix&apos;s Services to:
        </p>
        <ul className={listClass}>
          <li>collect, store and organize Your Data;</li>
          <li>modify and delete Your Data;</li>
          <li>customize the standard features of the ynlinix&apos;s Services;</li>
          <li>receive reasonable help and guidance from ynlinix&apos;s regarding the use of the ynlinix&apos;s Services; and</li>
          <li>
            submit inputs to, and receive AI Outputs from, models and agents made available through the ynlinix&apos;s Services, and direct actions on Connected Accounts.
          </li>
        </ul>

        <h3 className={h3Class}>8.2 Technical Support.</h3>
        <p>
          ynlinix&apos;s shall provide reasonable technical support to you and your Users at your reasonable request. ynlinix&apos;s shall respond to enquiries of support from you utilizing the contacts set forth below as soon as reasonably possible. Responding to enquiries of Clients and Users who have accepted these Terms but do not have an Account may be less expedient, or may not occur at all.
        </p>
        <p>The contacts for all enquiries of support are:</p>
        <ul className={listClass}>
          <li>instant messaging,</li>
          <li>built-in notification application on the Web Page, or</li>
          <li>
            e-mail:{" "}
            <a href="mailto:support@ynlinix.com" className={inlineLinkClass}>
              support@ynlinix.com
            </a>
          </li>
        </ul>

        <h3 className={h3Class}>8.3 Modifications to Service.</h3>
        <p>
          ynlinix&apos;s reserves the right to modify the ynlinix&apos;s Services or any part or element thereof from time to time without prior notice, including, without limitation:
        </p>
        <ul className={listClass}>
          <li>rebranding the ynlinix&apos;s Services at its sole discretion;</li>
          <li>
            ceasing providing or discontinuing the development of any particular ynlinix&apos;s Service or part or element of the Platform temporarily or permanently, including with respect to Third-Party Services;
          </li>
          <li>
            taking such action as is necessary to preserve ynlinix&apos;s rights upon any use of the ynlinix&apos;s Services that may be reasonably interpreted as violation of ynlinix&apos;s intellectual property rights, distribution of Internet viruses, worms, Trojan horses, malware, and other destructive activities or illegal activity.
          </li>
        </ul>
        <p>
          ynlinix&apos;s shall not be liable to you or to any third person for any modification, suspension or discontinuance of the ynlinix&apos;s Services, or any part or element thereof.
        </p>

        <h3 className={h3Class}>8.4 AI-Generated Outputs.</h3>
        <p>
          You acknowledge that certain ynlinix&apos;s Services utilize artificial intelligence and machine learning technologies to generate outputs, including text, code, data, and other content (“AI Outputs”). As between you and ynlinix&apos;s, and subject to your compliance with these Terms and payment of applicable Fees, you shall own all right, title, and interest in AI Outputs generated specifically for you through your use of the ynlinix&apos;s Services; provided, however, that ynlinix&apos;s retains all rights in the underlying models, algorithms, training data, and technologies used to generate such AI Outputs. You acknowledge that AI Outputs are generated by automated processes and may be similar or identical to outputs generated for other Clients. ynlinix&apos;s does not represent or warrant that any AI Output is unique, non-infringing, accurate, complete, or fit for any particular purpose. You are solely responsible for evaluating, verifying, and determining the suitability of any AI Output for your intended use, and for ensuring that your use of AI Outputs complies with all applicable laws and regulations.
        </p>

        <h3 className={h3Class}>8.5 Usage Limits; Suspension.</h3>
        <p>
          ynlinix&apos;s may set and change limits on use of the ynlinix&apos;s Services and may throttle, suspend or restrict access to the ynlinix&apos;s Services or any Account immediately and without prior notice where ynlinix&apos;s reasonably believes that (i) the use threatens the security, integrity, availability or performance of the ynlinix&apos;s Services or a Third-Party Service, (ii) an Account has been compromised, or was created or is being used in violation of Section 10, or (iii) suspension is required by law, a Third-Party Service provider, or Third-Party Terms. ynlinix&apos;s will use reasonable efforts to notify you and to restore access once the cause is resolved.
        </p>
      </section>

      <section id="tos-9" className={sectionClass}>
        <h2 className={h2Class}>9. Data Processing Contract</h2>
        <p>You hereby instruct ynlinix&apos;s to process the data as described in these Terms.</p>

        <h3 className={h3Class}>9.1 Subject matter and nature of processing.</h3>
        <p>
          ynlinix&apos;s provides the Platform where you, as the data controller, can collect, store and organize the personal data of data subjects determined by you. The Platform has been designed to work as software but, to the extent not regulated by these Terms, you decide how you use the Platform.
        </p>

        <h3 className={h3Class}>9.2 Duration.</h3>
        <p>
          ynlinix&apos;s will process data on your behalf until the termination of the ynlinix&apos;s Services in accordance with these Terms. Upon termination, ynlinix&apos;s will store Your Data for a period of six months, should you wish to reopen the Account to resume the use of the ynlinix&apos;s Services or to export Your Data, unless instructed otherwise by you or unless a shorter period is described in the Privacy Policy. ynlinix&apos;s deletes or returns all the personal data to the controller after the end of the provision of services relating to processing, and deletes existing copies unless applicable law requires storage of the personal data.
        </p>

        <h3 className={h3Class}>9.3 Parties&apos; rights and obligations.</h3>
        <p>
          Your rights and obligations regarding Your Data are provided in Sections 4 through 10 of these Terms. ynlinix&apos;s ensures that persons authorized to process the personal data have committed themselves to confidentiality or are under an appropriate statutory obligation of confidentiality. ynlinix&apos;s undertakes to make available to the controller all information necessary to demonstrate compliance with their obligations and to allow for and contribute to audits, including inspections, conducted or mandated by you as the data controller. You authorize ynlinix&apos;s to engage its third-party service providers as sub-processors. ynlinix&apos;s will identify its current sub-processors on request.
        </p>
      </section>

      <section id="tos-10" className={sectionClass}>
        <h2 className={h2Class}>10. Restrictions</h2>

        <h3 className={h3Class}>10.1 Prohibited Activities.</h3>
        <p>
          You and your Users may use the ynlinix&apos;s Services and any part or element thereof only in the scope, with the means and for purposes as identified in these Terms and applicable law. By way of example, neither you nor your Users may:
        </p>
        <ul className={listClass}>
          <li>
            use the ynlinix&apos;s Services or any part or element thereof to commit a crime, breach any applicable law or entice or invite others to carry out such illegal actions;
          </li>
          <li>
            copy, duplicate, distribute, modify, adapt, hack, create derivative works, reverse engineer or decompile the ynlinix&apos;s Services or any part or element thereof, or attempt to extract the source code thereof, unless (i) it is expressly allowed under applicable law, and (ii) to the extent that ynlinix&apos;s is not permitted by that applicable law to exclude or limit the foregoing rights;
          </li>
          <li>use the ynlinix&apos;s Services or any part or element thereof unless they have agreed to these Terms;</li>
          <li>
            use the ynlinix&apos;s Services to generate content or outputs that are intended to mislead any person into believing such content was generated by a human where such attribution could cause material harm; use the ynlinix&apos;s Services to develop or improve any competing artificial intelligence or machine learning product or service; use the ynlinix&apos;s Services in connection with any activities that pose a risk of death or bodily harm, including autonomous weapons systems, critical infrastructure control, or medical diagnosis without qualified human oversight; or generate, distribute, or facilitate the distribution of content that exploits minors, constitutes non-consensual intimate imagery, or promotes terrorism or violent extremism;
          </li>
          <li>use any Third-Party Service other than in compliance with applicable law and the applicable Third-Party Terms;</li>
          <li>
            configure or direct any model or agent to engage in malicious, deceptive, spam or abusive behavior, or share credentials for, or enable unauthorized access to, any Account, Connected Account or Third-Party Service; or
          </li>
          <li>
            create Accounts by automated means or using false or misleading information; create, control or use multiple Accounts to obtain additional Free Trials, credits or capacity, to circumvent any Plan, usage or rate limit or any suspension, or for any other purpose ynlinix&apos;s determines to be abusive; or circumvent or attempt to circumvent any usage limit, rate limit or access control of the ynlinix&apos;s Services.
          </li>
        </ul>

        <h3 className={h3Class}>10.2 Certain Uses Require ynlinix&apos;s Consent.</h3>
        <p>You or your Users may not, without ynlinix&apos;s prior express written consent (e-mail or signed writing):</p>
        <ul className={listClass}>
          <li>
            sell, resell, lease, license, sublicense, distribute, provide, disclose, divulge, exploit or otherwise grant Access or make the ynlinix&apos;s Services available in whole or in part to any third persons, unless such third person is another authorized User of yours;
          </li>
          <li>
            use the ynlinix&apos;s Services or any part or element thereof in a scope, with means or for purposes other than those for which their functionality was created;
          </li>
          <li>
            use the ynlinix&apos;s Services or any part or element thereof by means of programs that send them automatic enquiries or requests, unless such program has been made available by ynlinix&apos;s.
          </li>
        </ul>
      </section>

      <section id="tos-11" className={sectionClass}>
        <h2 className={h2Class}>11. Privacy</h2>
        <p>
          ynlinix&apos;s takes the privacy of its Clients and Users very seriously. ynlinix&apos;s Privacy Policy at{" "}
          <button type="button" onClick={() => onSwitchDoc("privacy")} className={inlineLinkClass}>
            portal.ynlinix.com/privacy
          </button>{" "}
          is hereby incorporated into these Terms by reference. Please read the Privacy Policy carefully as it governs ynlinix&apos;s collection, use, and disclosure of your or your User&apos;s personal information.
        </p>
      </section>

      <section id="tos-12" className={sectionClass}>
        <h2 className={h2Class}>12. Intellectual Property Rights</h2>

        <h3 className={h3Class}>12.1 ynlinix&apos;s Intellectual Property Rights in the ynlinix&apos;s Services.</h3>
        <p>
          The ynlinix&apos;s Services, ynlinix&apos;s Materials, ynlinix&apos;s trade names and trademarks, and any parts or elements thereof are solely and exclusively owned and operated by ynlinix&apos;s and its third party vendors and hosting partners. ynlinix&apos;s Materials are protected by copyright, trade dress, patent, trade secrets, and trademark laws, international conventions and treaties, and all other relevant intellectual property and proprietary rights laws. ynlinix&apos;s, its affiliates and licensors retains all right, title and interest in such ynlinix&apos;s Services, ynlinix&apos;s Materials, ynlinix&apos;s trade names and trademarks, and any parts or elements. Your use of the ynlinix&apos;s Services and ynlinix&apos;s Materials, and any parts or elements does not grant to you any ownership right or intellectual property rights therein. Any commercial or promotional distribution, publishing or exploitation of the ynlinix&apos;s Materials is strictly prohibited unless you have received the express prior written permission from ynlinix&apos;s or the otherwise applicable rights holder. ynlinix&apos;s reserves all rights to the ynlinix&apos;s Services, ynlinix&apos;s Materials and ynlinix&apos;s trade names and trademarks not expressly granted in the Terms.
        </p>

        <h3 className={h3Class}>12.2 Content Owned by ynlinix&apos;s.</h3>
        <p>
          Subject to these Terms and the payment of the applicable service Fee, ynlinix&apos;s grants you and your Users a non-exclusive, non-transferable, non-sub-licensable license to download a single copy of any part of the Content solely for your personal, non-commercial use if you retain all copyright and proprietary notices that are contained in such part of the Content. You expressly acknowledge that you do not acquire any ownership rights by downloading any copyrighted material from or through the Platform or the ynlinix&apos;s Services. You shall not copy, distribute or publish any Content or any information obtained or derived therefrom except as permitted on or through the ynlinix&apos;s Services or as otherwise permitted by applicable law.
        </p>

        <h3 className={h3Class}>12.3 Your Data.</h3>
        <p>
          <strong className="font-semibold text-[#FAF9F5]">a.</strong> ynlinix&apos;s may use Your Data for research, educational, analytical, and other similar purposes, including the development and improvement of artificial intelligence and machine learning models, algorithms, and related technologies. You hereby grant ynlinix&apos;s a non-exclusive, worldwide, royalty-free, fully paid-up, transferable, and sublicensable license to use, reproduce, modify, create derivative works from, and otherwise process Your Data for the purposes of (i) providing, maintaining, and improving the ynlinix&apos;s Services, (ii) developing new products, services, features, and technologies, (iii) training, fine-tuning, refining, grounding, evaluating, developing, operating, testing, and enhancing machine learning and artificial intelligence models, and (iv) generating aggregated, anonymized, or de-identified datasets and insights. Such aggregated, anonymized, or de-identified data and any models, outputs, or derivatives developed therefrom may be used by ynlinix&apos;s for any purpose, including making such data and derivatives available to third parties. ynlinix&apos;s respects your right to ownership of Your Data. Unless specifically permitted, your use of the ynlinix&apos;s Services does not grant ynlinix&apos;s the license to use, reproduce, adapt, modify, publish or distribute Your Data created by you or stored in your Account for ynlinix&apos;s commercial marketing purposes in a manner that specifically identifies you. You expressly grant ynlinix&apos;s the right to use and analyze aggregate system activity data associated with use of the ynlinix&apos;s Services by you and your Users for the purposes of optimizing, improving or enhancing the way the ynlinix&apos;s Services operate, and to create new features and functionality in connection with the ynlinix&apos;s Services in the sole discretion of ynlinix&apos;s. Subject to Section 12.3(e), information obtained from a Third-Party Service connected to your Account, including through a Connected Account or a Third-Party Sign-In Service, will be used to provide the features you use and as permitted by the applicable Third-Party Terms.
        </p>
        <p>
          <strong className="font-semibold text-[#FAF9F5]">b.</strong> You are solely responsible for your own Your Data and the consequences of posting or publishing them on or through the ynlinix&apos;s Service. In connection with Your Data, you affirm, represent, and warrant that: (i) you either own Your Data or have the necessary licenses, rights, consents, and permissions to use and authorize ynlinix&apos;s to display or otherwise use Your Data under all patent, trademark, copyright, trade secrets, or other proprietary rights in and to Your Data in a manner consistent with the intended features of the ynlinix&apos;s Services and these Terms, and to grant the rights and license set forth in Section 12.3(a), and (ii) Your Data, ynlinix&apos;s or any ynlinix&apos;s Licensee&apos;s use of Your Data pursuant to these Terms, and ynlinix&apos;s or any ynlinix&apos;s Licensee&apos;s exercise of the license rights set forth in Section 12.3(a), do not and will not: (a) infringe, violate, or misappropriate any third-party right, including any copyright, trademark, patent, trade secret, moral right, privacy right, right of publicity, or any other intellectual property or proprietary right; (b) violate any applicable law or regulation anywhere in the world; or (c) require obtaining a license from or paying any fees and/or royalties by ynlinix&apos;s to any third party for the performance of any ynlinix&apos;s Services you have chosen to be performed by ynlinix&apos;s or for the exercise of any rights granted in these Terms, unless you and ynlinix&apos;s otherwise agree.
        </p>
        <p>
          <strong className="font-semibold text-[#FAF9F5]">c.</strong> You acknowledge and agree that, as between you and ynlinix&apos;s, any data, content, inputs, prompts, outputs, results, or other materials submitted to, generated by, or processed through the ynlinix&apos;s Services, including usage data, metadata or similar (collectively, “Service Data”) may be used by ynlinix&apos;s and its affiliates, licensees, successors, and assigns to provide, improve, develop, and train the ynlinix&apos;s Services and related technologies, including artificial intelligence and machine learning models, and to develop and commercialize new products, services, and offerings. ynlinix&apos;s may make available to third parties aggregated, anonymized, de-identified, or derivative data and models developed in connection with the foregoing, without restriction and without compensation to you. In addition, you hereby grant ynlinix&apos;s the right to provide, license, or otherwise make available Your Data and Service Data to third parties for any lawful purpose, including for such third parties&apos; own use, analysis, and product development. You represent and warrant that you have obtained all necessary rights, consents, and permissions to enable ynlinix&apos;s use of Service Data as described in this Section 12.3.
        </p>
        <p>
          <strong className="font-semibold text-[#FAF9F5]">d.</strong> Notwithstanding anything in this Section 12.3 to the contrary, if you enable Privacy Mode, ynlinix&apos;s will not store your inference payloads or use them for training, product improvement or support purposes, except as described in the{" "}
          <button type="button" onClick={() => onSwitchDoc("privacy")} className={inlineLinkClass}>
            Privacy Policy
          </button>
          .
        </p>
        <p>
          <strong className="font-semibold text-[#FAF9F5]">e.</strong> Notwithstanding anything in this Section 12.3 to the contrary, content retrieved from Google APIs (“Google Account Data”) is not Service Data. ynlinix&apos;s will not use Google Account Data, or data derived from it, to create, train, fine-tune, or improve artificial intelligence or machine learning models, except as described in the Google User Data section of the Privacy Policy, and will not sell, license, or otherwise make it available to third parties except as needed to provide the features you use and as described in the Privacy Policy.
        </p>

        <h3 className={h3Class}>12.4 Feedback.</h3>
        <p>
          If you or your Users provide ynlinix&apos;s with any comments, bug reports, feedback, or modifications for the ynlinix&apos;s Services (“Feedback”), ynlinix&apos;s shall have the right to use such Feedback at its discretion, including, but not limited to the incorporation of such suggested changes into the ynlinix&apos;s Services. You or your Users hereby grant ynlinix&apos;s a perpetual, irrevocable, nonexclusive, royalty free license under all rights necessary to incorporate, publish, reproduce, distribute, modify, adapt, prepare derivative works of, publicly display, publicly perform, exploit and use your Feedback for any purpose. ynlinix&apos;s shall have the right to modify or remove any Feedback provided in the public areas of the Web Site if ynlinix&apos;s deems, at its discretion, harmful, offensive, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, invasive of another&apos;s privacy, hateful or otherwise unlawful.
        </p>
      </section>

      <section id="tos-13" className={sectionClass}>
        <h2 className={h2Class}>13. Third-Party Sites, Products and Services</h2>

        <h3 className={h3Class}>13.1 Linked Sites and Community Content.</h3>
        <p>
          The ynlinix&apos;s Services may include links to other websites or services (“Linked Sites”) solely as a convenience to you. Unless otherwise specifically and explicitly indicated, ynlinix&apos;s does not endorse any such Linked Sites or the information, material, products, or services contained on or accessible through Linked Sites. Furthermore, ynlinix&apos;s makes no express or implied warranties with regard to the information, material, products, or services that are contained on or accessible through Linked Sites. ACCESS AND USE OF LINKED SITES, INCLUDING THE INFORMATION, MATERIAL, PRODUCTS, AND SERVICES ON LINKED SITES OR AVAILABLE THROUGH LINKED SITES, IS SOLELY AT YOUR OWN RISK.
        </p>
        <p>
          Any content referred to as community provided is provided by third parties and not developed or maintained by ynlinix&apos;s. By using any community marked code or libraries in your software development, you acknowledge and agree that ynlinix&apos;s is not in any way responsible for the performance or damages caused by such community provided code or library.
        </p>

        <h3 className={h3Class}>13.2 Third-Party Services and Connected Accounts.</h3>
        <p>
          Certain features of the ynlinix&apos;s Services are provided using, or allow you to connect your Account to, Third-Party Services. If you connect a Connected Account, you authorize ynlinix&apos;s and its service providers to access, store and use credentials for, and information from, that Connected Account, to monitor it for events you specify, and to take the actions you direct on it, in each case solely to provide the features you use. You may disconnect a Connected Account at any time in your Account settings or through the Third-Party Service. When you disconnect a Connected Account or your Account is deleted, ynlinix&apos;s deletes the connection and its stored credentials and requests that the Third-Party Service revoke them. ynlinix&apos;s use of data received from Google APIs is governed by the Google User Data section of the Privacy Policy and adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className={`${inlineLinkClass} inline-flex items-center gap-0.5`}
          >
            <span>Google API Services User Data Policy</span>
            <ArrowUpRight className="size-3 shrink-0" />
          </a>
          , including the Limited Use requirements. Your use of any Third-Party Service is subject to the applicable Third-Party Terms, which you agree to comply with. You are responsible for ensuring compliance with Third-Party Terms, the security and provisioning of your Account and Connected Accounts, the configuration and monitoring of any agents you deploy, and the legality of Your Data. ynlinix&apos;s does not control and is not responsible for Third-Party Services, and may modify, suspend or discontinue any feature that depends on a Third-Party Service without notice.
        </p>

        <h3 className={h3Class}>13.3 Plugins.</h3>
        <p>
          ynlinix&apos;s may make available plugins, skills or other extensions for perfelyniX&apos;s Agent or other ynlinix&apos;s Services (“Plugins”), including using the “Plugin Catalog” available at <span className="text-[#FAF9F5]">perfelynix.com/marketplace?kind=plugins</span>. Except for plugins that ynlinix&apos;s explicitly identifies as official, if any, Plugins are developed and maintained by third parties, and any listing by ynlinix&apos;s, including but not limited to in the Plugin Catalog, does not constitute endorsement by, or affiliation with, ynlinix&apos;s. ynlinix&apos;s may accept, reject, modify, suspend or remove any Plugin at any time in its sole discretion. Plugins are installed and used at your own risk and are subject to the license and terms of the applicable developer. ynlinix&apos;s is not responsible for any Plugin or for any loss or damage arising from its installation or use. If you submit a Plugin for listing, you must comply with the Plugin submission guidelines published in the perfelyniX&apos;s Agent repository, and you grant ynlinix&apos;s a non-exclusive, worldwide, royalty-free license to display and distribute the name, description, images, links and other listing materials you submit for the purpose of operating the ynlinix&apos;s Services, including the Plugin Catalog.
        </p>
      </section>

      <section id="tos-14" className={sectionClass}>
        <h2 className={h2Class}>14. Disclaimers; No Warranty</h2>
        <p className={legalCapsClass}>
          UNLESS OTHERWISE EXPRESSLY STATED BY YNLINIX&apos;S, THE YNLINIX&apos;S SERVICES, YNLINIX&apos;S MATERIAL, PLUGINS, AND ANY CONTENT, SERVICES, OR FEATURES MADE AVAILABLE IN CONJUNCTION WITH OR THROUGH THE YNLINIX&apos;S SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE” WITHOUT WARRANTIES OF ANY KIND EITHER EXPRESS OR IMPLIED. TO THE FULLEST EXTENT PERMISSIBLE PURSUANT TO APPLICABLE LAW, YNLINIX&apos;S AND ITS AFFILIATES DISCLAIM ALL WARRANTIES, STATUTORY, EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT OF PROPRIETARY RIGHTS, CORRECTNESS, ACCURACY, AND RELIABILITY.
        </p>
        <p className={legalCapsClass}>
          UNLESS OTHERWISE EXPRESSLY STATED BY YNLINIX&apos;S, YNLINIX&apos;S AND ITS AFFILIATES DO NOT WARRANT THAT THE YNLINIX&apos;S SERVICES, PLUGINS AND ANY CONTENT, YOUR DATA, SERVICES, OR FEATURES MADE AVAILABLE IN CONJUNCTION WITH OR THROUGH THE YNLINIX&apos;S SERVICES WILL BE UNINTERRUPTED OR ERROR-FREE, THAT DEFECTS WILL BE CORRECTED, OR THAT THE YNLINIX&apos;S SERVICES, PLUGINS, AND ANY CONTENT, YOUR DATA, SERVICES, OR FEATURES MADE AVAILABLE IN CONJUNCTION WITH OR THROUGH THE YNLINIX&apos;S SERVICES OR THE SERVER THAT MAKES THEM AVAILABLE ARE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.
        </p>
        <p className={legalCapsClass}>
          UNLESS OTHERWISE EXPRESSLY STATED BY YNLINIX&apos;S, YNLINIX&apos;S AND ITS AFFILIATES DO NOT WARRANT OR MAKE ANY REPRESENTATIONS REGARDING THE USE OR THE RESULTS OF THE USE OF THE PLATFORM, THE YNLINIX&apos;S SERVICES, PLUGINS, YNLINIX&apos;S MATERIAL OR ANY LINKED SITES, IN TERMS OF CORRECTNESS, ACCURACY, RELIABILITY, OR OTHERWISE.
        </p>
        <p className={legalCapsClass}>
          THE LAWS OF CERTAIN COUNTRIES AND STATES DO NOT ALLOW LIMITATIONS ON IMPLIED WARRANTIES OR THE EXCLUSION OR LIMITATION OF CERTAIN DAMAGES. IF THESE LAWS APPLY TO YOU, SOME OR ALL OF THE ABOVE DISCLAIMERS, EXCLUSIONS, OR LIMITATIONS MAY NOT APPLY TO YOU, AND YOU MIGHT HAVE ADDITIONAL RIGHTS.
        </p>
      </section>

      <section id="tos-15" className={sectionClass}>
        <h2 className={h2Class}>15. Indemnification</h2>
        <p>
          You agree to defend, indemnify and hold harmless ynlinix&apos;s and its affiliates, and their respective directors, officers, employees and agents, from any claims, losses, damages, liabilities, including attorney&apos;s fees, arising out of your use or misuse of the ynlinix&apos;s Services, any Third-Party Service or Connected Account used with your Account, ynlinix&apos;s Materials, representations made to ynlinix&apos;s, its affiliates and/or third parties, violation of these Terms, violation of the rights of any other person or entity, or any breach of the foregoing representations, warranties, and covenants. ynlinix&apos;s reserves the right, at its own expense, to assume the exclusive defense and control of any matter for which you are required to indemnify ynlinix&apos;s, and you agree to cooperate with such defense of these claims.
        </p>
      </section>

      <section id="tos-16" className={sectionClass}>
        <h2 className={h2Class}>16. Limitation of Liability</h2>

        <h3 className={h3Class}>16.1 No Liability.</h3>
        <p>ynlinix&apos;s shall not be liable to you or your Users for any consequences resulting from:</p>
        <ul className={listClass}>
          <li>
            any modifications in these Terms, calculation and rates of Fees, the ynlinix&apos;s Services, ynlinix&apos;s Material, or any part or element thereof (including but not limited to Account), including any error, permanent or temporary interruption, discontinuance, suspension or other type of unavailability of the ynlinix&apos;s Services or ynlinix&apos;s Material;
          </li>
          <li>deletion of, corruption of, or failure to store any Your Data;</li>
          <li>use of Your Data by you or your Users;</li>
          <li>upgrading or downgrading the current Plan;</li>
          <li>
            any disclosure, loss or unauthorized use of the login credentials of you or your Users due to your failure to keep them confidential;
          </li>
          <li>
            your use of the Account or the ynlinix&apos;s Services by means of browsers other than those accepted or supported by ynlinix&apos;s;
          </li>
          <li>
            the application of any remedies against you or your Users by ynlinix&apos;s, for example if you or your Users have committed a crime or conducted a breach of applicable law or Third-Party Terms by using the ynlinix&apos;s Services or any part or element thereof;
          </li>
          <li>
            the differences between technologies and platforms used for access, for example if certain features, functions, parts or elements of the ynlinix&apos;s Services are designed for use on a personal computer or laptop and do not function on a mobile platform or a tablet;
          </li>
          <li>
            ynlinix&apos;s application of the remedies described in these Terms, even if the reasonable grounds or legal basis for the application of these remedies turned out to be unfounded or invalid afterwards; or
          </li>
          <li>
            the acts, omissions, unavailability, limits, suspension or termination of any Third-Party Service, or any change to a Third-Party Service&apos;s terms or functionality.
          </li>
        </ul>
        <p>
          In addition, ynlinix&apos;s and its affiliates shall not be liable to you for any claim by any User, person, Organization or third persons against you arising out of your failure to:
        </p>
        <ul className={listClass}>
          <li>provide ynlinix&apos;s with accurate information about you, your Users or your Account;</li>
          <li>
            notify ynlinix&apos;s of any reasons due to which any of your Users do not have the right to use your Account on behalf of you;
          </li>
          <li>
            provide any products or services which you have agreed to provide to such a person or Organization (whether such failure arises as a result of ynlinix&apos;s negligence, breach of these Terms or otherwise);
          </li>
          <li>ensure the lawfulness of Your Data;</li>
          <li>obtain the necessary rights to use Your Data; or</li>
          <li>abide by any Third-Party Terms or by any of the restrictions described in these Terms.</li>
        </ul>

        <h3 className={h3Class}>16.2 Limitation of Liability.</h3>
        <p className={legalCapsClass}>
          IN NO EVENT SHALL THE AGGREGATE LIABILITY OF YNLINIX&apos;S AND ITS AFFILIATES ARISING OUT OF OR RELATED TO THESE TERMS EXCEED THE TOTAL AMOUNT PAID BY YOU HEREUNDER FOR THE YNLINIX&apos;S SERVICES GIVING RISE TO THE LIABILITY IN THE SIX MONTHS PRECEDING THE FIRST INCIDENT OUT OF WHICH THE LIABILITY AROSE. THE FOREGOING LIMITATION WILL APPLY WHETHER AN ACTION IS IN CONTRACT OR TORT AND REGARDLESS OF THE THEORY OF LIABILITY, BUT WILL NOT LIMIT YOUR PAYMENT OBLIGATIONS UNDER THE “PAYMENT” SECTION ABOVE.
        </p>

        <h3 className={h3Class}>16.3 Exclusion of Consequential and Related Damages.</h3>
        <p className={legalCapsClass}>
          IN NO EVENT WILL EITHER PARTY OR ITS AFFILIATES HAVE ANY LIABILITY ARISING OUT OF OR RELATED TO THESE TERMS FOR ANY LOST PROFITS, REVENUES, GOODWILL, OR INDIRECT, SPECIAL, INCIDENTAL, CONSEQUENTIAL, COVER, BUSINESS INTERRUPTION OR PUNITIVE DAMAGES, WHETHER AN ACTION IS IN CONTRACT OR TORT AND REGARDLESS OF THE THEORY OF LIABILITY, EVEN IF A PARTY OR ITS AFFILIATES HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES OR IF A PARTY&apos;S OR ITS AFFILIATES&apos; REMEDY OTHERWISE FAILS OF ITS ESSENTIAL PURPOSE. THE FOREGOING DISCLAIMER WILL NOT APPLY TO THE EXTENT PROHIBITED BY LAW.
        </p>
      </section>

      <section id="tos-17" className={sectionClass}>
        <h2 className={h2Class}>17. Termination of These Terms</h2>

        <h3 className={h3Class}>17.1 For Convenience.</h3>
        <p>
          These Terms may be terminated for convenience upon written notice to the other party as indicated in the “Notices” Section below:
        </p>
        <ul className={listClass}>
          <li>by you any time by clicking the cancellation link on the Web Site, when logged in to the Account;</li>
          <li>by ynlinix&apos;s upon decision to end provision of the ynlinix&apos;s Services and close the Platform; or</li>
          <li>
            immediately by either party, if proceedings are initiated for the other party&apos;s liquidation or insolvency or a negotiated settlement with the other party&apos;s creditors is concluded or an assignment is made on behalf of the other party for the benefit of creditors.
          </li>
        </ul>

        <h3 className={h3Class}>17.2 For Default.</h3>
        <p>
          These Terms may be terminated for default upon written notice to the other party as indicated in the “Notices” Section below:
        </p>
        <ul className={listClass}>
          <li>
            by either party in case of breach of these Terms by the other party, if the breach has not been cured within 30 days of receipt of a notice from the non-breaching party; or
          </li>
          <li>
            immediately by either party if the other party breaches its obligations, as applicable under Sections 12 [Intellectual Property Rights] and 15 [Indemnification] of these Terms.
          </li>
        </ul>

        <h3 className={h3Class}>17.3 Effect of Termination.</h3>
        <p>Upon termination of these Terms,</p>
        <ul className={listClass}>
          <li>
            ynlinix&apos;s shall deactivate and permanently delete the Account, within six months of the effective date of termination of these Terms. If you have specifically requested for an earlier deletion of the Account, ynlinix&apos;s shall fulfill such request within 1 month of its receipt of such request. Google Connected Accounts are disconnected and their credentials are revoked as described in the Privacy Policy.
          </li>
          <li>
            You must:
            <ul className="list-[circle] pl-5 mt-2 space-y-1.5">
              <li>stop using and prevent the further usage of the ynlinix&apos;s Services, including, without limitation, the Platform;</li>
              <li>pay any amounts owed to ynlinix&apos;s under these Terms; and</li>
              <li>discharge any liability incurred by you under these Terms prior to their termination; and</li>
            </ul>
          </li>
          <li>
            The following provisions shall survive the termination of these Terms: Sections 1, 7.4, 10, 11, 12, 13, 14, 15, 16, 18 and 19.
          </li>
        </ul>

        <h3 className={h3Class}>17.4 Remedies.</h3>
        <p>
          If ynlinix&apos;s terminates these Terms as a result of an uncured breach by you or your Users, ynlinix&apos;s is entitled to use the same or similar remedies against any other persons who use the ynlinix&apos;s Services in conflict with these Terms. Notwithstanding the foregoing, ynlinix&apos;s may also apply any other remedies available to it under the applicable law. Upon application of any remedies, you or your Users may lose access or suffer a loss of certain features, functions, parts or elements of the ynlinix&apos;s Services.
        </p>
        <p>
          If ynlinix&apos;s has reasonable grounds to believe that your or your Users&apos; use of the ynlinix&apos;s Services, including the Account, may harm any third persons, ynlinix&apos;s has the right to take adequate measures under its control to prevent, stop and eliminate the harm, where possible, in order to protect those third persons.
        </p>
      </section>

      <section id="tos-18" className={sectionClass}>
        <h2 className={h2Class}>18. Who You Are Contracting With</h2>

        <h3 className={h3Class}>18.1 General.</h3>
        <p>You are contracting with ynlinix&apos;s, a Delaware corporation.</p>

        <h3 className={h3Class}>18.2 Governing Law and Jurisdiction.</h3>
        <p>
          Any dispute arising from or relating to the subject matter of these Terms of Service shall be finally settled by arbitration in Cupertino, California, using the English language in accordance with the Arbitration Rules and Procedures of JAMS then in effect, by one commercial arbitrator with substantial experience in resolving intellectual property and commercial contract disputes, who shall be selected from the appropriate list of JAMS arbitrators in accordance with the Arbitration Rules and Procedures of JAMS. The prevailing party in the arbitration shall be entitled to receive reimbursement of its reasonable expenses (including reasonable attorneys&apos; fees, expert witness fees and all other expenses) incurred in connection therewith. Judgment upon the award so rendered may be entered in a court having jurisdiction or application may be made to such court for judicial acceptance of any award and an order of enforcement, as the case may be. Notwithstanding the foregoing, each party shall have the right to institute an action in a court of proper jurisdiction for injunctive or other equitable relief pending a final decision by the arbitrator. These Terms of Service shall be governed by and construed in accordance with the laws of the State of California, without reference to any conflict of law principles. For all purposes of these Terms of Service, the parties consent to exclusive jurisdiction and venue in the United States Federal Courts located in San Francisco, California. Use of the Services is not authorized in any jurisdiction that does not give effect to all provisions of these Terms of Service, including without limitation, this section.
        </p>
        <p>
          If any part of this provision is ruled to be unenforceable, then the balance of this provision shall remain in full effect and construed and enforced as if the portion ruled unenforceable were not contained herein.
        </p>
        <p>
          Use of the ynlinix&apos;s Services is not authorized in any jurisdiction that does not give effect to all provisions of these Terms of Service, including without limitation, this section.
        </p>
        <p>
          Notwithstanding the foregoing, you and ynlinix&apos;s agree that nothing herein shall be deemed to waive, preclude, or otherwise limit either party&apos;s right to (i) pursue enforcement actions through applicable federal, state, or local agencies where such actions are available, (ii) seek injunctive relief in a court of law, or (iii) to file suit in a court of law to address intellectual property infringement claims.
        </p>
      </section>

      <section id="tos-19" className={sectionClass}>
        <h2 className={h2Class}>19. General Provisions</h2>

        <h3 className={h3Class}>19.1 Relationship of the Parties.</h3>
        <p>
          The parties will act solely as independent contractors. These Terms shall not be construed as creating an agency, partnership, joint venture, fiduciary duty, or any other form of legal association between you and ynlinix&apos;s, and you shall not represent to the contrary, whether expressly, by implication, appearance or otherwise. These Terms are not for the benefit of any third parties.
        </p>

        <h3 className={h3Class}>19.2 Severability.</h3>
        <p>
          If any term, condition or provision of these Terms is held to be invalid, unenforceable or illegal in whole or in part for any reason, that provision shall be enforced to the maximum extent permissible so as to effect the intent of the parties. The validity and enforceability of the remaining terms, conditions or provisions, or portions of them, shall not be affected.
        </p>

        <h3 className={h3Class}>19.3 Entire Agreement.</h3>
        <p>
          These Terms are the entire agreement between you and ynlinix&apos;s regarding your use of the ynlinix&apos;s Services and supersedes all prior and contemporaneous agreements, proposals or representations, written or oral, concerning its subject matter. Except as otherwise provided herein, no modification, amendment, or waiver of any provision of these Terms will be effective unless in writing and signed by the party against whom the modification, amendment or waiver is to be asserted.
        </p>

        <h3 className={h3Class}>19.4 Assignment.</h3>
        <p>
          You may not, directly or indirectly, in whole or in part, by operation of law or otherwise, assign or transfer these Terms or delegate any of your rights and/or obligations under these Terms without ynlinix&apos;s prior written consent. Any attempted assignment, transfer or delegation without such prior written consent will be void and unenforceable. Notwithstanding the foregoing, you, or your permitted successive assignees or transferees, may assign or transfer these Terms or delegate any rights or obligations hereunder without consent: (1) to any entity controlled by, or under common control with you, or its permitted successive assignees or transferees; or (2) in connection with a merger, reorganization, transfer, sale of assets or product lines, or change of control or ownership of you, or your permitted successive assignees or transferees.
        </p>

        <h3 className={h3Class}>19.5 No Waiver.</h3>
        <p>
          Failure of either Party to exercise or enforce any provision of or any of its rights under these Terms shall not be deemed a waiver of future enforcement of that or any other provision or right.
        </p>

        <h3 className={h3Class}>19.6 Export Compliance.</h3>
        <p>
          The ynlinix&apos;s Services and related technology may be subject to U.S. export control laws and regulations, including the Export Administration Regulations, and sanctions regulations maintained by the U.S. Department of the Treasury&apos;s Office of Foreign Assets Control. You shall not, directly or indirectly, export, re-export, or release the ynlinix&apos;s Services or any related technology to, or make the ynlinix&apos;s Services or related technology accessible from, any country, jurisdiction, or person to which export, re-export, or release is prohibited by applicable law. You shall comply with all applicable export control and sanctions laws and regulations with respect to the ynlinix&apos;s Services.
        </p>

        <h3 className={h3Class}>19.7 Notices.</h3>
        <p>
          Except as otherwise specified in these Terms, all notices related to these Terms will be in writing and will be effective upon (a) personal delivery, (b) the second business day after mailing, or (c), except for notices of termination or an indemnifiable claim (“Legal Notices”), which shall clearly be identifiable as Legal Notices, the day of sending by email. Billing-related notices to you will be addressed to the relevant billing contact designated by you. All other notices to you will be addressed to the relevant Services system administrator designated by you.
        </p>
      </section>
    </LegalDocumentShell>
  );
}

export function StandaloneLegalPage({
  doc,
  onNavigate,
  isSignedIn = false,
}: {
  doc: LegalDocKind;
  onNavigate: (href: string) => void;
  isSignedIn?: boolean;
}) {
  const handleSwitch = (next: LegalDocKind) => {
    onNavigate(next === "privacy" ? "/privacy" : "/terms");
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#141413] text-[#FAF9F5]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[340px] bg-gradient-to-b from-[#5E2B1A]/35 via-[#1E1E1C]/20 to-transparent"
      />

      <header className="sticky top-0 z-40 h-16 border-b border-[#E5E2D9]/10 bg-[#141413]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2.5 text-[#FAF9F5] hover:text-[#E39476] transition-colors cursor-pointer whitespace-nowrap"
            aria-label="Back to perfelyniX's home"
          >
            <FlippedWingMark className="h-6 text-[#FAF9F5]" />
            <span className="font-[family-name:var(--font-heading)] text-[19px] font-light tracking-[0.02em]">
              ynlinix&apos;s
            </span>
          </button>

          <nav aria-label="Legal navigation" className="hidden sm:flex items-center gap-6 text-[13px]">
            <button
              type="button"
              onClick={() => handleSwitch("privacy")}
              className={`py-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                doc === "privacy"
                  ? "border-[#E39476] text-[#FAF9F5] font-medium"
                  : "border-transparent text-[#B8B5AB]/65 hover:text-[#FAF9F5]"
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => handleSwitch("terms")}
              className={`py-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                doc === "terms"
                  ? "border-[#E39476] text-[#FAF9F5] font-medium"
                  : "border-transparent text-[#B8B5AB]/65 hover:text-[#FAF9F5]"
              }`}
            >
              Terms of Service
            </button>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate("/portal")}
            className="rounded-[3px] bg-[#C15F3C] hover:bg-[#D97757] px-4 py-2 text-xs font-medium text-[#FAF9F5] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isSignedIn ? "Open Portal" : "Sign in"}
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 mx-auto w-full max-w-[1120px] px-5 sm:px-8 pt-10 sm:pt-14 pb-28 md:pb-20">
        {doc === "privacy" ? (
          <PrivacyPolicyContent
            onSwitchDoc={handleSwitch}
            onOpenPolicies={() => onNavigate("/portal")}
          />
        ) : (
          <TermsOfServiceContent onSwitchDoc={handleSwitch} />
        )}
      </main>

      <footer className="relative z-10 border-t border-[#E5E2D9]/10 pb-24 md:pb-8 pt-7">
        <div className="mx-auto flex max-w-[1120px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-5 sm:px-8 text-xs text-[#B8B5AB]/60">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© 2026 ynlinix&apos;s · perfelyniX&apos;s</span>
            <span aria-hidden="true">·</span>
            <a href="mailto:privacy@ynlinix.com" className="hover:text-[#E39476] transition-colors">
              privacy@ynlinix.com
            </a>
            <span aria-hidden="true">·</span>
            <a href="mailto:support@ynlinix.com" className="hover:text-[#E39476] transition-colors">
              support@ynlinix.com
            </a>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-1.5 text-[#E4E1D7]/78 hover:text-[#E39476] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to home</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
