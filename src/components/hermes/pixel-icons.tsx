export function FlippedWingMark({ className = "h-7" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`mj-wing-mask -scale-x-100 -rotate-45 shrink-0 ${className}`}
    />
  );
}

/** Eight-ray geometric Majapahit Surya emblem */
export function SuryaEmblemIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.2 13.7 6.3 18.9 3.6 16.9 8.7 22.8 12 16.9 15.3 18.9 20.4 13.7 17.7 12 22.8 10.3 17.7 5.1 20.4 7.1 15.3 1.2 12 7.1 8.7 5.1 3.6 10.3 6.3 12 1.2Zm0 6.5a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6Zm0 2.3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
    </svg>
  );
}

export function HomePixelIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M11 3h2v2h2v2h2v2h2v2h2v2h-2v8h-5v-6h-4v6H5v-8H3v-2h2V9h2V7h2V5h2V3Zm-4 8v8h1v-6h8v6h1v-8h-2V9h-2V7h-2v2H9v2H7Z" />
    </svg>
  );
}

export function BriefcasePixelIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 3h8v2H8V3ZM6 5h2v2H6V5Zm10 0h2v2h-2V5ZM3 7h18v14H3V7Zm2 2v3h14V9H5Zm0 5v5h14v-5h-5v2h-4v-2H5Z" />
    </svg>
  );
}

export function ChatPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M3 4h18v13H9v2H7v2H5v-4H3V4Zm2 2v9h2v2h1v-2h11V6H5Z" />
    </svg>
  );
}

export function BotPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M11 2h2v3h5v3h3v5h-3v6H6v-6H3V8h3V5h5V2ZM8 7v10h8V7H8Zm1 3h2v2H9v-2Zm4 0h2v2h-2v-2Zm-3 4h4v1.5h-4V14Z" />
    </svg>
  );
}

export function PlugPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 2h2v5H8V2Zm6 0h2v5h-2V2ZM5 7h14v2h-1v4h-2v2h-3v7h-2v-7H8v-2H6V9H5V7Zm3 2v4h8V9H8Z" />
    </svg>
  );
}

export function BellPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M11 2h2v2h3v2h2v7h2v3H4v-3h2V6h2V4h3V2ZM8 6v8h8V6H8Zm2 12h4v2h-4v-2Z" />
    </svg>
  );
}

export function SettingsPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 2h4v3h2l2-2 3 3-2 2v2h3v4h-3v2l2 2-3 3-2-2h-2v3h-4v-3H8l-2 2-3-3 2-2v-2H2v-4h3V8L3 6l3-3 2 2h2V2Zm2 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
  );
}

export function MicPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9 2h6v10H9V2Zm2 2v6h2V4h-2ZM6 10h2v3h8v-3h2v4h-2v2h-3v4h3v2H8v-2h3v-4H8v-2H6v-4Z" />
    </svg>
  );
}

export function ClosePixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M3 3h2v2H3V3Zm2 2h2v2H5V5Zm2 2h2v2H7V7Zm2-2h2v2H9V5Zm2-2h2v2h-2V3ZM5 9h2v2H5V9Zm-2 2h2v2H3v-2Zm6-2h2v2H9V9Zm2 2h2v2h-2v-2Z" />
    </svg>
  );
}

export function ArrowDownPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 20h16v2H4zm7-18h2v16h-2zm2 12h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2zm-8 4h2v2H9zm-2-2h2v2H7zm-2-2h2v2H5z" />
    </svg>
  );
}

export function ArrowRightPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 11h14v2H4v-2Zm10-4h2v2h-2V7Zm2 2h2v2h-2V9Zm-2 6h2v2h-2v-2Zm2-2h2v2h-2v-2Zm-4-8h2v2h-2V5Zm0 12h2v2h-2v-2Z" />
    </svg>
  );
}

export function FeaturesSparkleIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M2 15h2v2H2zm0 4h2v-2H2zm20-4h-2v2h2zm0 4h-2v-2h2zM4 13h4v2H4zm0 8h4v-2H4zm16-8h-4v2h4zm0 8h-4v-2h4zM8 11h8v2H8zm0 12h8v-2H8zm2-8h4v4h-4zm1-6V5h2v4zM3 7V5h2v2zm2 2V7h2v2zm14-2V5h2v2zm-2 2V7h2v2zM9 5V3h2v2zM1 5V3h2v2zm16 0V3h2v2zm-6-2V1h2v2zM3 3V1h2v2zm16 0V1h2v2zm-6 2V3h2v2zM5 5V3h2v2zm16 0V3h2v2z" />
    </svg>
  );
}

export function CheckPixelIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z" />
    </svg>
  );
}

export function GlobePixelIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6 2h12v2H6zm0 18h12v2H6zM4 4h2v2H4zm5 0h2v2H9zm0 14h2v2H9zm4 0h2v2h-2zM7 6h2v12H7zm8 0h2v12h-2zm-2-2h2v2h-2zm7 0h-2v2h2zM2 6h2v12H2zm20 0h-2v12h2zM4 18h2v2H4zm16 0h-2v2h2z" />
      <path d="M3 11h18v2H3z" />
    </svg>
  );
}

export function DesktopPixelIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 3h16v2H4zm0 16h16v2H4zM2 5h2v14H2zm18 0h2v14h-2zM4 7h16v2H4zm8-2h2v2h-2zm4 0h2v2h-2z" />
    </svg>
  );
}

export function TerminalPixelIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM6 16h2v2H6zm2-2h2v2H8zm-2-2h2v2H6z" />
    </svg>
  );
}

export function ExternalArrowPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z" />
      <path d="M21 3h-8v2h8V3Z" />
    </svg>
  );
}

export function ChevronDownPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z" />
    </svg>
  );
}

export function CopyPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6 6h16v2H6zM2 2h16v2H2zm4 6h2v12H6zM2 4h2v12H2zm4 16h16v2H6zM20 8h2v12h-2zm-4-4h2v2h-2zM2 16h4v2H2z" />
    </svg>
  );
}

export function DocsPixelIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6 4H4v16h2zm10-2H6v2h10zm4 4h-2v14h2zm-2 14H6v2h12zM16 4h2v2h-2zm-4 0h2v6h-2z" />
      <path d="M12 8h6v2h-6zm-4 8h8v2H8zm0-4h8v2H8zm0-4h2v2H8z" />
    </svg>
  );
}

export function PhonePixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 1h5v2H4zm5 2h2v4H9zM7 7h2v4H7zm-3 5h2v2H4zM2 3h2v9H2zm7 8h2v2H9zm2 2h2v2h-2zm2 2h4v2h-4zm4-2h4v2h-4zm4 2h2v5h-2zM6 14h2v2H6zm2 2h2v2H8zm2 2h2v2h-2zm2 2h9v2h-9z" />
    </svg>
  );
}

export function PlusPixelIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z" />
    </svg>
  );
}

export function MinusPixelIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 11h16v2H4z" />
    </svg>
  );
}

export function CloudPixelIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9 5h6v2H9V5ZM7 7h2v2H7V7Zm8 0h2v2h-2V7ZM5 9h2v2H5V9Zm12 1h3v2h-3v-2ZM3 11h2v5H3v-5Zm17 1h2v4h-2v-4ZM5 16h15v2H5v-2Z" />
    </svg>
  );
}

export function MemoryPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M7 2h2v2H7V2Zm4 0h2v2h-2V2Zm4 0h2v2h-2V2ZM5 4h14v2H5V4ZM3 6h2v12H3V6Zm16 0h2v12h-2V6ZM5 18h14v2H5v-2ZM7 20h2v2H7v-2Zm4 0h2v2h-2v-2Zm4 0h2v2h-2v-2ZM8 8h8v8H8V8Zm2 2v4h4v-4h-4Z" />
    </svg>
  );
}

export function ClockPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 2h8v2H8V2ZM6 4h2v2H6V4Zm10 0h2v2h-2V4ZM4 6h2v2H4V6Zm14 0h2v2h-2V6ZM2 8h2v8H2V8Zm18 0h2v8h-2V8ZM4 16h2v2H4v-2Zm14 0h2v2h-2v-2ZM6 18h2v2H6v-2Zm10 0h2v2h-2v-2ZM8 20h8v2H8v-2Zm3-13h2v6h4v2h-6V7Z" />
    </svg>
  );
}

export function DelegatePixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9 3h6v5H9V3Zm2 2v1h2V5h-2Zm0 3h2v4h6v3h-2v-1H7v1H5v-3h6V8ZM3 15h6v6H3v-6Zm2 2v2h2v-2H5Zm10-2h6v6h-6v-6Zm2 2v2h2v-2h-2Z" />
    </svg>
  );
}

export function SearchPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M7 3h6v2H7V3ZM5 5h2v2H5V5Zm8 0h2v2h-2V5ZM3 7h2v6H3V7Zm12 0h2v6h-2V7ZM5 13h2v2H5v-2Zm8 0h2v2h-2v-2ZM7 15h6v2H7v-2Zm8 0h2v2h-2v-2Zm2 2h2v2h-2v-2Zm2 2h2v2h-2v-2Z" />
    </svg>
  );
}

export function ShieldPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 3h16v2H4V3ZM2 5h2v7H2V5Zm18 0h2v7h-2V5ZM4 12h2v3H4v-3Zm14 0h2v3h-2v-3ZM6 15h2v2H6v-2Zm10 0h2v2h-2v-2ZM8 17h2v2H8v-2Zm6 0h2v2h-2v-2Zm-4 2h4v2h-4v-2Zm1-10h2v5h-2V9Z" />
    </svg>
  );
}

export function BoltPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2h4v2h-2v2h-2v2h-2v2h7v2h-2v2h-2v2h-2v2H9v4H7v-4h2v-2h2v-2h2v-2H6v-2h2V8h2V6h2V2Z" />
    </svg>
  );
}

export function ComparePixelIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M3 4h8v16H3V4Zm2 2v12h4V6H5Zm8-2h8v16h-8V4Zm2 2v12h4V6h-4Zm-9 2h2v2H6V8Zm0 4h2v2H6v-2Zm10-4h2v2h-2V8Zm0 4h2v2h-2v-2Z" />
    </svg>
  );
}

export function LinkPixelIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 6h6v2H4V6ZM2 8h2v8H2V8Zm2 8h6v2H4v-2Zm10-10h6v2h-6V6Zm6 2h2v8h-2V8Zm-6 8h6v2h-6v-2Zm-6-5h8v2H8v-2Z" />
    </svg>
  );
}

export function FeatureGlyph({ kind, className = "size-4" }: { kind: string; className?: string }) {
  switch (kind) {
    case "connect":
      return <LinkPixelIcon className={className} />;
    case "memory":
      return <MemoryPixelIcon className={className} />;
    case "schedule":
      return <ClockPixelIcon className={className} />;
    case "delegate":
      return <DelegatePixelIcon className={className} />;
    case "search":
      return <SearchPixelIcon className={className} />;
    case "sandbox":
      return <ShieldPixelIcon className={className} />;
    case "cloud":
      return <CloudPixelIcon className={className} />;
    case "deploy":
      return <BoltPixelIcon className={className} />;
    default:
      return <FeaturesSparkleIcon className={className} />;
  }
}

export function AppleOsIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 19" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.15 10.02c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.59-2.98-1.61-1.26-.13-2.48.75-3.12.75-.65 0-1.64-.73-2.7-.71-1.38.02-2.67.81-3.38 2.05-1.45 2.51-.37 6.23 1.03 8.27.69 1 1.51 2.12 2.58 2.08 1.04-.04 1.43-.67 2.69-.67 1.25 0 1.61.67 2.7.65 1.12-.02 1.82-1.01 2.5-2.02.8-1.16 1.12-2.29 1.14-2.35-.03-.01-2.19-.84-2.22-3.34ZM11.1 3.96c.57-.7.96-1.66.85-2.63-.83.03-1.84.55-2.43 1.24-.52.61-.99 1.6-.86 2.54.92.07 1.87-.46 2.44-1.15Z" />
    </svg>
  );
}

export function WindowsOsIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M1 2.5 7.4 1.6v6H1V2.5Zm7.2-1L15 .6v7H8.2v-6ZM1 8.4h6.4v6L1 13.5V8.4Zm7.2 0H15v7l-6.8-.9V8.4Z" />
    </svg>
  );
}

export function LinuxOsIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9 2h6v2h2v4h-1v2l2 3v4h-2v2h3v2h-6v-1h-2v1H5v-2h3v-2H6v-4l2-3V8H7V4h2V2Zm1 4v2h1V6h-1Zm3 0v2h1V6h-1Zm-2 3v1h2V9h-2Zm-1 3-1 3v2h6v-2l-1-3h-4Z" />
    </svg>
  );
}

export function ThemeFoldTriangle({ className = "size-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 0h12v12L0 0Z" />
    </svg>
  );
}

export function SocialDiscordIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M25.115 7.68A21 21 0 0 0 19.767 6c-.23.416-.499.977-.685 1.422q-2.99-.45-5.926 0A15 15 0 0 0 12.463 6 21 21 0 0 0 7.11 7.685c-3.384 5.114-4.301 10.1-3.843 15.017 2.245 1.676 4.42 2.694 6.559 3.36.528-.726.999-1.499 1.404-2.313a14 14 0 0 1-2.212-1.076q.279-.207.543-.43c4.265 1.995 8.899 1.995 13.113 0q.266.223.542.43c-.701.422-1.444.785-2.216 1.078.406.812.874 1.587 1.404 2.314 2.141-.667 4.318-1.685 6.563-3.363.538-5.7-.92-10.64-3.853-15.022M11.812 19.678c-1.28 0-2.33-1.195-2.33-2.65 0-1.456 1.028-2.653 2.33-2.653s2.353 1.195 2.33 2.653c.003 1.455-1.027 2.65-2.33 2.65m8.612 0c-1.28 0-2.33-1.195-2.33-2.65 0-1.456 1.027-2.653 2.33-2.653s2.352 1.195 2.33 2.653c0 1.455-1.027 2.65-2.33 2.65" />
    </svg>
  );
}

export function SocialXIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M23.234 5h3.98l-8.693 9.936L28.75 27.83h-8.008l-6.273-8.2-7.176 8.2H3.309l9.297-10.629L3 5h8.211l5.672 7.496zm-1.398 20.453h2.205L10.01 7.258H7.645z" fill="currentColor" />
    </svg>
  );
}

export function SocialGithubIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M14.0713 21.7734C10.8486 21.3701 8.57812 18.9757 8.57812 15.8755C8.57812 14.6153 9.01758 13.2542 9.75 12.3469C9.4326 11.5151 9.48143 9.75076 9.84766 9.01984C10.8242 8.8938 12.1426 9.42311 12.9238 10.154C13.8516 9.85158 14.8281 9.70035 16.0244 9.70035C17.2207 9.70035 18.1973 9.85158 19.0762 10.1288C19.833 9.42311 21.1758 8.8938 22.1523 9.01984C22.4941 9.70035 22.543 11.4647 22.2256 12.3216C23.0068 13.2794 23.4219 14.5649 23.4219 15.8755C23.4219 18.9757 21.1514 21.3197 17.8799 21.7482C18.7099 22.3027 19.2715 23.5125 19.2715 24.8988V27.5201C19.2715 28.2761 19.8818 28.7047 20.6142 28.4022C25.0332 26.663 28.5 22.1011 28.5 16.4552C28.5 9.32229 22.8848 3.5 15.9756 3.5C9.06641 3.5 3.5 9.32227 3.5 16.4552C3.5 22.0506 6.94237 26.6883 11.581 28.4275C12.2402 28.6794 12.875 28.2259 12.875 27.5454V25.5289C12.5332 25.6801 12.0938 25.7809 11.7031 25.7809C10.0918 25.7809 9.13964 24.8736 8.45604 23.1849C8.1875 22.5043 7.89453 22.1011 7.33299 22.0255C7.04003 22.0002 6.94237 21.8742 6.94237 21.723C6.94237 21.4205 7.43065 21.1937 7.91893 21.1937C8.62695 21.1937 9.23729 21.6474 9.87206 22.58C10.3603 23.3109 10.873 23.6386 11.4834 23.6386C12.0938 23.6386 12.4844 23.4117 13.0459 22.832C13.4609 22.4035 13.7783 22.0255 14.0713 21.7734Z" fill="currentColor" />
    </svg>
  );
}

export function SocialFacebookIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="-4 -4 32 32" aria-hidden="true">
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" fill="currentColor" />
    </svg>
  );
}

export function SocialInstagramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="-4 -4 32 32" aria-hidden="true">
      <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" fill="currentColor" />
    </svg>
  );
}

export function SocialTikTokIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="-4 -4 32 32" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="currentColor" />
    </svg>
  );
}

export function SocialLinkedInIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="-4 -4 32 32" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="currentColor" />
    </svg>
  );
}
