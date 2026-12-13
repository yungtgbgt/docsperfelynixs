import * as React from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline-paper";

interface HermesButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  mono?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[#B85635] text-[#FAF9F5] hover:bg-[#C46240] shadow-[0_1px_0_rgba(255,240,214,0.16)_inset]",
  secondary:
    "bg-[#FAF9F5] text-[#B85635] hover:bg-white shadow-[0_6px_22px_rgba(20,20,19,0.28)]",
  ghost:
    "bg-[#FAF9F5]/14 text-current hover:bg-[#FAF9F5]/24 border border-[#E39476]/35",
  "outline-paper":
    "bg-transparent text-current border border-current/28 hover:bg-[#B85635] hover:text-[#FAF9F5] hover:border-[#B85635]",
};

export function HermesButton({
  variant = "secondary",
  mono = false,
  className = "",
  children,
  type = "button",
  ...props
}: HermesButtonProps) {
  return (
    <button
      type={type}
      className={`hermes-button group relative inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer overflow-hidden transition-[background-color,color,border-color,transform,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.975] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
        mono ? "hw-mono" : ""
      } ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      <span className="hermes-button-hover-border" aria-hidden="true" />
      <span className="hermes-btn-sheen" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
