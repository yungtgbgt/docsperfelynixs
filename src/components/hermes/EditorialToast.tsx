import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckPixelIcon,
  ClosePixelIcon,
  ShieldPixelIcon,
  SuryaEmblemIcon,
} from "./pixel-icons";

export type ToastTone = "success" | "info" | "error";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
  durationMs: number;
}

interface ToastContextValue {
  notify: (input: {
    title: string;
    description?: string;
    tone?: ToastTone;
    durationMs?: number;
  }) => void;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const TONE_STYLES: Record<
  ToastTone,
  {
    badge: string;
    bar: string;
    eyebrow: string;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  success: {
    badge:
      "bg-gradient-to-br from-[#B85635] to-[#D97757] text-[#FAF9F5] ring-1 ring-[#E39476]/45 shadow-[0_6px_16px_rgba(184,86,53,0.32)]",
    bar: "from-[#B85635] via-[#D97757] to-[#E39476]",
    eyebrow: "text-[#B85635] dark:text-[#E6A084]",
    label: "Completed",
    Icon: CheckPixelIcon,
  },
  info: {
    badge:
      "bg-[#B85635]/10 dark:bg-[#E39476]/14 text-[#B85635] dark:text-[#E6A084] ring-1 ring-[#B85635]/20 dark:ring-[#E39476]/32",
    bar: "from-[#D97757]/80 via-[#E39476] to-[#F0BEA9]",
    eyebrow: "text-[#B85635]/85 dark:text-[#E6A084]",
    label: "perfelyniX's",
    Icon: SuryaEmblemIcon,
  },
  error: {
    badge:
      "bg-[#B91C1C]/12 dark:bg-[#EF4444]/18 text-[#991B1B] dark:text-[#FCA5A5] ring-1 ring-[#DC2626]/30",
    bar: "from-[#991B1B] via-[#DC2626] to-[#F87171]",
    eyebrow: "text-[#991B1B] dark:text-[#FCA5A5]",
    label: "Attention",
    Icon: ShieldPixelIcon,
  },
};

export function EditorialToastCard({
  title,
  description,
  tone = "info",
  durationMs = 3400,
  compact = false,
  onDismiss,
}: {
  title: string;
  description?: string;
  tone?: ToastTone;
  durationMs?: number;
  compact?: boolean;
  onDismiss?: () => void;
}) {
  const style = TONE_STYLES[tone];
  const Icon = style.Icon;

  return (
    <motion.div
      layout
      role={tone === "error" ? "alert" : "status"}
      initial={{ opacity: 0, y: 16, scale: 0.96, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 10, scale: 0.96, filter: "blur(3px)" }}
      transition={{ duration: 0.28, ease: EASE_OUT }}
      className={`pointer-events-auto relative overflow-hidden rounded-2xl border border-[#B85635]/18 dark:border-[#E39476]/26 bg-[#FAF9F5]/94 dark:bg-[#242422]/94 text-[#141413] dark:text-[#FAF9F5] backdrop-blur-2xl shadow-[0_18px_46px_rgba(20,20,19,0.24),inset_0_1px_0_rgba(255,255,255,0.72)] dark:shadow-[0_20px_52px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(217,119,87,0.18)] ${
        compact ? "w-full max-w-[300px]" : "w-full sm:w-[348px]"
      }`}
    >
      {/* Subtle warm radial corner glint */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 size-28 rounded-full bg-[#E39476]/18 dark:bg-[#E39476]/12 blur-2xl"
      />

      <div className={`relative flex items-start gap-3 ${compact ? "px-3.5 py-2.5" : "px-4 py-3.5"}`}>
        <span
          className={`grid shrink-0 place-items-center rounded-xl ${style.badge} ${
            compact ? "size-7 mt-0.5" : "size-8 mt-0.5"
          }`}
        >
          <Icon className={compact ? "size-3.5" : "size-4"} />
        </span>

        <div className="min-w-0 flex-1 space-y-0.5 pr-1">
          {!compact && (
            <div className={`hw-mono text-[9.5px] font-semibold tracking-[0.12em] ${style.eyebrow}`}>
              {style.label}
            </div>
          )}
          <p className={`${compact ? "text-[12px]" : "text-[13px]"} font-semibold leading-snug tracking-[-0.01em]`}>
            {title}
          </p>
          {description && (
            <p className={`${compact ? "text-[11px]" : "text-[12px]"} leading-relaxed text-[#6B6860] dark:text-[#CFCBC1]/78`}>
              {description}
            </p>
          )}
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="grid size-6 shrink-0 place-items-center rounded-lg text-[#6B6860]/75 dark:text-[#CFCBC1]/60 hover:bg-[#B85635]/10 dark:hover:bg-white/10 hover:text-[#B85635] dark:hover:text-[#FAF9F5] transition-colors cursor-pointer"
          >
            <ClosePixelIcon className="size-3" />
          </button>
        )}
      </div>

      {/* Smooth draining hairline timer */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: durationMs / 1000, ease: "linear" }}
        style={{ transformOrigin: "left center" }}
        className={`h-[2px] w-full bg-gradient-to-r ${style.bar}`}
      />
    </motion.div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const timersRef = React.useRef<Map<string, number>>(new Map());

  const dismiss = React.useCallback((id: string) => {
    const existing = timersRef.current.get(id);
    if (existing) {
      window.clearTimeout(existing);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = React.useCallback(
    ({
      title,
      description,
      tone = "info",
      durationMs,
    }: {
      title: string;
      description?: string;
      tone?: ToastTone;
      durationMs?: number;
    }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const ms = durationMs ?? (tone === "error" ? 5200 : 3400);
      setToasts((prev) => [...prev.slice(-2), { id, title, description, tone, durationMs: ms }]);
      const handle = window.setTimeout(() => dismiss(id), ms);
      timersRef.current.set(id, handle);
    },
    [dismiss],
  );

  React.useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((h) => window.clearTimeout(h));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ notify, dismiss }}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-none fixed bottom-[84px] md:bottom-6 right-3 left-3 sm:left-auto sm:right-6 z-[140] flex flex-col items-end gap-2.5"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((item) => (
            <EditorialToastCard
              key={item.id}
              title={item.title}
              description={item.description}
              tone={item.tone}
              durationMs={item.durationMs}
              onDismiss={() => dismiss(item.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
