"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { ShieldCheck, Terminal } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { useRecordRecentTool } from "@/components/tools/RecentlyUsedTools";
import { trackAnalyticsEvent } from "@/lib/analytics";

function WidgetSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading tool workspace">
      <div className="h-12 rounded-xl bg-muted/60" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="h-56 rounded-xl bg-muted/50" />
        <div className="h-56 rounded-xl bg-muted/50" />
      </div>
      <div className="h-10 rounded-xl bg-muted/40" />
    </div>
  );
}

// Code-split tool widget bundles by category for optimal Core Web Vitals & bundle size
const JsonFormatterWidget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.JsonFormatterWidget),
  { loading: () => <WidgetSkeleton /> }
);
const JsonValidatorWidget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.JsonValidatorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const Base64Widget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.Base64Widget),
  { loading: () => <WidgetSkeleton /> }
);
const UrlEncoderWidget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.UrlEncoderWidget),
  { loading: () => <WidgetSkeleton /> }
);
const HtmlFormatterWidget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.HtmlFormatterWidget),
  { loading: () => <WidgetSkeleton /> }
);
const CssMinifierWidget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.CssMinifierWidget),
  { loading: () => <WidgetSkeleton /> }
);
const JsMinifierWidget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.JsMinifierWidget),
  { loading: () => <WidgetSkeleton /> }
);
const UuidGeneratorWidget = dynamic(
  () => import("@/components/tools/widgets/DeveloperToolsWidgets").then((m) => m.UuidGeneratorWidget),
  { loading: () => <WidgetSkeleton /> }
);

const WordCounterWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.WordCounterWidget),
  { loading: () => <WidgetSkeleton /> }
);
const CharacterCounterWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.CharacterCounterWidget),
  { loading: () => <WidgetSkeleton /> }
);
const CaseConverterWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.CaseConverterWidget),
  { loading: () => <WidgetSkeleton /> }
);
const TextToSlugWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.TextToSlugWidget),
  { loading: () => <WidgetSkeleton /> }
);
const LoremIpsumWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.LoremIpsumWidget),
  { loading: () => <WidgetSkeleton /> }
);
const MarkdownPreviewerWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.MarkdownPreviewerWidget),
  { loading: () => <WidgetSkeleton /> }
);
const DuplicateLineRemoverWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.DuplicateLineRemoverWidget),
  { loading: () => <WidgetSkeleton /> }
);
const TextSorterWidget = dynamic(
  () => import("@/components/tools/widgets/TextToolsWidgets").then((m) => m.TextSorterWidget),
  { loading: () => <WidgetSkeleton /> }
);

const QrCodeGeneratorWidget = dynamic(
  () => import("@/components/tools/widgets/ProductivityToolsWidgets").then((m) => m.QrCodeGeneratorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const PasswordGeneratorWidget = dynamic(
  () => import("@/components/tools/widgets/ProductivityToolsWidgets").then((m) => m.PasswordGeneratorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const PercentageCalculatorWidget = dynamic(
  () => import("@/components/tools/widgets/ProductivityToolsWidgets").then((m) => m.PercentageCalculatorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const AgeCalculatorWidget = dynamic(
  () => import("@/components/tools/widgets/ProductivityToolsWidgets").then((m) => m.AgeCalculatorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const DateDifferenceWidget = dynamic(
  () => import("@/components/tools/widgets/ProductivityToolsWidgets").then((m) => m.DateDifferenceWidget),
  { loading: () => <WidgetSkeleton /> }
);
const UnitConverterWidget = dynamic(
  () => import("@/components/tools/widgets/ProductivityToolsWidgets").then((m) => m.UnitConverterWidget),
  { loading: () => <WidgetSkeleton /> }
);

const JsonToCsvWidget = dynamic(
  () => import("@/components/tools/widgets/DataToolsWidgets").then((m) => m.JsonToCsvWidget),
  { loading: () => <WidgetSkeleton /> }
);
const CsvToJsonWidget = dynamic(
  () => import("@/components/tools/widgets/DataToolsWidgets").then((m) => m.CsvToJsonWidget),
  { loading: () => <WidgetSkeleton /> }
);
const JsonSchemaValidatorWidget = dynamic(
  () => import("@/components/tools/widgets/DataToolsWidgets").then((m) => m.JsonSchemaValidatorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const XmlFormatterWidget = dynamic(
  () => import("@/components/tools/widgets/DataToolsWidgets").then((m) => m.XmlFormatterWidget),
  { loading: () => <WidgetSkeleton /> }
);

const UnixTimestampWidget = dynamic(
  () => import("@/components/tools/widgets/AdvancedDevWidgets").then((m) => m.UnixTimestampWidget),
  { loading: () => <WidgetSkeleton /> }
);
const CronGeneratorWidget = dynamic(
  () => import("@/components/tools/widgets/AdvancedDevWidgets").then((m) => m.CronGeneratorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const RegexTesterWidget = dynamic(
  () => import("@/components/tools/widgets/AdvancedDevWidgets").then((m) => m.RegexTesterWidget),
  { loading: () => <WidgetSkeleton /> }
);
const Base64ImageWidget = dynamic(
  () => import("@/components/tools/widgets/AdvancedDevWidgets").then((m) => m.Base64ImageWidget),
  { loading: () => <WidgetSkeleton /> }
);
const ShaHashGeneratorWidget = dynamic(
  () => import("@/components/tools/widgets/AdvancedDevWidgets").then((m) => m.ShaHashGeneratorWidget),
  { loading: () => <WidgetSkeleton /> }
);
const TextDiffCheckerWidget = dynamic(
  () => import("@/components/tools/widgets/AdvancedDevWidgets").then((m) => m.TextDiffCheckerWidget),
  { loading: () => <WidgetSkeleton /> }
);
const HtmlEntityWidget = dynamic(
  () => import("@/components/tools/widgets/AdvancedDevWidgets").then((m) => m.HtmlEntityWidget),
  { loading: () => <WidgetSkeleton /> }
);

export function ToolWorkbench({ tool }: { tool: ToolDefinition }) {
  useRecordRecentTool(tool.slug);

  useEffect(() => {
    trackAnalyticsEvent("tool_open", {
      tool_slug: tool.slug,
      tool_category: tool.category,
    });
  }, [tool.category, tool.slug]);

  const renderWidget = () => {
    switch (tool.slug) {
      case "json-formatter":
        return <JsonFormatterWidget exampleInput={tool.exampleInput} />;
      case "json-validator":
        return <JsonValidatorWidget exampleInput={tool.exampleInput} />;
      case "base64-encoder-decoder":
        return <Base64Widget exampleInput={tool.exampleInput} />;
      case "url-encoder-decoder":
        return <UrlEncoderWidget exampleInput={tool.exampleInput} />;
      case "html-formatter":
        return <HtmlFormatterWidget exampleInput={tool.exampleInput} />;
      case "css-minifier":
        return <CssMinifierWidget exampleInput={tool.exampleInput} />;
      case "javascript-minifier":
        return <JsMinifierWidget exampleInput={tool.exampleInput} />;
      case "uuid-generator":
        return <UuidGeneratorWidget />;
      case "word-counter":
        return <WordCounterWidget exampleInput={tool.exampleInput} />;
      case "character-counter":
        return <CharacterCounterWidget exampleInput={tool.exampleInput} />;
      case "case-converter":
        return <CaseConverterWidget exampleInput={tool.exampleInput} />;
      case "text-to-slug":
        return <TextToSlugWidget exampleInput={tool.exampleInput} />;
      case "lorem-ipsum-generator":
        return <LoremIpsumWidget />;
      case "markdown-previewer":
        return <MarkdownPreviewerWidget exampleInput={tool.exampleInput} />;
      case "duplicate-line-remover":
        return <DuplicateLineRemoverWidget exampleInput={tool.exampleInput} />;
      case "text-sorter":
        return <TextSorterWidget exampleInput={tool.exampleInput} />;
      case "qr-code-generator":
        return <QrCodeGeneratorWidget exampleInput={tool.exampleInput} />;
      case "password-generator":
        return <PasswordGeneratorWidget />;
      case "percentage-calculator":
        return <PercentageCalculatorWidget />;
      case "age-calculator":
        return <AgeCalculatorWidget />;
      case "date-difference-calculator":
        return <DateDifferenceWidget />;
      case "unit-converter":
        return <UnitConverterWidget />;
      case "json-to-csv":
        return <JsonToCsvWidget exampleInput={tool.exampleInput} />;
      case "csv-to-json":
        return <CsvToJsonWidget exampleInput={tool.exampleInput} />;
      case "json-schema-validator":
        return <JsonSchemaValidatorWidget exampleInput={tool.exampleInput} />;
      case "xml-formatter":
        return <XmlFormatterWidget exampleInput={tool.exampleInput} />;
      case "unix-timestamp-converter":
        return <UnixTimestampWidget exampleInput={tool.exampleInput} />;
      case "cron-expression-generator":
        return <CronGeneratorWidget exampleInput={tool.exampleInput} />;
      case "regex-tester":
        return <RegexTesterWidget exampleInput={tool.exampleInput} />;
      case "base64-image-converter":
        return <Base64ImageWidget exampleInput={tool.exampleInput} />;
      case "sha-hash-generator":
        return <ShaHashGeneratorWidget exampleInput={tool.exampleInput} />;
      case "text-diff-checker":
        return <TextDiffCheckerWidget exampleInput={tool.exampleInput} />;
      case "html-entity-encoder-decoder":
        return <HtmlEntityWidget exampleInput={tool.exampleInput} />;
      default:
        return null;
    }
  };

  return (
    <div className="dtq-border-beam overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      {/* Obsidian IDE Workspace Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-elevated px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <Terminal className="h-3 w-3 text-titanium" aria-hidden="true" />
            <span>devtool.quest/tools/{tool.slug}</span>
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[10px] font-medium text-titanium">
          <ShieldCheck className="h-3 w-3 text-emerald-500" aria-hidden="true" />
          CLIENT-SIDE · 0 UPLOADS
        </span>
      </div>

      <div className="p-5 sm:p-6">{renderWidget()}</div>
    </div>
  );
}
