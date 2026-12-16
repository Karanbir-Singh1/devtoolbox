import Link from "next/link";
import { ArrowLeft, Search, Wrench } from "lucide-react";
import { TOOLS } from "@/data/tools";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-elevated text-titanium shadow-card">
        <Wrench className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-titanium">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-base text-muted-foreground leading-relaxed">
        The URL may have moved or been mistyped. Jump back to the homepage or search all{" "}
        {TOOLS.length} developer, text, and productivity tools.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-colors duration-200 hover:bg-primary/90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-elevated px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-titanium/50 hover:bg-muted"
        >
          <Search className="h-4 w-4 text-titanium" aria-hidden="true" />
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
