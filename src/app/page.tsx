import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  Command,
  Cpu,
  Gauge,
  HelpCircle,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { TUTORIAL_TRACKS } from "@/data/articles";
import { getAllArticles, getAllToolsWithOverrides } from "@/lib/content-service";
import { siteConfig } from "@/lib/config";
import {
  buildFaqJsonLd,
  buildMetadata,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo";
import { HeroUniverse } from "@/components/home/HeroUniverse";
import { LivePlayground } from "@/components/home/LivePlayground";
import { InteractiveToolExplorer } from "@/components/home/InteractiveToolExplorer";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ToolCard } from "@/components/tools/ToolCard";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { AdsterraSmartlink } from "@/components/ads/AdsterraSmartlink";
import { ToolIcon } from "@/components/icons/ToolIcon";
import { Reveal, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — 33 Free Browser Developer Tools & Guides`,
  description:
    "Use 33 free, privacy-first browser tools—JSON Formatter & Validator, CSS Minifier, Percentage Calculator, Base64, Regex Tester—plus practical REST API & HTTP guides.",
  path: "/",
  absoluteTitle: true,
});

const HOME_FAQS = [
  {
    question: "Are all DevTool.quest utilities really free to use?",
    answer:
      "Yes. All 33 developer, text, data conversion, and productivity tools plus all 3 learning tracks and 20 engineering guides are completely free with no paywalls, usage caps, or sign-up gates.",
  },
  {
    question: "Does DevTool.quest upload or store the code or text I paste into tools?",
    answer:
      "No. Formatting, validating, encoding, minifying, password generation, QR creation, and calculations execute locally inside your browser tab. Your inputs are never sent to or stored on our servers.",
  },
  {
    question: "How are passwords and UUIDs generated securely?",
    answer:
      "Our Password Generator and UUID Generator use your browser's Web Crypto API (crypto.getRandomValues and crypto.randomUUID) for cryptographically strong randomness rather than Math.random().",
  },
  {
    question: "Can I use DevTool.quest with keyboard shortcuts and on mobile devices?",
    answer:
      "Yes. Press Cmd+K (or Ctrl+K) anywhere to launch the instant command palette, navigate the tool explorer with arrow keys, and switch cleanly between dark and light themes on desktop, tablet, or mobile.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    phase: "Inspect & Debug",
    title: "Format & Validate API Payloads",
    description:
      "Turn dense single-line JSON responses into syntax-checked trees with exact line/column error diagnostics.",
    links: [
      { label: "JSON Formatter", href: "/tools/json-formatter" },
      { label: "JSON Validator", href: "/tools/json-validator" },
    ],
    accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  },
  {
    step: "02",
    phase: "Encode & Secure",
    title: "Transform Tokens & Credentials",
    description:
      "Safely encode UTF-8 Base64 payloads, inspect query parameters, and generate high-entropy secrets offline.",
    links: [
      { label: "Base64 UTF-8", href: "/tools/base64-encoder-decoder" },
      { label: "Password Generator", href: "/tools/password-generator" },
    ],
    accent: "text-violet-400 border-violet-500/30 bg-violet-500/10",
  },
  {
    step: "03",
    phase: "Optimize Assets",
    title: "Clean Markup & Compress Code",
    description:
      "Pretty-print messy HTML, preview sanitized Markdown READMEs, and minify CSS or JavaScript with byte savings.",
    links: [
      { label: "CSS Minifier", href: "/tools/css-minifier" },
      { label: "JS Minifier", href: "/tools/javascript-minifier" },
    ],
    accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  },
  {
    step: "04",
    phase: "Polish & Ship",
    title: "Generate Slugs, IDs & Exports",
    description:
      "Produce bulk RFC 4122 UUIDs, SEO URL slugs, deduplicated lists, and print-ready vector QR codes in one click.",
    links: [
      { label: "UUID Generator", href: "/tools/uuid-generator" },
      { label: "QR Code Generator", href: "/tools/qr-code-generator" },
    ],
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
];

const PRODUCTIVITY_SCENARIOS = [
  {
    task: "Debugging a minified 4KB webhook payload",
    before: "Open IDE, create temp scratch file, run formatter, close tab",
    after: "Paste, sort keys, inspect line errors & copy in 3 seconds",
    saved: "~2 min / incident",
    href: "/tools/json-formatter",
    toolLabel: "JSON Formatter",
  },
  {
    task: "Generating 50 unique test IDs for database seeds",
    before: "Write a throwaway Node script or install a CLI package",
    after: "Pick count = 50, toggle hyphens/URN & download .txt instantly",
    saved: "~5 min / seed",
    href: "/tools/uuid-generator",
    toolLabel: "UUID Generator",
  },
  {
    task: "Cleaning 300 duplicate entries from server logs",
    before: "Import into spreadsheet, build formula, trim stray spaces",
    after: "One-click case-insensitive deduplication preserving order",
    saved: "~4 min / export",
    href: "/tools/duplicate-line-remover",
    toolLabel: "Duplicate Remover",
  },
  {
    task: "Creating a crisp print QR code with zero redirect tracking",
    before: "Sign up for a paid dynamic QR SaaS that expires links",
    after: "Generate static SVG/PNG locally with custom error correction",
    saved: "Zero lock-in",
    href: "/tools/qr-code-generator",
    toolLabel: "QR Code Generator",
  },
];

export default async function HomePage() {
  const [tools, articles] = await Promise.all([
    getAllToolsWithOverrides(),
    getAllArticles(),
  ]);

  const flagshipTool = tools.find((t) => t.slug === "json-formatter") || tools[0];
  const supportingSlugs = ["base64-encoder-decoder", "regex-tester", "sha-hash-generator"];
  const supportingTools = supportingSlugs
    .map((slug) => tools.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const popularTools = tools.filter((t) => t.popular).slice(0, 6);
  const flaggedRecent = tools.filter((t) => t.recentlyAdded);
  const recentTools = (flaggedRecent.length > 0 ? flaggedRecent : tools.slice(-6)).slice(0, 6);

  const latestArticles = articles.slice(0, 6);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            buildOrganizationJsonLd(),
            buildWebSiteJsonLd(),
            buildFaqJsonLd(HOME_FAQS),
          ]),
        }}
      />

      {/* 1. Immersive Developer Universe Hero */}
      <HeroUniverse />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 space-y-24">
        <AdSlot placement="header" />

        {/* A. Featured Tools — Editorial Spotlight Composition */}
        <Reveal>
          <section aria-labelledby="featured-editorial-heading">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                  Editorial Spotlight
                </span>
                <h2
                  id="featured-editorial-heading"
                  className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Engineered for Daily Craft.
                </h2>
              </div>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Explore all {tools.length} tools
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Prominent Flagship Tool */}
              {flagshipTool && (
                <SpotlightCard
                  spotlightColor="rgba(192, 199, 209, 0.08)"
                  className="dtq-border-beam flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8 lg:col-span-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3 py-1 font-mono text-[11px] font-semibold text-titanium">
                        <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        FLAGSHIP UTILITY
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        RFC 8259 · Browser-Local
                      </span>
                    </div>

                    <div className="mt-6 flex items-center gap-3.5">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-primary/40 bg-primary text-primary-foreground shadow-glow">
                        <ToolIcon name={flagshipTool.iconName} className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                          {flagshipTool.name}
                        </h3>
                        <p className="text-xs font-mono text-muted-foreground">
                          /tools/{flagshipTool.slug}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {flagshipTool.description}
                    </p>

                    <div className="mt-6 rounded-xl border border-[#27272f] bg-[#0a0a0c] p-4 font-mono text-xs text-[#f5f5f7]">
                      <div className="flex items-center justify-between border-b border-[#27272f] pb-2 text-[10px] text-[#a1a1aa]">
                        <span>format-preview.json</span>
                        <span className="text-emerald-400">✓ Valid · Sorted A–Z</span>
                      </div>
                      <pre className="mt-3 overflow-x-auto leading-relaxed">
                        <span className="tok-punct">{"{"}</span>
                        {"\n"}
                        {"  "}
                        <span className="tok-key">&quot;features&quot;</span>
                        <span className="tok-punct">: [</span>
                        <span className="tok-string">&quot;2/4 Space&quot;</span>
                        <span className="tok-punct">, </span>
                        <span className="tok-string">&quot;Sort Keys&quot;</span>
                        <span className="tok-punct">, </span>
                        <span className="tok-string">&quot;Minify&quot;</span>
                        <span className="tok-punct">],</span>
                        {"\n"}
                        {"  "}
                        <span className="tok-key">&quot;lineErrorDiagnostics&quot;</span>
                        <span className="tok-punct">: </span>
                        <span className="tok-bool">true</span>
                        {"\n"}
                        <span className="tok-punct">{"}"}</span>
                      </pre>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                    <div className="flex flex-wrap gap-2 text-[11px] font-mono text-muted-foreground">
                      <span className="rounded-md bg-secondary px-2 py-1">2/4 Spaces &amp; Tabs</span>
                      <span className="rounded-md bg-secondary px-2 py-1">Key Sorting</span>
                      <span className="rounded-md bg-secondary px-2 py-1">.json Export</span>
                    </div>
                    <Link
                      href={`/tools/${flagshipTool.slug}`}
                      className="group inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground shadow-glow transition-all hover:opacity-95"
                    >
                      Launch JSON Formatter
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </SpotlightCard>
              )}

              {/* Stacked Supporting Tools */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                {supportingTools.map((tool, index) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex flex-1 flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-card-hover"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
                          <ToolIcon name={tool.iconName} className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            0{index + 2} · {tool.categoryLabel}
                          </p>
                          <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                            {tool.name}
                          </h3>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {tool.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* 4. Live Interactive Playground */}
        <Reveal>
          <LivePlayground />
        </Reveal>

        {/* B. Developer Workflow — Connected 4-Stage Sequence */}
        <Reveal>
          <section aria-labelledby="workflow-heading">
            <div className="mb-10 max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
                The Developer Workflow
              </span>
              <h2
                id="workflow-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Your Entire Development Workflow, Intelligently Simplified.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Every stage of shipping software involves small repetitive transformations. Move
                seamlessly from inspection to production without context switching.
              </p>
            </div>

            <div className="relative">
              {/* Connecting horizontal hairline on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-8 right-8 top-9 hidden h-px bg-gradient-to-r from-transparent via-titanium/35 to-transparent lg:block"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {WORKFLOW_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-200 hover:border-primary/40"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border font-mono text-xs font-bold ${item.accent}`}
                        >
                          {item.step}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-muted-foreground">
                          {item.phase}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-3.5">
                      {item.links.map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-secondary/70 px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          {lnk.label}
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* D. Signature Interactive Tool Explorer (All Tools, 7 Categories, Live Search & Previews) */}
        <Reveal>
          <InteractiveToolExplorer tools={tools} />
        </Reveal>

        {/* Popular Tools Section */}
        {popularTools.length > 0 && (
          <Reveal>
            <section aria-labelledby="popular-tools-heading">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                    Most Used Utilities
                  </span>
                  <h2
                    id="popular-tools-heading"
                    className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  >
                    Popular Developer Tools
                  </h2>
                </div>
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Browse all {tools.length} tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {popularTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* Recently Added Tools Section */}
        {recentTools.length > 0 && (
          <Reveal>
            <section aria-labelledby="recent-tools-heading">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-500 dark:text-emerald-400">
                    Recently Added
                  </span>
                  <h2
                    id="recent-tools-heading"
                    className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                  >
                    New Data, Security &amp; Regex Utilities
                  </h2>
                </div>
                <Link
                  href="/tools/developer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  View Developer Tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recentTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* C. Why DevTool.quest — Asymmetric Architectural Bento */}
        <Reveal>
          <section aria-labelledby="why-devtoolquest-heading">
            <div className="mb-8 max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-500 dark:text-violet-400">
                Why DevTool.quest
              </span>
              <h2
                id="why-devtoolquest-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Built Like a Precision Instrument.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              <SpotlightCard
                spotlightColor="rgba(192, 199, 209, 0.08)"
                className="rounded-2xl border border-[#27272f] bg-[#0a0a0c] p-6 text-[#f5f5f7] shadow-card sm:p-8 md:col-span-7"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>PRIVACY BY ARCHITECTURE</span>
                </div>
                <div className="mt-5 flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-5xl font-bold tracking-tight text-[#f5f5f7] sm:text-6xl">
                    0 KB
                  </span>
                  <span className="font-mono text-sm text-[#a1a1aa]">
                    sent to external servers
                  </span>
                </div>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#a1a1aa]">
                  Your API responses, auth tokens, passwords, and drafts never leave browser memory.
                  Every transformation runs strictly client-side with native Web APIs.
                </p>
              </SpotlightCard>

              <SpotlightCard
                spotlightColor="rgba(192, 199, 209, 0.08)"
                className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8 md:col-span-5"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-titanium">
                  <Zap className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>INSTANT ACCESS</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                  100% Free. Zero Accounts.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  No sign-up walls, no usage caps, and no noisy popups blocking your cursor. Open
                  any utility and start working in under a second.
                </p>
              </SpotlightCard>

              <SpotlightCard
                spotlightColor="rgba(192, 199, 209, 0.08)"
                className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8 md:col-span-5"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-titanium">
                  <Command className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>KEYBOARD-FIRST UX</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                  Navigate at Thought Speed.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Hit <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-xs">⌘K</kbd> from any page to jump across all {tools.length} utilities, load sample data in one click, and copy results cleanly.
                </p>
              </SpotlightCard>

              <SpotlightCard
                spotlightColor="rgba(192, 199, 209, 0.08)"
                className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8 md:col-span-7"
              >
                <div className="flex items-center gap-2 font-mono text-xs text-titanium">
                  <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>STANDARDS-COMPLIANT ENGINES</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                  Real Engineering Primitives + Original Guides.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Built on Web Crypto, UTF-8 TextEncoder/TextDecoder, strict RFC 8259 JSON parsing,
                  and UTC-safe calendar arithmetic — paired with 20 original engineering articles so
                  you master the standards behind the tools.
                </p>
              </SpotlightCard>
            </div>
          </section>
        </Reveal>

        {/* E. Developer Productivity — Practical Time-Saved Contrast */}
        <Reveal>
          <section aria-labelledby="productivity-heading">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-500 dark:text-emerald-400">
                  <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                  Developer Productivity
                </span>
                <h2
                  id="productivity-heading"
                  className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  Reclaim Minutes From Every Engineering Task.
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                Real everyday scenarios · Direct launch
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <div className="divide-y divide-border">
                {PRODUCTIVITY_SCENARIOS.map((row) => (
                  <div
                    key={row.task}
                    className="grid grid-cols-1 items-center gap-4 p-5 transition-colors hover:bg-secondary/40 lg:grid-cols-12 sm:px-6"
                  >
                    <div className="lg:col-span-4">
                      <p className="font-display text-sm font-bold text-foreground sm:text-base">
                        {row.task}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-500 dark:text-emerald-400">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {row.saved}
                      </span>
                    </div>

                    <div className="lg:col-span-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Before
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground line-through decoration-muted-foreground/50">
                        {row.before}
                      </p>
                    </div>

                    <div className="lg:col-span-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                        With DevTool.quest
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-foreground">{row.after}</p>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <Link
                        href={row.href}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {row.toolLabel}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* Learning Tracks & Latest Engineering Articles (Preserves Editorial Depth & SEO Internal Links) */}
        <Reveal>
          <section aria-labelledby="tracks-articles-heading" className="space-y-12">
            <div>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Structured Learning
                  </span>
                  <h2
                    id="tracks-articles-heading"
                    className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground"
                  >
                    Learning Tracks &amp; Engineering Guides
                  </h2>
                </div>
                <Link
                  href="/tutorials"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  All tutorials
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {TUTORIAL_TRACKS.map((track, i) => (
                  <Link
                    key={track.id}
                    href={`/tutorials#${track.id}`}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card-hover"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                          TRACK 0{i + 1} · {track.level}
                        </span>
                        <span className="text-muted-foreground">{track.estimatedTime}</span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                        {track.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {track.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs">
                      <span className="font-mono text-muted-foreground">
                        {track.articleSlugs.length} guides · {track.toolSlugs.length} tools
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        Start track
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Latest Engineering Articles
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Original guides on JSON, APIs, HTTP status codes, web performance, SQL, and Git.
                  </p>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Read all {articles.length} articles
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {latestArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* F. Interactive FAQ Accordion */}
        <Reveal>
          <section aria-labelledby="home-faq-heading" className="mx-auto max-w-4xl">
            <div className="mb-7 text-center">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Frequently Asked Questions
              </span>
              <h2
                id="home-faq-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground"
              >
                Answers Before You Start.
              </h2>
            </div>
            <FaqAccordion items={HOME_FAQS} />
          </section>
        </Reveal>

        {/* Optional Newsletter (only when configured) */}
        {siteConfig.newsletterConfigured && (
          <Reveal>
            <NewsletterSection />
          </Reveal>
        )}

        <AdSlot placement="end-of-content" />
        <AdsterraSmartlink />

        {/* G. Dramatic Minimal Final CTA */}
        <Reveal>
          <section
            aria-labelledby="final-cta-heading"
            className="dtq-border-beam relative overflow-hidden rounded-3xl border border-[#27272f] bg-[#0a0a0c] px-6 py-14 text-center text-[#f5f5f7] shadow-2xl sm:px-12 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-dev-dots opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-44 w-96 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#c0c7d1]/15 via-[#6366f1]/15 to-transparent blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#27272f] bg-[#141419] px-3.5 py-1 font-mono text-[11px] font-semibold text-[#c0c7d1]">
                <Terminal className="h-3.5 w-3.5 text-[#6366f1]" aria-hidden="true" />
                READY IN YOUR BROWSER
              </span>

              <h2
                id="final-cta-heading"
                className="mt-5 font-display text-3xl font-bold tracking-tight text-[#f5f5f7] sm:text-5xl"
              >
                Build Faster. Keep Your Data Local.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                Bookmark DevTool.quest for instant access to {tools.length} developer utilities and{" "}
                {articles.length} original technical guides — always free, always client-side.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/tools"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#6366f1] px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:bg-[#5558e6]"
                >
                  <span>Explore All {tools.length} Tools</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#27272f] bg-[#141419] px-6 py-3.5 text-sm font-semibold text-[#f5f5f7] transition-colors duration-200 hover:border-[#c0c7d1]/40 hover:bg-[#1c1c22]"
                >
                  <BookOpen className="h-4 w-4 text-[#c0c7d1]" aria-hidden="true" />
                  <span>Read Engineering Guides</span>
                </Link>
              </div>

              <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#71717a]">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Zero tracking on tool inputs · Works on desktop &amp; mobile
              </p>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
