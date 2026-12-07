import Link from "next/link";
import { BookOpen, Code2, ShieldCheck, Wrench } from "lucide-react";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildMetadata({
  title: "About DevToolBox",
  description:
    "Learn about DevToolBox's mission to provide fast, privacy-respecting browser utilities and clear engineering documentation for developers and everyday users.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <header className="space-y-4 border-b border-border pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About DevToolBox
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          DevToolBox is an all-in-one web platform built to make everyday software engineering,
          writing, and calculation tasks faster, cleaner, and more transparent.
        </p>
      </header>

      <section className="space-y-4 text-base text-muted-foreground leading-relaxed">
        <h2 className="text-2xl font-bold text-foreground">Why We Built DevToolBox</h2>
        <p>
          Developers and writers regularly need quick utilities—formatting a compact JSON payload,
          checking UTF-8 Base64 output, generating a cryptographic password, or verifying character
          limits. Too many online tools bury simple inputs under cluttered popups or quietly send
          user-entered text to remote servers.
        </p>
        <p>
          DevToolBox takes a different approach: every developer utility, text processor, and
          calculator runs locally in your browser using standard Web APIs. We pair each utility
          with clear instructions, practical FAQs, and original tutorials so beginners and seasoned
          engineers alike can understand how underlying standards work.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 className="mt-3 font-semibold text-foreground">Privacy by Architecture</h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            Client-side utilities process text inside your browser memory without storing or logging
            your inputs on backend servers.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <Code2 className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 className="mt-3 font-semibold text-foreground">Built with Modern Web Standards</h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            Engineered with Next.js App Router, TypeScript, accessible HTML landmarks, and Web
            Crypto primitives for reliable performance across desktop and mobile.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 className="mt-3 font-semibold text-foreground">Original Educational Guides</h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            Our editorial library covers JSON, REST APIs, Base64, HTTP status codes, SQL, Git,
            and Core Web Vitals with practical examples.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <Wrench className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 className="mt-3 font-semibold text-foreground">Continuously Maintained</h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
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
  );
}
