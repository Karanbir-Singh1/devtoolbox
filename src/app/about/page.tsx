import Link from "next/link";
import { BookOpen, Code2, ShieldCheck, Wrench } from "lucide-react";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildMetadata({
  title: "About DevTool.quest",
  description:
    "Learn about DevTool.quest's mission to provide fast, privacy-respecting browser utilities and clear engineering documentation for developers and everyday users.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <div className="relative border-b border-border bg-secondary/40 hero-mesh">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dev-grid opacity-35 [mask-image:linear-gradient(to_bottom,#000_40%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-4xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />

          <header className="space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Our Mission
            </span>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About DevTool.quest
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              DevTool.quest (DevToolBox) is an all-in-one developer platform built to make everyday
              software engineering, writing, and calculation tasks faster, cleaner, and more
              transparent.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        <section className="space-y-4 text-base leading-relaxed text-muted-foreground">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Why We Built DevTool.quest
          </h2>
          <p>
            Software engineers, students, technical writers, and QA analysts regularly need fast
            utilities—formatting a compact JSON payload, converting API exports between JSON and CSV,
            evaluating regular expressions, verifying SHA-256 checksums, decoding Unix timestamps, or
            inspecting character limits. Too many online tools bury simple inputs under cluttered
            popups or quietly send user-entered text to remote servers.
          </p>
          <p>
            DevTool.quest takes a practical, transparent approach: all 33 developer, data
            conversion, text, security, and productivity utilities execute locally inside your
            browser using standard Web APIs. Every tool page is paired with clear step-by-step
            instructions, practical input/output examples, real-world use cases, common mistake
            warnings, and original technical articles so beginners and experienced developers alike can
            understand the underlying web standards.
          </p>
        </section>

        <section className="space-y-4 text-base leading-relaxed text-muted-foreground">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Who DevToolBox Serves &amp; What We Offer
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-foreground">JSON, XML &amp; Data Conversion:</strong>{" "}
              RFC 8259 JSON Formatter &amp; Validator, JSON-to-CSV and CSV-to-JSON converters, JSON
              Schema Validator, and XML Formatter &amp; Validator.
            </li>
            <li>
              <strong className="text-foreground">Security &amp; Encoding:</strong> Web Crypto SHA
              Hash Generator (SHA-1/256/384/512), Cryptographic Password Generator, UTF-8 Base64
              Encoder/Decoder, Base64 Image Data URL Converter, URL Percent Encoder, and HTML Entity
              Encoder.
            </li>
            <li>
              <strong className="text-foreground">Developer &amp; Code Utilities:</strong> Live
              Regex Tester with capture groups, Unix Timestamp Converter, Cron Expression Builder,
              UUID v4 Generator, HTML Formatter, CSS Minifier &amp; Beautifier, JavaScript
              Minifier, and Text Diff Checker.
            </li>
            <li>
              <strong className="text-foreground">Text &amp; Productivity Calculators:</strong>{" "}
              Markdown Previewer (XSS-sanitized), Word &amp; Character Counters, Case Converter, SEO
              Slug Generator, Duplicate Line Remover, Line Sorter, QR Code Generator (PNG/SVG), and
              Unit/Date/Percentage Calculators.
            </li>
          </ul>
        </section>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <ShieldCheck className="h-5 w-5 text-emerald-500" aria-hidden="true" />
            <h3 className="mt-3 font-display font-bold text-foreground">Privacy by Architecture</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Client-side utilities process text inside your browser memory without storing or
              logging your inputs on backend servers.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <Code2 className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="mt-3 font-display font-bold text-foreground">
              Built with Modern Web Standards
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Engineered with Next.js App Router, TypeScript, accessible HTML landmarks, and Web
              Crypto primitives for reliable performance across desktop and mobile.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <BookOpen className="h-5 w-5 text-violet-500" aria-hidden="true" />
            <h3 className="mt-3 font-display font-bold text-foreground">
              Original Educational Guides
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Our editorial library covers JSON, REST APIs, Base64, HTTP status codes, SQL, Git, and
              Core Web Vitals with practical examples.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <Wrench className="h-5 w-5 text-cyan-500" aria-hidden="true" />
            <h3 className="mt-3 font-display font-bold text-foreground">Continuously Maintained</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Have a feature suggestion or found an edge case in a formatter? Reach out anytime via
              our{" "}
              <Link href="/contact" className="text-primary underline underline-offset-4">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
