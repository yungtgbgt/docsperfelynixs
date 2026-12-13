import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { CliInstallBlock } from "./CliInstallBlock";
import { DesktopDownloadMenu } from "./DesktopDownloadMenu";
import { HermesButton } from "./HermesButton";
import { PerfelynixAppShowcase } from "./PerfelynixAppShowcase";
import { ScrollReveal } from "./ScrollReveal";
import {
  CheckPixelIcon,
  DesktopPixelIcon,
  ExternalArrowPixelIcon,
  GlobePixelIcon,
  TerminalPixelIcon,
} from "./pixel-icons";

type SurfaceKey = "web" | "desktop" | "cli";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const CLI_LINES = [
  { kind: "cmd", text: "perfelynix start --cloud singapore --memory persistent" },
  { kind: "info", text: "Loading workspace profile and 14 reusable skills..." },
  { kind: "ok", text: "Connected channels: Telegram, Discord, Slack, Email" },
  { kind: "ok", text: "Subagent pool ready (sandbox: docker-isolated)" },
  { kind: "cmd", text: 'perfelynix schedule "Every weekday 08:00 summarize inbox and PRs"' },
  { kind: "ok", text: "Scheduled routine #19 · next run tomorrow at 08:00" },
  { kind: "dim", text: "Listening for instructions across web, mobile, and terminal..." },
] as const;

function AnimatedCliPreview() {
  const [visibleCount, setVisibleCount] = React.useState(1);

  React.useEffect(() => {
    if (visibleCount >= CLI_LINES.length) return;
    const timer = window.setTimeout(() => {
      setVisibleCount((c) => Math.min(CLI_LINES.length, c + 1));
    }, 340);
    return () => window.clearTimeout(timer);
  }, [visibleCount]);

  return (
    <div className="flex h-full min-h-[420px] lg:min-h-[580px] w-full flex-col bg-[#121211] text-[#F5EFE9] border border-[#E39476]/28 rounded-xl overflow-hidden shadow-[0_24px_64px_rgba(26,2,5,0.52)]">
      <div className="flex items-center justify-between border-b border-white/12 bg-[#1B1B19] px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2.5 text-[#FAF9F5]/88">
          <TerminalPixelIcon className="size-4 text-[#E39476]" />
          <span className="font-[family-name:var(--font-code)]">perfelynix — zsh</span>
        </div>
        <button
          type="button"
          onClick={() => setVisibleCount(1)}
          className="hw-mono text-[10px] text-[#E39476]/85 hover:text-[#E39476] underline underline-offset-4 cursor-pointer"
        >
          Replay
        </button>
      </div>

      <div className="mj-scroll flex-1 p-6 sm:p-8 font-[family-name:var(--font-code)] text-xs sm:text-[13.5px] leading-[1.9] space-y-2.5 overflow-x-auto">
        {CLI_LINES.slice(0, visibleCount).map((line, i) => (
          <motion.div
            key={`${i}-${line.text}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="flex items-start gap-2.5"
          >
            {line.kind === "cmd" ? (
              <>
                <span className="text-[#E39476] select-none shrink-0">$</span>
                <span className="text-[#FAF9F5] font-medium">{line.text}</span>
              </>
            ) : line.kind === "ok" ? (
              <>
                <CheckPixelIcon className="size-4 text-[#6BFFB4] mt-1 shrink-0" />
                <span className="text-[#DCFCEB]">{line.text}</span>
              </>
            ) : line.kind === "info" ? (
              <span className="text-[#E6E3DA]/75 pl-5">{line.text}</span>
            ) : (
              <span className="text-[#E59D80] pl-5 inline-flex items-center">
                {line.text}
                <span className="animate-cursor-blink ml-1.5 inline-block h-4 w-2 bg-[#FAF9F5]/85" />
              </span>
            )}
          </motion.div>
        ))}

        {visibleCount < CLI_LINES.length && (
          <div className="pl-5 pt-1">
            <span className="animate-cursor-blink inline-block h-4 w-2 bg-[#E39476]" />
          </div>
        )}
      </div>

      <div className="border-t border-white/12 bg-[#161615] px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#E6E3DA]/65 font-[family-name:var(--font-code)]">
        <span>MIT Open Source · SSH &amp; headless ready</span>
        <span>Ctrl+C to detach</span>
      </div>
    </div>
  );
}

export function SurfacesShowcase({
  onNavigate,
}: {
  onNavigate: (href: string) => void;
}) {
  const [active, setActive] = React.useState<SurfaceKey>("web");

  return (
    <section id="downloads" aria-label="Ways to run perfelyniX's" className="landing-surfaces">
      <div className="hw-container">
        <ScrollReveal className="text-center flex flex-col items-center gap-4">
          <h2
            className="hw-display-heading"
            style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)" }}
          >
            perfelyniX&apos;s In Any Surface
          </h2>
          <p className="max-w-xl text-[16px] leading-[1.55] text-[#FAF9F5]/86">
            Access the same perfelyniX&apos;s agent from web, desktop, mobile, and terminal — select a surface below to preview it.
          </p>

          {/* Compact interactive surface selector */}
          <div
            role="tablist"
            aria-label="Preview surface"
            className="mt-2 inline-flex items-center gap-1 rounded-md border border-[#E39476]/30 bg-[#2E1C16]/25 p-1"
          >
            {(
              [
                { key: "web", label: "Web", icon: GlobePixelIcon },
                { key: "desktop", label: "Desktop", icon: DesktopPixelIcon },
                { key: "cli", label: "Terminal", icon: TerminalPixelIcon },
              ] as const
            ).map(({ key, label, icon: Icon }) => {
              const isSelected = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(key)}
                  className={`relative inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-semibold hw-mono transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected ? "text-[#B85635]" : "text-[#FAF9F5]/84 hover:text-[#FAF9F5]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="surface-tab-indicator"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded bg-[#FAF9F5]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="relative z-10 size-3.5" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="landing-surfaces-grid">
          {/* Left column: 3 clickable surface cards */}
          <div className="space-y-4">
            {/* Web */}
            <article
              onClick={() => setActive("web")}
              className={`space-y-4 rounded-md border p-7 transition-all duration-200 cursor-pointer ${
                active === "web"
                  ? "border-[#E39476]/65 bg-[#FAF9F5]/[0.11] shadow-[0_14px_36px_rgba(20,20,19,0.3)]"
                  : "border-white/15 bg-[#FAF9F5]/[0.03] opacity-82 hover:opacity-100 hover:border-[#E39476]/35"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[#FAF9F5]/80">
                <span>Cloud · Always on · No install</span>
                <span className="hw-mono text-[10px] font-bold text-[#E39476]">Recommended</span>
              </div>
              <div className="flex items-center gap-2.5">
                <h3 className="hw-display-heading text-[2.1rem]">perfelyniX&apos;s Web</h3>
                <GlobePixelIcon className="size-5 text-[#E39476]" />
              </div>
              <p className="text-[15px] leading-[1.55] text-[#FAF9F5]/86">
                An always-on perfelyniX&apos;s in the cloud. It keeps working when your laptop is closed, reachable from your phone, browser, or chat apps.
              </p>
              <HermesButton
                variant="secondary"
                mono
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate("/app");
                }}
                className="rounded-md px-4 py-2.5 text-[12px] font-semibold"
              >
                <span>Launch perfelyniX&apos;s</span>
                <ExternalArrowPixelIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </HermesButton>
            </article>

            {/* Desktop */}
            <article
              onClick={() => setActive("desktop")}
              className={`space-y-4 rounded-md border p-7 transition-all duration-200 cursor-pointer ${
                active === "desktop"
                  ? "border-[#E39476]/65 bg-[#FAF9F5]/[0.11] shadow-[0_14px_36px_rgba(20,20,19,0.3)]"
                  : "border-white/15 bg-[#FAF9F5]/[0.03] opacity-82 hover:opacity-100 hover:border-[#E39476]/35"
              }`}
            >
              <div className="text-xs text-[#FAF9F5]/75">Local · Native app · macOS, Windows, Linux</div>
              <div className="flex items-center gap-2.5">
                <h3 className="hw-display-heading text-[2.1rem]">perfelyniX&apos;s Desktop</h3>
                <DesktopPixelIcon className="size-5 text-[#E39476]" />
              </div>
              <p className="text-[15px] leading-[1.55] text-[#FAF9F5]/86">
                Run perfelyniX&apos;s directly on your computer in a focused native app. Ideal if you work from one machine with local tools.
              </p>
              <DesktopDownloadMenu onSelectInstaller={() => setActive("desktop")} />
            </article>

            {/* CLI */}
            <article
              onClick={() => setActive("cli")}
              className={`space-y-4 rounded-md border p-7 transition-all duration-200 cursor-pointer ${
                active === "cli"
                  ? "border-[#E39476]/65 bg-[#FAF9F5]/[0.11] shadow-[0_14px_36px_rgba(20,20,19,0.3)]"
                  : "border-white/15 bg-[#FAF9F5]/[0.03] opacity-82 hover:opacity-100 hover:border-[#E39476]/35"
              }`}
            >
              <div className="text-xs text-[#FAF9F5]/75">Terminal · Scriptable · SSH &amp; servers</div>
              <div className="flex items-center gap-2.5">
                <h3 className="hw-display-heading text-[2.1rem]">perfelyniX&apos;s CLI</h3>
                <TerminalPixelIcon className="size-5 text-[#E39476]" />
              </div>
              <p className="text-[15px] leading-[1.55] text-[#FAF9F5]/86">
                For developers who live in the terminal. Fully scriptable, composable, and effortless over SSH and remote Linux servers.
              </p>
              <CliInstallBlock />
            </article>
          </div>

          {/* Right column: Interactive live perfelyniX's showcase */}
          <div className="lg:sticky lg:top-24 min-w-0">
            <AnimatePresence mode="wait">
              {active === "web" && (
                <motion.div
                  key="preview-web"
                  initial={{ opacity: 0, x: 24, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -16, scale: 0.985 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="xl:w-[114%]"
                >
                  <PerfelynixAppShowcase chrome="browser" onOpenApp={() => onNavigate("/app")} />
                </motion.div>
              )}

              {active === "desktop" && (
                <motion.div
                  key="preview-desktop"
                  initial={{ opacity: 0, x: 24, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -16, scale: 0.985 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="xl:w-[114%]"
                >
                  <PerfelynixAppShowcase chrome="desktop" onOpenApp={() => onNavigate("/app")} />
                </motion.div>
              )}

              {active === "cli" && (
                <motion.div
                  key="preview-cli"
                  initial={{ opacity: 0, x: 24, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -16, scale: 0.985 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  <AnimatedCliPreview />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
