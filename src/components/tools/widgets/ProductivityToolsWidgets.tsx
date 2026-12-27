"use client";

import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { AlertCircle, ArrowLeftRight, Download, RefreshCw, ShieldCheck } from "lucide-react";
import { ToolActionBar } from "@/components/tools/ToolActionBar";
import {
  UNIT_CATEGORIES,
  calculateCalendarSpan,
  convertUnitValue,
  generateSecurePassword,
  type UnitCategoryId,
} from "@/lib/tools/productivity";
import { downloadTextFile } from "@/lib/utils";

interface WidgetProps {
  exampleInput: string;
}

// 17. QR Code Generator
export function QrCodeGeneratorWidget({ exampleInput }: WidgetProps) {
  const [text, setText] = useState(exampleInput);
  const [size, setSize] = useState(256);
  const [darkColor, setDarkColor] = useState("#0f172a");
  const [lightColor, setLightColor] = useState("#ffffff");
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [pngUrl, setPngUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const trimmed = text.trim();
    if (!trimmed) {
      setPngUrl("");
      setSvgMarkup("");
      setError("Enter text or a URL to generate a QR code.");
      return;
    }

    setError(null);
    const opts = {
      width: size,
      margin: 2,
      errorCorrectionLevel: ecLevel,
      color: { dark: darkColor, light: lightColor },
    };

    Promise.all([
      QRCode.toDataURL(trimmed, opts),
      QRCode.toString(trimmed, { ...opts, type: "svg" }),
    ])
      .then(([dataUrl, svg]) => {
        if (!active) return;
        setPngUrl(dataUrl);
        setSvgMarkup(svg);
      })
      .catch(() => {
        if (!active) return;
        setError("Input is too long or invalid for the selected QR error correction level.");
        setPngUrl("");
        setSvgMarkup("");
      });

    return () => {
      active = false;
    };
  }, [text, size, darkColor, lightColor, ecLevel]);

  const downloadPng = () => {
    if (!pngUrl) return;
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = "devtoolbox-qr.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label htmlFor="qr-in" className="mb-1.5 block text-xs font-semibold text-foreground">
              URL or Text Payload
            </label>
            <textarea
              id="qr-in"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="https://example.com or plain text..."
              className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-lg border border-border bg-secondary/50 p-3">
            <label className="text-xs font-medium text-foreground">
              <span className="block mb-1">Size (px)</span>
              <select
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full rounded-md border border-border bg-card px-2 py-1.5 text-xs"
              >
                <option value={180}>180 × 180</option>
                <option value={256}>256 × 256</option>
                <option value={384}>384 × 384</option>
                <option value={512}>512 × 512</option>
              </select>
            </label>

            <label className="text-xs font-medium text-foreground">
              <span className="block mb-1">Error Correction</span>
              <select
                value={ecLevel}
                onChange={(e) => setEcLevel(e.target.value as "L" | "M" | "Q" | "H")}
                className="w-full rounded-md border border-border bg-card px-2 py-1.5 text-xs"
              >
                <option value="L">L (7%)</option>
                <option value="M">M (15%)</option>
                <option value="Q">Q (25%)</option>
                <option value="H">H (30%)</option>
              </select>
            </label>

            <label className="text-xs font-medium text-foreground">
              <span className="block mb-1">Foreground</span>
              <input
                type="color"
                value={darkColor}
                onChange={(e) => setDarkColor(e.target.value)}
                className="h-8 w-full cursor-pointer rounded border border-border bg-card p-0.5"
              />
            </label>

            <label className="text-xs font-medium text-foreground">
              <span className="block mb-1">Background</span>
              <input
                type="color"
                value={lightColor}
                onChange={(e) => setLightColor(e.target.value)}
                className="h-8 w-full cursor-pointer rounded border border-border bg-card p-0.5"
              />
            </label>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-5">
          {pngUrl ? (
            <>
              <img
                src={pngUrl}
                alt="Generated QR code"
                width={220}
                height={220}
                className="rounded-lg border border-border bg-white p-2"
              />
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={downloadPng}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download PNG
                </button>
                <button
                  type="button"
                  onClick={() =>
                    svgMarkup && downloadTextFile(svgMarkup, "devtoolbox-qr.svg", "image/svg+xml")
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download SVG
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-muted-foreground text-center">
              QR preview appears here once valid input is entered.
            </p>
          )}
        </div>
      </div>

      <ToolActionBar
        output={svgMarkup}
        copyLabel="Copy SVG"
        onLoadExample={() => setText(exampleInput)}
        onReset={() => setText("")}
      />
    </div>
  );
}

// 18. Password Generator
export function PasswordGeneratorWidget() {
  const [length, setLength] = useState(16);
  const [count, setCount] = useState(3);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [entropyBits, setEntropyBits] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const generateBatch = (
    opts = { length, count, uppercase, lowercase, numbers, symbols, excludeAmbiguous }
  ) => {
    setError(null);
    try {
      const list: string[] = [];
      let bits = 0;
      const safeCount = Math.max(1, Math.min(10, opts.count));
      for (let i = 0; i < safeCount; i += 1) {
        const res = generateSecurePassword({
          length: opts.length,
          uppercase: opts.uppercase,
          lowercase: opts.lowercase,
          numbers: opts.numbers,
          symbols: opts.symbols,
          excludeAmbiguous: opts.excludeAmbiguous,
        });
        list.push(res.password);
        bits = res.entropyBits;
      }
      setPasswords(list);
      setEntropyBits(bits);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate password.");
      setPasswords([]);
      setEntropyBits(0);
    }
  };

  useEffect(() => {
    generateBatch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkboxOptions: Array<{
    label: string;
    val: boolean;
    set: React.Dispatch<React.SetStateAction<boolean>>;
    key: "uppercase" | "lowercase" | "numbers" | "symbols" | "excludeAmbiguous";
  }> = [
    { label: "Uppercase (A-Z)", val: uppercase, set: setUppercase, key: "uppercase" },
    { label: "Lowercase (a-z)", val: lowercase, set: setLowercase, key: "lowercase" },
    { label: "Numbers (0-9)", val: numbers, set: setNumbers, key: "numbers" },
    { label: "Symbols (!@#$)", val: symbols, set: setSymbols, key: "symbols" },
    { label: "Exclude Ambiguous (0O1lI)", val: excludeAmbiguous, set: setExcludeAmbiguous, key: "excludeAmbiguous" },
  ];

  const strengthLabel =
    entropyBits >= 90 ? "Very Strong" : entropyBits >= 64 ? "Strong" : entropyBits >= 45 ? "Moderate" : "Weak";
  const strengthColor =
    entropyBits >= 90
      ? "text-emerald-600 dark:text-emerald-400"
      : entropyBits >= 64
      ? "text-primary"
      : "text-amber-600 dark:text-amber-400";

  const output = passwords.join("\n");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 rounded-lg border border-border bg-secondary/50 p-4 md:grid-cols-2">
        <div className="space-y-3">
          <label className="block text-xs font-medium text-foreground">
            <div className="flex justify-between mb-1">
              <span>Password Length</span>
              <strong className="text-primary">{length} characters</strong>
            </div>
            <input
              type="range"
              min={8}
              max={64}
              value={length}
              onChange={(e) => {
                const nextLen = Number(e.target.value);
                setLength(nextLen);
                generateBatch({ length: nextLen, count, uppercase, lowercase, numbers, symbols, excludeAmbiguous });
              }}
              className="w-full accent-primary"
            />
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-foreground">
            <span>How many (1–10):</span>
            <input
              type="number"
              min={1}
              max={10}
              value={count}
              onChange={(e) => {
                const nextCount = Math.max(1, Math.min(10, Number(e.target.value) || 1));
                setCount(nextCount);
                generateBatch({ length, count: nextCount, uppercase, lowercase, numbers, symbols, excludeAmbiguous });
              }}
              className="w-20 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          {checkboxOptions.map((item) => (
            <label key={item.key} className="inline-flex items-center gap-2 text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={item.val}
                onChange={(e) => {
                  const checked = e.target.checked;
                  item.set(checked);
                  generateBatch({
                    length,
                    count,
                    uppercase,
                    lowercase,
                    numbers,
                    symbols,
                    excludeAmbiguous,
                    [item.key]: checked,
                  });
                }}
                className="h-4 w-4 rounded border-border text-primary"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="text-muted-foreground">Strength:</span>
          <strong className={strengthColor}>{strengthLabel}</strong>
          <span className="text-muted-foreground">({entropyBits} bits of entropy)</span>
        </div>

        <button
          type="button"
          onClick={() => generateBatch()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Regenerate
        </button>
      </div>

      <div>
        <label htmlFor="pw-out" className="mb-1.5 block text-xs font-semibold text-foreground">
          Generated Passwords
        </label>
        <textarea
          id="pw-out"
          value={output}
          readOnly
          rows={Math.max(3, passwords.length)}
          spellCheck={false}
          className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-sm text-foreground focus:outline-none"
        />
      </div>

      <ToolActionBar
        output={output}
        copyLabel="Copy Passwords"
        onReset={() => {
          const defaults = {
            length: 16,
            count: 3,
            uppercase: true,
            lowercase: true,
            numbers: true,
            symbols: true,
            excludeAmbiguous: false,
          };
          setLength(16);
          setCount(3);
          setUppercase(true);
          setLowercase(true);
          setNumbers(true);
          setSymbols(true);
          setExcludeAmbiguous(false);
          generateBatch(defaults);
        }}
      />
    </div>
  );
}

// 19. Percentage Calculator
export function PercentageCalculatorWidget() {
  const [pctA, setPctA] = useState("20");
  const [valB, setValB] = useState("250");

  const [partX, setPartX] = useState("425");
  const [wholeY, setWholeY] = useState("500");

  const [fromVal, setFromVal] = useState("120");
  const [toVal, setToVal] = useState("150");

  const [baseAmount, setBaseAmount] = useState("250");
  const [adjustPct, setAdjustPct] = useState("20");
  const [adjustDir, setAdjustDir] = useState<"decrease" | "increase">("decrease");

  const [revFinal, setRevFinal] = useState("200");
  const [revPct, setRevPct] = useState("20");
  const [revDir, setRevDir] = useState<"decrease" | "increase">("decrease");

  const [diffA, setDiffA] = useState("80");
  const [diffB, setDiffB] = useState("100");

  const mode1 = useMemo(() => {
    const a = Number(pctA);
    const b = Number(valB);
    if (pctA === "" || valB === "" || Number.isNaN(a) || Number.isNaN(b)) return null;
    const res = (a / 100) * b;
    return {
      result: Number(res.toFixed(4)),
      formula: `(${a} ÷ 100) × ${b} = ${Number(res.toFixed(4))}`,
    };
  }, [pctA, valB]);

  const mode2 = useMemo(() => {
    const x = Number(partX);
    const y = Number(wholeY);
    if (partX === "" || wholeY === "" || Number.isNaN(x) || Number.isNaN(y)) return null;
    if (y === 0) return { error: "Denominator cannot be zero." };
    const res = (x / y) * 100;
    return {
      result: `${Number(res.toFixed(4))}%`,
      formula: `(${x} ÷ ${y}) × 100 = ${Number(res.toFixed(4))}%`,
    };
  }, [partX, wholeY]);

  const mode3 = useMemo(() => {
    const f = Number(fromVal);
    const t = Number(toVal);
    if (fromVal === "" || toVal === "" || Number.isNaN(f) || Number.isNaN(t)) return null;
    if (f === 0) return { error: "Original value cannot be zero for percentage change." };
    const pct = ((t - f) / Math.abs(f)) * 100;
    const direction = pct >= 0 ? "increase" : "decrease";
    return {
      result: `${pct >= 0 ? "+" : ""}${Number(pct.toFixed(4))}% (${direction})`,
      formula: `((${t} - ${f}) ÷ |${f}|) × 100 = ${Number(pct.toFixed(4))}%`,
    };
  }, [fromVal, toVal]);

  const mode4 = useMemo(() => {
    const base = Number(baseAmount);
    const pct = Number(adjustPct);
    if (baseAmount === "" || adjustPct === "" || Number.isNaN(base) || Number.isNaN(pct)) {
      return null;
    }
    const delta = (pct / 100) * base;
    const finalVal = adjustDir === "increase" ? base + delta : base - delta;
    const sign = adjustDir === "increase" ? "+" : "-";
    return {
      result: Number(finalVal.toFixed(4)),
      delta: Number(delta.toFixed(4)),
      formula: `${base} ${sign} (${pct}% × ${base}) = ${base} ${sign} ${Number(delta.toFixed(4))} = ${Number(finalVal.toFixed(4))}`,
    };
  }, [adjustDir, adjustPct, baseAmount]);

  const mode5 = useMemo(() => {
    const finalV = Number(revFinal);
    const pct = Number(revPct);
    if (revFinal === "" || revPct === "" || Number.isNaN(finalV) || Number.isNaN(pct)) {
      return null;
    }
    const factor = revDir === "increase" ? 1 + pct / 100 : 1 - pct / 100;
    if (factor === 0) {
      return { error: "Factor cannot be zero (e.g., 100% discount leaves no recoverable base)." };
    }
    const original = finalV / factor;
    return {
      result: Number(original.toFixed(4)),
      formula: `${finalV} ÷ (1 ${revDir === "increase" ? "+" : "-"} ${pct}/100) = ${Number(original.toFixed(4))}`,
    };
  }, [revDir, revFinal, revPct]);

  const mode6 = useMemo(() => {
    const a = Number(diffA);
    const b = Number(diffB);
    if (diffA === "" || diffB === "" || Number.isNaN(a) || Number.isNaN(b)) {
      return null;
    }
    const avg = (Math.abs(a) + Math.abs(b)) / 2;
    if (avg === 0) {
      return { error: "Both values cannot be zero." };
    }
    const pctDiff = (Math.abs(a - b) / avg) * 100;
    return {
      result: `${Number(pctDiff.toFixed(4))}%`,
      formula: `(|${a} - ${b}| ÷ ((|${a}| + |${b}|) ÷ 2)) × 100 = ${Number(pctDiff.toFixed(4))}%`,
    };
  }, [diffA, diffB]);

  const summaryText = [
    mode1 ? `${pctA}% of ${valB} = ${mode1.result}` : "",
    mode2 && "result" in mode2 ? `${partX} is ${mode2.result} of ${wholeY}` : "",
    mode3 && "result" in mode3 ? `Change from ${fromVal} to ${toVal}: ${mode3.result}` : "",
    mode4
      ? `${baseAmount} ${adjustDir === "increase" ? "+" : "-"} ${adjustPct}% = ${mode4.result}`
      : "",
    mode5 && "result" in mode5
      ? `Original before ${revPct}% ${revDir} to ${revFinal}: ${mode5.result}`
      : "",
    mode6 && "result" in mode6
      ? `Percentage difference between ${diffA} and ${diffB}: ${mode6.result}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const applyPreset = (preset: "discount" | "marks" | "raise" | "bundle") => {
    if (preset === "discount") {
      setPctA("20");
      setValB("250");
      setBaseAmount("250");
      setAdjustPct("20");
      setAdjustDir("decrease");
    } else if (preset === "marks") {
      setPartX("425");
      setWholeY("500");
    } else if (preset === "raise") {
      setFromVal("60000");
      setToVal("69000");
      setBaseAmount("60000");
      setAdjustPct("15");
      setAdjustDir("increase");
    } else if (preset === "bundle") {
      setFromVal("480");
      setToVal("312");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-secondary/30 p-3 text-xs">
        <span className="font-semibold text-foreground">Quick Examples:</span>
        <button
          type="button"
          onClick={() => applyPreset("discount")}
          className="rounded-md border border-border bg-card px-2.5 py-1 font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
        >
          20% Off $250
        </button>
        <button
          type="button"
          onClick={() => applyPreset("marks")}
          className="rounded-md border border-border bg-card px-2.5 py-1 font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
        >
          Exam Marks (425/500)
        </button>
        <button
          type="button"
          onClick={() => applyPreset("raise")}
          className="rounded-md border border-border bg-card px-2.5 py-1 font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
        >
          +15% Salary Raise
        </button>
        <button
          type="button"
          onClick={() => applyPreset("bundle")}
          className="rounded-md border border-border bg-card px-2.5 py-1 font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
        >
          CSS Bundle (480 → 312 KB)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">1. What is X% of Y?</h3>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span>What is</span>
            <input
              type="number"
              aria-label="Percentage X"
              value={pctA}
              onChange={(e) => setPctA(e.target.value)}
              className="w-24 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>% of</span>
            <input
              type="number"
              aria-label="Base value Y"
              value={valB}
              onChange={(e) => setValB(e.target.value)}
              className="w-28 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>=</span>
            <strong className="rounded-md bg-primary/10 px-3 py-1.5 text-primary">
              {mode1 ? mode1.result : "—"}
            </strong>
          </div>
          {mode1 && <p className="text-xs text-muted-foreground font-mono">{mode1.formula}</p>}
        </div>

        <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">2. X is what percentage of Y? (Percentage Finder)</h3>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <input
              type="number"
              aria-label="Part value X"
              value={partX}
              onChange={(e) => setPartX(e.target.value)}
              className="w-24 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>is what % of</span>
            <input
              type="number"
              aria-label="Whole value Y"
              value={wholeY}
              onChange={(e) => setWholeY(e.target.value)}
              className="w-28 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>=</span>
            <strong className="rounded-md bg-primary/10 px-3 py-1.5 text-primary">
              {mode2 && "result" in mode2 ? mode2.result : "—"}
            </strong>
          </div>
          {mode2 && "error" in mode2 && <p className="text-xs text-destructive">{mode2.error}</p>}
          {mode2 && "formula" in mode2 && (
            <p className="text-xs text-muted-foreground font-mono">{mode2.formula}</p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">3. Percentage Increase / Decrease</h3>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span>From</span>
            <input
              type="number"
              aria-label="Original value"
              value={fromVal}
              onChange={(e) => setFromVal(e.target.value)}
              className="w-24 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>to</span>
            <input
              type="number"
              aria-label="New value"
              value={toVal}
              onChange={(e) => setToVal(e.target.value)}
              className="w-28 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>=</span>
            <strong className="rounded-md bg-primary/10 px-3 py-1.5 text-primary">
              {mode3 && "result" in mode3 ? mode3.result : "—"}
            </strong>
          </div>
          {mode3 && "error" in mode3 && <p className="text-xs text-destructive">{mode3.error}</p>}
          {mode3 && "formula" in mode3 && (
            <p className="text-xs text-muted-foreground font-mono">{mode3.formula}</p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            4. Final Value After Discount or Markup (±X%)
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <input
              type="number"
              aria-label="Starting amount"
              value={baseAmount}
              onChange={(e) => setBaseAmount(e.target.value)}
              className="w-28 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <select
              aria-label="Increase or decrease"
              value={adjustDir}
              onChange={(e) => setAdjustDir(e.target.value as "decrease" | "increase")}
              className="rounded-md border border-border bg-card px-2.5 py-1.5 text-sm"
            >
              <option value="decrease">minus (− discount)</option>
              <option value="increase">plus (+ tax / markup)</option>
            </select>
            <input
              type="number"
              aria-label="Adjustment percentage"
              value={adjustPct}
              onChange={(e) => setAdjustPct(e.target.value)}
              className="w-20 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>% =</span>
            <strong className="rounded-md bg-primary/10 px-3 py-1.5 text-primary">
              {mode4 ? mode4.result : "—"}
            </strong>
          </div>
          {mode4 && (
            <p className="text-xs text-muted-foreground font-mono">
              {mode4.formula} ({adjustDir === "decrease" ? "Saved" : "Added"}: {mode4.delta})
            </p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            5. Reverse Percentage (Find Original Value Before Discount or Tax)
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span>Final value</span>
            <input
              type="number"
              aria-label="Final value after percentage change"
              value={revFinal}
              onChange={(e) => setRevFinal(e.target.value)}
              className="w-24 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>after a</span>
            <input
              type="number"
              aria-label="Reverse percentage rate"
              value={revPct}
              onChange={(e) => setRevPct(e.target.value)}
              className="w-20 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>%</span>
            <select
              aria-label="Reverse direction"
              value={revDir}
              onChange={(e) => setRevDir(e.target.value as "decrease" | "increase")}
              className="rounded-md border border-border bg-card px-2.5 py-1.5 text-sm"
            >
              <option value="decrease">discount (−)</option>
              <option value="increase">tax / increase (+)</option>
            </select>
            <span>→ Original =</span>
            <strong className="rounded-md bg-primary/10 px-3 py-1.5 text-primary">
              {mode5 && "result" in mode5 ? mode5.result : "—"}
            </strong>
          </div>
          {mode5 && "error" in mode5 && <p className="text-xs text-destructive">{mode5.error}</p>}
          {mode5 && "formula" in mode5 && (
            <p className="text-xs text-muted-foreground font-mono">{mode5.formula}</p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-secondary/40 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            6. Percentage Difference Between Two Values
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span>Between</span>
            <input
              type="number"
              aria-label="First value A"
              value={diffA}
              onChange={(e) => setDiffA(e.target.value)}
              className="w-24 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>and</span>
            <input
              type="number"
              aria-label="Second value B"
              value={diffB}
              onChange={(e) => setDiffB(e.target.value)}
              className="w-24 rounded-md border border-border bg-card px-3 py-1.5 text-sm"
            />
            <span>=</span>
            <strong className="rounded-md bg-primary/10 px-3 py-1.5 text-primary">
              {mode6 && "result" in mode6 ? mode6.result : "—"}
            </strong>
          </div>
          {mode6 && "error" in mode6 && <p className="text-xs text-destructive">{mode6.error}</p>}
          {mode6 && "formula" in mode6 && (
            <p className="text-xs text-muted-foreground font-mono">{mode6.formula}</p>
          )}
        </div>
      </div>

      <ToolActionBar
        output={summaryText}
        copyLabel="Copy Results"
        onReset={() => {
          setPctA("");
          setValB("");
          setPartX("");
          setWholeY("");
          setFromVal("");
          setToVal("");
        }}
        onLoadExample={() => {
          setPctA("20");
          setValB("250");
          setPartX("45");
          setWholeY("180");
          setFromVal("120");
          setToVal("150");
        }}
      />
    </div>
  );
}

// 20. Age Calculator
export function AgeCalculatorWidget() {
  const [birthDate, setBirthDate] = useState("1998-05-14");
  const [asOfDate, setAsOfDate] = useState("2026-12-07");

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setAsOfDate(today);
  }, []);

  const computed = useMemo<
    | { ok: false; error: string }
    | {
        ok: true;
        span: ReturnType<typeof calculateCalendarSpan>;
        bornWeekday: string;
        daysUntilBirthday: number;
      }
  >(() => {
    if (!birthDate || !asOfDate) return { ok: false, error: "Select both Birth Date and Target Date." };
    try {
      const span = calculateCalendarSpan(birthDate, asOfDate, false);
      const [by, bm, bd] = birthDate.split("-").map(Number);
      const [ay, am, ad] = asOfDate.split("-").map(Number);
      const bornUtc = new Date(Date.UTC(by, bm - 1, bd));
      const asOfUtc = new Date(Date.UTC(ay, am - 1, ad));
      const bornWeekday = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        timeZone: "UTC",
      }).format(bornUtc);

      let nextBirthday = new Date(Date.UTC(ay, bm - 1, bd));
      if (nextBirthday <= asOfUtc) {
        nextBirthday = new Date(Date.UTC(ay + 1, bm - 1, bd));
      }
      const daysUntilBirthday = Math.round(
        (nextBirthday.getTime() - asOfUtc.getTime()) / (1000 * 60 * 60 * 24)
      );

      return { ok: true, span, bornWeekday, daysUntilBirthday };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Invalid date range." };
    }
  }, [birthDate, asOfDate]);

  const summary = computed.ok
    ? `Age: ${computed.span.years} years, ${computed.span.months} months, ${computed.span.days} days (${computed.span.totalDays} total days). Born on ${computed.bornWeekday}. Next birthday in ${computed.daysUntilBirthday} days.`
    : "";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-lg border border-border bg-secondary/50 p-4">
        <label className="text-xs font-semibold text-foreground">
          <span className="block mb-1.5">Date of Birth</span>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
          />
        </label>
        <label className="text-xs font-semibold text-foreground">
          <span className="block mb-1.5">Calculate Age As Of</span>
          <input
            type="date"
            value={asOfDate}
            onChange={(e) => setAsOfDate(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
          />
        </label>
      </div>

      {!computed.ok ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{computed.error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Exact Age</p>
            <p className="mt-1 text-lg font-bold text-primary">
              {computed.span.years}y {computed.span.months}m {computed.span.days}d
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Total Days Lived</p>
            <p className="mt-1 text-lg font-bold text-foreground">
              {computed.span.totalDays.toLocaleString()}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Day Born</p>
            <p className="mt-1 text-lg font-bold text-foreground">{computed.bornWeekday}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Next Birthday</p>
            <p className="mt-1 text-lg font-bold text-foreground">
              In {computed.daysUntilBirthday} days
            </p>
          </div>
        </div>
      )}

      <ToolActionBar
        output={summary}
        copyLabel="Copy Age Summary"
        onReset={() => {
          setBirthDate("1998-05-14");
          setAsOfDate(new Date().toISOString().slice(0, 10));
        }}
      />
    </div>
  );
}

// 21. Date Difference Calculator
export function DateDifferenceWidget() {
  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-12-31");
  const [inclusive, setInclusive] = useState(false);

  const computed = useMemo<
    | { ok: false; error: string }
    | { ok: true; span: ReturnType<typeof calculateCalendarSpan> }
  >(() => {
    if (!startDate || !endDate) return { ok: false, error: "Please select both start and end dates." };
    try {
      return { ok: true, span: calculateCalendarSpan(startDate, endDate, inclusive) };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : "Invalid date selection." };
    }
  }, [startDate, endDate, inclusive]);

  const summary = computed.ok
    ? `Duration: ${computed.span.years} years, ${computed.span.months} months, ${computed.span.days} days | Total days: ${computed.span.totalDays} | Weeks: ${computed.span.weeks}w ${computed.span.remainingDays}d | Business days (Mon–Fri): ${computed.span.businessDays}`
    : "";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-lg border border-border bg-secondary/50 p-4 items-end">
        <label className="text-xs font-semibold text-foreground">
          <span className="block mb-1.5">Start Date</span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
          />
        </label>
        <label className="text-xs font-semibold text-foreground">
          <span className="block mb-1.5">End Date</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
          />
        </label>
        <label className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={inclusive}
            onChange={(e) => setInclusive(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Include end date (+1 day)
        </label>
      </div>

      {!computed.ok ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{computed.error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Calendar Span</p>
            <p className="mt-1 text-lg font-bold text-primary">
              {computed.span.years}y {computed.span.months}m {computed.span.days}d
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Total Days</p>
            <p className="mt-1 text-lg font-bold text-foreground">
              {computed.span.totalDays.toLocaleString()}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Weeks &amp; Days</p>
            <p className="mt-1 text-lg font-bold text-foreground">
              {computed.span.weeks}w {computed.span.remainingDays}d
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Weekdays (Mon–Fri)</p>
            <p className="mt-1 text-lg font-bold text-foreground">
              {computed.span.businessDays.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      <ToolActionBar
        output={summary}
        copyLabel="Copy Breakdown"
        onReset={() => {
          setStartDate("2026-01-01");
          setEndDate("2026-12-31");
          setInclusive(false);
        }}
      />
    </div>
  );
}

// 22. Unit Converter
export function UnitConverterWidget() {
  const [category, setCategory] = useState<UnitCategoryId>("length");
  const [valueStr, setValueStr] = useState("10");
  const [fromUnit, setFromUnit] = useState("km");
  const [toUnit, setToUnit] = useState("mi");

  const units = UNIT_CATEGORIES[category].units;

  const handleCategoryChange = (nextCat: UnitCategoryId) => {
    setCategory(nextCat);
    const catUnits = UNIT_CATEGORIES[nextCat].units;
    setFromUnit(catUnits[0].id);
    setToUnit(catUnits[1]?.id || catUnits[0].id);
  };

  const result = useMemo(() => {
    const num = Number(valueStr);
    if (valueStr.trim() === "" || Number.isNaN(num)) return null;
    const converted = convertUnitValue(category, num, fromUnit, toUnit);
    return Number(converted.toPrecision(8)).toString();
  }, [category, valueStr, fromUnit, toUnit]);

  const allEquivalents = useMemo(() => {
    const num = Number(valueStr);
    if (valueStr.trim() === "" || Number.isNaN(num)) return [];
    return units.map((u) => ({
      ...u,
      value: Number(convertUnitValue(category, num, fromUnit, u.id).toPrecision(7)).toString(),
    }));
  }, [category, valueStr, fromUnit, units]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(UNIT_CATEGORIES) as UnitCategoryId[]).map((catId) => (
          <button
            key={catId}
            type="button"
            onClick={() => handleCategoryChange(catId)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              category === catId
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            {UNIT_CATEGORIES[catId].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr] items-end rounded-xl border border-border bg-secondary/40 p-4">
        <div className="space-y-2">
          <label htmlFor="unit-val-in" className="block text-xs font-semibold text-foreground">
            From
          </label>
          <div className="flex gap-2">
            <input
              id="unit-val-in"
              type="number"
              value={valueStr}
              onChange={(e) => setValueStr(e.target.value)}
              className="w-1/2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
            />
            <select
              aria-label="From unit"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-1/2 rounded-lg border border-border bg-card px-2.5 py-2 text-sm text-foreground"
            >
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setFromUnit(toUnit);
            setToUnit(fromUnit);
          }}
          aria-label="Swap units"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-3 text-foreground hover:bg-muted"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="space-y-2">
          <label htmlFor="unit-val-out" className="block text-xs font-semibold text-foreground">
            To
          </label>
          <div className="flex gap-2">
            <input
              id="unit-val-out"
              type="text"
              readOnly
              value={result ?? ""}
              className="w-1/2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold text-primary"
            />
            <select
              aria-label="To unit"
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-1/2 rounded-lg border border-border bg-card px-2.5 py-2 text-sm text-foreground"
            >
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {allEquivalents.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="mb-2 text-xs font-semibold text-foreground">
            Quick {UNIT_CATEGORIES[category].label} Reference
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 text-xs">
            {allEquivalents.map((item) => (
              <div key={item.id} className="rounded-md bg-secondary/50 p-2">
                <span className="text-muted-foreground">{item.label}: </span>
                <strong className="text-foreground">
                  {item.value} {item.symbol}
                </strong>
              </div>
            ))}
          </div>
        </div>
      )}

      <ToolActionBar
        output={result ? `${valueStr} ${fromUnit} = ${result} ${toUnit}` : ""}
        copyLabel="Copy Conversion"
        onReset={() => {
          setValueStr("10");
          handleCategoryChange("length");
        }}
      />
    </div>
  );
}
