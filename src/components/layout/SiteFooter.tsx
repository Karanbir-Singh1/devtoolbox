"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { ARTICLES } from "@/data/articles";
import { Logo } from "@/components/brand/Logo";
import { useConsent } from "@/components/consent/ConsentManager";

export function SiteFooter() {
  const { openSettings } = useConsent();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-border bg-secondary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-titanium/45 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo showTagline />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your entire development workflow, intelligently simplified. {TOOLS.length} browser-side tools and{" "}
              {ARTICLES.length} original engineering guides — free forever.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3 py-1 text-[11px] font-medium text-titanium">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              100% Local Browser Processing
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Tool Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/tools" className="transition-colors hover:text-primary">
                  All Tools ({TOOLS.length})
                </Link>
              </li>
              <li>
                <Link href="/tools/developer" className="transition-colors hover:text-primary">
                  Developer Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/text" className="transition-colors hover:text-primary">
                  Text Utilities
                </Link>
              </li>
              <li>
                <Link href="/tools/productivity" className="transition-colors hover:text-primary">
                  Productivity Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/json-formatter" className="transition-colors hover:text-primary">
                  JSON Formatter
                </Link>
              </li>
              <li>
                <Link href="/tools/json-validator" className="transition-colors hover:text-primary">
                  JSON Validator
                </Link>
              </li>
              <li>
                <Link href="/tools/css-minifier" className="transition-colors hover:text-primary">
                  CSS Minifier
                </Link>
              </li>
              <li>
                <Link href="/tools/percentage-calculator" className="transition-colors hover:text-primary">
                  Percentage Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/html-formatter" className="transition-colors hover:text-primary">
                  HTML Formatter
                </Link>
              </li>
              <li>
                <Link href="/tools/url-encoder-decoder" className="transition-colors hover:text-primary">
                  URL Encoder &amp; Decoder
                </Link>
              </li>
              <li>
                <Link href="/tools/qr-code-generator" className="transition-colors hover:text-primary">
                  QR Code Generator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Learn &amp; Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/tutorials" className="transition-colors hover:text-primary">
                  Tutorials &amp; Learning Tracks
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-primary">
                  Engineering Blog (20+ Guides)
                </Link>
              </li>
              <li>
                <Link href="/blog/what-is-rest-api" className="transition-colors hover:text-primary">
                  How to Use a REST API
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/understanding-http-status-codes"
                  className="transition-colors hover:text-primary"
                >
                  HTTP Status Codes (2xx–5xx)
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/how-to-validate-json-data"
                  className="transition-colors hover:text-primary"
                >
                  How to Validate JSON
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/html-vs-css-vs-javascript"
                  className="transition-colors hover:text-primary"
                >
                  HTML vs CSS vs JavaScript
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/how-url-encoding-works"
                  className="transition-colors hover:text-primary"
                >
                  Percent-Encoding Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-primary">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="transition-colors hover:text-primary">
                  HTML Sitemap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Legal &amp; Privacy
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="transition-colors hover:text-primary">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-primary">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="transition-colors hover:text-primary">
                  Disclaimer
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openSettings}
                  className="text-left text-primary underline-offset-4 transition-colors hover:underline"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {year} DevTool.quest (DevToolBox). All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Zero server uploads · Open-standard Web APIs · Built for speed
          </p>
        </div>
      </div>
    </footer>
  );
}
