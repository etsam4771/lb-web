import Link from "next/link";

type LogoProps = {
  className?: string;
  /** Use light text for dark backgrounds. */
  inverted?: boolean;
};

export function Logo({ className = "", inverted = false }: LogoProps) {
  const nameClass = inverted
    ? "text-white"
    : "text-slate-900";
  const taglineClass = inverted ? "text-slate-400" : "text-slate-500";
  const dotClass = inverted ? "text-brand-400" : "text-brand-600";

  return (
    <Link
      href="/"
      aria-label="LocalBhaiya.in — home"
      className={`inline-flex items-center gap-2 rounded-lg ${className}`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600 text-white shadow-soft">
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="10" cy="8" r="4.5" />
          <path d="M4.5 20a5.5 5.5 0 0 1 11 0" />
          <path d="M19 7v6" />
          <path d="M16 10h6" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-extrabold tracking-tight ${nameClass}`}>
          LocalBhaiya<span className={dotClass}>.in</span>
        </span>
        <span className={`text-[10px] font-medium tracking-wide ${taglineClass}`}>
          Connecting People with Local Skills
        </span>
      </span>
    </Link>
  );
}