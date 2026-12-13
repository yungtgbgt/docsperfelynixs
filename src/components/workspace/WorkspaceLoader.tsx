import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ART_ASTROLABE } from "../hermes/majapahit-assets";
import { FlippedWingMark, SuryaEmblemIcon } from "../hermes/pixel-icons";

export type WorkspaceLoaderPhase = "auth" | "workspace" | "studio";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const PHASE_STEPS: Record<WorkspaceLoaderPhase, string[]> = {
  auth: ["Verifying your session"],
  workspace: [
    "Entering ynlinix's Portal",
    "Syncing agents and Lontar memory",
    "Preparing your workspace",
  ],
  studio: [
    "Opening Agent Chat Studio",
    "Syncing conversations and tools",
    "Preparing studio canvas",
  ],
};

const COMPASS_TICKS = Array.from({ length: 32 }, (_, idx) => ({
  angle: idx * (360 / 32),
  major: idx % 4 === 0,
}));

function formatFirstName(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim();
  if (!cleaned) return null;
  const base = cleaned.includes("@") ? cleaned.split("@")[0] : cleaned.split(/\s+/)[0];
  const safe = base.replace(/[._-]+/g, " ").trim().slice(0, 28);
  if (!safe) return null;
  return safe.charAt(0).toUpperCase() + safe.slice(1);
}

export function WorkspaceLoader({
  phase = "workspace",
  surface = "portal",
  userLabel,
}: {
  phase?: WorkspaceLoaderPhase;
  surface?: "portal" | "studio";
  userLabel?: string | null;
}) {
  const steps = PHASE_STEPS[phase];
  const [stepIdx, setStepIdx] = React.useState(0);

  React.useEffect(() => {
    setStepIdx(0);
    if (steps.length <= 1) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 950);
    return () => window.clearInterval(id);
  }, [phase, steps.length]);

  const greetingName = React.useMemo(() => formatFirstName(userLabel), [userLabel]);
  const eyebrow =
    surface === "studio"
      ? "by ynlinix's · Agent Studio"
      : "by ynlinix's · Portal";

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={steps[stepIdx]}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.018 }}
      transition={{ duration: 0.34, ease: EASE_OUT }}
      className="relative h-dvh w-full overflow-hidden bg-[#141413] text-[#FAF9F5] select-none flex items-center justify-center"
    >
      {/* Top royal Majapahit hairline ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#7B351E] via-[#D97757] to-[#E39476]"
      />

      {/* Atmospheric Surya Majapahit engraving plate */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: [0.16, 0.24, 0.16], scale: [1.04, 1.0, 1.04] }}
        transition={{
          opacity: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 11, repeat: Infinity, ease: "easeInOut" },
        }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={ART_ASTROLABE}
          alt=""
          draggable={false}
          className="pointer-events-none select-none size-full object-cover object-center mix-blend-screen grayscale sepia-[.35] contrast-125"
        />
      </motion.div>

      {/* Deep radial vignette + diffused crimson-gold core luminescence */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(193,95,60,0.34)_0%,rgba(20,20,19,0.82)_42%,rgba(17,17,16,0.98)_76%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.94, 1.08, 0.94] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 size-[340px] sm:size-[420px] rounded-full bg-[radial-gradient(circle,rgba(217,119,87,0.16)_0%,rgba(217,119,87,0.20)_44%,transparent_72%)] blur-2xl"
      />

      {/* Architectural inset hairline frame & corner registration ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#E39476]/12"
      >
        <span className="absolute -top-px -left-px size-3 border-t-[1.5px] border-l-[1.5px] border-[#E39476]/55" />
        <span className="absolute -top-px -right-px size-3 border-t-[1.5px] border-r-[1.5px] border-[#E39476]/55" />
        <span className="absolute -bottom-px -left-px size-3 border-b-[1.5px] border-l-[1.5px] border-[#E39476]/55" />
        <span className="absolute -bottom-px -right-px size-3 border-b-[1.5px] border-r-[1.5px] border-[#E39476]/55" />
      </div>

      {/* Parting vertical Candi Bentar portal hairlines */}
      <motion.div
        aria-hidden="true"
        initial={{ x: 64, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.95, ease: EASE_OUT }}
        className="pointer-events-none hidden sm:block absolute inset-y-7 left-[calc(50%-210px)] w-px bg-gradient-to-b from-transparent via-[#E39476]/16 to-transparent"
      />
      <motion.div
        aria-hidden="true"
        initial={{ x: -64, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.95, ease: EASE_OUT }}
        className="pointer-events-none hidden sm:block absolute inset-y-7 right-[calc(50%-210px)] w-px bg-gradient-to-b from-transparent via-[#E39476]/16 to-transparent"
      />

      {/* Center ceremonial stack */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 -mt-3">
        {/* Rotating Surya compass seal + beveled wing crest */}
        <motion.div
          initial={{ opacity: 0.9, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="relative grid size-[196px] sm:size-[216px] place-items-center"
        >
          {/* Expanding hairline ripple halos */}
          {[0, 1.4].map((delay) => (
            <motion.span
              key={delay}
              aria-hidden="true"
              initial={{ scale: 0.58, opacity: 0.48 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{
                duration: 2.8,
                delay,
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute size-[176px] rounded-full border border-[#E39476]/40"
            />
          ))}

          {/* Outer slowly rotating 32-tick Surya Majapahit compass */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute inset-0 size-full text-[#E39476]"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.26"
              strokeWidth="1"
            />
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.78"
              strokeWidth="1.5"
              strokeDasharray="42 118 18 142"
              strokeLinecap="round"
            />
            {COMPASS_TICKS.map((tick) => (
              <line
                key={tick.angle}
                x1="110"
                y1={tick.major ? "9" : "14"}
                x2="110"
                y2={tick.major ? "22" : "18.5"}
                stroke="currentColor"
                strokeOpacity={tick.major ? "0.72" : "0.28"}
                strokeWidth={tick.major ? "1.4" : "0.95"}
                transform={`rotate(${tick.angle} 110 110)`}
              />
            ))}
          </motion.svg>

          {/* Inner counter-rotating fine filigree ring */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="pointer-events-none absolute inset-0 size-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="110"
              cy="110"
              r="76"
              fill="none"
              stroke="#F2C6B4"
              strokeOpacity="0.4"
              strokeWidth="1.1"
              strokeDasharray="2.2 6.8"
            />
            <circle
              cx="110"
              cy="110"
              r="65"
              fill="none"
              stroke="#D97757"
              strokeOpacity="0.58"
              strokeWidth="1.1"
              strokeDasharray="62 42"
            />
          </motion.svg>

          {/* Subtle breathing Surya emblem aura inside the orbit */}
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 45, opacity: [0.22, 0.36, 0.22] }}
            transition={{ duration: 4.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="pointer-events-none absolute text-[#E39476]"
          >
            <SuryaEmblemIcon className="size-[126px]" />
          </motion.span>

          {/* Beveled royal maroon crest holding the flipped wing mark */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="relative grid size-[96px] sm:size-[104px] place-items-center overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_26%,#D47150_0%,#9A4428_54%,#191917_100%)] ring-1 ring-[#E39476]/65 shadow-[0_24px_56px_rgba(193,95,60,0.62),inset_0_1px_0_rgba(255,248,242,0.38)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[5px] rounded-[19px] border border-[#E39476]/28"
            />
            {/* Molten-gold diagonal shimmer glint */}
            <motion.span
              aria-hidden="true"
              initial={{ x: "-145%" }}
              animate={{ x: "185%" }}
              transition={{
                duration: 1.45,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="pointer-events-none absolute inset-y-[-20%] w-11 rotate-[24deg] bg-gradient-to-r from-transparent via-[#FAF9F5]/40 to-transparent blur-[1px]"
            />
            <FlippedWingMark className="relative z-10 h-14 sm:h-[60px] text-[#FAE6DC] drop-shadow-[0_4px_14px_rgba(12,12,11,0.75)]" />
          </motion.div>
        </motion.div>

        {/* Brand headline lockup — immediately crisp with subtle upward settle */}
        <motion.div
          initial={{ opacity: 0.75, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: EASE_OUT }}
          className="mt-4 flex items-center gap-2 hw-mono text-[10.5px] font-medium tracking-[0.22em] text-[#E39476]"
        >
          <span>{eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ y: 12, opacity: 0.8 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.48, ease: EASE_OUT }}
          className="mt-1.5 font-[family-name:var(--font-heading)] text-[48px] sm:text-[58px] font-light leading-[1.02] tracking-[-0.025em] text-[#FAF9F5] drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
        >
          perfelyni<span className="text-[#EDB59E]">X</span>&apos;s
        </motion.h1>

        {greetingName && (
          <motion.p
            initial={{ opacity: 0.7, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="mt-2 text-[13.5px] text-[#E4E1D7]/82"
          >
            Welcome back, <span className="font-medium text-[#FAF9F5]">{greetingName}</span>
          </motion.p>
        )}

        {/* Hairline molten-gold traveling progress track */}
        <motion.div
          initial={{ opacity: 0.85, scaleX: 0.88 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mt-6 flex items-center gap-2.5 w-60 sm:w-72"
        >
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#E39476]/70 shrink-0" />
          <div className="relative h-[2px] flex-1 overflow-hidden bg-[#E5E2D9]/16">
            <motion.span
              aria-hidden="true"
              initial={{ x: "-60%" }}
              animate={{ x: "230%" }}
              transition={{
                duration: 1.55,
                repeat: Infinity,
                ease: [0.42, 0, 0.22, 1],
              }}
              className="absolute inset-y-0 left-0 w-[46%] bg-gradient-to-r from-transparent via-[#E39476] to-[#FAF9F5]"
            />
          </div>
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-[#E39476]/70 shrink-0" />
        </motion.div>

        {/* Cross-fading phase phrase & understated step hairline marks */}
        <div className="mt-4 h-5 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${phase}-${stepIdx}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="text-[12.5px] tracking-[0.02em] text-[#D6D3C9]/78"
            >
              {steps[stepIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {steps.length > 1 && (
          <div aria-hidden="true" className="mt-3.5 flex items-center gap-1.5">
            {steps.map((label, idx) => (
              <span
                key={label}
                className={`h-[2px] rounded-full transition-all duration-500 ${
                  idx === stepIdx
                    ? "w-6 bg-[#E39476]"
                    : idx < stepIdx
                      ? "w-2.5 bg-[#D97757]"
                      : "w-2 bg-[#E5E2D9]/18"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Subtle architectural footer mark */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="pointer-events-none absolute bottom-8 sm:bottom-11 hw-mono text-[9.5px] tracking-[0.22em] text-[#B8B5AB]/42"
      >
        perfelyniX&apos;s by ynlinix&apos;s
      </motion.div>
    </motion.div>
  );
}
