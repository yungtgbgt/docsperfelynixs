import { MAJAPAHIT_FOOTER_TEMPLE } from "./majapahit-assets";
import {
  FlippedWingMark,
  SocialDiscordIcon,
  SocialGithubIcon,
  SocialTikTokIcon,
  SocialXIcon,
} from "./pixel-icons";

const SOCIAL_LINKS = [
  { label: "Discord", href: "https://discord.com", icon: SocialDiscordIcon },
  { label: "GitHub", href: "https://github.com/yoengpt/ai-perfe", icon: SocialGithubIcon },
  { label: "X", href: "https://x.com", icon: SocialXIcon },
  { label: "TikTok", href: "https://tiktok.com", icon: SocialTikTokIcon },
];

export function SiteFooter({
  artImage = MAJAPAHIT_FOOTER_TEMPLE,
  onNavigate,
}: {
  artImage?: string;
  onNavigate: (href: string) => void;
}) {
  return (
    <div className="hw-footer-reveal bg-[var(--hermes-primary)]">
      <footer className="hw-footer-soften bg-[var(--hermes-primary)] text-[var(--hw-fg)] pb-24 md:flex md:flex-col md:pb-[var(--hw-frame)]">
        {/* Atmospheric full-bleed Trowulan temple stage with rising reversed wing crest */}
        <div className="relative isolate h-[46dvh] min-h-[280px] max-h-[540px] overflow-hidden bg-inherit pointer-events-none select-none">
          <div className="hw-noise absolute inset-0 pointer-events-none select-none">
            <img
              src={artImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable={false}
              className="pointer-events-none select-none absolute inset-0 size-full object-cover object-[50%_46%] scale-[1.26]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,var(--hermes-primary),transparent)] opacity-60"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-3/5 bg-[linear-gradient(to_bottom,transparent,var(--hermes-primary)_86%)]"
          />

          <div
            aria-hidden="true"
            className="hw-footer-crest pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end px-6 text-center"
          >
            <FlippedWingMark className="h-14 sm:h-20 text-[#FAE6DC] opacity-95 mb-3" />
            <span
              className="hw-gothic block w-full select-none text-[#FAF9F5] leading-[0.82] tracking-[-0.055em]"
              style={{ fontSize: "clamp(3.8rem, 15.2vw, 13.5rem)", fontWeight: 400 }}
            >
              perfelyniX&apos;s
            </span>
          </div>
        </div>

        {/* Structured 5-column directory */}
        <div className="hw-container relative z-10 pt-10 pb-12 space-y-12">
          <div className="grid gap-x-6 gap-y-10 grid-cols-2 md:grid-cols-[minmax(0,300px)_repeat(4,minmax(0,1fr))] border-t border-[#FAF9F5]/20 pt-10">
            <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <FlippedWingMark className="h-6 text-[#FAE6DC]" />
                  <span className="hw-gothic text-2xl sm:text-3xl tracking-[-0.03em]">
                    perfelyniX&apos;s
                  </span>
                </div>
                <p className="mt-1 hw-mono text-[10.5px] text-[#FAE6DC]/85">
                  by ynlinix&apos;s
                </p>
                <p className="text-sm text-[#FAF9F5]/75 mt-2.5 max-w-[240px] leading-relaxed">
                  An open-source autonomous agent that lives everywhere you work.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-9 place-items-center rounded-md bg-white/10 hover:bg-[#FAF9F5] hover:text-[#B85635] transition-all duration-150 hover:-translate-y-0.5"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="hw-mono text-[11px] text-[#E39476]/85">perfelyniX&apos;s</div>
              <ul className="space-y-2.5 text-sm text-[#FAF9F5]/88">
                <li>
                  <button type="button" onClick={() => onNavigate("/")} className="nw-nav-link cursor-pointer">
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/#features")} className="nw-nav-link cursor-pointer">
                    Features
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/#portal")} className="nw-nav-link cursor-pointer">
                    Portal
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/#faqs")} className="nw-nav-link cursor-pointer">
                    FAQs
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <div className="hw-mono text-[11px] text-[#E39476]/85">Products</div>
              <ul className="space-y-2.5 text-sm text-[#FAF9F5]/88">
                <li>
                  <button type="button" onClick={() => onNavigate("/")} className="nw-nav-link cursor-pointer">
                    Agent
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/business")} className="nw-nav-link cursor-pointer">
                    Business
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/cloud")} className="nw-nav-link cursor-pointer">
                    In the Cloud
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/compare")} className="nw-nav-link cursor-pointer">
                    Compare
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <div className="hw-mono text-[11px] text-[#E39476]/85">Install</div>
              <ul className="space-y-2.5 text-sm text-[#FAF9F5]/88">
                <li>
                  <button type="button" onClick={() => onNavigate("/#install")} className="nw-nav-link cursor-pointer">
                    Via Terminal
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/#downloads")} className="nw-nav-link cursor-pointer">
                    For macOS
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/#downloads")} className="nw-nav-link cursor-pointer">
                    For Windows
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/#downloads")} className="nw-nav-link cursor-pointer">
                    For Linux
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <div className="hw-mono text-[11px] text-[#E39476]/85">Platform</div>
              <ul className="space-y-2.5 text-sm text-[#FAF9F5]/88">
                <li>
                  <button type="button" onClick={() => onNavigate("/cloud")} className="nw-nav-link cursor-pointer">
                    Cloud Instances
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/business#enterprise")} className="nw-nav-link cursor-pointer">
                    Enterprise SLAs
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate("/compare#field")} className="nw-nav-link cursor-pointer">
                    Agent Matrix
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/14 pt-7 text-xs text-[#FAF9F5]/68">
            <span>© 2026 ynlinix&apos;s · perfelyniX&apos;s · Open Source under the MIT License</span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate("/portal")}
                className="hover:text-[#E39476] transition-colors cursor-pointer"
              >
                ynlinix&apos;s Portal
              </button>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <button
                type="button"
                onClick={() => onNavigate("/terms")}
                className="hover:text-[#E39476] transition-colors cursor-pointer"
              >
                Terms
              </button>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <button
                type="button"
                onClick={() => onNavigate("/privacy")}
                className="hover:text-[#E39476] transition-colors cursor-pointer"
              >
                Privacy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
