"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useTheme } from "@/components/theme/ThemeProvider";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { ScrollProgressBar } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/tools", label: "All Tools" },
  { href: "/tools/developer", label: "Developer" },
  { href: "/tools/text", label: "Text" },
  { href: "/tools/productivity", label: "Productivity" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function SiteHeader({
  announcement,
}: {
  announcement?: { message: string; linkLabel?: string | null; linkHref?: string | null } | null;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/85 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75">
        {announcement && (
          <div className="border-b border-border bg-elevated px-4 py-2 text-center text-xs font-medium text-foreground">
            <span>{announcement.message}</span>
            {announcement.linkHref && announcement.linkLabel && (
              <Link
                href={announcement.linkHref}
                className="ml-2 font-semibold text-primary underline underline-offset-2 hover:opacity-85"
              >
                {announcement.linkLabel}
              </Link>
            )}
          </div>
        )}

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 rounded-full border border-border bg-elevated/90 p-1 shadow-card">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/tools"
                  ? pathname === "/tools"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200",
                    active
                      ? "bg-muted text-foreground ring-1 ring-border"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick tool search"
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-elevated px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-200 hover:border-titanium/50 hover:bg-muted/70 hover:text-foreground"
            >
              <Search className="h-3.5 w-3.5 text-titanium transition-colors group-hover:text-primary" aria-hidden="true" />
              <span className="hidden sm:inline">Quick Search</span>
              <kbd className="hidden md:inline-flex items-center rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-elevated text-foreground transition-all duration-200 hover:border-titanium/50 hover:bg-muted/70"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-titanium" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-foreground" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-elevated text-foreground transition-colors duration-200 hover:bg-muted lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <ScrollProgressBar />

        {mobileOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background/95 px-4 py-3 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/tools"
                    ? pathname === "/tools"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
