import * as React from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { auth } from "./lib/firebase";
import { ErrorBoundary } from "./components/hermes/ErrorBoundary";
import { ToastProvider, useToast } from "./components/hermes/EditorialToast";
import {
  MobileBottomNav,
  SiteHeader,
  ThemeCornerToggle,
  type HeaderUserSummary,
} from "./components/hermes/SiteHeader";
import { SiteFooter } from "./components/hermes/SiteFooter";
import { FaqAccordion } from "./components/hermes/FaqAccordion";
import { ViewportFrame } from "./components/hermes/ViewportFrame";
import { HermesButton } from "./components/hermes/HermesButton";
import { HeroLineReveal, ScrollReveal } from "./components/hermes/ScrollReveal";
import { FeaturePlateGrid } from "./components/hermes/FeaturePlateGrid";
import { SurfacesShowcase } from "./components/hermes/SurfacesShowcase";
import { PerfelynixAppShowcase } from "./components/hermes/PerfelynixAppShowcase";
import { useScrollMotion } from "./components/hermes/useScrollMotion";
import { AuthPortal } from "./components/workspace/AuthPortal";
import { WorkspaceApp } from "./components/workspace/WorkspaceApp";
import { WorkspaceLoader } from "./components/workspace/WorkspaceLoader";
import { StandaloneLegalPage } from "./components/workspace/LegalDocuments";
import {
  ART_ARCHIVE_ROTUNDA,
  ART_ASTROLABE,
  ART_CONSERVATORY,
  ART_ORBITAL_VAULT,
  ART_SWITCHBOARD,
  MAJAPAHIT_FOOTER_TEMPLE,
  MAJAPAHIT_HERO_STAGE,
} from "./components/hermes/majapahit-assets";
import {
  ArrowDownPixelIcon,
  ArrowRightPixelIcon,
  CheckPixelIcon,
  CloudPixelIcon,
  ComparePixelIcon,
  GlobePixelIcon,
  PhonePixelIcon,
  SuryaEmblemIcon,
} from "./components/hermes/pixel-icons";
import {
  BUSINESS_FAQS,
  BUSINESS_FEATURES,
  CLOUD_FAQS,
  CLOUD_FEATURES,
  CLOUD_LOCATIONS,
  COMPARE_FAQS,
  COMPARE_MATRIX,
  HOME_FAQS,
  HOME_FEATURES,
} from "./components/hermes/site-data";

type RoutePath =
  | "/"
  | "/business"
  | "/cloud"
  | "/compare"
  | "/auth"
  | "/app"
  | "/app/chat"
  | "/privacy"
  | "/terms";
type CompareFilter = "all" | "open-source" | "self-host" | "chat";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const COMPARE_HIGHLIGHTS = [
  {
    num: "01",
    title: "perfelyniX's Cloud runs it with your laptop closed",
    body: "Deploy an always-on perfelyniX's Cloud agent directly from ynlinix's Portal. It opens in a browser tab with the Desktop interface and runs scheduled jobs 24/7.",
  },
  {
    num: "02",
    title: "A team of bots you can watch at work",
    body: "Bot Mode gives each bot its own role, model and memory, and bots share Group Chats. On a Linux server, Bot Screen lets you watch a bot work and take over.",
  },
  {
    num: "03",
    title: "Open source, and it uses the model you pick",
    body: "perfelyniX's is free and MIT-licensed. Use frontier models on launch day through one login, or any OpenAI-compatible API or local model.",
  },
  {
    num: "04",
    title: "Bring your setup over, then add plugins",
    body: "perfelyniX migrate previews and imports an OpenClaw, Claude Code, Codex CLI, Cursor, Grok Bot or OpenBot setup with over 1,000 plugins.",
  },
];

const PORTAL_CAPABILITIES = [
  {
    num: "01",
    title: "Unified Model Gateway",
    body: "Route across frontier cloud providers or your own endpoints with scoped workspace API keys and strict policy guardrails.",
  },
  {
    num: "02",
    title: "Zero-Retention Privacy Policies",
    body: "Enforce no-training and zero-data-retention model filtering workspace-wide with instant live eligibility inspection.",
  },
  {
    num: "03",
    title: "24/7 Cloud Containers",
    body: "Launch isolated agent instances across 14 edge regions with persistent Lontar memory, files, and pause/resume controls.",
  },
  {
    num: "04",
    title: "MCP Tool Connectors",
    body: "Toggle verified MCP connectors and chat bridges for GitHub, Linear, Discord, Slack, Telegram, and Gmail in one click.",
  },
];

const CLOUD_SPEC_ROWS = [
  {
    label: "Runtime tier",
    compact: "Starter",
    standard: "Balanced",
    dedicated: "Dedicated",
  },
  {
    label: "Memory allocation",
    compact: "1 GB RAM",
    standard: "4 GB RAM",
    dedicated: "8 GB RAM",
  },
  {
    label: "Persistent storage",
    compact: "10 GB disk",
    standard: "25 GB disk",
    dedicated: "100 GB disk",
  },
  {
    label: "Hosted capabilities",
    compact: "Web, chat bridges & Lontar",
    standard: "Web search, speech & browser",
    dedicated: "Full subagent swarm & MCP",
  },
  {
    label: "Isolation",
    compact: "Hardened Linux sandbox",
    standard: "Hardened Linux sandbox",
    dedicated: "Dedicated edge container",
  },
];

function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/business") return "/business";
  if (clean === "/cloud") return "/cloud";
  if (clean === "/compare") return "/compare";
  if (clean === "/auth" || clean === "/login" || clean === "/signin") return "/auth";
  if (clean === "/app/chat" || clean === "/studio") return "/app/chat";
  if (clean === "/privacy" || clean === "/portal/privacy" || clean === "/privacy-policy") {
    return "/privacy";
  }
  if (
    clean === "/terms" ||
    clean === "/portal/terms" ||
    clean === "/terms-of-service" ||
    clean === "/tos"
  ) {
    return "/terms";
  }
  if (clean === "/app" || clean === "/workspace" || clean === "/portal") return "/app";
  return "/";
}

function scrollToTarget(hash: string | undefined) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  const scrollNow = () => {
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };
  window.requestAnimationFrame(() => {
    window.setTimeout(scrollNow, 60);
  });
}

function HomeView({
  onNavigate,
  user,
}: {
  onNavigate: (href: string) => void;
  user: HeaderUserSummary | null;
}) {
  return (
    <div data-marketing-page="" className="min-h-screen flex flex-col">
      <div className="relative z-20 flex-1 bg-[var(--hermes-paper)]">
        {/* 1. HEADER + HERO STAGE */}
        <div
          data-hero-stage=""
          className="relative bg-[var(--hermes-primary)] text-[var(--hw-fg)]"
        >
          <section className="landing-stage" aria-label="perfelyniX's Agent">
            <figure className="landing-stage-art pointer-events-none select-none" aria-hidden="true">
              <img
                src={MAJAPAHIT_HERO_STAGE}
                alt=""
                draggable={false}
                className="hw-hero-parallax pointer-events-none select-none"
                style={{ ["--hw-hero-lag" as string]: 0.34 }}
              />
            </figure>

            <SiteHeader
              ctaLabel="Launch perfelyniX's"
              ctaHref="/app"
              activeRoute="/"
              user={user}
              onNavigate={onNavigate}
            />

            <div className="hw-container flex flex-col items-center text-center pt-[clamp(28px,4.8vw,68px)]">
              <div
                className="hw-hero-parallax hw-hero-fade flex flex-col items-center"
                style={{ ["--hw-hero-lag" as string]: 0.16 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="mb-4 inline-flex items-center gap-2 hw-mono text-[11px] font-medium text-[#FAE6DC]"
                >
                  <SuryaEmblemIcon className="size-3.5" />
                  <span>by ynlinix&apos;s · Surya Majapahit Edition</span>
                </motion.div>

                <h1 className="landing-stage-title">
                  <HeroLineReveal delay={0.04}>The Agent That</HeroLineReveal>
                  <HeroLineReveal delay={0.14}>Grows With You</HeroLineReveal>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.56, delay: 0.24, ease: EASE_OUT }}
                  className="mt-7 max-w-[470px] text-[15.5px] sm:text-[17px] font-medium leading-[1.55] text-[#FAF9F5]/90"
                >
                  A self-improving agent for every team member, built to deliver lasting memory and automation across every tool you use.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.56, delay: 0.32, ease: EASE_OUT }}
                  className="mt-8 flex flex-col items-center gap-3.5"
                >
                  <HermesButton
                    variant="secondary"
                    onClick={() => onNavigate("/app")}
                    className="rounded-md px-6 py-3 text-[15px] font-bold"
                  >
                    <span>{user ? "Open Workspace" : "Launch perfelyniX's"}</span>
                    <ArrowRightPixelIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </HermesButton>
                  <a
                    href="#downloads"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/#downloads");
                    }}
                    className="inline-flex items-center gap-2 text-[14.5px] font-medium text-[#FAF9F5]/88 hover:text-[#E39476] transition-colors"
                  >
                    <span>Install perfelyniX&apos;s Desktop</span>
                    <ArrowDownPixelIcon className="size-4 animate-arrow-nudge" />
                  </a>
                </motion.div>
              </div>

              {/* Interactive live perfelyniX's workspace UI */}
              <motion.div
                data-hero-app=""
                initial={{ opacity: 0, y: 38, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.78, delay: 0.36, ease: EASE_OUT }}
                className="landing-stage-app hw-app-depth"
              >
                <div className="hw-app-frame">
                  <PerfelynixAppShowcase chrome="browser" onOpenApp={() => onNavigate("/app")} />
                </div>
              </motion.div>
            </div>
          </section>
        </div>

        {/* 2. FEATURES 3-COLUMN MAJAPAHIT HALFTONE PARALLAX GRID */}
        <section id="features" aria-label="Features" className="landing-features">
          <div className="hw-container">
            <ScrollReveal>
              <div className="flex w-full items-start gap-3">
                <h2
                  className="hw-display-heading"
                  style={{ fontSize: "clamp(3rem, 5.5vw, 5rem)" }}
                >
                  Features
                </h2>
                <span className="mt-1.5 text-[#B85635] dark:text-[#E6A084]">
                  <SuryaEmblemIcon className="size-6" />
                </span>
              </div>
            </ScrollReveal>

            <FeaturePlateGrid items={HOME_FEATURES} />
          </div>
        </section>

        {/* 3. PORTAL ARCHITECTURE & CAPABILITIES SECTION */}
        <section id="portal" aria-label="ynlinix's Portal capabilities" className="landing-portal">
          <div className="hw-container flex flex-col gap-6">
            <ScrollReveal className="space-y-4">
              <div className="flex items-start gap-3">
                <h2
                  className="hw-display-heading"
                  style={{ fontSize: "clamp(3rem, 5.5vw, 5rem)" }}
                >
                  Open Architecture
                </h2>
                <span className="mt-1.5 text-[#B85635] dark:text-[#E6A084]">
                  <GlobePixelIcon className="size-6" />
                </span>
              </div>

              <p className="max-w-2xl text-[16px] leading-[1.55] opacity-85">
                Every workspace includes open access to ynlinix&apos;s Portal — configure API keys, strict privacy policies, MCP tool connectors, and always-on Cloud instances in one place.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="landing-portal-art pointer-events-none select-none my-2">
              <figure className="hw-teams-plate hw-vignette h-[260px] sm:h-[360px] pointer-events-none select-none">
                <div className="hw-noise absolute inset-0 pointer-events-none select-none">
                  <img
                    src={ART_ASTROLABE}
                    alt="Celestial observatory armillary engraving"
                    loading="lazy"
                    draggable={false}
                    className="hw-parallax pointer-events-none select-none absolute inset-0 size-full object-cover object-center scale-[1.06]"
                  />
                </div>
              </figure>
            </ScrollReveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PORTAL_CAPABILITIES.map((cap, idx) => (
                <ScrollReveal key={cap.num} delay={idx * 0.05} className="h-full">
                  <div className="h-full rounded-md border border-[#B85635]/20 dark:border-white/15 bg-[var(--hermes-paper)] p-5 space-y-2.5">
                    <div className="hw-mono text-[10.5px] font-semibold text-[#B85635] dark:text-[#E6A084] tabular-nums">
                      {cap.num}
                    </div>
                    <h3 className="text-[17px] font-bold leading-snug">{cap.title}</h3>
                    <p className="text-[13.5px] leading-relaxed opacity-80">{cap.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#B85635]/15 dark:border-white/14">
              <p className="text-xs opacity-75">
                Need multi-team orchestration or dedicated cluster isolation? Explore{" "}
                <button
                  type="button"
                  onClick={() => onNavigate("/business")}
                  className="underline font-medium hover:text-[#B85635] dark:hover:text-[#E6A084] cursor-pointer"
                >
                  perfelyniX&apos;s for Business
                </button>{" "}
                or{" "}
                <button
                  type="button"
                  onClick={() => onNavigate("/compare")}
                  className="underline font-medium hover:text-[#B85635] dark:hover:text-[#E6A084] cursor-pointer"
                >
                  compare against other agents
                </button>
                .
              </p>

              <HermesButton
                variant="primary"
                mono
                onClick={() => onNavigate("/portal")}
                className="rounded-md px-4 py-2.5 text-[11px] font-semibold"
              >
                <span>Open ynlinix&apos;s Portal</span>
                <ArrowRightPixelIcon className="size-3.5" />
              </HermesButton>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE SURFACES (WEB, DESKTOP, CLI) */}
        <SurfacesShowcase onNavigate={onNavigate} />

        {/* 5. FAQs */}
        <FaqAccordion items={HOME_FAQS} onViewDocs={() => onNavigate("/#install")} />
      </div>

      {/* 6. ATMOSPHERIC TROWULAN TEMPLE FOOTER */}
      <SiteFooter artImage={MAJAPAHIT_FOOTER_TEMPLE} onNavigate={onNavigate} />
    </div>
  );
}

function BusinessView({
  onNavigate,
  user,
}: {
  onNavigate: (href: string) => void;
  user: HeaderUserSummary | null;
}) {
  const { notify } = useToast();
  const [workEmail, setWorkEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workEmail.trim() || !workEmail.includes("@")) return;
    setSubmitted(true);
    notify({
      tone: "success",
      title: "Enterprise inquiry received",
      description: `ynlinix's team will follow up at ${workEmail.trim()}.`,
    });
  };

  return (
    <div data-marketing-page="" className="min-h-screen flex flex-col">
      <div className="relative z-20 flex-1 bg-[var(--hermes-paper)]">
        <div
          data-hero-stage=""
          className="relative overflow-clip bg-[var(--hermes-primary)] text-[var(--hw-fg)]"
        >
          <img
            src={ART_CONSERVATORY}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="hw-hero-parallax pointer-events-none select-none absolute top-1/2 left-[58%] h-full w-auto max-w-none -translate-x-1/2 -translate-y-1/2 opacity-44 mix-blend-screen md:h-auto md:w-[1380px]"
            style={{ ["--hw-hero-lag" as string]: 0.34 }}
          />
          <div
            aria-hidden="true"
            className="hw-hero-parallax pointer-events-none absolute top-1/2 right-[-120px] size-[520px] -translate-y-1/2 rounded-full bg-[#D97757] opacity-55 blur-[76px]"
            style={{ ["--hw-hero-lag" as string]: 0.52 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--hermes-primary)]/94 via-[var(--hermes-primary)]/62 to-transparent"
          />

          <SiteHeader
            ctaLabel="Create your team"
            ctaHref="/business#enterprise"
            activeRoute="/business"
            user={user}
            onNavigate={onNavigate}
          />

          <section className="relative z-10 py-18 md:py-32">
            <div
              className="hw-container hw-hero-fade hw-hero-parallax max-w-2xl md:mx-0 md:ml-[max(24px,calc((100%-1080px)/2))] space-y-7"
              style={{ ["--hw-hero-lag" as string]: 0.14 }}
            >
              <div className="inline-flex items-center gap-2 hw-mono text-[11px] text-[#FAE6DC]">
                <SuryaEmblemIcon className="size-3.5" />
                <span>Mandala Enterprise Suite</span>
              </div>
              <h1 className="landing-stage-title">
                <HeroLineReveal delay={0.04}>perfelyniX&apos;s for</HeroLineReveal>
                <HeroLineReveal delay={0.14}>your Business</HeroLineReveal>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.24, ease: EASE_OUT }}
                className="max-w-md text-lg text-[#FAF9F5]/90 leading-relaxed"
              >
                A shared autonomous agent deployment for every team member, pooling discovered skills and observability in one place.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.32, ease: EASE_OUT }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <HermesButton
                  variant="secondary"
                  onClick={() => onNavigate("/business#enterprise")}
                  className="rounded-md px-5 py-3 text-sm font-bold"
                >
                  <span>Create your team</span>
                  <ArrowRightPixelIcon className="size-4" />
                </HermesButton>
                <HermesButton
                  variant="ghost"
                  onClick={() => onNavigate("/business#features")}
                  className="rounded-md px-5 py-3 text-sm font-semibold"
                >
                  <span>Explore features</span>
                  <ArrowDownPixelIcon className="size-4" />
                </HermesButton>
              </motion.div>
            </div>
          </section>
        </div>

        <section id="features" className="landing-features !pt-24">
          <div className="hw-container">
            <ScrollReveal>
              <div className="flex items-start gap-3">
                <h2
                  className="hw-display-heading"
                  style={{ fontSize: "clamp(2.8rem, 5vw, 4.75rem)" }}
                >
                  Built for Teams
                </h2>
                <SuryaEmblemIcon className="mt-1.5 size-6 text-[#B85635] dark:text-[#E6A084]" />
              </div>
            </ScrollReveal>

            <FeaturePlateGrid
              items={BUSINESS_FEATURES}
              plateHeightClass="!h-72"
            />
          </div>
        </section>

        <section id="enterprise" className="bg-[var(--hermes-primary)] text-[var(--hw-fg)] py-24">
          <div className="hw-container grid gap-12 lg:grid-cols-2 items-center">
            <ScrollReveal className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs text-[#FAE6DC] hw-mono">
                <PhonePixelIcon className="size-3.5" />
                <span>Enterprise</span>
              </div>
              <h2
                className="hw-display-heading"
                style={{ fontSize: "clamp(2.6rem, 4.5vw, 4.2rem)" }}
              >
                Enterprise Deployments
              </h2>
              <p className="text-[#FAF9F5]/88 leading-relaxed">
                Everything in Business, plus dedicated capacity, dedicated support with SLAs, SSO, and white-glove onboarding tailored to your security posture.
              </p>
              <p className="text-[#FAF9F5]/78 leading-relaxed">
                For organizations of more than 500 people, we also support on-prem, private cloud, and custom model deployments.
              </p>

              <form onSubmit={handleSubmit} className="pt-2 flex flex-col sm:flex-row gap-3 max-w-md">
                <label htmlFor="enterprise-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="enterprise-email"
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => {
                    setWorkEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="name@company.com"
                  className="flex-1 rounded-md bg-white/12 border border-[#E39476]/35 px-4 py-3 text-sm text-white placeholder:text-white/55 focus:outline-2 focus:outline-[#E39476]"
                />
                <HermesButton type="submit" variant="secondary" className="rounded-md px-5 py-3 text-sm font-bold">
                  <PhonePixelIcon className="size-4" />
                  <span>Contact sales</span>
                </HermesButton>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2 text-sm text-[#6bffb4]"
                  >
                    <CheckPixelIcon className="size-4 shrink-0" />
                    <span>Request queued for {workEmail}. Our enterprise team will reach out shortly.</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="pointer-events-none select-none">
              <figure className="hw-teams-plate hw-vignette !h-[320px] sm:!h-[380px] rounded-md border border-[#E39476]/25 pointer-events-none select-none">
                <div className="hw-noise absolute inset-0 pointer-events-none select-none">
                  <img
                    src={ART_ARCHIVE_ROTUNDA}
                    alt="Classical architectural library archive illustration"
                    loading="lazy"
                    draggable={false}
                    className="hw-parallax pointer-events-none select-none absolute inset-0 size-full object-cover"
                  />
                </div>
              </figure>
            </ScrollReveal>
          </div>
        </section>

        <FaqAccordion items={BUSINESS_FAQS} onViewDocs={() => onNavigate("/#install")} />
      </div>

      <SiteFooter artImage={MAJAPAHIT_FOOTER_TEMPLE} onNavigate={onNavigate} />
    </div>
  );
}

function CloudView({
  onNavigate,
  user,
}: {
  onNavigate: (href: string) => void;
  user: HeaderUserSummary | null;
}) {
  const [selectedRegion, setSelectedRegion] = React.useState(CLOUD_LOCATIONS[10]); // Singapore default

  return (
    <div data-marketing-page="" className="min-h-screen flex flex-col">
      <div className="relative z-20 flex-1 bg-[var(--hermes-paper)]">
        <div
          data-hero-stage=""
          className="relative overflow-clip bg-[var(--hermes-primary)] text-[var(--hw-fg)]"
        >
          {/* Geodesic vault & cloud horizon backdrop */}
          <img
            src={ART_ORBITAL_VAULT}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="hw-hero-parallax pointer-events-none select-none absolute top-[calc(50%-20px)] left-1/2 h-full w-auto max-w-none -translate-x-1/2 -translate-y-1/2 opacity-42 mix-blend-screen md:h-auto md:w-[1380px]"
            style={{ ["--hw-hero-lag" as string]: 0.3 }}
          />
          <img
            src="/sites/hermesagent/hero-cloud-8.webp"
            alt=""
            aria-hidden="true"
            className="hw-hero-parallax animate-cloud-slow pointer-events-none absolute bottom-[-8%] left-[-6%] w-[640px] max-w-none opacity-18 mix-blend-screen grayscale sepia-[.25] max-md:hidden"
            style={{ ["--hw-hero-lag" as string]: 0.55 }}
          />
          <img
            src="/sites/hermesagent/hero-cloud-6.webp"
            alt=""
            aria-hidden="true"
            className="hw-hero-parallax animate-cloud-reverse pointer-events-none absolute top-[-4%] right-[-4%] w-[520px] max-w-none opacity-16 mix-blend-screen grayscale sepia-[.25] max-md:hidden"
            style={{ ["--hw-hero-lag" as string]: 0.78 }}
          />
          <img
            src="/sites/hermesagent/hero-cloud-7.webp"
            alt=""
            aria-hidden="true"
            className="hw-hero-parallax animate-cloud-mid pointer-events-none absolute right-[6%] bottom-[6%] w-[380px] max-w-none opacity-14 mix-blend-screen grayscale sepia-[.25] max-md:hidden"
            style={{ ["--hw-hero-lag" as string]: 0.42 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--hermes-primary)]/48 via-transparent to-[var(--hermes-primary)]/88"
          />

          <SiteHeader
            ctaLabel="Deploy perfelyniX's"
            ctaHref="/app"
            activeRoute="/cloud"
            user={user}
            onNavigate={onNavigate}
          />

          <section className="relative z-10 py-18 md:py-32">
            <div
              className="hw-container hw-hero-fade hw-hero-parallax flex flex-col items-center text-center space-y-7"
              style={{ ["--hw-hero-lag" as string]: 0.16 }}
            >
              <div className="inline-flex items-center gap-2 hw-mono text-[11px] text-[#FAE6DC]">
                <CloudPixelIcon className="size-3.5" />
                <span>Palapa Edge Network</span>
              </div>
              <h1 className="landing-stage-title max-w-4xl">
                <HeroLineReveal delay={0.04}>perfelyniX&apos;s Lives</HeroLineReveal>
                <HeroLineReveal delay={0.14}>In The Cloud</HeroLineReveal>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.24, ease: EASE_OUT }}
                className="max-w-lg text-lg text-[#FAF9F5]/90 leading-relaxed"
              >
                An always-on autonomous agent on its own hardened container. It remembers what it learns and keeps running while your laptop sleeps.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.32, ease: EASE_OUT }}
                className="flex flex-wrap justify-center gap-4 pt-1"
              >
                <HermesButton
                  variant="secondary"
                  onClick={() => onNavigate("/app")}
                  className="rounded-md px-6 py-3 text-sm font-bold"
                >
                  <CloudPixelIcon className="size-4" />
                  <span>Deploy Your Cloud</span>
                </HermesButton>
                <HermesButton
                  variant="ghost"
                  onClick={() => onNavigate("/cloud#features")}
                  className="rounded-md px-5 py-3 text-sm font-semibold"
                >
                  <span>Learn more</span>
                  <ArrowDownPixelIcon className="size-4" />
                </HermesButton>
              </motion.div>
            </div>
          </section>
        </div>

        <section id="features" className="landing-features !pt-24">
          <div className="hw-container">
            <ScrollReveal>
              <div className="flex items-start gap-3">
                <h2
                  className="hw-display-heading"
                  style={{ fontSize: "clamp(2.8rem, 5vw, 4.75rem)" }}
                >
                  Features
                </h2>
                <CloudPixelIcon className="mt-1.5 size-6 text-[#B85635] dark:text-[#E6A084]" />
              </div>
            </ScrollReveal>

            <FeaturePlateGrid items={CLOUD_FEATURES} plateHeightClass="!h-64" />

            {/* Interactive 14-region selector */}
            <ScrollReveal className="mt-20 border-t border-[#B85635]/20 dark:border-white/18 pt-12 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <h3 className="hw-display-heading text-3xl">Global Edge Regions</h3>
                  <p className="text-sm opacity-75 mt-1">
                    Select a preferred deployment location from 14 global availability hubs.
                  </p>
                </div>
                <p className="text-sm font-medium text-[#B85635] dark:text-[#E6A084] tabular-nums">
                  {selectedRegion.city}, {selectedRegion.country} · {selectedRegion.zone}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {CLOUD_LOCATIONS.map((region) => {
                  const active = region.city === selectedRegion.city;
                  return (
                    <button
                      key={region.city}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedRegion(region)}
                      className={`rounded-sm px-3.5 py-2 text-xs font-medium border transition-all duration-150 cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-[#B85635] text-[#FAF9F5] border-[#B85635]"
                          : "border-[#B85635]/25 dark:border-white/22 hover:border-[#B85635] dark:hover:border-[#E6A084]"
                      }`}
                    >
                      {region.city}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="portal" className="landing-portal">
          <div className="hw-container space-y-6">
            <ScrollReveal className="flex items-start gap-3">
              <h2
                className="hw-display-heading"
                style={{ fontSize: "clamp(2.6rem, 5vw, 4.4rem)" }}
              >
                Cloud Architecture
              </h2>
              <SuryaEmblemIcon className="mt-1.5 size-6 text-[#B85635] dark:text-[#E6A084]" />
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="pointer-events-none select-none">
              <figure className="hw-teams-plate hw-vignette !h-[260px] sm:!h-[340px] pointer-events-none select-none">
                <div className="hw-noise absolute inset-0 pointer-events-none select-none">
                  <img
                    src={ART_SWITCHBOARD}
                    alt="Precision telemetry and relay switchboard engraving"
                    loading="lazy"
                    draggable={false}
                    className="hw-parallax pointer-events-none select-none absolute inset-0 size-full object-cover scale-[1.06]"
                  />
                </div>
              </figure>
            </ScrollReveal>

            <div className="mj-scroll overflow-x-auto border-y border-[#B85635]/20 dark:border-white/18">
              <table className="w-full border-collapse text-left text-sm min-w-[640px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#B85635]/20 dark:border-white/18">
                    <th className="py-3.5 pr-4 hw-mono text-[11px] font-semibold">Container profile</th>
                    <th className="py-3.5 px-4 font-bold">Compact</th>
                    <th className="py-3.5 px-4 font-bold text-[#B85635] dark:text-[#E6A084]">Standard</th>
                    <th className="py-3.5 pl-4 font-bold">Dedicated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B85635]/12 dark:divide-white/12">
                  {CLOUD_SPEC_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-[#B85635]/[0.03] dark:hover:bg-white/[0.03]">
                      <td className="py-3.5 pr-4 font-medium opacity-80">{row.label}</td>
                      <td className="py-3.5 px-4">{row.compact}</td>
                      <td className="py-3.5 px-4 font-semibold">{row.standard}</td>
                      <td className="py-3.5 pl-4">{row.dedicated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FaqAccordion items={CLOUD_FAQS} onViewDocs={() => onNavigate("/#install")} />
      </div>

      <SiteFooter artImage={MAJAPAHIT_FOOTER_TEMPLE} onNavigate={onNavigate} />
    </div>
  );
}

function CompareView({
  onNavigate,
  user,
}: {
  onNavigate: (href: string) => void;
  user: HeaderUserSummary | null;
}) {
  const [filter, setFilter] = React.useState<CompareFilter>("all");

  const rows = React.useMemo(() => {
    if (filter === "open-source") return COMPARE_MATRIX.filter((r) => r.isOpenSource);
    if (filter === "self-host") return COMPARE_MATRIX.filter((r) => r.isSelfHostable);
    if (filter === "chat") return COMPARE_MATRIX.filter((r) => r.hasWideChat);
    return COMPARE_MATRIX;
  }, [filter]);

  return (
    <div data-marketing-page="" className="min-h-screen flex flex-col">
      <div className="relative z-20 flex-1 bg-[var(--hermes-paper)]">
        <div
          data-hero-stage=""
          className="relative overflow-clip bg-[var(--hermes-primary)] text-[var(--hw-fg)]"
        >
          <img
            src={ART_SWITCHBOARD}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="hw-hero-parallax pointer-events-none select-none absolute inset-0 size-full object-cover object-center opacity-34 mix-blend-screen"
            style={{ ["--hw-hero-lag" as string]: 0.34 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--hermes-primary)]/54 via-[var(--hermes-primary)]/28 to-[var(--hermes-primary)]/92"
          />

          <SiteHeader
            ctaLabel="Launch perfelyniX's"
            ctaHref="/app"
            activeRoute="/compare"
            user={user}
            onNavigate={onNavigate}
          />

          <section className="relative z-10 py-18 md:py-28">
            <div
              className="hw-container hw-hero-fade hw-hero-parallax max-w-3xl space-y-6"
              style={{ ["--hw-hero-lag" as string]: 0.14 }}
            >
              <div className="inline-flex items-center gap-2 text-xs text-[#FAE6DC] hw-mono">
                <ComparePixelIcon className="size-4" />
                <span>Side-by-side comparison</span>
              </div>
              <h1 className="landing-stage-title">
                <HeroLineReveal delay={0.04}>perfelyniX&apos;s compared</HeroLineReveal>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.2, ease: EASE_OUT }}
                className="text-base sm:text-lg text-[#FAF9F5]/88 leading-relaxed max-w-2xl"
              >
                A free, open-source AI agent built to work with the model you choose and keep running on your own hardware or perfelyniX&apos;s Cloud across more than 20 messaging platforms.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.28, ease: EASE_OUT }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <HermesButton
                  variant="secondary"
                  onClick={() => onNavigate("/#install")}
                  className="rounded-md px-5 py-3 text-sm font-bold"
                >
                  <span>Install perfelyniX&apos;s</span>
                  <ArrowRightPixelIcon className="size-4" />
                </HermesButton>
                <HermesButton
                  variant="ghost"
                  onClick={() => onNavigate("/compare#field")}
                  className="rounded-md px-5 py-3 text-sm font-semibold"
                >
                  <span>See the field</span>
                  <ArrowDownPixelIcon className="size-4" />
                </HermesButton>
              </motion.div>
            </div>
          </section>
        </div>

        {/* Why perfelyniX's */}
        <section className="bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)] py-20">
          <div className="hw-container space-y-10">
            <ScrollReveal className="flex items-start gap-3">
              <h2
                className="hw-display-heading"
                style={{ fontSize: "clamp(2.6rem, 4.5vw, 4.2rem)" }}
              >
                Why perfelyniX&apos;s
              </h2>
              <SuryaEmblemIcon className="mt-1.5 size-6 text-[#B85635] dark:text-[#E6A084]" />
            </ScrollReveal>

            <div className="grid gap-6 md:grid-cols-2">
              {COMPARE_HIGHLIGHTS.map((item, idx) => (
                <ScrollReveal key={item.num} delay={idx * 0.06} className="h-full">
                  <article className="hw-arc-card h-full rounded-md border border-[#B85635]/20 dark:border-white/18 p-7 space-y-3 bg-[var(--hermes-paper)]">
                    <div className="text-xs font-semibold text-[#B85635] dark:text-[#E6A084] tabular-nums">
                      {item.num}.
                    </div>
                    <h3 className="text-xl font-bold leading-snug">{item.title}</h3>
                    <p className="text-sm leading-relaxed opacity-85">{item.body}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Full Interactive Comparison Matrix */}
        <section id="field" className="bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)] pb-24">
          <div className="hw-container space-y-6">
            <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <h2
                  className="hw-display-heading"
                  style={{ fontSize: "clamp(2.6rem, 4.5vw, 4.2rem)" }}
                >
                  The field
                </h2>
                <p className="text-sm opacity-80">
                  Six practical questions answered across 13 AI agent platforms.
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter agents"
                className="inline-flex flex-wrap gap-1 rounded border border-[#B85635]/22 dark:border-white/20 p-1"
              >
                {(
                  [
                    { key: "all", label: "All (13)" },
                    { key: "open-source", label: "Open source" },
                    { key: "self-host", label: "Self-hostable" },
                    { key: "chat", label: "20+ chat apps" },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(tab.key)}
                      className={`relative rounded-sm px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active ? "text-[#FAF9F5]" : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="compare-filter-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 36 }}
                          className="absolute inset-0 rounded-sm bg-[#B85635]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            <div className="mj-scroll overflow-x-auto border-y border-[#B85635]/25 dark:border-white/20">
              <table className="w-full border-collapse text-left text-xs sm:text-sm min-w-[820px] tabular-nums">
                <thead>
                  <tr className="border-b border-[#B85635]/25 dark:border-white/20">
                    <th className="py-3.5 pr-4 font-bold">Product</th>
                    <th className="py-3.5 px-3 font-bold">Open source</th>
                    <th className="py-3.5 px-3 font-bold">Runs on</th>
                    <th className="py-3.5 px-3 font-bold">Models</th>
                    <th className="py-3.5 px-3 font-bold">Chat apps</th>
                    <th className="py-3.5 px-3 font-bold">Learns from use</th>
                    <th className="py-3.5 pl-3 font-bold">Availability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B85635]/14 dark:divide-white/14">
                  {rows.map((row) => (
                    <tr
                      key={row.product}
                      className={`transition-colors duration-150 ${
                        row.highlight
                          ? "bg-[#B85635]/[0.08] dark:bg-[#D97757]/24 font-semibold"
                          : "hover:bg-[#B85635]/[0.03] dark:hover:bg-white/[0.03]"
                      }`}
                    >
                      <td className="py-3.5 pr-4 font-bold whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          {row.highlight && (
                            <CheckPixelIcon className="size-4 text-[#B85635] dark:text-[#E6A084] shrink-0" />
                          )}
                          <span>{row.product}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-3">{row.openSource}</td>
                      <td className="py-3.5 px-3">{row.runsOn}</td>
                      <td className="py-3.5 px-3">{row.models}</td>
                      <td className="py-3.5 px-3">{row.chatApps}</td>
                      <td className="py-3.5 px-3">{row.learns}</td>
                      <td className="py-3.5 pl-3">{row.availability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FaqAccordion items={COMPARE_FAQS} onViewDocs={() => onNavigate("/#install")} />
      </div>

      <SiteFooter artImage={MAJAPAHIT_FOOTER_TEMPLE} onNavigate={onNavigate} />
    </div>
  );
}

const ROUTE_TITLES: Record<RoutePath, string> = {
  "/": "perfelyniX's by ynlinix's — The Agent That Grows With You",
  "/business": "perfelyniX's for Business — Mandala Enterprise Suite",
  "/cloud": "perfelyniX's Cloud — Always-On Agents on Palapa Edge",
  "/compare": "perfelyniX's Compared — Side-by-Side Agent Matrix",
  "/auth": "Sign In — ynlinix's Portal",
  "/app": "ynlinix's Portal — perfelyniX's Workspace",
  "/app/chat": "Agent Chat Studio — perfelyniX's by ynlinix's",
  "/privacy": "Privacy Policy — ynlinix's & perfelyniX's",
  "/terms": "Terms of Service — ynlinix's & perfelyniX's",
};

function AppShell() {
  const [route, setRoute] = React.useState<RoutePath>(() =>
    typeof window !== "undefined" ? normalizeRoute(window.location.pathname) : "/",
  );
  const [user, setUser] = React.useState<User | null>(null);
  const [authReady, setAuthReady] = React.useState(false);

  const isWorkspaceRoute = route === "/app" || route === "/app/chat" || route === "/auth";
  const isLegalRoute = route === "/privacy" || route === "/terms";
  useScrollMotion({ routeKey: isWorkspaceRoute || isLegalRoute ? "workspace" : route });

  React.useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  React.useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      const hash = window.location.hash.replace(/^#/, "");
      scrollToTarget(hash || undefined);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  React.useEffect(() => {
    document.title = ROUTE_TITLES[route];
    const url = `${window.location.origin}${window.location.pathname}`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = url;
  }, [route]);

  const navigate = React.useCallback(
    (href: string) => {
      const [rawPath, hash] = href.split("#");
      const targetRoute = rawPath ? normalizeRoute(rawPath) : route;
      const nextUrl = href.startsWith("#") ? `${route}${href}` : href;

      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, "", nextUrl);
      }

      if (targetRoute !== route) {
        setRoute(targetRoute);
      }

      scrollToTarget(hash || undefined);
    },
    [route],
  );

  const headerUser: HeaderUserSummary | null = user
    ? { displayName: user.displayName, photoURL: user.photoURL }
    : null;

  const showingWorkspace = isWorkspaceRoute && authReady && Boolean(user);
  const checkingWorkspaceAuth = isWorkspaceRoute && !authReady;
  const hideMarketingChrome = showingWorkspace || checkingWorkspaceAuth || isLegalRoute;

  return (
    <MotionConfig reducedMotion="user">
      {!hideMarketingChrome && <ViewportFrame />}
      {!hideMarketingChrome && <ThemeCornerToggle />}
      {!isWorkspaceRoute && <MobileBottomNav activeRoute={route} onNavigate={navigate} />}
      <AnimatePresence mode="wait">
        <motion.div
          key={isWorkspaceRoute ? (showingWorkspace || checkingWorkspaceAuth ? "ws" : "auth") : route}
          initial={{ opacity: 0.001 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.001 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          {isWorkspaceRoute ? (
            !authReady ? (
              <WorkspaceLoader
                phase="auth"
                surface={route === "/app/chat" ? "studio" : "portal"}
              />
            ) : user ? (
              <WorkspaceApp
                user={user}
                initialSurface={route === "/app/chat" ? "studio" : "portal"}
                onNavigate={navigate}
              />
            ) : (
              <AuthPortal
                onNavigate={navigate}
                onSignedIn={() => navigate(route === "/app/chat" ? "/app/chat" : "/portal")}
              />
            )
          ) : route === "/business" ? (
            <BusinessView onNavigate={navigate} user={headerUser} />
          ) : route === "/cloud" ? (
            <CloudView onNavigate={navigate} user={headerUser} />
          ) : route === "/compare" ? (
            <CompareView onNavigate={navigate} user={headerUser} />
          ) : route === "/privacy" ? (
            <StandaloneLegalPage doc="privacy" onNavigate={navigate} isSignedIn={Boolean(user)} />
          ) : route === "/terms" ? (
            <StandaloneLegalPage doc="terms" onNavigate={navigate} isSignedIn={Boolean(user)} />
          ) : (
            <HomeView onNavigate={navigate} user={headerUser} />
          )}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </ErrorBoundary>
  );
}
