import React from "react";
import { AdSlot } from "@/components/ads/AdSlot";

export interface HeadingTocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInlineHtml(text: string): string {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, url: string) => {
    const trimmed = url.trim();
    const isInternal = trimmed.startsWith("/");
    const safe = /^(https?:\/\/|\/|#)/i.test(trimmed) ? trimmed : "#";
    const extra = isInternal ? "" : ' target="_blank" rel="noopener noreferrer"';
    return `<a href="${safe}"${extra}>${label}</a>`;
  });
  return s;
}

export function extractArticleHeadings(markdown: string): HeadingTocItem[] {
  const headings: HeadingTocItem[] = [];
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let inCode = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = line.trim().match(/^(#{2,3})\s+(.*)$/);
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].replace(/[`*]/g, "");
      headings.push({ id: slugifyHeading(text), text, level });
    }
  }
  return headings;
}

function convertMarkdownChunkToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let inCode = false;
  let codeLines: string[] = [];
  let listType: "ul" | "ol" | null = null;

  const closeList = () => {
    if (listType) {
      out.push(`</${listType}>`);
      listType = null;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.trim().startsWith("```")) {
      closeList();
      if (!inCode) {
        inCode = true;
        codeLines = [];
      } else {
        out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        inCode = false;
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    // Markdown pipe table support
    const nextTrimmed = lines[i + 1]?.trim() ?? "";
    if (
      trimmed.includes("|") &&
      /^\|?[\s:-]+\|[\s|:-]+$/.test(nextTrimmed)
    ) {
      closeList();
      const splitCells = (row: string) =>
        row
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());

      const headers = splitCells(trimmed);
      i += 1; // skip separator line
      const bodyRows: string[][] = [];
      while (i + 1 < lines.length) {
        const candidate = lines[i + 1].trim();
        if (!candidate || !candidate.includes("|")) break;
        bodyRows.push(splitCells(candidate));
        i += 1;
      }

      const theadHtml = `<thead><tr>${headers
        .map((h) => `<th>${renderInlineHtml(h)}</th>`)
        .join("")}</tr></thead>`;
      const tbodyHtml = `<tbody>${bodyRows
        .map(
          (cells) =>
            `<tr>${headers
              .map((_, idx) => `<td>${renderInlineHtml(cells[idx] ?? "")}</td>`)
              .join("")}</tr>`
        )
        .join("")}</tbody>`;
      out.push(
        `<div class="article-table-wrap"><table>${theadHtml}${tbodyHtml}</table></div>`
      );
      continue;
    }

    const headingMatch = trimmed.match(/^(#{2,3})\s+(.*)$/);
    if (headingMatch) {
      closeList();
      const level = headingMatch[1].length;
      const rawText = headingMatch[2];
      const id = slugifyHeading(rawText.replace(/[`*]/g, ""));
      out.push(`<h${level} id="${id}">${renderInlineHtml(rawText)}</h${level}>`);
      continue;
    }

    if (trimmed.startsWith("> ")) {
      closeList();
      out.push(`<blockquote><p>${renderInlineHtml(trimmed.slice(2))}</p></blockquote>`);
      continue;
    }

    const ulMatch = trimmed.match(/^[-*]\s+(.*)$/);
    if (ulMatch) {
      if (listType !== "ul") {
        closeList();
        listType = "ul";
        out.push("<ul>");
      }
      out.push(`<li>${renderInlineHtml(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (olMatch) {
      if (listType !== "ol") {
        closeList();
        listType = "ol";
        out.push("<ol>");
      }
      out.push(`<li>${renderInlineHtml(olMatch[1])}</li>`);
      continue;
    }

    closeList();
    out.push(`<p>${renderInlineHtml(trimmed)}</p>`);
  }

  if (inCode) {
    out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }
  closeList();
  return out.join("\n");
}

export function ArticleContentRenderer({ content }: { content: string }) {
  // Split at roughly the midpoint H2 heading to place an optional in-content AdSlot cleanly
  const h2Matches = Array.from(content.matchAll(/\n##\s+/g));
  const splitIndex =
    h2Matches.length >= 3 ? h2Matches[Math.floor(h2Matches.length / 2)].index ?? -1 : -1;

  if (splitIndex > 0) {
    const firstHalf = content.slice(0, splitIndex);
    const secondHalf = content.slice(splitIndex);

    return (
      <>
        <div
          className="article-prose"
          dangerouslySetInnerHTML={{ __html: convertMarkdownChunkToHtml(firstHalf) }}
        />
        <AdSlot placement="in-content" />
        <div
          className="article-prose"
          dangerouslySetInnerHTML={{ __html: convertMarkdownChunkToHtml(secondHalf) }}
        />
      </>
    );
  }

  return (
    <div
      className="article-prose"
      dangerouslySetInnerHTML={{ __html: convertMarkdownChunkToHtml(content) }}
    />
  );
}
