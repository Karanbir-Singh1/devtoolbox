"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle } from "lucide-react";
import { ToolActionBar } from "@/components/tools/ToolActionBar";
import {
  analyzeWordStats,
  convertTextCase,
  generateLoremIpsum,
  markdownToSafeHtml,
  removeDuplicateLines,
  sortTextLines,
  toUrlSlug,
  type CaseMode,
  type SortMode,
} from "@/lib/tools/text";

interface WidgetProps {
  exampleInput: string;
}

// 9. Word Counter
export function WordCounterWidget({ exampleInput }: WidgetProps) {
  const [text, setText] = useState(exampleInput);
  const stats = useMemo(() => analyzeWordStats(text), [text]);

  const statCards = [
    { label: "Words", value: stats.words },
    { label: "Characters", value: stats.characters },
    { label: "No Spaces", value: stats.charactersNoSpaces },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Reading Time", value: `${stats.readingTimeMin} min` },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {statCards.map((item) => (
          <div key={item.label} className="rounded-lg border border-border bg-secondary/50 p-3 text-center">
            <p className="text-xl font-bold text-primary">{item.value}</p>
            <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="word-counter-in" className="mb-1.5 block text-xs font-semibold text-foreground">
          Enter or Paste Text
        </label>
        <textarea
          id="word-counter-in"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder="Start typing or paste your article, essay, or notes..."
          className="w-full rounded-lg border border-border bg-background p-3 text-sm leading-relaxed text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {stats.topKeywords.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="mb-2 text-xs font-semibold text-foreground">
            Top Repeated Keywords (Speaking time: ~{stats.speakingTimeMin} min)
          </p>
          <div className="flex flex-wrap gap-2">
            {stats.topKeywords.map((kw) => (
              <span
                key={kw.word}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground"
              >
                {kw.word} <strong className="text-primary">({kw.count})</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      <ToolActionBar
        output={text}
        copyLabel="Copy Text"
        onLoadExample={() => setText(exampleInput)}
        onReset={() => setText("")}
      />
    </div>
  );
}

// 10. Character Counter
export function CharacterCounterWidget({ exampleInput }: WidgetProps) {
  const [text, setText] = useState(exampleInput);

  const metrics = useMemo(() => {
    const chars = text.length;
    const noSpaces = text.replace(/\s/g, "").length;
    const bytes = new TextEncoder().encode(text).length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
    return { chars, noSpaces, bytes, words, lines };
  }, [text]);

  const limits = [
    { label: "SEO Meta Title", limit: 60 },
    { label: "SEO Meta Description", limit: 160 },
    { label: "Social Post (X / Twitter)", limit: 280 },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-lg border border-border bg-secondary/50 p-3 text-center">
          <p className="text-xl font-bold text-primary">{metrics.chars}</p>
          <p className="text-[11px] text-muted-foreground">Characters</p>
        </div>
        <div className="rounded-lg border border-border bg-secondary/50 p-3 text-center">
          <p className="text-xl font-bold text-foreground">{metrics.noSpaces}</p>
          <p className="text-[11px] text-muted-foreground">Without Spaces</p>
        </div>
        <div className="rounded-lg border border-border bg-secondary/50 p-3 text-center">
          <p className="text-xl font-bold text-foreground">{metrics.bytes}</p>
          <p className="text-[11px] text-muted-foreground">UTF-8 Bytes</p>
        </div>
        <div className="rounded-lg border border-border bg-secondary/50 p-3 text-center">
          <p className="text-xl font-bold text-foreground">{metrics.words}</p>
          <p className="text-[11px] text-muted-foreground">Words</p>
        </div>
        <div className="rounded-lg border border-border bg-secondary/50 p-3 text-center">
          <p className="text-xl font-bold text-foreground">{metrics.lines}</p>
          <p className="text-[11px] text-muted-foreground">Lines</p>
        </div>
      </div>

      <div>
        <label htmlFor="char-counter-in" className="mb-1.5 block text-xs font-semibold text-foreground">
          Text Input
        </label>
        <textarea
          id="char-counter-in"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={7}
          placeholder="Type or paste text to inspect character and byte counts..."
          className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {limits.map((item) => {
          const pct = Math.min(100, Math.round((metrics.chars / item.limit) * 100));
          const over = metrics.chars > item.limit;
          return (
            <div key={item.label} className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-foreground">{item.label}</span>
                <span className={over ? "font-semibold text-destructive" : "text-muted-foreground"}>
                  {metrics.chars}/{item.limit}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full transition-all ${over ? "bg-destructive" : "bg-primary"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <ToolActionBar
        output={text}
        copyLabel="Copy Text"
        onLoadExample={() => setText(exampleInput)}
        onReset={() => setText("")}
      />
    </div>
  );
}

// 11. Case Converter
export function CaseConverterWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [output, setOutput] = useState(() => convertTextCase(exampleInput, "title"));
  const [activeMode, setActiveMode] = useState<CaseMode>("title");

  const modes: Array<{ id: CaseMode; label: string }> = [
    { id: "upper", label: "UPPERCASE" },
    { id: "lower", label: "lowercase" },
    { id: "title", label: "Title Case" },
    { id: "sentence", label: "Sentence case" },
    { id: "camel", label: "camelCase" },
    { id: "pascal", label: "PascalCase" },
    { id: "snake", label: "snake_case" },
    { id: "kebab", label: "kebab-case" },
    { id: "constant", label: "CONSTANT_CASE" },
  ];

  const applyMode = (mode: CaseMode, source = input) => {
    setActiveMode(mode);
    setOutput(convertTextCase(source, mode));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => applyMode(m.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeMode === m.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="case-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input Text
          </label>
          <textarea
            id="case-in"
            value={input}
            onChange={(e) => {
              const val = e.target.value;
              setInput(val);
              setOutput(convertTextCase(val, activeMode));
            }}
            rows={8}
            className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="case-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            Converted Output ({modes.find((m) => m.id === activeMode)?.label})
          </label>
          <textarea
            id="case-out"
            value={output}
            readOnly
            rows={8}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 text-sm text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename="converted-case.txt"
        onLoadExample={() => {
          setInput(exampleInput);
          setOutput(convertTextCase(exampleInput, activeMode));
        }}
        onReset={() => {
          setInput("");
          setOutput("");
        }}
      />
    </div>
  );
}

// 12. Text to Slug Converter
export function TextToSlugWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [separator, setSeparator] = useState<"-" | "_">("-");
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [maxLength, setMaxLength] = useState(80);

  const slug = useMemo(
    () =>
      toUrlSlug(input, {
        separator,
        removeStopWords,
        maxLength: maxLength > 0 ? maxLength : undefined,
      }),
    [input, separator, removeStopWords, maxLength]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Separator:</span>
          <select
            value={separator}
            onChange={(e) => setSeparator(e.target.value as "-" | "_")}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value="-">Hyphen (-)</option>
            <option value="_">Underscore (_)</option>
          </select>
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={removeStopWords}
            onChange={(e) => setRemoveStopWords(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Remove common stop words
        </label>

        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Max length:</span>
          <input
            type="number"
            min={10}
            max={200}
            value={maxLength}
            onChange={(e) => setMaxLength(Math.max(10, Math.min(200, Number(e.target.value) || 80)))}
            className="w-20 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          />
        </label>
      </div>

      <div>
        <label htmlFor="slug-in" className="mb-1.5 block text-xs font-semibold text-foreground">
          Headline or Title
        </label>
        <input
          id="slug-in"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter article title or phrase..."
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="slug-out" className="mb-1.5 block text-xs font-semibold text-foreground">
          Generated URL Slug
        </label>
        <input
          id="slug-out"
          type="text"
          readOnly
          value={slug}
          className="w-full rounded-lg border border-border bg-secondary/40 px-3.5 py-2.5 font-mono text-sm text-primary focus:outline-none"
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          Preview URL: <code className="rounded bg-muted px-1.5 py-0.5">https://example.com/blog/{slug || "your-slug"}</code>
        </p>
      </div>

      <ToolActionBar
        output={slug}
        copyLabel="Copy Slug"
        onLoadExample={() => setInput(exampleInput)}
        onReset={() => setInput("")}
      />
    </div>
  );
}

// 13. Lorem Ipsum Generator
export function LoremIpsumWidget() {
  const [unit, setUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [count, setCount] = useState(3);
  const [startWithClassic, setStartWithClassic] = useState(true);
  const [wrapHtml, setWrapHtml] = useState(false);

  const output = useMemo(
    () => generateLoremIpsum({ unit, count, startWithClassic, wrapHtml }),
    [unit, count, startWithClassic, wrapHtml]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Type:</span>
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as "paragraphs" | "sentences" | "words")}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </label>

        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Count (1–50):</span>
          <input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
            className="w-20 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          />
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={startWithClassic}
            onChange={(e) => setStartWithClassic(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Start with &quot;Lorem ipsum...&quot;
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={wrapHtml}
            onChange={(e) => setWrapHtml(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Wrap in &lt;p&gt; tags
        </label>
      </div>

      <div>
        <label htmlFor="lorem-out" className="mb-1.5 block text-xs font-semibold text-foreground">
          Generated Placeholder Text
        </label>
        <textarea
          id="lorem-out"
          value={output}
          readOnly
          rows={11}
          className="w-full rounded-lg border border-border bg-secondary/40 p-3 text-sm leading-relaxed text-foreground focus:outline-none"
        />
      </div>

      <ToolActionBar
        output={output}
        downloadFilename={wrapHtml ? "lorem-ipsum.html" : "lorem-ipsum.txt"}
        onReset={() => {
          setUnit("paragraphs");
          setCount(3);
          setStartWithClassic(true);
          setWrapHtml(false);
        }}
      />
    </div>
  );
}

// 14. Markdown Previewer
export function MarkdownPreviewerWidget({ exampleInput }: WidgetProps) {
  const [markdown, setMarkdown] = useState(exampleInput);
  const [viewMode, setViewMode] = useState<"preview" | "html">("preview");

  const renderedHtml = useMemo(() => markdownToSafeHtml(markdown), [markdown]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <span className="text-xs text-muted-foreground">
          Raw HTML tags in Markdown are automatically escaped for safe live rendering.
        </span>
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("preview")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              viewMode === "preview" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Visual Preview
          </button>
          <button
            type="button"
            onClick={() => setViewMode("html")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              viewMode === "html" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            HTML Output
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="md-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Markdown Editor
          </label>
          <textarea
            id="md-in"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            rows={14}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <p className="mb-1.5 text-xs font-semibold text-foreground">
            {viewMode === "preview" ? "Rendered Preview" : "Sanitized HTML"}
          </p>
          {viewMode === "preview" ? (
            <div
              className="article-prose h-[348px] overflow-y-auto rounded-lg border border-border bg-card p-4 text-sm"
              dangerouslySetInnerHTML={{ __html: renderedHtml }}
            />
          ) : (
            <textarea
              aria-label="Rendered HTML output"
              value={renderedHtml}
              readOnly
              rows={14}
              className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
            />
          )}
        </div>
      </div>

      <ToolActionBar
        output={renderedHtml}
        copyLabel="Copy HTML"
        downloadFilename="markdown-export.html"
        downloadMimeType="text/html;charset=utf-8"
        onLoadExample={() => setMarkdown(exampleInput)}
        onReset={() => setMarkdown("")}
      />
    </div>
  );
}

// 15. Duplicate Line Remover
export function DuplicateLineRemoverWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);

  const result = useMemo(
    () => removeDuplicateLines(input, { caseSensitive, trimLines, removeEmpty }),
    [input, caseSensitive, trimLines, removeEmpty]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={!caseSensitive}
              onChange={(e) => setCaseSensitive(!e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
            />
            Case-insensitive
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
            />
            Trim whitespace
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={removeEmpty}
              onChange={(e) => setRemoveEmpty(e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
            />
            Remove blank lines
          </label>
        </div>

        <div className="text-xs text-muted-foreground">
          Unique: <strong className="text-foreground">{result.uniqueCount}</strong> · Removed:{" "}
          <strong className="text-primary">{result.removedCount}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="dedup-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Original Lines ({result.originalCount})
          </label>
          <textarea
            id="dedup-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={10}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="dedup-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            Deduplicated Lines ({result.uniqueCount})
          </label>
          <textarea
            id="dedup-out"
            value={result.output}
            readOnly
            rows={10}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={result.output}
        downloadFilename="unique-lines.txt"
        onLoadExample={() => setInput(exampleInput)}
        onReset={() => setInput("")}
      />
    </div>
  );
}

// 16. Text Sorter
export function TextSorterWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [mode, setMode] = useState<SortMode>("az");
  const [caseInsensitive, setCaseInsensitive] = useState(true);
  const [ignoreEmpty, setIgnoreEmpty] = useState(true);
  const [deduplicate, setDeduplicate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState(() =>
    sortTextLines(exampleInput, "az", {
      caseInsensitive: true,
      ignoreEmpty: true,
      deduplicate: false,
    })
  );

  const runSort = (nextMode = mode, nextInput = input) => {
    setError(null);
    if (!nextInput.trim()) {
      setError("Enter at least one line to sort.");
      setOutput("");
      return;
    }
    setOutput(
      sortTextLines(nextInput, nextMode, {
        caseInsensitive,
        ignoreEmpty,
        deduplicate,
      })
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Sort Mode:</span>
          <select
            value={mode}
            onChange={(e) => {
              const m = e.target.value as SortMode;
              setMode(m);
              runSort(m);
            }}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value="az">Alphabetical (A → Z)</option>
            <option value="za">Alphabetical (Z → A)</option>
            <option value="numeric-asc">Numeric (Low → High)</option>
            <option value="numeric-desc">Numeric (High → Low)</option>
            <option value="length-asc">Length (Shortest → Longest)</option>
            <option value="length-desc">Length (Longest → Shortest)</option>
            <option value="reverse">Reverse Line Order</option>
            <option value="shuffle">Random Shuffle</option>
          </select>
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={caseInsensitive}
            onChange={(e) => setCaseInsensitive(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Case-insensitive
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={ignoreEmpty}
            onChange={(e) => setIgnoreEmpty(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Ignore blank lines
        </label>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={deduplicate}
            onChange={(e) => setDeduplicate(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Remove duplicates
        </label>

        <button
          type="button"
          onClick={() => runSort()}
          className="ml-auto rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          Sort Lines
        </button>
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="sort-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input Lines
          </label>
          <textarea
            id="sort-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={10}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="sort-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            Sorted Result
          </label>
          <textarea
            id="sort-out"
            value={output}
            readOnly
            rows={10}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={output}
        downloadFilename="sorted-lines.txt"
        onLoadExample={() => {
          setInput(exampleInput);
          runSort(mode, exampleInput);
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
