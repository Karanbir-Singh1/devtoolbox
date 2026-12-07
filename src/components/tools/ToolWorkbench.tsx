"use client";

import React from "react";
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
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-card">
      {renderWidget()}
    </div>
  );
}
