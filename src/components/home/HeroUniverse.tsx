"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Binary,
  Braces,
  CheckCircle2,
  FileCode2,
  Fingerprint,
  Lock,
  QrCode,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

type HeroTab = "json" | "base64" | "css";

const RAW_JSON =
  '{"platform":"DevTool.quest","tools":22,"privacy":"100% browser","latencyMs":0,"ready":true}';

const FORMATTED_JSON_LINES: Array<Array<{ text: string; cls: string }>> = [
  [{ text: "{", cls: "tok-punct" }],
  [
    { text: '  "platform"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: '"DevTool.quest"', cls: "tok-string" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "tools"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: "22", cls: "tok-number" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "privacy"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: '"100% browser"', cls: "tok-string" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "latencyMs"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: "0", cls: "tok-number" },
    { text: ",", cls: "tok-punct" },
  ],
  [
    { text: '  "ready"', cls: "tok-key" },
    { text: ": ", cls: "tok-punct" },
    { text: "true", cls: "tok-bool" },
  ],
  [{ text: "}", cls: "tok-punct" }],
];

export function HeroUniverse() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<HeroTab>("json");
  const [formatted, setFormatted] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Gentle auto-cycle between raw & formatted JSON in hero preview
  useEffect(() => {
    if (prefersReducedMotion || activeTab !== "json") return;
    const id = window.setInterval(() => {
      setFormatted((prev) => !prev);
    }, 3600);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, activeTab]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={resetTilt}
      className="relative overflow-hidden border-b border-border bg-background hero-mesh"
    >
      {/* Architectural hairline grid + top radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dev-grid opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-cyan-400/20 blur-3xl transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(calc(-50% + ${tilt.x * 2}px), ${tilt.y * 1.5}px, 0)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
        {/* Top Centered Copy */}
        <div className="mx-auto max-w-4xl text-center">
          <div
            className="animate-dtq-enter inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary shadow-sm"
            style={{ animationDelay: "40ms" }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>The Developer Universe · 22 Free Client-Side Utilities</span>
          </div>

          <h1
            className="animate-dtq-enter mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
            style={{ animationDelay: "120ms" }}
          >
            Less Busywork.{" "}
            <span className="text-gradient-universe">More Building.</span>
          </h1>

          <p
            className="animate-dtq-enter mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl"
            style={{ animationDelay: "200ms" }}
          >
            Powerful free developer tools to format, validate, transform and simplify your everyday
            coding workflow.
          </p>

          <div
            className="animate-dtq-enter mt-9 flex flex-wrap items-center justify-center gap-3.5"
            style={{ animationDelay: "280ms" }}
          >
            <Link
              href="#tool-explorer"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
            >
              <span>Explore Developer Tools</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#live-playground"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/90 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-muted/80"
            >
              <span>Discover the Platform</span>
            </Link>
          </div>

          {/* Precision trust telemetry */}
          <div
            className="animate-dtq-enter mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground"
            style={{ animationDelay: "340ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              0 bytes uploaded — runs locally
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
              Instant 0ms browser execution
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              Press <kbd className="rounded border border-border bg-card px-1.5 py-0.5">⌘K</kbd>{" "}
              anywhere
            </span>
          </div>
        </div>

        {/* Central Interactive Developer Workspace */}
        <div
          className="animate-dtq-enter relative mx-auto mt-14 max-w-5xl lg:mt-16"
          style={{ animationDelay: "400ms" }}
        >
          {/* Decorative SVG connecting lines on desktop */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-12 -inset-y-8 hidden h-[calc(100%+4rem)] w-[calc(100%+6rem)] lg:block"
            viewBox="0 0 1100 460"
            fill="none"
          >
            <path
              d="M52 110 C120 110, 130 165, 195 165"
              stroke="url(#dtq-line-l)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              d="M1048 135 C980 135, 965 185, 905 185"
              stroke="url(#dtq-line-r)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              d="M78 345 C145 345, 165 305, 220 305"
              stroke="url(#dtq-line-l)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <defs>
              <linearGradient id="dtq-line-l" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" stopOpacity="0.15" />
                <stop offset="1" stopColor="#06B6D4" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="dtq-line-r" x1="905" y1="0" x2="1050" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8B5CF6" stopOpacity="0.55" />
                <stop offset="1" stopColor="#3B82F6" stopOpacity="0.15" />
              </linearGradient>
            </defs>
          </svg>

          {/* Floating Utility Satellites (Desktop) */}
          <Link
            href="/tools/uuid-generator"
            className="animate-dtq-float absolute -left-8 top-12 z-20 hidden items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary/50 xl:inline-flex"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-violet-500/15 text-violet-400">
              <Fingerprint className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[11px]">UUID v4</span>
          </Link>

          <Link
            href="/tools/qr-code-generator"
            className="animate-dtq-float-delayed absolute -right-8 top-20 z-20 hidden items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary/50 xl:inline-flex"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/15 text-cyan-400">
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[11px]">QR SVG</span>
          </Link>

          <Link
            href="/tools/base64-encoder-decoder"
            className="animate-dtq-float-delayed absolute -left-6 bottom-16 z-20 hidden items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary/50 xl:inline-flex"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/15 text-blue-400">
              <Binary className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[11px]">UTF-8 B64</span>
          </Link>

          {/* Main Layered Workspace Frame */}
          <div
            className="dtq-border-beam relative rounded-2xl border border-border bg-[#070b16] text-slate-100 shadow-2xl transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1200px) rotateX(${-tilt.y * 0.35}deg) rotateY(${tilt.x * 0.35}deg)`,
            }}
          >
            {/* Subtle top animated light beam */}
            <div aria-hidden="true" className="relative h-[2px] w-full overflow-hidden bg-slate-800/80">
              <div className="animate-dtq-beam h-full w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
            </div>

            {/* IDE Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-950/70 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-400">
                  devtool.quest — workspace
                </span>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-0.5 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("json");
                    setFormatted(true);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
                    activeTab === "json"
                      ? "bg-blue-500/20 text-blue-300"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <Braces className="h-3 w-3" aria-hidden="true" />
                  payload.json
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("base64")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
                    activeTab === "base64"
                      ? "bg-violet-500/20 text-violet-300"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <Binary className="h-3 w-3" aria-hidden="true" />
                  auth.base64
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("css")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors",
                    activeTab === "css"
                      ? "bg-cyan-500/20 text-cyan-300"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  <FileCode2 className="h-3 w-3" aria-hidden="true" />
                  bundle.css
                </button>
              </div>
            </div>

            {/* Split Workspace Body */}
            <div className="grid grid-cols-1 divide-y divide-slate-800/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Code Editor Pane */}
              <div className="p-5 sm:p-6 lg:col-span-7">
                <div className="mb-3 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">
                    {activeTab === "json"
                      ? formatted
                        ? "MODE: PRETTY-PRINT (2 SPACES)"
                        : "MODE: RAW MINIFIED INPUT"
                      : activeTab === "base64"
                      ? "MODE: UTF-8 URL-SAFE ENCODE"
                      : "MODE: CSS MINIFIER · -38% BYTES"}
                  </span>
                  {activeTab === "json" && (
                    <button
                      type="button"
                      onClick={() => setFormatted((prev) => !prev)}
                      className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold text-blue-300 transition-colors hover:bg-blue-500/20"
                    >
                      {formatted ? "View Raw" : "Format Now"}
                    </button>
                  )}
                </div>

                {activeTab === "json" ? (
                  <div className="min-h-[188px] rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs sm:text-[13px] leading-relaxed">
                    {formatted ? (
                      <div className="space-y-0.5">
                        {FORMATTED_JSON_LINES.map((tokens, idx) => (
                          <div key={idx} className="flex gap-4">
                            <span className="w-4 select-none text-right text-slate-600">
                              {idx + 1}
                            </span>
                            <span className="whitespace-pre">
                              {tokens.map((tok, tIdx) => (
                                <span key={tIdx} className={tok.cls}>
                                  {tok.text}
                                </span>
                              ))}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex gap-4">
                        <span className="w-4 select-none text-right text-slate-600">1</span>
                        <code className="break-all text-slate-300">{RAW_JSON}</code>
                      </div>
                    )}
                  </div>
                ) : activeTab === "base64" ? (
                  <div className="min-h-[188px] space-y-3 rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs sm:text-[13px] leading-relaxed">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500">
                        UTF-8 Input
                      </span>
                      <p className="mt-1 text-emerald-300">
                        DevTool.quest — fast local utilities 🚀
                      </p>
                    </div>
                    <div className="border-t border-slate-800/80 pt-3">
                      <span className="text-[10px] uppercase tracking-wider text-slate-500">
                        Base64 Output
                      </span>
                      <p className="mt-1 break-all text-violet-300">
                        RGV2VG9vbC5xdWVzdCDigJQgZmFzdCBsb2NhbCB1dGlsaXRpZXMg8J+agA==
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="min-h-[188px] space-y-3 rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs sm:text-[13px] leading-relaxed">
                    <p className="tok-comment">{"/* Minified output (148B → 92B) */"}</p>
                    <p className="break-all text-cyan-300">
                      .hero&#123;display:grid;gap:1.5rem;padding:2rem;border:1px solid
                      #1b2640;border-radius:1rem&#125;
                    </p>
                  </div>
                )}
              </div>

              {/* Terminal & Diagnostics Pane */}
              <div className="flex flex-col justify-between bg-slate-950/40 p-5 sm:p-6 lg:col-span-5">
                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>EXECUTION TELEMETRY</span>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs">
                    <p className="text-slate-300">
                      <span className="text-cyan-400">$</span>{" "}
                      {activeTab === "json"
                        ? "devtool json --format --validate"
                        : activeTab === "base64"
                        ? "devtool base64 --encode --utf8"
                        : "devtool css --minify --stats"}
                    </p>
                    <p className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {activeTab === "json"
                        ? "RFC 8259 Valid · 5 keys · depth 1"
                        : activeTab === "base64"
                        ? "Encoded safely · 56 chars · UTF-8"
                        : "Compressed 38% · comments stripped"}
                    </p>
                    <p className="text-slate-400">
                      runtime: <span className="text-blue-300">browser-local</span> · network:{" "}
                      <span className="text-emerald-400">0 req</span>
                      <span className="animate-dtq-cursor ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-cyan-400" />
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 pt-2">
                  <span className="text-[11px] text-slate-400">Ready to run on your data?</span>
                  <Link
                    href={
                      activeTab === "json"
                        ? "/tools/json-formatter"
                        : activeTab === "base64"
                        ? "/tools/base64-encoder-decoder"
                        : "/tools/css-minifier"
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/25"
                  >
                    Open Tool
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
