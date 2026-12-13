import * as React from "react";
import { FlippedWingMark, ShieldPixelIcon } from "./pixel-icons";

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error.message || "Something went wrong inside the workspace.";
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
      if (parsed && typeof parsed.error === "string") {
        readable = parsed.error.includes("Missing or insufficient permissions")
          ? "Your account does not have permission for this record. Try signing out and back in."
          : parsed.error;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error) {
    console.error("Application ErrorBoundary caught:", error);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-dvh grid place-items-center bg-[#FAF9F5] dark:bg-[#1D1D1B] text-[#141413] dark:text-[#EFECE4] p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#B85635]/20 dark:border-[#E39476]/25 bg-white/90 dark:bg-[#262624]/92 p-7 shadow-[0_24px_64px_rgba(20,20,19,0.22)] backdrop-blur-xl space-y-5">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-[#B85635] dark:text-[#E6A084]">
              <FlippedWingMark className="h-5" />
              <span className="hw-gothic text-xl tracking-[-0.03em]">perfelyniX&apos;s</span>
            </div>
            <span className="grid size-9 place-items-center rounded-xl bg-[#B85635]/10 dark:bg-[#E39476]/14 text-[#B85635] dark:text-[#E6A084]">
              <ShieldPixelIcon className="size-4" />
            </span>
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-bold tracking-tight">Unable to complete that action</h1>
            <p className="text-sm leading-relaxed text-[#6B6860] dark:text-[#DAD3C7]/80">
              {this.state.message}
            </p>
          </div>
          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: "" })}
              className="flex-1 rounded-xl bg-[#B85635] hover:bg-[#D97757] text-[#FAF9F5] px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.href = "/";
              }}
              className="rounded-xl border border-[#B85635]/22 dark:border-white/16 hover:bg-[#B85635]/8 px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }
}
