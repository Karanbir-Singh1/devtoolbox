"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";
import { ToolActionBar } from "@/components/tools/ToolActionBar";
import {
  beautifyCssCode,
  decodeBase64Utf8,
  encodeBase64Utf8,
  extractJsonErrorLocation,
  formatHtmlMarkup,
  generateUuidV4List,
  minifyCssCode,
  minifyHtmlMarkup,
  minifyJsCode,
  sortObjectKeysDeep,
  validateJsonDocument,
} from "@/lib/tools/developer";

interface WidgetProps {
  exampleInput: string;
}

function ErrorAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
    >
      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

// 1. JSON Formatter
export function JsonFormatterWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [indent, setIndent] = useState<"2" | "4" | "tab">("2");
  const [sortKeys, setSortKeys] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const runFormat = (minify = false) => {
    setError(null);
    if (!input.trim()) {
      setError("Please enter JSON to format.");
      setOutput("");
      return;
    }
    try {
      let parsed = JSON.parse(input);
      if (sortKeys) {
        parsed = sortObjectKeysDeep(parsed);
      }
      if (minify) {
        setOutput(JSON.stringify(parsed));
      } else {
        const space = indent === "tab" ? "\t" : Number(indent);
        setOutput(JSON.stringify(parsed, null, space));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Invalid JSON syntax";
      const loc = extractJsonErrorLocation(input, msg);
      setError(`JSON Error at line ${loc.line}, column ${loc.column}: ${loc.message}`);
      setOutput("");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Indentation:</span>
          <select
            value={indent}
            onChange={(e) => setIndent(e.target.value as "2" | "4" | "tab")}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="tab">Tab</option>
          </select>
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={sortKeys}
            onChange={(e) => setSortKeys(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Sort keys A–Z
        </label>

        <div className="ml-auto flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => runFormat(false)}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Format JSON
          </button>
          <button
            type="button"
            onClick={() => runFormat(true)}
            className="rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
          >
            Minify JSON
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="json-fmt-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input JSON
          </label>
          <textarea
            id="json-fmt-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            spellCheck={false}
            placeholder="Paste raw JSON here..."
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="json-fmt-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            Formatted Output
          </label>
          <textarea
            id="json-fmt-out"
            value={output}
            readOnly
            rows={12}
            spellCheck={false}
            placeholder="Click Format JSON or Minify JSON..."
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs leading-relaxed text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename="formatted.json"
        downloadMimeType="application/json;charset=utf-8"
        onLoadExample={() => {
          setInput(exampleInput);
          setError(null);
        }}
        onClear={() => {
          setInput("");
          setOutput("");
          setError(null);
        }}
        onReset={() => {
          setInput(exampleInput);
          setOutput("");
          setError(null);
        }}
      />
    </div>
  );
}

// 2. JSON Validator
export function JsonValidatorWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [result, setResult] = useState(() => validateJsonDocument(exampleInput));

  const handleValidate = () => {
    setResult(validateJsonDocument(input));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Validates strict RFC 8259 JSON syntax and inspects object structure locally.
        </p>
        <button
          type="button"
          onClick={handleValidate}
          className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          Validate JSON
        </button>
      </div>

      <div>
        <label htmlFor="json-val-in" className="mb-1.5 block text-xs font-semibold text-foreground">
          JSON Document
        </label>
        <textarea
          id="json-val-in"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={11}
          spellCheck={false}
          placeholder="Paste JSON to validate..."
          className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {result.valid && result.stats ? (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Valid JSON Document
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
            <div className="rounded-md bg-card p-2.5 border border-border">
              <p className="text-muted-foreground">Root Type</p>
              <p className="mt-0.5 font-semibold text-foreground">{result.stats.rootType}</p>
            </div>
            <div className="rounded-md bg-card p-2.5 border border-border">
              <p className="text-muted-foreground">Total Object Keys</p>
              <p className="mt-0.5 font-semibold text-foreground">{result.stats.totalKeys}</p>
            </div>
            <div className="rounded-md bg-card p-2.5 border border-border">
              <p className="text-muted-foreground">Max Depth</p>
              <p className="mt-0.5 font-semibold text-foreground">{result.stats.maxDepth}</p>
            </div>
            <div className="rounded-md bg-card p-2.5 border border-border">
              <p className="text-muted-foreground">Payload Size</p>
              <p className="mt-0.5 font-semibold text-foreground">{result.stats.byteSize} bytes</p>
            </div>
          </div>
        </div>
      ) : (
        result.error && (
          <ErrorAlert
            message={`Invalid JSON at line ${result.error.line}, column ${result.error.column}: ${result.error.message}`}
          />
        )
      )}

      <ToolActionBar
        output={result.valid ? input : ""}
        onLoadExample={() => {
          setInput(exampleInput);
          setResult(validateJsonDocument(exampleInput));
        }}
        onReset={() => {
          setInput("");
          setResult(validateJsonDocument(""));
        }}
      />
    </div>
  );
}

// 3. Base64 Encoder & Decoder
export function Base64Widget({ exampleInput }: WidgetProps) {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [input, setInput] = useState(exampleInput);

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: null as string | null };
    try {
      const res =
        mode === "encode"
          ? encodeBase64Utf8(input, urlSafe)
          : decodeBase64Utf8(input, urlSafe);
      return { output: res, error: null as string | null };
    } catch {
      return {
        output: "",
        error:
          mode === "decode"
            ? "Invalid Base64 string. Ensure input contains valid Base64 characters and UTF-8 bytes."
            : "Could not encode input text.",
      };
    }
  }, [input, mode, urlSafe]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
          <button
            type="button"
            onClick={() => setMode("encode")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "encode" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Encode to Base64
          </button>
          <button
            type="button"
            onClick={() => setMode("decode")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "decode" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Decode from Base64
          </button>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={urlSafe}
            onChange={(e) => setUrlSafe(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          URL-Safe Base64 (- and _)
        </label>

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

      {error && <ErrorAlert message={error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="b64-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            {mode === "encode" ? "Plain Text (UTF-8)" : "Base64 Input"}
          </label>
          <textarea
            id="b64-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={9}
            spellCheck={false}
            placeholder={mode === "encode" ? "Enter text to encode..." : "Paste Base64 string..."}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="b64-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            {mode === "encode" ? "Base64 Output" : "Decoded Text (UTF-8)"}
          </label>
          <textarea
            id="b64-out"
            value={output}
            readOnly
            rows={9}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename={mode === "encode" ? "encoded-base64.txt" : "decoded-text.txt"}
        onLoadExample={() => {
          setMode("encode");
          setInput(exampleInput);
        }}
        onReset={() => setInput("")}
      />
    </div>
  );
}

// 4. URL Encoder & Decoder
export function UrlEncoderWidget({ exampleInput }: WidgetProps) {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [scope, setScope] = useState<"component" | "uri">("component");
  const [input, setInput] = useState(exampleInput);

  const { output, error, queryParams } = useMemo(() => {
    if (!input) {
      return { output: "", error: null as string | null, queryParams: [] as Array<[string, string]> };
    }
    try {
      const converted =
        mode === "encode"
          ? scope === "component"
            ? encodeURIComponent(input)
            : encodeURI(input)
          : scope === "component"
          ? decodeURIComponent(input)
          : decodeURI(input);

      const candidateUrl = mode === "encode" ? input : converted;
      const params: Array<[string, string]> = [];
      const qIndex = candidateUrl.indexOf("?");
      if (qIndex !== -1) {
        const sp = new URLSearchParams(candidateUrl.slice(qIndex + 1));
        sp.forEach((v, k) => params.push([k, v]));
      }
      return { output: converted, error: null as string | null, queryParams: params };
    } catch {
      return {
        output: "",
        error: "Malformed percent-encoding sequence detected (for example, an incomplete % sequence).",
        queryParams: [],
      };
    }
  }, [input, mode, scope]);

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
            Encode
          </button>
          <button
            type="button"
            onClick={() => setMode("decode")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              mode === "decode" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Decode
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Scope:</span>
          <select
            value={scope}
            onChange={(e) => setScope(e.target.value as "component" | "uri")}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value="component">Component (encodeURIComponent)</option>
            <option value="uri">Full URL (encodeURI)</option>
          </select>
        </label>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span>
          Input Bytes: <strong className="text-foreground">{new TextEncoder().encode(input).length} B</strong>
        </span>
        <span>
          Output Bytes: <strong className="text-foreground">{new TextEncoder().encode(output).length} B</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="url-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input URL or Parameter
          </label>
          <textarea
            id="url-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={7}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="url-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            Converted Output
          </label>
          <textarea
            id="url-out"
            value={output}
            readOnly
            rows={7}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      {queryParams.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="mb-2 text-xs font-semibold text-foreground">Detected Query Parameters</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-1.5 pr-4 font-medium">Key</th>
                  <th className="py-1.5 font-medium">Decoded Value</th>
                </tr>
              </thead>
              <tbody>
                {queryParams.map(([k, v], i) => (
                  <tr key={`${k}-${i}`} className="border-b border-border/50 last:border-none">
                    <td className="py-1.5 pr-4 font-mono text-primary">{k}</td>
                    <td className="py-1.5 font-mono text-foreground">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ToolActionBar
        output={output}
        onLoadExample={() => {
          setMode("encode");
          setInput(exampleInput);
        }}
        onReset={() => setInput("")}
      />
    </div>
  );
}

// 5. HTML Formatter
export function HtmlFormatterWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [indent, setIndent] = useState<2 | 4>(2);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const run = (minify = false) => {
    setError(null);
    if (!input.trim()) {
      setError("Please paste HTML markup to process.");
      setOutput("");
      return;
    }
    setOutput(minify ? minifyHtmlMarkup(input) : formatHtmlMarkup(input, indent));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Indent:</span>
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value) as 2 | 4)}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value={2}>2 Spaces</option>
            <option value={4}>4 Spaces</option>
          </select>
        </label>
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => run(false)}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Format HTML
          </button>
          <button
            type="button"
            onClick={() => run(true)}
            className="rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
          >
            Minify HTML
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="html-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input HTML
          </label>
          <textarea
            id="html-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="html-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            Formatted Output
          </label>
          <textarea
            id="html-out"
            value={output}
            readOnly
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename="formatted.html"
        downloadMimeType="text/html;charset=utf-8"
        onLoadExample={() => {
          setInput(exampleInput);
          setError(null);
        }}
        onReset={() => {
          setInput("");
          setOutput("");
          setError(null);
        }}
      />
    </div>
  );
}

// 6. CSS Minifier & Beautifier
export function CssMinifierWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [mode, setMode] = useState<"minify" | "beautify">("minify");
  const [indent, setIndent] = useState<2 | 4>(2);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const runCss = (targetMode: "minify" | "beautify") => {
    setError(null);
    setMode(targetMode);
    if (!input.trim()) {
      setError("Paste CSS code to process.");
      setOutput("");
      return;
    }
    setOutput(targetMode === "minify" ? minifyCssCode(input) : beautifyCssCode(input, indent));
  };

  const originalBytes = new TextEncoder().encode(input).length;
  const outputBytes = new TextEncoder().encode(output).length;
  const savedPercent =
    output && originalBytes > 0 && outputBytes <= originalBytes
      ? Math.max(0, Math.round(((originalBytes - outputBytes) / originalBytes) * 100))
      : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span>Original: <strong className="text-foreground">{originalBytes} B</strong></span>
          {output && (
            <>
              <span>
                {mode === "minify" ? "Minified" : "Formatted"}:{" "}
                <strong className="text-foreground">{outputBytes} B</strong>
              </span>
              {mode === "minify" && (
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  Saved {savedPercent}%
                </span>
              )}
            </>
          )}
          <label className="inline-flex items-center gap-1.5 text-foreground">
            <span>Beautify Indent:</span>
            <select
              value={indent}
              onChange={(e) => setIndent(Number(e.target.value) as 2 | 4)}
              className="rounded-md border border-border bg-card px-2 py-1 text-xs"
            >
              <option value={2}>2 Spaces</option>
              <option value={4}>4 Spaces</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => runCss("minify")}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Minify CSS
          </button>
          <button
            type="button"
            onClick={() => runCss("beautify")}
            className="rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
          >
            Beautify CSS
          </button>
        </div>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="css-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Source CSS
          </label>
          <textarea
            id="css-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="css-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            {mode === "minify" ? "Minified CSS" : "Beautified CSS"}
          </label>
          <textarea
            id="css-out"
            value={output}
            readOnly
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename={mode === "minify" ? "styles.min.css" : "styles.css"}
        downloadMimeType="text/css;charset=utf-8"
        onLoadExample={() => {
          setInput(exampleInput);
          setError(null);
        }}
        onClear={() => {
          setInput("");
          setOutput("");
          setError(null);
        }}
        onReset={() => {
          setInput(exampleInput);
          setOutput("");
          setError(null);
        }}
      />
    </div>
  );
}

// 7. JavaScript Minifier
export function JsMinifierWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleMinify = () => {
    setError(null);
    if (!input.trim()) {
      setError("Paste JavaScript code to minify.");
      setOutput("");
      return;
    }
    setOutput(minifyJsCode(input));
  };

  const originalBytes = new TextEncoder().encode(input).length;
  const minifiedBytes = new TextEncoder().encode(output).length;
  const savedPercent =
    output && originalBytes > 0
      ? Math.max(0, Math.round(((originalBytes - minifiedBytes) / originalBytes) * 100))
      : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span>Original: <strong className="text-foreground">{originalBytes} B</strong></span>
          {output && (
            <>
              <span>Minified: <strong className="text-foreground">{minifiedBytes} B</strong></span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                Saved {savedPercent}%
              </span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={handleMinify}
          className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          Minify JavaScript
        </button>
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="js-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Source JavaScript
          </label>
          <textarea
            id="js-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="js-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            Minified JavaScript
          </label>
          <textarea
            id="js-out"
            value={output}
            readOnly
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename="script.min.js"
        downloadMimeType="application/javascript;charset=utf-8"
        onLoadExample={() => {
          setInput(exampleInput);
          setError(null);
        }}
        onReset={() => {
          setInput("");
          setOutput("");
          setError(null);
        }}
      />
    </div>
  );
}

// 8. UUID Generator
export function UuidGeneratorWidget() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [urn, setUrn] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);

  useEffect(() => {
    setUuids(generateUuidV4List(5, { uppercase: false, hyphens: true, urn: false }));
  }, []);

  const regenerate = (
    nextCount = count,
    nextUpper = uppercase,
    nextHyphens = hyphens,
    nextUrn = urn
  ) => {
    const safe = Number.isNaN(nextCount) ? 1 : Math.max(1, Math.min(100, nextCount));
    setCount(safe);
    setUuids(
      generateUuidV4List(safe, {
        uppercase: nextUpper,
        hyphens: nextHyphens,
        urn: nextUrn,
      })
    );
  };

  const output = uuids.join("\n");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Count (1–100):</span>
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => regenerate(Number(e.target.value), uppercase, hyphens, urn)}
            className="w-20 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          />
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => {
              setUppercase(e.target.checked);
              regenerate(count, e.target.checked, hyphens, urn);
            }}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Uppercase
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={hyphens}
            onChange={(e) => {
              setHyphens(e.target.checked);
              regenerate(count, uppercase, e.target.checked, urn);
            }}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Include Hyphens
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={urn}
            onChange={(e) => {
              setUrn(e.target.checked);
              regenerate(count, uppercase, hyphens, e.target.checked);
            }}
            className="h-4 w-4 rounded border-border text-primary"
          />
          URN Prefix
        </label>

        <button
          type="button"
          onClick={() => regenerate()}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Generate UUIDs
        </button>
      </div>

      <div>
        <label htmlFor="uuid-out" className="mb-1.5 block text-xs font-semibold text-foreground">
          Generated UUID v4 Identifiers
        </label>
        <textarea
          id="uuid-out"
          value={output}
          readOnly
          rows={Math.min(14, Math.max(5, uuids.length))}
          spellCheck={false}
          className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs leading-relaxed text-foreground focus:outline-none"
        />
      </div>

      <ToolActionBar
        output={output}
        downloadFilename="uuids-v4.txt"
        onReset={() => {
          setUppercase(false);
          setHyphens(true);
          setUrn(false);
          regenerate(5, false, true, false);
        }}
      />
    </div>
  );
}
