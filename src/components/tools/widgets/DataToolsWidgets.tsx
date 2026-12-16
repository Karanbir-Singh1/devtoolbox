"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { ToolActionBar } from "@/components/tools/ToolActionBar";
import {
  csvToJson,
  formatAndValidateXml,
  jsonToCsv,
  validateJsonAgainstSchema,
} from "@/lib/tools/data-formats";

interface WidgetProps {
  exampleInput: string;
}

function ErrorBanner({ message }: { message: string }) {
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

// 23. JSON to CSV Converter
export function JsonToCsvWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [delimiter, setDelimiter] = useState<"," | ";" | "\t">(",");
  const [flattenNested, setFlattenNested] = useState(true);
  const [includeHeaders, setIncludeHeaders] = useState(true);

  const result = useMemo(() => {
    try {
      const converted = jsonToCsv(input, { delimiter, flattenNested, includeHeaders });
      return { ok: true as const, ...converted };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Could not convert JSON to CSV.",
      };
    }
  }, [input, delimiter, flattenNested, includeHeaders]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Delimiter:</span>
          <select
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value as "," | ";" | "\t")}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={"\t"}>Tab (TSV)</option>
          </select>
        </label>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={flattenNested}
            onChange={(e) => setFlattenNested(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Flatten nested objects
        </label>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={includeHeaders}
            onChange={(e) => setIncludeHeaders(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Include header row
        </label>

        {result.ok && (
          <div className="ml-auto font-mono text-xs text-muted-foreground">
            <strong className="text-foreground">{result.rowCount}</strong> rows ·{" "}
            <strong className="text-foreground">{result.columnCount}</strong> columns
          </div>
        )}
      </div>

      {!result.ok && <ErrorBanner message={result.error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="json-csv-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input JSON Array
          </label>
          <textarea
            id="json-csv-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={11}
            spellCheck={false}
            placeholder='[{"id": 1, "name": "Ada"}]'
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="json-csv-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            CSV Output
          </label>
          <textarea
            id="json-csv-out"
            value={result.ok ? result.csv : ""}
            readOnly
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs leading-relaxed text-foreground focus:outline-none"
          />
        </div>
      </div>

      {result.ok && result.rows.length > 0 && (
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="mb-2 text-xs font-semibold text-foreground">
            Table Preview (first {Math.min(25, result.rows.length)} rows)
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  {result.headers.map((h) => (
                    <th key={h} className="whitespace-nowrap py-1.5 pr-4 font-mono font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.rows.slice(0, 25).map((row, rIdx) => (
                  <tr key={rIdx} className="border-b border-border/50 last:border-none">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="whitespace-nowrap py-1.5 pr-4 font-mono text-foreground">
                        {cell || <span className="text-muted-foreground/60">—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ToolActionBar
        output={result.ok ? result.csv : ""}
        copyLabel="Copy CSV"
        downloadFilename={delimiter === "\t" ? "converted.tsv" : "converted.csv"}
        downloadMimeType="text/csv;charset=utf-8"
        onLoadExample={() => setInput(exampleInput)}
        onClear={() => setInput("")}
        onReset={() => {
          setInput(exampleInput);
          setDelimiter(",");
          setFlattenNested(true);
          setIncludeHeaders(true);
        }}
      />
    </div>
  );
}

// 24. CSV to JSON Converter
export function CsvToJsonWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [delimiter, setDelimiter] = useState<"," | ";" | "\t">(",");
  const [hasHeader, setHasHeader] = useState(true);
  const [autoType, setAutoType] = useState(true);
  const [indent, setIndent] = useState<2 | 4>(2);

  const result = useMemo(() => {
    try {
      const converted = csvToJson(input, { delimiter, hasHeader, autoType, indent });
      return { ok: true as const, ...converted };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : "Could not parse CSV.",
      };
    }
  }, [input, delimiter, hasHeader, autoType, indent]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-secondary/50 p-3">
        <label className="flex items-center gap-2 text-xs font-medium text-foreground">
          <span>Delimiter:</span>
          <select
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value as "," | ";" | "\t")}
            className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={"\t"}>Tab (TSV)</option>
          </select>
        </label>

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

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={hasHeader}
            onChange={(e) => setHasHeader(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          First row is header
        </label>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
          <input
            type="checkbox"
            checked={autoType}
            onChange={(e) => setAutoType(e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary"
          />
          Auto-detect numbers &amp; booleans
        </label>

        {result.ok && (
          <div className="ml-auto font-mono text-xs text-muted-foreground">
            <strong className="text-foreground">{result.rowCount}</strong> records ·{" "}
            <strong className="text-foreground">{result.columnCount}</strong> fields
          </div>
        )}
      </div>

      {!result.ok && <ErrorBanner message={result.error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="csv-json-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input CSV
          </label>
          <textarea
            id="csv-json-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={11}
            spellCheck={false}
            placeholder="name,role,active&#10;Ada,Engineer,true"
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="csv-json-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            JSON Output
          </label>
          <textarea
            id="csv-json-out"
            value={result.ok ? result.json : ""}
            readOnly
            rows={11}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs leading-relaxed text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={result.ok ? result.json : ""}
        copyLabel="Copy JSON"
        downloadFilename="converted.json"
        downloadMimeType="application/json;charset=utf-8"
        onLoadExample={() => setInput(exampleInput)}
        onClear={() => setInput("")}
        onReset={() => {
          setInput(exampleInput);
          setDelimiter(",");
          setHasHeader(true);
          setAutoType(true);
        }}
      />
    </div>
  );
}

// 25. JSON Schema Validator
const DEFAULT_JSON_SCHEMA = `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": ["id", "email", "plan", "seats"],
  "additionalProperties": false,
  "properties": {
    "id": { "type": "string", "format": "uuid" },
    "email": { "type": "string", "format": "email" },
    "plan": { "type": "string", "enum": ["free", "pro", "team"] },
    "seats": { "type": "integer", "minimum": 1, "maximum": 100 },
    "tags": {
      "type": "array",
      "items": { "type": "string", "minLength": 2 },
      "uniqueItems": true
    }
  }
}`;

export function JsonSchemaValidatorWidget({ exampleInput }: WidgetProps) {
  const [dataText, setDataText] = useState(exampleInput);
  const [schemaText, setSchemaText] = useState(DEFAULT_JSON_SCHEMA);

  const result = useMemo(
    () => validateJsonAgainstSchema(dataText, schemaText),
    [dataText, schemaText]
  );

  const reportSummary = result.valid
    ? `Valid JSON against schema (${result.checkedNodes} nodes checked).`
    : result.errors.map((e) => `${e.path}: ${e.message}`).join("\n");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="schema-data-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            JSON Document (Data)
          </label>
          <textarea
            id="schema-data-in"
            value={dataText}
            onChange={(e) => setDataText(e.target.value)}
            rows={13}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="schema-def-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            JSON Schema
          </label>
          <textarea
            id="schema-def-in"
            value={schemaText}
            onChange={(e) => setSchemaText(e.target.value)}
            rows={13}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {result.valid ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-400">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Document matches JSON Schema</span>
          </div>
          <span className="font-mono text-xs">{result.checkedNodes} nodes validated</span>
        </div>
      ) : (
        <div
          role="alert"
          className="space-y-2 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive"
        >
          <div className="flex items-center gap-2 font-semibold text-sm">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Validation Failed ({result.errors.length}{" "}
              {result.errors.length === 1 ? "error" : "errors"})
            </span>
          </div>
          <ul className="space-y-1.5 pl-6 list-disc font-mono">
            {result.errors.map((err, idx) => (
              <li key={idx}>
                <strong>{err.path}</strong> — {err.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ToolActionBar
        output={reportSummary}
        copyLabel="Copy Validation Report"
        onLoadExample={() => {
          setDataText(exampleInput);
          setSchemaText(DEFAULT_JSON_SCHEMA);
        }}
        onClear={() => {
          setDataText("");
          setSchemaText("");
        }}
        onReset={() => {
          setDataText(exampleInput);
          setSchemaText(DEFAULT_JSON_SCHEMA);
        }}
      />
    </div>
  );
}

// 26. XML Formatter & Validator
export function XmlFormatterWidget({ exampleInput }: WidgetProps) {
  const [input, setInput] = useState(exampleInput);
  const [mode, setMode] = useState<"format" | "minify">("format");
  const [indentSize, setIndentSize] = useState<2 | 4>(2);

  const result = useMemo(
    () => formatAndValidateXml(input, { mode, indentSize }),
    [input, mode, indentSize]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-secondary/50 p-3">
        <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
          <button
            type="button"
            onClick={() => setMode("format")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "format" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Format XML
          </button>
          <button
            type="button"
            onClick={() => setMode("minify")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === "minify" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            Minify XML
          </button>
        </div>

        {mode === "format" && (
          <label className="flex items-center gap-2 text-xs font-medium text-foreground">
            <span>Indent:</span>
            <select
              value={indentSize}
              onChange={(e) => setIndentSize(Number(e.target.value) as 2 | 4)}
              className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs"
            >
              <option value={2}>2 Spaces</option>
              <option value={4}>4 Spaces</option>
            </select>
          </label>
        )}

        {result.valid && result.stats && (
          <div className="ml-auto flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Valid XML
            </span>
            <span>Root: &lt;{result.stats.rootTag}&gt;</span>
            <span>{result.stats.elementCount} elements</span>
          </div>
        )}
      </div>

      {!result.valid && result.error && <ErrorBanner message={result.error} />}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="xml-in" className="mb-1.5 block text-xs font-semibold text-foreground">
            Input XML
          </label>
          <textarea
            id="xml-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={12}
            spellCheck={false}
            placeholder="<root><item>value</item></root>"
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="xml-out" className="mb-1.5 block text-xs font-semibold text-foreground">
            {mode === "format" ? "Formatted XML" : "Minified XML"}
          </label>
          <textarea
            id="xml-out"
            value={result.valid ? result.output : ""}
            readOnly
            rows={12}
            spellCheck={false}
            className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs leading-relaxed text-foreground focus:outline-none"
          />
        </div>
      </div>

      <ToolActionBar
        output={result.valid ? result.output : ""}
        copyLabel="Copy XML"
        downloadFilename={mode === "format" ? "formatted.xml" : "minified.xml"}
        downloadMimeType="application/xml;charset=utf-8"
        onLoadExample={() => setInput(exampleInput)}
        onClear={() => setInput("")}
        onReset={() => {
          setInput(exampleInput);
          setMode("format");
          setIndentSize(2);
        }}
      />
    </div>
  );
}
