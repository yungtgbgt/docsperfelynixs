import * as React from "react";
import { signInWithPopup } from "firebase/auth";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { auth, googleProvider } from "../../lib/firebase";
import { useToast } from "../hermes/EditorialToast";
import { ART_ASTROLABE, ART_CONSERVATORY } from "../hermes/majapahit-assets";
import {
  BotPixelIcon,
  ClockPixelIcon,
  FlippedWingMark,
  MemoryPixelIcon,
  SuryaEmblemIcon,
} from "../hermes/pixel-icons";

type AuthMode = "signin" | "signup";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const PILLARS = [
  {
    icon: BotPixelIcon,
    title: "Multi-agent Bot Mode",
    detail: "Dedicated personas with custom instructions, accents, and model routing.",
  },
  {
    icon: MemoryPixelIcon,
    title: "Persistent Lontar Memory",
    detail: "Pin brand facts and reusable procedural skills that ground every reply.",
  },
  {
    icon: ClockPixelIcon,
    title: "Scheduled Cloud Routines",
    detail: "Execute recurring briefs on demand and archive outputs straight to Library.",
  },
] as const;

function GoogleColorMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[19px] shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3a7.17 7.17 0 0 1-10.67-3.77H1.4v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.39 14.33A7.2 7.2 0 0 1 5 12c0-.81.14-1.6.39-2.33V6.58H1.4A12 12 0 0 0 0 12c0 1.94.46 3.77 1.4 5.42l3.99-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.4 6.58l3.99 3.09A7.17 7.17 0 0 1 12 4.75Z"
      />
    </svg>
  );
}

function mapAuthError(err: unknown): string {
  const code =
    err && typeof err === "object" && "code" in err ? String((err as { code?: unknown }).code) : "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return "Sign-in window was closed before finishing. Click the button again whenever you're ready.";
  }
  if (code === "auth/popup-blocked") {
    return "Your browser blocked the Google sign-in popup. Allow popups for this site and try again.";
  }
  if (code === "auth/unauthorized-domain") {
    return "This preview domain is not yet authorized in Firebase Authentication settings.";
  }
  if (code === "auth/network-request-failed") {
    return "Network connection interrupted. Check your connection and try again.";
  }
  return "Could not complete Google sign-in. Please try again in a moment.";
}

export function AuthPortal({
  onNavigate,
  onSignedIn,
}: {
  onNavigate: (href: string) => void;
  onSignedIn: () => void;
}) {
  const { notify } = useToast();
  const [mode, setMode] = React.useState<AuthMode>("signin");
  const [busy, setBusy] = React.useState(false);
  const [errorText, setErrorText] = React.useState<string | null>(null);

  const handleGoogleAuth = async () => {
    if (busy) return;
    setBusy(true);
    setErrorText(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const firstName = cred.user.displayName?.split(" ")[0] || "back";
      notify({
        tone: "success",
        title: `Welcome, ${firstName}`,
        description: "Your perfelyniX's by ynlinix's workspace is ready.",
      });
      onSignedIn();
    } catch (err) {
      const message = mapAuthError(err);
      setErrorText(message);
      notify({
        tone: "error",
        title: "Sign-in paused",
        description: message,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-dvh grid lg:grid-cols-[1.08fr_0.92fr] bg-[#FAF9F5] dark:bg-[#1B1B19] text-[#141413] dark:text-[#FAF9F5]">
      {/* Left sculptural Majapahit showcase (desktop) */}
      <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#8C3E24] dark:bg-[#181816] text-[#FAF9F5] p-12 xl:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_62%_at_25%_18%,rgba(217,119,87,0.68),transparent_70%),linear-gradient(165deg,#261611_0%,#B85635_48%,#1A120F_100%)]"
        />
        <img
          src={ART_CONSERVATORY}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none select-none absolute inset-0 size-full object-cover object-center opacity-30 mix-blend-screen grayscale sepia-[.32] contrast-110"
        />
        <img
          src={ART_ASTROLABE}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none select-none absolute -bottom-36 -right-32 w-[560px] max-w-none opacity-22 mix-blend-screen grayscale sepia-[.32] contrast-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141413]/92 via-transparent to-[#141413]/52"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-8 right-0 w-px bg-gradient-to-b from-transparent via-[#E39476]/40 to-transparent"
        />

        {/* Brand top bar */}
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="group inline-flex items-center gap-3 text-left cursor-pointer"
          >
            <FlippedWingMark className="h-8 text-[#E39476] transition-transform duration-300 group-hover:-rotate-[34deg] group-hover:scale-105" />
            <div>
              <span className="hw-gothic block text-[30px] leading-none tracking-[-0.035em] text-[#FAF9F5]">
                perfelyniX&apos;s
              </span>
              <span className="hw-mono block text-[10px] text-[#E39476]/90 mt-1">
                by ynlinix&apos;s
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF9F5]/18 bg-[#FAF9F5]/[0.06] hover:bg-[#FAF9F5]/[0.14] px-3.5 py-1.5 text-xs font-medium text-[#FAF9F5]/90 transition-colors cursor-pointer"
          >
            <ArrowLeft className="size-3.5" />
            <span>Overview</span>
          </button>
        </div>

        {/* Center editorial thesis */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="relative z-10 max-w-lg space-y-6 my-12"
        >
          <div className="inline-flex items-center gap-2 hw-mono text-[11px] text-[#E39476]">
            <SuryaEmblemIcon className="size-3.5" />
            <span>ynlinix&apos;s Portal</span>
          </div>
          <h1
            className="hw-display-heading text-[#FAF9F5]"
            style={{ fontSize: "clamp(3rem, 4.4vw, 4.5rem)" }}
          >
            One sovereign workspace for every agent.
          </h1>
          <p className="text-[15.5px] leading-relaxed text-[#FAF9F5]/80 max-w-md">
            Step into your private perfelyniX&apos;s console to orchestrate custom bots, curate Lontar memory, trigger live briefings, and sync channels across every device.
          </p>
        </motion.div>

        {/* Bottom 3 clean feature lines */}
        <div className="relative z-10 grid gap-5 border-t border-[#E39476]/24 pt-8 max-w-lg">
          {PILLARS.map(({ icon: Icon, title, detail }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.14 + idx * 0.07, ease: EASE_OUT }}
              className="flex items-start gap-3.5"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#FAF9F5]/10 ring-1 ring-[#E39476]/30 text-[#E39476] mt-0.5">
                <Icon className="size-4" />
              </span>
              <div>
                <h2 className="text-[13.5px] font-semibold text-[#FAF9F5] leading-snug">{title}</h2>
                <p className="text-[12.5px] leading-relaxed text-[#FAF9F5]/68 mt-0.5">{detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </aside>

      {/* Right modern auth column */}
      <main className="relative flex flex-col justify-between p-6 sm:p-10 lg:p-14 xl:p-20 overflow-hidden">
        {/* Faint atmospheric warmth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-120px] size-[420px] rounded-full bg-[#B85635]/[0.07] dark:bg-[#D97757]/18 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-44 left-[-120px] size-[380px] rounded-full bg-[#E39476]/[0.12] dark:bg-[#E39476]/[0.07] blur-[100px]"
        />

        {/* Mobile header bar */}
        <div className="relative z-10 flex items-center justify-between lg:justify-end">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex lg:hidden items-center gap-2.5 cursor-pointer"
          >
            <FlippedWingMark className="h-6 text-[#B85635] dark:text-[#E6A084]" />
            <div className="text-left">
              <span className="hw-gothic block text-[22px] leading-none tracking-[-0.03em]">
                perfelyniX&apos;s
              </span>
              <span className="hw-mono block text-[9px] text-[#6E6B63] dark:text-[#E39476]/80 mt-0.5">
                by ynlinix&apos;s
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex lg:hidden items-center gap-1.5 rounded-full border border-[#B85635]/20 dark:border-white/15 px-3 py-1.5 text-xs font-medium hover:bg-[#B85635]/8 transition-colors cursor-pointer"
          >
            <ArrowLeft className="size-3.5" />
            <span>Home</span>
          </button>

          <span className="hidden lg:inline-flex items-center gap-1.5 hw-mono text-[10.5px] text-[#6E6B63] dark:text-[#B5B2A8]/75">
            <ShieldCheck className="size-3.5 text-[#B85635] dark:text-[#E6A084]" />
            <span>Private owner-isolated vault</span>
          </span>
        </div>

        {/* Centered sculptural auth card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="relative z-10 mx-auto w-full max-w-[420px] my-10"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[#B85635]/16 dark:border-[#E39476]/22 bg-white/88 dark:bg-[#232321]/88 backdrop-blur-2xl shadow-[0_26px_72px_rgba(20,20,19,0.11)] dark:shadow-[0_28px_80px_rgba(0,0,0,0.52)]">
            <div className="p-7 sm:p-9 space-y-7">
              {/* Mobile crest badge */}
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-[#8C3E24] via-[#B85635] to-[#D97757] text-[#E39476] shadow-[0_10px_24px_rgba(184,86,53,0.34)] ring-1 ring-[#E39476]/40">
                  <FlippedWingMark className="h-5" />
                </span>
                <div
                  role="tablist"
                  aria-label="Authentication mode"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#B85635]/14 dark:border-white/12 bg-[#F4EEE4] dark:bg-[#111110] p-1"
                >
                  {(
                    [
                      { id: "signin", label: "Sign in" },
                      { id: "signup", label: "Create" },
                    ] as const
                  ).map((tab) => {
                    const active = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setMode(tab.id);
                          setErrorText(null);
                        }}
                        className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "text-[#FAF9F5]"
                            : "text-[#6B6860] dark:text-[#C7C4BA]/72 hover:text-[#141413] dark:hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="auth-mode-pill"
                            transition={{ type: "spring", stiffness: 460, damping: 34 }}
                            className="absolute inset-0 rounded-lg bg-[#B85635] shadow-sm"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="space-y-2"
                >
                  <h2 className="hw-display-heading text-[2.35rem] leading-[1.04]">
                    {mode === "signin" ? "Welcome back" : "Launch your console"}
                  </h2>
                  <p className="text-[13.5px] leading-relaxed text-[#6B6860] dark:text-[#C7C4BA]/76">
                    {mode === "signin"
                      ? "Continue to your perfelyniX's workspace under ynlinix's Portal."
                      : "Provision your personal cloud workspace with starter agents, memory, and routines in seconds."}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Primary Google OAuth action */}
              <div className="space-y-3.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleGoogleAuth}
                  className="hermes-button group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-[#B85635]/18 dark:border-[#E39476]/30 bg-[#FAF9F5] dark:bg-[#222220] hover:bg-white dark:hover:bg-[#2B2B28] px-5 py-3.5 text-[14.5px] font-semibold text-[#141413] dark:text-[#FAF9F5] shadow-[0_8px_24px_rgba(20,20,19,0.08)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.36)] transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-65 disabled:pointer-events-none cursor-pointer"
                >
                  <span className="hermes-button-hover-border text-[#E39476]" aria-hidden="true" />
                  {busy ? (
                    <Loader2 className="size-[19px] animate-spin text-[#B85635] dark:text-[#E6A084]" />
                  ) : (
                    <GoogleColorMark />
                  )}
                  <span>
                    {busy
                      ? "Connecting to Google..."
                      : mode === "signin"
                        ? "Continue with Google"
                        : "Create workspace with Google"}
                  </span>
                </button>

                <AnimatePresence>
                  {errorText && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div
                        role="alert"
                        className="rounded-xl border border-[#DC2626]/28 bg-[#DC2626]/[0.07] dark:bg-[#EF4444]/14 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#991B1B] dark:text-[#FECACA]"
                      >
                        {errorText}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-t border-[#B85635]/12 dark:border-white/10 pt-5 space-y-2.5 text-[12px] text-[#6B6860] dark:text-[#C7C4BA]/70">
                <div className="flex items-center justify-between">
                  <span>Identity provider</span>
                  <span className="font-semibold text-[#141413] dark:text-[#FAF9F5]">
                    Verified Google Auth
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Default model</span>
                  <span className="font-semibold text-[#B85635] dark:text-[#E6A084]">
                    perfelyniX Surya-4
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Workspace storage</span>
                  <span className="font-semibold text-[#141413] dark:text-[#FAF9F5]">
                    Synced privately to cloud
                  </span>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#7B351E] via-[#D97757] to-[#E39476]"
            />
          </div>

          <p className="mt-5 text-center text-[11.5px] leading-relaxed text-[#6E6B63] dark:text-[#B5B2A8]/62">
            By continuing, you agree to the{" "}
            <button
              type="button"
              onClick={() => onNavigate("/terms")}
              className="underline underline-offset-2 text-[#141413] dark:text-[#FAF9F5] hover:text-[#B85635] dark:hover:text-[#E39476] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>{" "}
            and{" "}
            <button
              type="button"
              onClick={() => onNavigate("/privacy")}
              className="underline underline-offset-2 text-[#141413] dark:text-[#FAF9F5] hover:text-[#B85635] dark:hover:text-[#E39476] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>{" "}
            for your private{" "}
            <span className="font-semibold text-[#141413] dark:text-[#FAF9F5]">ynlinix&apos;s</span>{" "}
            workspace.
          </p>
        </motion.div>

        <div className="relative z-10 flex items-center justify-between text-[11.5px] text-[#6E6B63] dark:text-[#B5B2A8]/60">
          <span>© 2026 ynlinix&apos;s</span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate("/terms")}
              className="hover:text-[#B85635] dark:hover:text-[#E39476] transition-colors cursor-pointer"
            >
              Terms
            </button>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <button
              type="button"
              onClick={() => onNavigate("/privacy")}
              className="hover:text-[#B85635] dark:hover:text-[#E39476] transition-colors cursor-pointer"
            >
              Privacy
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
