"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertCircle, Check, Clock, Copy, Download, ShieldAlert, Upload } from "lucide-react";
import { ToolActionBar } from "@/components/tools/ToolActionBar";
import {
  computeShaHashes,
  dateInputToUnix,
  decodeHtmlEntities,
  describeCronExpression,
  diffTextLines,
  encodeHtmlEntities,
  parseUnixTimestamp,
  testRegexPattern,
} from "@/lib/tools/advanced-dev";

interface WidgetProps {
  exampleInput: string;
}

function ErrorAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

// 27. Unix Timestamp Converter
export function UnixTimestampWidget({ exampleInput }: WidgetProps) {
  const [nowSec, setNowSec] = useState<number>(1765110000);
  const [tsInput, setTsInput] = useState(exampleInput);
  const [unit, setUnit] = useState<"auto" | "seconds" | "milliseconds">("auto");
  const [dateInput, setDateInput] = useState("2026-12-16T12:00");
  const [treatAsUtc, setTreatAsUtc] = useState(true);

  useEffect(() => {
    const update = () => setNowSec(Math.floor(Date.now() / 1000));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const tsResult = useMemo(() => {
    try {
      return { ok: true as const, data: parseUnixTimestamp(tsInput, unit) };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Invalid timestamp.",
      };
    }
  }, [tsInput, unit]);

  const dateResult = useMemo(() => {
    try {
      return { ok: true as const, data: dateInputToUnix(dateInput, treatAsUtc) };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Invalid date.",
      };
    }
  }, [dateInput, treatAsUtc]);

  const summary = tsResult.ok
    ? `Timestamp ${tsInput} (${tsResult.data.detectedUnit}) => ISO: ${tsResult.data.isoUtc} | Local: ${tsResult.data.localReadable}`
    : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/50 p-4">
        <div className="flex items-center gap-2.5 text-sm">
          <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="text-muted-foreground">Current Unix Time:</span>
          <strong className="font-mono text-base text-primary">{nowSec}</strong>
          <span className="hidden sm:inline font-mono text-xs text-muted-foreground">
            ({nowSec * 1000} ms)
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setUnit("seconds");
            setTsInput(String(Math.floor(Date.now() / 1000)));
          }}
          className="rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          Use Current Timestamp
        </button>
      </div>

      {/* Timestamp -> Date */}
      <div className="space-y-3 rounded-xl border border-border bg-card p-4">
        <h3 className="text-sm font-semibold text-foreground">1. Unix Timestamp → Human Date</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="sm:col-span-2 text-xs font-medium text-foreground">
            <span className="mb-1 block">Timestamp (seconds or ms)</span>
            <input
              type="text"
              value={tsInput}
              onChange={(e) => setTsInput(e.target.value)}
              placeholder="e.g. 1765886400"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </label>
          <label className="text-xs font-medium text-foreground">
            <span className="mb-1 block">Unit</span>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as "auto" | "seconds" | "milliseconds")}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
            >
              <option value="auto">Auto-detect</option>
              <option value="seconds">Seconds (s)</option>
              <option value="milliseconds">Milliseconds (ms)</option>
            </select>
          </label>
        </div>

        {!tsResult.ok ? (
          <ErrorAlert message={tsResult.error} />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-muted-foreground">UTC Time</p>
              <p className="mt-1 font-mono font-semibold text-foreground">
                {tsResult.data.utcReadable}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-muted-foreground">Your Local Time</p>
              <p className="mt-1 font-mono font-semibold text-foreground">
                {tsResult.data.localReadable}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-muted-foreground">ISO 8601</p>
              <p className="mt-1 font-mono font-semibold text-primary">{tsResult.data.isoUtc}</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-muted-foreground">Relative Offset ({tsResult.data.detectedUnit})</p>
              <p className="mt-1 font-mono font-semibold text-foreground">
                {tsResult.data.relative}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Date -> Timestamp */}
      <div className="space-y-3 rounded-xl border border-border bg-card p-4">
        <h3 className="text-sm font-semibold text-foreground">2. Date &amp; Time → Unix Timestamp</h3>
        <div className="flex flex-wrap items-end gap-4">
          <label className="flex-1 min-w-[220px] text-xs font-medium text-foreground">
            <span className="mb-1 block">Date &amp; Time</span>
            <input
              type="datetime-local"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
            />
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-secondary/40 px-3 py-2.5 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={treatAsUtc}
              onChange={(e) => setTreatAsUtc(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
            />
            Interpret input as UTC
          </label>
        </div>

        {!dateResult.ok ? (
          <ErrorAlert message={dateResult.error} />
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-muted-foreground">Unix Seconds</p>
              <p className="mt-1 font-mono text-base font-bold text-primary">
                {dateResult.data.seconds}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-muted-foreground">Unix Milliseconds</p>
              <p className="mt-1 font-mono text-base font-bold text-foreground">
                {dateResult.data.milliseconds}
              </p>
            </div>
          </div>
        )}
      </div>

      <ToolActionBar
        output={summary}
        copyLabel="Copy Converted Result"
        onLoadExample={() => {
          setUnit("auto");
          setTsInput(exampleInput);
        }}
        onClear={() => setTsInput("")}
        onReset={() => {
          setUnit("auto");
          setTsInput(exampleInput);
          setDateInput("2026-12-16T12:00");
          setTreatAsUtc(true);
        }}
      />
    </div>
  );
}

// 28. Cron Expression Generator
const CRON_PRESETS = [
  { label: "Every minute", expr: "* * * * *" },
  { label: "Every 15 min", expr: "*/15 * * * *" },
  { label: "Hourly (:00)", expr: "0 * * * *" },
  { label: "Daily midnight", expr: "0 0 * * *" },
  { label: "Weekdays 9:00 AM", expr: "0 9 * * 1-5" },
  { label: "Weekly Sun 03:00", expr: "0 3 * * 0" },
  { label: "Monthly 1st 00:00", expr: "0 0 1 * *" },
];

export function CronGeneratorWidget({ exampleInput }: WidgetProps) {
  const [expression, setExpression] = useState(exampleInput);

  const parts = expression.trim().split(/\s+/);
  const analysis = useMemo(() => describeCronExpression(expression), [expression]);

  const updateField = (index: number, nextVal: string) => {
    const padded = [
      parts[0] || "*",
      parts[1] || "*",
      parts[2] || "*",
      parts[3] || "*",
      parts[4] || "*",
    ];
    padded[index] = nextVal.replace(/\s+/g, "") || "*";
    setExpression(padded.join(" "));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {CRON_PRESETS.map((p) => (
          <button
            key={p.expr}
            type="button"
            onClick={() => setExpression(p.expr)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              expression.trim() === p.expr
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-secondary/50 p-4 space-y-4">
        <div>
          <label htmlFor="cron-expr-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Cron Expression (5 fields: Minute Hour Day Month Weekday)
          </label>
          <input
            id="cron-expr-in"
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-card px-4 py-3 font-mono text-lg font-bold tracking-wider text-primary focus:border-primary focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {["Minute (0–59)", "Hour (0–23)", "Day (1–31)", "Month (1–12)", "Weekday (0–6)"].map(
            (label, idx) => (
              <label key={label} className="text-[11px] font-medium text-muted-foreground">
                <span className="mb-1 block">{label}</span>
                <input
                  type="text"
                  value={parts[idx] ?? "*"}
                  onChange={(e) => updateField(idx, e.target.value)}
                  className="w-full rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                />
              </label>
            )
          )}
        </div>
      </div>

      {!analysis.valid ? (
        <ErrorAlert message={analysis.error || "Invalid cron syntax."} />
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Schedule Summary
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">{analysis.summary}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Field Breakdown
              </h3>
              <table className="w-full text-left text-xs">
                <tbody>
                  {analysis.fields.map((f) => (
                    <tr key={f.name} className="border-b border-border/60 last:border-none">
                      <td className="py-2 pr-3 font-medium text-foreground">{f.name}</td>
                      <td className="py-2 pr-3 font-mono font-bold text-primary">{f.value}</td>
                      <td className="py-2 text-muted-foreground">{f.explanation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Next 5 Execution Times
              </h3>
              {analysis.nextRunsUtc.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No matching dates found within the next 366 days (check day/month combination).
                </p>
              ) : (
                <ul className="space-y-2 font-mono text-xs">
                  {analysis.nextRunsUtc.map((utc, idx) => (
                    <li
                      key={utc}
                      className="flex flex-col rounded-md border border-border/60 bg-secondary/40 px-3 py-2"
                    >
                      <span className="font-semibold text-foreground">{utc}</span>
                      <span className="text-[11px] text-muted-foreground">
                        Local: {analysis.nextRunsLocal[idx]}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      <ToolActionBar
        output={analysis.valid ? `${expression.trim()}  # ${analysis.summary}` : expression.trim()}
        copyLabel="Copy Cron Expression"
        onLoadExample={() => setExpression(exampleInput)}
        onClear={() => setExpression("")}
        onReset={() => setExpression(exampleInput)}
      />
    </div>
  );
}

// 29. Regex Tester
export function RegexTesterWidget({ exampleInput }: WidgetProps) {
  const [pattern, setPattern] = useState("\\b([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})\\b");
  const [flags, setFlags] = useState<Set<string>>(() => new Set(["g"]));
  const [sampleText, setSampleText] = useState(exampleInput);

  const flagString = useMemo(
    () => ["g", "i", "m", "s", "u"].filter((f) => flags.has(f)).join(""),
    [flags]
  );

  const toggleFlag = (flag: string) => {
    setFlags((prev) => {
      const next = new Set(prev);
      if (next.has(flag)) next.delete(flag);
      else next.add(flag);
      return next;
    });
  };

  const result = useMemo(
    () => testRegexPattern(pattern, flagString, sampleText),
    [pattern, flagString, sampleText]
  );

  const highlightedSegments = useMemo(() => {
    if (!result.valid || result.matches.length === 0) return null;
    const segments: Array<{ text: string; matched: boolean; idx?: number }> = [];
    let cursor = 0;
    result.matches.forEach((m, idx) => {
      if (m.index > cursor) {
        segments.push({ text: sampleText.slice(cursor, m.index), matched: false });
      }
      if (m.end > m.index) {
        segments.push({ text: sampleText.slice(m.index, m.end), matched: true, idx });
        cursor = m.end;
      }
    });
    if (cursor < sampleText.length) {
      segments.push({ text: sampleText.slice(cursor), matched: false });
    }
    return segments;
  }, [result, sampleText]);

  const copyPayload = result.matches.map((m) => m.fullMatch).join("\n");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
        <div className="flex flex-1 min-w-[240px] items-center rounded-lg border border-border bg-card px-3 py-2 font-mono text-sm">
          <span className="select-none text-muted-foreground">/</span>
          <input
            type="text"
            aria-label="Regular expression pattern"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            spellCheck={false}
            placeholder="Enter regex pattern..."
            className="mx-1.5 w-full bg-transparent text-foreground focus:outline-none"
          />
          <span className="select-none text-muted-foreground">/{flagString}</span>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Regex flags">
          {(
            [
              { flag: "g", title: "Global" },
              { flag: "i", title: "Case-insensitive" },
              { flag: "m", title: "Multiline" },
              { flag: "s", title: "DotAll" },
              { flag: "u", title: "Unicode" },
            ] as const
          ).map((item) => {
            const active = flags.has(item.flag);
            return (
              <button
                key={item.flag}
                type="button"
                title={item.title}
                aria-pressed={active}
                onClick={() => toggleFlag(item.flag)}
                className={`h-8 w-8 rounded-lg border font-mono text-xs font-bold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.flag}
              </button>
            );
          })}
        </div>
      </div>

      {!result.valid && result.error && <ErrorAlert message={result.error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="regex-sample-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Test String
          </label>
          <textarea
            id="regex-sample-in"
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            rows={8}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <p className="mb-1.5 flex items-center justify-between text-xs font-semibold text-foreground">
            <span>Highlighted Matches</span>
            <span className="font-mono text-primary">
              {result.matches.length} {result.matches.length === 1 ? "match" : "matches"}
            </span>
          </p>
          <div className="min-h-[184px] max-h-[240px] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs leading-relaxed text-foreground">
            {!sampleText ? (
              <span className="text-muted-foreground">Enter text on the left to test matches...</span>
            ) : highlightedSegments ? (
              highlightedSegments.map((seg, i) =>
                seg.matched ? (
                  <mark
                    key={i}
                    className="rounded bg-primary/25 px-0.5 text-foreground ring-1 ring-primary/50"
                  >
                    {seg.text}
                  </mark>
                ) : (
                  <React.Fragment key={i}>{seg.text}</React.Fragment>
                )
              )
            ) : (
              sampleText
            )}
          </div>
        </div>
      </div>

      {result.matches.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-3">
          <p className="mb-2 text-xs font-semibold text-foreground">
            Match &amp; Capture Group Breakdown
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-1.5 pr-4">#</th>
                  <th className="py-1.5 pr-4">Index</th>
                  <th className="py-1.5 pr-4">Full Match</th>
                  <th className="py-1.5">Capture Groups</th>
                </tr>
              </thead>
              <tbody>
                {result.matches.slice(0, 50).map((m, idx) => (
                  <tr key={idx} className="border-b border-border/50 last:border-none font-mono">
                    <td className="py-1.5 pr-4 text-muted-foreground">{idx + 1}</td>
                    <td className="py-1.5 pr-4 text-muted-foreground">{m.index}</td>
                    <td className="py-1.5 pr-4 text-primary font-semibold">{m.fullMatch}</td>
                    <td className="py-1.5 text-foreground">
                      {m.groups.length === 0
                        ? "—"
                        : m.groups.map((g, gi) => `$${gi + 1}: "${g}"`).join("  |  ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ToolActionBar
        output={copyPayload}
        copyLabel="Copy All Matches"
        onLoadExample={() => {
          setPattern("\\b([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})\\b");
          setSampleText(exampleInput);
        }}
        onClear={() => {
          setPattern("");
          setSampleText("");
        }}
        onReset={() => {
          setPattern("\\b([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})\\b");
          setFlags(new Set(["g"]));
          setSampleText(exampleInput);
        }}
      />
    </div>
  );
}

// 30. Base64 Image Encoder & Decoder
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const SAFE_DATA_IMAGE_RE =
  /^data:image\/(png|jpeg|jpg|gif|webp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i;

export function Base64ImageWidget({ exampleInput }: WidgetProps) {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [dataUrl, setDataUrl] = useState(exampleInput);
  const [fileName, setFileName] = useState("sample-badge.svg");
  const [fileBytes, setFileBytes] = useState(145);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File | undefined) => {
    setError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG, JPEG, WebP, GIF, or SVG).");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("Image exceeds the 5 MB browser preview limit.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDataUrl(reader.result);
        setFileName(file.name);
        setFileBytes(file.size);
      }
    };
    reader.onerror = () => setError("Failed to read selected image file.");
    reader.readAsDataURL(file);
  };

  const trimmed = dataUrl.trim();
  const isValidImageDataUrl = SAFE_DATA_IMAGE_RE.test(trimmed);
  const rawBase64 = trimmed.includes(",") ? trimmed.split(",")[1] || "" : trimmed;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
          <button
            type="button"
            onClick={() => {
              setMode("encode");
              setError(null);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              mode === "encode" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Image → Base64
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("decode");
              setError(null);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              mode === "decode" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Base64 → Image Preview
          </button>
        </div>

        <span className="font-mono text-xs text-muted-foreground">
          {fileName} · {fileBytes.toLocaleString()} B raw → {trimmed.length.toLocaleString()} chars
        </span>
      </div>

      {error && <ErrorAlert message={error} />}

      {mode === "encode" ? (
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-secondary/30 p-6 text-center transition-colors hover:border-primary/50 hover:bg-secondary/50">
          <Upload className="h-6 w-6 text-primary" aria-hidden="true" />
          <span className="text-sm font-semibold text-foreground">
            Click to choose an image (PNG, JPG, WebP, GIF, SVG — max 5 MB)
          </span>
          <span className="text-xs text-muted-foreground">
            Processed locally via FileReader in your browser — never uploaded.
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
            onChange={(e) => handleFileChange(e.target.files?.[0])}
            className="sr-only"
          />
        </label>
      ) : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="b64-img-data" className="mb-1.5 block text-xs font-semibold text-foreground">
            {mode === "encode" ? "Generated Data URL" : "Paste Image Data URL (data:image/...;base64,...)"}
          </label>
          <textarea
            id="b64-img-data"
            value={dataUrl}
            readOnly={mode === "encode"}
            onChange={(e) => setDataUrl(e.target.value)}
            rows={10}
            spellCheck={false}
            placeholder="data:image/png;base64,iVBORw0KGgo..."
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-5">
          {isValidImageDataUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={trimmed}
                alt="Decoded Base64 preview"
                className="max-h-48 max-w-full rounded-lg border border-border bg-white p-2 object-contain"
              />
              <a
                href={trimmed}
                download={fileName || "decoded-image"}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Decoded Image
              </a>
            </>
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              {trimmed
                ? "Enter a valid image Data URL starting with data:image/png|jpeg|gif|webp|svg+xml;base64,..."
                : "Image preview appears here when a valid Base64 image is loaded."}
            </p>
          )}
        </div>
      </div>

      <ToolActionBar
        output={rawBase64}
        copyLabel="Copy Raw Base64"
        extraActions={
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(trimmed)}
            disabled={!trimmed}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/80 px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted disabled:opacity-50"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy Data URL
          </button>
        }
        onLoadExample={() => {
          setDataUrl(exampleInput);
          setFileName("sample-badge.svg");
          setError(null);
        }}
        onClear={() => {
          setDataUrl("");
          setError(null);
        }}
        onReset={() => {
          setMode("encode");
          setDataUrl(exampleInput);
          setFileName("sample-badge.svg");
          setError(null);
        }}
      />
    </div>
  );
}

// 31. SHA Hash Generator
export function ShaHashGeneratorWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [uppercase, setUppercase] = useState(false);
  const [verifyHash, setVerifyHash] = useState("");
  const [copiedAlgo, setCopiedAlgo] = useState<string | null>(null);
  const [hashes, setHashes] = useState({
    sha1: "",
    sha256: "",
    sha384: "",
    sha512: "",
  });

  useEffect(() => {
    let active = true;
    computeShaHashes(input, uppercase).then((res) => {
      if (active) setHashes(res);
    });
    return () => {
      active = false;
    };
  }, [input, uppercase]);

  const copySingle = async (algo: string, val: string) => {
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      setCopiedAlgo(algo);
      window.setTimeout(() => setCopiedAlgo(null), 1500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const normalizedVerify = verifyHash.trim().toLowerCase();
  const matchedAlgo = normalizedVerify
    ? ([
        ["SHA-1", hashes.sha1],
        ["SHA-256", hashes.sha256],
        ["SHA-384", hashes.sha384],
        ["SHA-512", hashes.sha512],
      ].find(([, digest]) => digest.toLowerCase() === normalizedVerify)?.[0] ?? null)
    : null;

  const allText = [
    `SHA-1:   ${hashes.sha1}`,
    `SHA-256: ${hashes.sha256}`,
    `SHA-384: ${hashes.sha384}`,
    `SHA-512: ${hashes.sha512}`,
  ].join("\n");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldAlert className="h-4 w-4 text-primary" aria-hidden="true" />
          One-way cryptographic digest (not encryption — cannot be reversed).
        </span>
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Uppercase HEX
        </label>
      </div>

      <div>
        <label htmlFor="sha-in" className="mb-1.5 block text-xs font-semibold text-foreground">
          Input Text (UTF-8)
        </label>
        <textarea
          id="sha-in"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          spellCheck={false}
          placeholder="Enter text to hash..."
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <div className="space-y-2.5">
        {(
          [
            { key: "SHA-256", val: hashes.sha256, note: "256-bit · Recommended" },
            { key: "SHA-384", val: hashes.sha384, note: "384-bit" },
            { key: "SHA-512", val: hashes.sha512, note: "512-bit" },
            { key: "SHA-1", val: hashes.sha1, note: "160-bit · Legacy only (deprecated for security)" },
          ] as const
        ).map((item) => (
          <div key={item.key} className="rounded-xl border border-border bg-card p-3">
            <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
              <div>
                <strong className="text-foreground">{item.key}</strong>{" "}
                <span className="text-muted-foreground">({item.note})</span>
              </div>
              <button
                type="button"
                onClick={() => copySingle(item.key, item.val)}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-muted"
              >
                {copiedAlgo === item.key ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="break-all font-mono text-xs text-primary">{item.val || "..."}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-secondary/40 p-3.5">
        <label htmlFor="sha-verify" className="mb-1.5 block text-xs font-semibold text-foreground">
          Verify / Compare Expected Hash (Optional)
        </label>
        <input
          id="sha-verify"
          type="text"
          value={verifyHash}
          onChange={(e) => setVerifyHash(e.target.value)}
          placeholder="Paste an expected SHA-1/256/384/512 hex digest to check match..."
          className="w-full rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
        />
        {normalizedVerify && (
          <p
            className={`mt-2 text-xs font-semibold ${
              matchedAlgo ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"
            }`}
          >
            {matchedAlgo
              ? `Exact match confirmed (${matchedAlgo}).`
              : "Does not match any generated SHA digest for this input."}
          </p>
        )}
      </div>

      <ToolActionBar
        output={allText}
        copyLabel="Copy All Hashes"
        onLoadExample={() => setInput(exampleInput)}
        onClear={() => {
          setInput("");
          setVerifyHash("");
        }}
        onReset={() => {
          setInput(exampleInput);
          setUppercase(false);
          setVerifyHash("");
        }}
      />
    </div>
  );
}

// 32. Text Diff Checker
export function TextDiffCheckerWidget({ exampleInput }: WidgetProps) {
  const initialRight = exampleInput
    .replace('"port": 3000,', '"port": 8080,\n  "tls": true,')
    .replace('"cache": false', '"cache": true');

  const [leftText, setLeftText] = useState(exampleInput);
  const [rightText, setRightText] = useState(initialRight);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(false);

  const diff = useMemo(
    () => diffTextLines(leftText, rightText, { ignoreCase, ignoreWhitespace }),
    [leftText, rightText, ignoreCase, ignoreWhitespace]
  );

  const unifiedText = diff.lines
    .map((l) => `${l.type === "added" ? "+" : l.type === "removed" ? "-" : " "} ${l.text}`)
    .join("\n");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={ignoreWhitespace}
              onChange={(e) => setIgnoreWhitespace(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
            />
            Ignore extra whitespace
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={ignoreCase}
              onChange={(e) => setIgnoreCase(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
            />
            Case-insensitive
          </label>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
            +{diff.stats.added} added
          </span>
          <span className="text-rose-600 dark:text-rose-400 font-semibold">
            -{diff.stats.removed} removed
          </span>
          <span className="text-muted-foreground">{diff.stats.unchanged} unchanged</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="diff-left" className="mb-1.5 block text-xs font-semibold text-foreground">
            Original Text
          </label>
          <textarea
            id="diff-left"
            value={leftText}
            onChange={(e) => setLeftText(e.target.value)}
            rows={8}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="diff-right" className="mb-1.5 block text-xs font-semibold text-foreground">
            Modified Text
          </label>
          <textarea
            id="diff-right"
            value={rightText}
            onChange={(e) => setRightText(e.target.value)}
            rows={8}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border bg-secondary/60 px-3 py-2 font-mono text-xs font-semibold text-foreground">
          Line-by-Line Comparison
        </div>
        <div className="max-h-72 overflow-auto font-mono text-xs">
          {diff.lines.map((line, idx) => (
            <div
              key={idx}
              className={`flex gap-3 px-3 py-1 ${
                line.type === "added"
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : line.type === "removed"
                  ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  : "text-foreground"
              }`}
            >
              <span className="w-8 shrink-0 select-none text-right text-muted-foreground">
                {line.leftLine ?? ""}
              </span>
              <span className="w-8 shrink-0 select-none text-right text-muted-foreground">
                {line.rightLine ?? ""}
              </span>
              <span className="w-3 shrink-0 select-none font-bold">
                {line.type === "added" ? "+" : line.type === "removed" ? "-" : " "}
              </span>
              <span className="whitespace-pre-wrap break-all">{line.text || " "}</span>
            </div>
          ))}
        </div>
      </div>

      <ToolActionBar
        output={unifiedText}
        copyLabel="Copy Unified Diff"
        downloadFilename="changes.diff"
        onLoadExample={() => {
          setLeftText(exampleInput);
          setRightText(initialRight);
        }}
        onClear={() => {
          setLeftText("");
          setRightText("");
        }}
        onReset={() => {
          setLeftText(exampleInput);
          setRightText(initialRight);
          setIgnoreCase(false);
          setIgnoreWhitespace(false);
        }}
      />
    </div>
  );
}

// 33. HTML Entity Encoder & Decoder
export function HtmlEntityWidget({ exampleInput }: WidgetProps) {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [encodeNonAscii, setEncodeNonAscii] = useState(false);
  const [input, setInput] = useState(exampleInput);

  const output = useMemo(() => {
    if (!input) return "";
    return mode === "encode"
      ? encodeHtmlEntities(input, { encodeNonAscii })
      : decodeHtmlEntities(input);
  }, [input, mode, encodeNonAscii]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
          <button
            type="button"
            onClick={() => setMode("encode")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              mode === "encode" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Encode Entities
          </button>
          <button
            type="button"
            onClick={() => setMode("decode")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              mode === "decode" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Decode Entities
          </button>
        </div>

        {mode === "encode" && (
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
            <input
              type="checkbox"
              checked={encodeNonAscii}
              onChange={(e) => setEncodeNonAscii(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
            />
            Encode non-ASCII (numeric &#...;)
          </label>
        )}

        {output && (
          <button
            type="button"
            onClick={() => {
              setInput(output);
              setMode(mode === "encode" ? "decode" : "encode");
            }}
            className="ml-auto rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
          >
            Swap Input / Output
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="html-ent-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            {mode === "encode" ? "Raw Text / HTML" : "Encoded Entities"}
          </label>
          <textarea
            id="html-ent-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={8}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="html-ent-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            {mode === "encode" ? "Escaped HTML Entities" : "Decoded Characters"}
          </label>
          <textarea
            id="html-ent-out"
            value={output}
            readOnly
            rows={8}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-3">
        <p className="mb-2 text-xs font-semibold text-foreground">Common HTML Entities Reference</p>
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {[
            ["&", "&amp;"],
            ["<", "&lt;"],
            [">", "&gt;"],
            ['"', "&quot;"],
            ["'", "&#39;"],
            ["©", "&copy;"],
            ["—", "&mdash;"],
          ].map(([ch, ent]) => (
            <span key={ent} className="rounded-md border border-border bg-secondary/50 px-2.5 py-1">
              <strong className="text-primary">{ch}</strong> → {ent}
            </span>
          ))}
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename={mode === "encode" ? "encoded-entities.txt" : "decoded-text.txt"}
        onLoadExample={() => {
          setMode("encode");
          setInput(exampleInput);
        }}
        onClear={() => setInput("")}
        onReset={() => {
          setMode("encode");
          setEncodeNonAscii(false);
          setInput(exampleInput);
        }}
      />
    </div>
  );
}
