import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { HermesButton } from "./HermesButton";
import {
  AppleOsIcon,
  ChevronDownPixelIcon,
  LinuxOsIcon,
  WindowsOsIcon,
} from "./pixel-icons";
import { useToast } from "./EditorialToast";

const OPTIONS = [
  { label: "macOS — Apple Silicon & Intel (.dmg)", os: "mac", href: "#install" },
  { label: "Windows — App Installer (.msix)", os: "win", href: "#install" },
  { label: "Windows — Store build", os: "win", href: "#install" },
  { label: "Linux — AppImage (x64)", os: "linux", href: "#install" },
  { label: "Linux — AppImage (arm64)", os: "linux", href: "#install" },
  { label: "Linux — terminal instructions", os: "linux", href: "#install" },
] as const;

function OsGlyph({ os }: { os: (typeof OPTIONS)[number]["os"] }) {
  if (os === "mac") return <AppleOsIcon className="size-3.5 shrink-0" />;
  if (os === "win") return <WindowsOsIcon className="size-3.5 shrink-0" />;
  return <LinuxOsIcon className="size-3.5 shrink-0" />;
}

export function DesktopDownloadMenu({
  onSelectInstaller,
}: {
  onSelectInstaller?: (label: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const { notify } = useToast();

  React.useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div ref={ref} className="relative inline-block" onClick={(e) => e.stopPropagation()}>
      <HermesButton
        variant="secondary"
        mono
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="px-4 py-2.5 text-[12px] font-semibold"
      >
        <AppleOsIcon className="size-3.5" />
        <span>Download desktop app</span>
        <ChevronDownPixelIcon
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </HermesButton>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 top-full mt-2 z-30 w-72 rounded-2xl border border-[#B85635]/22 dark:border-[#E39476]/28 bg-[#FAF9F5]/95 dark:bg-[#191917]/95 backdrop-blur-2xl p-1.5 text-[#141413] dark:text-[#FAF9F5] shadow-[0_20px_50px_rgba(20,20,19,0.28)]"
          >
            {OPTIONS.map((opt) => (
              <a
                key={opt.label}
                href={opt.href}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  onSelectInstaller?.(opt.label);
                  notify({
                    tone: "info",
                    title: "Installer ready",
                    description: opt.label,
                  });
                  document.getElementById("install")?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium hover:bg-[#B85635] hover:text-[#FAF9F5] transition-colors"
              >
                <OsGlyph os={opt.os} />
                <span className="truncate">{opt.label}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
