import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AppleOsIcon,
  CheckPixelIcon,
  ChevronDownPixelIcon,
  CopyPixelIcon,
  WindowsOsIcon,
} from "./pixel-icons";
import { useToast } from "./EditorialToast";

type PlatformType = "macOS / Linux" | "Windows";

const COMMANDS: Record<PlatformType, string> = {
  "macOS / Linux": "curl -fsSL https://perfelynix.com/install.sh | bash",
  Windows: "irm https://perfelynix.com/install.ps1 | iex",
};

const emptySubscribe = () => () => {};

export function CliInstallBlock() {
  const detected = React.useSyncExternalStore<PlatformType>(
    emptySubscribe,
    () =>
      typeof navigator !== "undefined" && navigator.userAgent.includes("Windows")
        ? "Windows"
        : "macOS / Linux",
    () => "macOS / Linux",
  );
  const [override, setOverride] = React.useState<PlatformType | null>(null);
  const platform = override ?? detected;
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { notify } = useToast();

  React.useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const cmd = COMMANDS[platform];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      // Fallback visual confirmation if clipboard API is restricted inside iframe
    }
    setCopied(true);
    notify({
      tone: "success",
      title: "Command copied",
      description: cmd,
    });
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="install" ref={ref} className="w-full space-y-2.5" onClick={(e) => e.stopPropagation()}>
      <div className="relative inline-block">
        <button
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex items-center gap-2 text-sm font-medium text-current underline decoration-current/55 underline-offset-4 hover:decoration-current cursor-pointer"
        >
          {platform === "Windows" ? (
            <WindowsOsIcon className="size-3.5 opacity-85" />
          ) : (
            <AppleOsIcon className="size-3.5 opacity-85" />
          )}
          <span>{platform}</span>
          <ChevronDownPixelIcon
            className={`size-4 transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`}
          />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-full mt-2 z-30 min-w-[190px] rounded-2xl border border-[#E39476]/30 bg-[#181514]/95 backdrop-blur-2xl p-1.5 shadow-[0_20px_48px_rgba(0,0,0,0.45)]"
            >
              {(["macOS / Linux", "Windows"] as PlatformType[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setOverride(opt);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl text-left px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    platform === opt ? "bg-[#FAF9F5] text-[#B85635]" : "text-white hover:bg-white/12"
                  }`}
                >
                  {opt === "Windows" ? (
                    <WindowsOsIcon className="size-3.5 shrink-0" />
                  ) : (
                    <AppleOsIcon className="size-3.5 shrink-0" />
                  )}
                  <span>{opt}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="hw-install-terminal-body rounded-xl flex items-center justify-between gap-3 px-4 py-3 font-[family-name:var(--font-code)] text-xs sm:text-[13px] text-white">
        <code className="overflow-x-auto mj-scroll-none whitespace-nowrap flex items-center">
          <span className="opacity-50 mr-2 select-none">$</span>
          <span className="text-[#E59D80] mr-1.5">{cmd.split(" ")[0]}</span>
          <span>{cmd.split(" ").slice(1).join(" ")}</span>
          <span className="animate-cursor-blink ml-1 inline-block h-3.5 w-1.5 bg-white/85" aria-hidden="true" />
        </code>
        <button
          type="button"
          aria-label="Copy install command"
          onClick={handleCopy}
          className="shrink-0 rounded-lg p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="block text-[#E6A084]"
              >
                <CheckPixelIcon className="size-4" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="block"
              >
                <CopyPixelIcon className="size-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
