import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ART_ARCHIVE_ROTUNDA, ART_ORBITAL_VAULT } from "./majapahit-assets";
import {
  ArrowRightPixelIcon,
  BriefcasePixelIcon,
  CloudPixelIcon,
  ComparePixelIcon,
  DesktopPixelIcon,
  DocsPixelIcon,
  ExternalArrowPixelIcon,
  FeaturesSparkleIcon,
  FlippedWingMark,
  GlobePixelIcon,
  HomePixelIcon,
  SocialDiscordIcon,
  SocialGithubIcon,
  SocialTikTokIcon,
  SocialXIcon,
  SuryaEmblemIcon,
  TerminalPixelIcon,
  ThemeFoldTriangle,
} from "./pixel-icons";

type NavGroupKey = "Studio" | "Agent" | "Community" | "Portal" | null;

interface SubnavItem {
  label: string;
  href: string;
  desc: string;
  external?: boolean;
  icon: React.ReactNode;
}

const SUBNAV_DATA: Record<
  Exclude<NavGroupKey, null>,
  Array<{ head: string; items: SubnavItem[] }>
> = {
  Studio: [
    {
      head: "ynlinix's",
      items: [
        { label: "Home Stage", href: "/", desc: "The agent that grows with you", icon: <GlobePixelIcon className="size-4" /> },
        { label: "Features", href: "/#features", desc: "Connect, memory, schedule, delegate", icon: <FeaturesSparkleIcon className="size-4" /> },
        { label: "Portal", href: "/#portal", desc: "Open architecture, API keys & runtime", icon: <ComparePixelIcon className="size-4" /> },
        { label: "FAQs", href: "/#faqs", desc: "Architecture, storage and setup", icon: <DocsPixelIcon className="size-4" /> },
      ],
    },
    {
      head: "Legal",
      items: [
        { label: "Privacy Policy", href: "/privacy", desc: "Privacy Mode & data safeguards", icon: <DocsPixelIcon className="size-4" /> },
        { label: "Terms of Service", href: "/terms", desc: "Platform & usage terms", icon: <DocsPixelIcon className="size-4" /> },
      ],
    },
  ],
  Agent: [
    {
      head: "perfelyniX's",
      items: [
        { label: "Agent", href: "/", desc: "The agent that grows with you", icon: <SuryaEmblemIcon className="size-4" /> },
        { label: "For Business", href: "/business", desc: "Teams from startups to SMEs", icon: <BriefcasePixelIcon className="size-4" /> },
        { label: "For Enterprise", href: "/business#enterprise", desc: "Dedicated frontier deployments", icon: <DocsPixelIcon className="size-4" /> },
        { label: "In the Cloud", href: "/cloud", desc: "Run perfelyniX's remote 24/7", icon: <CloudPixelIcon className="size-4" /> },
        { label: "Compare", href: "/compare", desc: "Side-by-side agent benchmarks", icon: <ComparePixelIcon className="size-4" /> },
      ],
    },
    {
      head: "Install",
      items: [
        { label: "Via Terminal", href: "/#install", desc: "Install perfelyniX's via CLI", icon: <TerminalPixelIcon className="size-4" /> },
        { label: "Desktop App", href: "/#downloads", desc: "macOS, Windows and Linux builds", icon: <DesktopPixelIcon className="size-4" /> },
      ],
    },
  ],
  Community: [
    {
      head: "Channels",
      items: [
        { label: "Discord", href: "https://discord.com", desc: "Community support & shared skills", external: true, icon: <SocialDiscordIcon className="size-4" /> },
        { label: "GitHub", href: "https://github.com/yoengpt/ai-perfe", desc: "Source code & releases", external: true, icon: <SocialGithubIcon className="size-4" /> },
        { label: "X", href: "https://x.com", desc: "Updates & announcements", external: true, icon: <SocialXIcon className="size-4" /> },
        { label: "TikTok", href: "https://tiktok.com", desc: "Short demos & highlights", external: true, icon: <SocialTikTokIcon className="size-4" /> },
      ],
    },
  ],
  Portal: [
    {
      head: "ynlinix's Portal",
      items: [
        { label: "Portal Dashboard", href: "/portal", desc: "Usage, API keys, policies & cloud", icon: <SuryaEmblemIcon className="size-4" /> },
        { label: "Agent Chat Studio", href: "/app/chat", desc: "Live AI sessions, Lontar memory & routines", icon: <GlobePixelIcon className="size-4" /> },
        { label: "Sign In", href: "/auth", desc: "Access your ynlinix's account", icon: <ComparePixelIcon className="size-4" /> },
        { label: "Cloud Hosting", href: "/cloud", desc: "Dedicated 24/7 container instances", icon: <CloudPixelIcon className="size-4" /> },
      ],
    },
  ],
};

const MOBILE_TABS = [
  { href: "/", label: "Home", icon: HomePixelIcon },
  { href: "/cloud", label: "Cloud", icon: CloudPixelIcon },
  { href: "/business", label: "Business", icon: BriefcasePixelIcon },
  { href: "/compare", label: "Compare", icon: ComparePixelIcon },
] as const;

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const emptySubscribe = () => () => {};

function getStoredDarkTheme(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem("px-theme") === "dark";
}

export function ThemeCornerToggle() {
  const storedDark = React.useSyncExternalStore(emptySubscribe, getStoredDarkTheme, () => false);
  const [themeOverride, setThemeOverride] = React.useState<boolean | null>(null);
  const [retuneKey, setRetuneKey] = React.useState(0);
  const darkTheme = themeOverride ?? storedDark;

  React.useEffect(() => {
    if (darkTheme) {
      document.documentElement.setAttribute("data-marketing-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-marketing-theme");
    }
  }, [darkTheme]);

  const toggleTheme = () => {
    const next = !darkTheme;
    setThemeOverride(next);
    window.localStorage.setItem("px-theme", next ? "dark" : "light");
    setRetuneKey((k) => k + 1);
  };

  return (
    <>
      <button
        type="button"
        aria-label={darkTheme ? "Switch to light theme" : "Switch to dark theme"}
        title={darkTheme ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
        className="marketing-theme-fold focus-visible:outline-2 focus-visible:outline-[#FAF9F5]"
      >
        <ThemeFoldTriangle className="marketing-theme-fold-back" />
        <ThemeFoldTriangle className="marketing-theme-fold-front" />
      </button>

      {retuneKey > 0 && (
        <div key={retuneKey} className="marketing-theme-signal" aria-hidden="true" />
      )}
    </>
  );
}

/** Tactile Android-style floating bottom tab bar replacing the mobile hamburger menu */
export function MobileBottomNav({
  activeRoute,
  onNavigate,
}: {
  activeRoute: string;
  onNavigate: (href: string) => void;
}) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-[calc(var(--hw-frame)+10px)] left-[calc(var(--hw-frame)+12px)] right-[calc(var(--hw-frame)+12px)] z-[92] mx-auto max-w-[420px]"
    >
      <div className="grid h-[58px] grid-cols-4 items-center gap-1 rounded-2xl border border-[#141413]/12 dark:border-[#FAF9F5]/14 bg-[#FAF9F5]/95 dark:bg-[#1B1B19]/95 p-1.5 shadow-[0_14px_38px_rgba(20,20,19,0.28)] backdrop-blur-xl">
        {MOBILE_TABS.map(({ href, label, icon: Icon }) => {
          const active = activeRoute === href;
          return (
            <button
              key={href}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => onNavigate(href)}
              className={`relative flex h-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "text-[#FAF9F5]"
                  : "text-[#3D3D3A] dark:text-[#D6D3C9]/75 active:scale-95"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="android-bottom-tab-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#D97757] to-[#B85635] shadow-[0_4px_14px_rgba(184,86,53,0.4)]"
                  aria-hidden="true"
                />
              )}
              <Icon className="relative z-10 size-[18px] shrink-0" />
              <span className="relative z-10 text-[10px] font-semibold tracking-[0.02em] leading-none">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function SubnavDropdownPanel({
  openMenu,
  surface,
  onNavigate,
  onClose,
}: {
  openMenu: Exclude<NavGroupKey, null>;
  surface: "brand" | "sticky";
  onNavigate: (href: string) => void;
  onClose: () => void;
}) {
  const isSticky = surface === "sticky";
  return (
    <motion.div
      id={isSticky ? "sticky-research-navigation" : "research-navigation"}
      key={`${surface}-${openMenu}`}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.16, ease: EASE_OUT }}
      className={`max-md:hidden absolute left-0 right-0 top-full border-y shadow-[0_24px_60px_rgba(20,20,19,0.28)] ${
        isSticky
          ? "border-[#141413]/12 dark:border-[#FAF9F5]/12 bg-[#FAF9F5] dark:bg-[#1B1B19] text-[#141413] dark:text-[#FAF9F5]"
          : "border-[#FAF9F5]/18 bg-[#9A4428] dark:bg-[#181816] text-[#FAF9F5]"
      }`}
    >
      <div className="hw-container py-7 grid gap-8 md:grid-cols-[1.35fr_1fr]">
        <div
          className={`grid gap-6 ${
            SUBNAV_DATA[openMenu].length > 1 ? "sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {SUBNAV_DATA[openMenu].map((group) => (
            <div key={group.head} className="space-y-3">
              <div
                className={`hw-mono text-[10.5px] tracking-[0.12em] ${
                  isSticky
                    ? "text-[#B85635] dark:text-[#D97757]"
                    : "text-[#FAE6DC]/78"
                }`}
              >
                {group.head}
              </div>
              <div className="grid gap-0.5">
                {group.items.map((item) => {
                  const rowCls = `group w-full text-left flex items-center justify-between gap-3 rounded-none px-3 py-2.5 transition-colors cursor-pointer ${
                    isSticky
                      ? "hover:bg-[#141413]/[0.05] dark:hover:bg-[#FAF9F5]/[0.06]"
                      : "hover:bg-[#FAF9F5]/[0.11]"
                  }`;
                  const iconCls = isSticky
                    ? "text-[#B85635] dark:text-[#D97757] shrink-0"
                    : "text-[#FAE6DC]/85 group-hover:text-[#FAF9F5] shrink-0";
                  const descCls = isSticky
                    ? "text-xs text-[#6B6860] dark:text-[#B8B5AB] truncate"
                    : "text-xs text-[#FAF9F5]/72 truncate";

                  return item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className={rowCls}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={iconCls}>{item.icon}</span>
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-medium truncate">{item.label}</div>
                          <div className={descCls}>{item.desc}</div>
                        </div>
                      </div>
                      <ExternalArrowPixelIcon className="size-3.5 shrink-0 opacity-55 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onNavigate(item.href)}
                      className={rowCls}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={iconCls}>{item.icon}</span>
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-medium truncate">{item.label}</div>
                          <div className={descCls}>{item.desc}</div>
                        </div>
                      </div>
                      <ArrowRightPixelIcon className="size-3.5 shrink-0 opacity-0 group-hover:opacity-90 -translate-x-1 group-hover:translate-x-0 transition-all duration-150" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sharp Hermes-style architectural preview tiles toned to Claude terracotta */}
        <div className="grid grid-cols-2 gap-3 self-stretch">
          <button
            type="button"
            onClick={() => onNavigate("/cloud")}
            className="group relative flex flex-col justify-end overflow-hidden rounded-none border border-[#FAF9F5]/20 bg-[#B85635] min-h-[168px] p-4 text-left cursor-pointer"
          >
            <div className="hw-noise absolute inset-0 pointer-events-none select-none">
              <img
                src={ART_ORBITAL_VAULT}
                alt="perfelyniX's Cloud preview"
                draggable={false}
                className="pointer-events-none select-none absolute inset-0 size-full object-cover object-center grayscale sepia-[.28] contrast-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/88 via-[#141413]/28 to-transparent" />
            <div className="relative z-10 flex items-end justify-between gap-2">
              <div>
                <div className="hw-mono text-[10px] text-[#EDB59E]">Cloud</div>
                <div className="text-sm font-medium text-[#FAF9F5] mt-0.5">Always-on hosted</div>
              </div>
              <ArrowRightPixelIcon className="size-3.5 text-[#FAF9F5] shrink-0 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("/business")}
            className="group relative flex flex-col justify-end overflow-hidden rounded-none border border-[#FAF9F5]/20 bg-[#B85635] min-h-[168px] p-4 text-left cursor-pointer"
          >
            <div className="hw-noise absolute inset-0 pointer-events-none select-none">
              <img
                src={ART_ARCHIVE_ROTUNDA}
                alt="perfelyniX's Business preview"
                draggable={false}
                className="pointer-events-none select-none absolute inset-0 size-full object-cover object-center grayscale sepia-[.28] contrast-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/88 via-[#141413]/28 to-transparent" />
            <div className="relative z-10 flex items-end justify-between gap-2">
              <div>
                <div className="hw-mono text-[10px] text-[#EDB59E]">Business</div>
                <div className="text-sm font-medium text-[#FAF9F5] mt-0.5">Shared team skills</div>
              </div>
              <ArrowRightPixelIcon className="size-3.5 text-[#FAF9F5] shrink-0 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export interface HeaderUserSummary {
  displayName: string | null;
  photoURL: string | null;
}

const HERO_GHOST_BTN =
  "hermes-button group relative inline-flex cursor-pointer items-center justify-center rounded-none border-0 bg-[color-mix(in_srgb,currentColor_20%,transparent)] hover:bg-[color-mix(in_srgb,currentColor_30%,transparent)] active:scale-[0.98] text-current px-3.5 py-2.5 hw-mono text-[11px] font-medium tracking-[0.1em] leading-none whitespace-nowrap shrink-0 overflow-hidden transition-[background-color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current/50";

export function SiteHeader({
  ctaLabel = "Launch perfelyniX's",
  ctaHref = "/app",
  activeRoute = "/",
  user,
  onNavigate,
}: {
  ctaLabel?: string;
  ctaHref?: string;
  activeRoute?: string;
  user?: HeaderUserSummary | null;
  onNavigate: (href: string) => void;
}) {
  const [openMenu, setOpenMenu] = React.useState<NavGroupKey>(null);
  const [stickyMenu, setStickyMenu] = React.useState<NavGroupKey>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const stickyRef = React.useRef<HTMLDivElement | null>(null);
  const closeTimerRef = React.useRef<number | null>(null);
  const stickyCloseTimerRef = React.useRef<number | null>(null);

  const cancelTopClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };
  const scheduleTopClose = () => {
    cancelTopClose();
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 130);
  };

  const cancelStickyClose = () => {
    if (stickyCloseTimerRef.current !== null) {
      window.clearTimeout(stickyCloseTimerRef.current);
      stickyCloseTimerRef.current = null;
    }
  };
  const scheduleStickyClose = () => {
    cancelStickyClose();
    stickyCloseTimerRef.current = window.setTimeout(() => setStickyMenu(null), 130);
  };

  React.useEffect(() => {
    return () => {
      cancelTopClose();
      cancelStickyClose();
    };
  }, []);

  React.useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 280;
      setScrolled(next);
      if (next) setOpenMenu(null);
      else setStickyMenu(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(target)) {
        setOpenMenu(null);
      }
      if (stickyRef.current && !stickyRef.current.contains(target)) {
        setStickyMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setStickyMenu(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleLink = (href: string) => {
    cancelTopClose();
    cancelStickyClose();
    setOpenMenu(null);
    setStickyMenu(null);
    onNavigate(href);
  };

  const triggerCls =
    "hw-mono tracking-[0.04em] font-medium text-[12px] whitespace-nowrap opacity-80 hover:opacity-100 aria-expanded:opacity-100 nw-nav-link transition-opacity cursor-pointer";

  return (
    <>
      {/* Primary Hermes-layout editorial header floating directly on brand stage */}
      <div
        ref={wrapRef}
        onMouseEnter={cancelTopClose}
        onMouseLeave={scheduleTopClose}
        className="relative z-[90]"
      >
        <header data-surface="brand" className="relative text-[var(--hw-fg)]">
          <nav
            aria-label="perfelyniX's Agent"
            className="hw-container flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-6 pt-8 md:pt-10 pb-5"
          >
            {/* Desktop Left: 2 evenly distributed flat triggers */}
            <div className="flex items-center gap-x-6 max-md:hidden">
              <span className="flex min-w-0 flex-1">
                <button
                  type="button"
                  aria-controls="research-navigation"
                  aria-expanded={openMenu === "Studio"}
                  aria-haspopup="true"
                  data-active={openMenu === "Studio"}
                  onMouseEnter={() => {
                    cancelTopClose();
                    setOpenMenu("Studio");
                  }}
                  onClick={() => setOpenMenu((m) => (m === "Studio" ? null : "Studio"))}
                  className={triggerCls}
                >
                  ynlinix&apos;s
                </button>
              </span>
              <span className="flex min-w-0 flex-1">
                <button
                  type="button"
                  aria-controls="research-navigation"
                  aria-expanded={openMenu === "Agent"}
                  aria-haspopup="true"
                  data-active={
                    openMenu === "Agent" ||
                    activeRoute === "/business" ||
                    activeRoute === "/cloud" ||
                    activeRoute === "/compare"
                  }
                  onMouseEnter={() => {
                    cancelTopClose();
                    setOpenMenu("Agent");
                  }}
                  onClick={() => setOpenMenu((m) => (m === "Agent" ? null : "Agent"))}
                  className={triggerCls}
                >
                  perfelyniX&apos;s
                </button>
              </span>
            </div>

            {/* Center: Iconic stacked two-line condensed gothic wordmark (left-aligned on mobile) */}
            <span className="hw-gothic flex shrink-0 flex-col gap-1 items-center text-center max-md:items-start max-md:text-left">
              <button
                type="button"
                onClick={() => handleLink("/")}
                className="flex flex-col gap-1 items-center max-md:items-start text-current hover:opacity-90 transition-opacity cursor-pointer text-[23px] md:text-[26px] leading-[0.84] tracking-[-0.03em]"
              >
                <span className="block">perfelyniX&apos;s</span>
                <span className="block">Agent</span>
              </button>
            </span>

            {/* Desktop Right: Community, Portal, and sharp hero-ghost CTA */}
            <div className="flex items-center gap-x-6 max-md:hidden">
              <span className="flex min-w-0 flex-1 justify-end">
                <button
                  type="button"
                  aria-controls="research-navigation"
                  aria-expanded={openMenu === "Community"}
                  aria-haspopup="true"
                  data-active={openMenu === "Community"}
                  onMouseEnter={() => {
                    cancelTopClose();
                    setOpenMenu("Community");
                  }}
                  onClick={() => setOpenMenu((m) => (m === "Community" ? null : "Community"))}
                  className={`${triggerCls} text-right`}
                >
                  Community
                </button>
              </span>
              <span className="flex min-w-0 flex-1 justify-end">
                <button
                  type="button"
                  aria-controls="research-navigation"
                  aria-expanded={openMenu === "Portal"}
                  aria-haspopup="true"
                  data-active={openMenu === "Portal"}
                  onMouseEnter={() => {
                    cancelTopClose();
                    setOpenMenu("Portal");
                  }}
                  onClick={() => setOpenMenu((m) => (m === "Portal" ? null : "Portal"))}
                  className={`${triggerCls} text-right`}
                >
                  Portal
                </button>
              </span>
              <div className="flex flex-1 justify-end">
                {user ? (
                  <button
                    type="button"
                    onClick={() => handleLink("/app")}
                    className={`${HERO_GHOST_BTN} gap-2 pl-2 pr-3 py-1.5`}
                  >
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="size-5 rounded-none object-cover"
                      />
                    ) : (
                      <span className="grid size-5 place-items-center bg-[#FAF9F5] text-[#141413] text-[10px] font-bold">
                        {(user.displayName ?? "Y").slice(0, 1).toUpperCase()}
                      </span>
                    )}
                    <span className="relative z-10">Workspace</span>
                    <span aria-hidden="true" className="hermes-button-hover-border" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleLink(ctaHref)}
                    className={HERO_GHOST_BTN}
                  >
                    <span className="relative z-10">{ctaLabel}</span>
                    <span aria-hidden="true" className="hermes-button-hover-border" />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile right action — sharp Hermes hero-ghost button (no hamburger; bottom dock handles routes) */}
            <div className="flex items-center md:hidden pr-2">
              <button
                type="button"
                onClick={() => handleLink(user ? "/app" : ctaHref)}
                className={`${HERO_GHOST_BTN} px-3 py-2 text-[10.5px]`}
              >
                <span className="relative z-10">{user ? "Open App" : ctaLabel}</span>
                <span aria-hidden="true" className="hermes-button-hover-border" />
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {openMenu && (
              <SubnavDropdownPanel
                openMenu={openMenu}
                surface="brand"
                onNavigate={handleLink}
                onClose={() => setOpenMenu(null)}
              />
            )}
          </AnimatePresence>
        </header>
      </div>

      {/* Compact sticky desktop bar mirroring Hermes scroll header with centered reversed wing mark */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            ref={stickyRef}
            onMouseEnter={cancelStickyClose}
            onMouseLeave={scheduleStickyClose}
            initial={{ y: -68, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -68, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="hidden md:block fixed top-[var(--hw-frame)] left-[var(--hw-frame)] right-[var(--hw-frame)] z-[88] rounded-none bg-[#FAF9F5]/95 dark:bg-[#1B1B19]/95 text-[#141413] dark:text-[#FAF9F5] backdrop-blur-md border-b border-[#141413]/12 dark:border-[#FAF9F5]/12"
          >
            <div className="hw-container h-[56px] grid grid-cols-[1fr_auto_1fr] items-center gap-x-6">
              <div className="flex items-center gap-x-6">
                <span className="flex min-w-0 flex-1">
                  <button
                    type="button"
                    aria-controls="sticky-research-navigation"
                    aria-expanded={stickyMenu === "Studio"}
                    onMouseEnter={() => {
                      cancelStickyClose();
                      setStickyMenu("Studio");
                    }}
                    onClick={() => setStickyMenu((m) => (m === "Studio" ? null : "Studio"))}
                    className={triggerCls}
                  >
                    ynlinix&apos;s
                  </button>
                </span>
                <span className="flex min-w-0 flex-1">
                  <button
                    type="button"
                    aria-controls="sticky-research-navigation"
                    aria-expanded={stickyMenu === "Agent"}
                    onMouseEnter={() => {
                      cancelStickyClose();
                      setStickyMenu("Agent");
                    }}
                    onClick={() => setStickyMenu((m) => (m === "Agent" ? null : "Agent"))}
                    className={triggerCls}
                  >
                    perfelyniX&apos;s
                  </button>
                </span>
              </div>

              <button
                type="button"
                aria-label="perfelyniX's Home"
                onClick={() => handleLink("/")}
                className="group inline-flex items-center justify-center shrink-0 cursor-pointer text-[#B85635] dark:text-[#D97757]"
              >
                <FlippedWingMark className="h-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-[34deg] group-hover:scale-110" />
              </button>

              <div className="flex items-center gap-x-6">
                <span className="flex min-w-0 flex-1 justify-end">
                  <button
                    type="button"
                    aria-controls="sticky-research-navigation"
                    aria-expanded={stickyMenu === "Community"}
                    onMouseEnter={() => {
                      cancelStickyClose();
                      setStickyMenu("Community");
                    }}
                    onClick={() => setStickyMenu((m) => (m === "Community" ? null : "Community"))}
                    className={`${triggerCls} text-right`}
                  >
                    Community
                  </button>
                </span>
                <span className="flex min-w-0 flex-1 justify-end">
                  <button
                    type="button"
                    aria-controls="sticky-research-navigation"
                    aria-expanded={stickyMenu === "Portal"}
                    onMouseEnter={() => {
                      cancelStickyClose();
                      setStickyMenu("Portal");
                    }}
                    onClick={() => setStickyMenu((m) => (m === "Portal" ? null : "Portal"))}
                    className={`${triggerCls} text-right`}
                  >
                    Portal
                  </button>
                </span>
                <div className="flex flex-1 justify-end">
                  <button
                    type="button"
                    onClick={() => handleLink(user ? "/app" : ctaHref)}
                    className="hermes-button group relative inline-flex cursor-pointer items-center justify-center rounded-none bg-[#B85635] hover:bg-[#C96746] active:scale-[0.98] text-[#FAF9F5] px-3.5 py-2.5 hw-mono text-[11px] font-medium tracking-[0.1em] leading-none whitespace-nowrap shrink-0 overflow-hidden transition-[background-color,transform] duration-150"
                  >
                    <span className="relative z-10">{user ? "Open Workspace" : ctaLabel}</span>
                    <span aria-hidden="true" className="hermes-button-hover-border" />
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {stickyMenu && (
                <SubnavDropdownPanel
                  openMenu={stickyMenu}
                  surface="sticky"
                  onNavigate={handleLink}
                  onClose={() => setStickyMenu(null)}
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
