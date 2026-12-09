"use client";

import React from "react";
import { ShieldCheck, Terminal } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { useRecordRecentTool } from "@/components/tools/RecentlyUsedTools";
import {
  Base64Widget,
  CssMinifierWidget,
  HtmlFormatterWidget,
  JsMinifierWidget,
  JsonFormatterWidget,
  JsonValidatorWidget,
  UrlEncoderWidget,
  UuidGeneratorWidget,
} from "@/components/tools/widgets/DeveloperToolsWidgets";
import {
  CaseConverterWidget,
  CharacterCounterWidget,
  DuplicateLineRemoverWidget,
  LoremIpsumWidget,
  MarkdownPreviewerWidget,
  TextSorterWidget,
  TextToSlugWidget,
  WordCounterWidget,
} from "@/components/tools/widgets/TextToolsWidgets";
import {
  AgeCalculatorWidget,
  DateDifferenceWidget,
  PasswordGeneratorWidget,
  PercentageCalculatorWidget,
  QrCodeGeneratorWidget,
  UnitConverterWidget,
} from "@/components/tools/widgets/ProductivityToolsWidgets";

export function ToolWorkbench({ tool }: { tool: ToolDefinition }) {
  useRecordRecentTool(tool.slug);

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
      default:
        return null;
    }
  };

  return (
    <div className="dtq-border-beam overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
      {/* Precision Workspace Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/75 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <Terminal className="h-3 w-3 text-primary" aria-hidden="true" />
            <span>devtool.quest/tools/{tool.slug}</span>
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
          CLIENT-SIDE · 0 UPLOADS
        </span>
      </div>

      <div className="p-5 sm:p-6">{renderWidget()}</div>
    </div>
  );
}
