"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { useConsent } from "@/components/consent/ConsentManager";

export function SiteFooter() {
  const { openSettings } = useConsent();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/60 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo showTagline />
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Fast, browser-based developer tools, text utilities, productivity calculators, and
              practical engineering guides. No account required.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Tool Categories</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/tools" className="hover:text-primary transition-colors">
                  All Tools (22)
                </Link>
              </li>
              <li>
                <Link href="/tools/developer" className="hover:text-primary transition-colors">
                  Developer Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/text" className="hover:text-primary transition-colors">
                  Text Utilities
                </Link>
              </li>
              <li>
                <Link href="/tools/productivity" className="hover:text-primary transition-colors">
                  Productivity Tools
                </Link>
              </li>
              <li>
                <Link href="/tools/json-formatter" className="hover:text-primary transition-colors">
                  JSON Formatter
                </Link>
              </li>
              <li>
                <Link href="/tools/qr-code-generator" className="hover:text-primary transition-colors">
                  QR Code Generator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Learn &amp; Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/tutorials" className="hover:text-primary transition-colors">
                  Tutorials &amp; Learning Tracks
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  Engineering Blog (20+ Guides)
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="hover:text-primary transition-colors">
                  HTML Sitemap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Legal &amp; Privacy</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy-policy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-primary transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openSettings}
                  className="text-left text-primary hover:underline underline-offset-4 transition-colors"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {year} DevToolBox. All rights reserved.</p>
          <p>
            Client-side utilities run directly in your browser. Your tool inputs are never stored.
          </p>
        </div>
      </div>
    </footer>
  );
}
