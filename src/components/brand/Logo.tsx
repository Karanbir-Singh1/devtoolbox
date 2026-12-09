import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "dtq-logo-mark group inline-flex items-center gap-3 font-semibold tracking-tight text-foreground transition-opacity hover:opacity-95",
        className
      )}
      aria-label="DevTool.quest Home"
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-glow ring-1 ring-white/15">
        <span
          aria-hidden="true"
          className="animate-dtq-pulse-ring pointer-events-none absolute -inset-0.5 rounded-xl bg-gradient-to-br from-blue-500/40 via-violet-500/30 to-cyan-400/40 blur-sm"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="none"
          className="relative h-5 w-5"
          aria-hidden="true"
        >
          <path
            className="dtq-bracket-left"
            d="M11.5 10L6 16L11.5 22"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="dtq-bracket-right"
            d="M20.5 10L26 16L20.5 22"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="dtq-slash"
            d="M17.8 8.5L14.2 23.5"
            stroke="#A5F3FC"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-tight">
          DevTool
          <span className="text-gradient-universe font-extrabold">.quest</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[11px] font-normal text-muted-foreground">
            The Developer Universe · 22 Free Utilities
          </span>
        )}
      </span>
    </Link>
  );
}
