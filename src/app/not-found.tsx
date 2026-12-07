import Link from "next/link";
import { ArrowLeft, Search, Wrench } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
        <Wrench className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-primary">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-base text-muted-foreground leading-relaxed">
        The URL may have moved or been mistyped. Jump back to the homepage or search all 22
        developer, text, and productivity tools.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
        >
          <Search className="h-4 w-4 text-primary" aria-hidden="true" />
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
