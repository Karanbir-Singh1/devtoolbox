// Pure browser-side Text Utility processing engines

const STOP_WORDS = new Set([
  "the", "and", "a", "an", "of", "to", "in", "is", "it", "for", "on", "with",
  "as", "by", "at", "from", "that", "this", "or", "be", "are", "was", "were",
  "but", "not", "have", "has", "had", "can", "will", "into", "your", "you",
]);

export interface WordStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingTimeMin: number;
  speakingTimeMin: number;
  topKeywords: Array<{ word: string; count: number }>;
}

export function analyzeWordStats(text: string): WordStats {
  const trimmed = text.trim();
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;
  const wordsArr = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const words = wordsArr.length;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0).length
    : 0;

  const freq = new Map<string, number>();
  for (const raw of wordsArr) {
    const clean = raw.toLowerCase().replace(/[^a-z0-9'-]/g, "");
    if (clean.length >= 3 && !STOP_WORDS.has(clean)) {
      freq.set(clean, (freq.get(clean) || 0) + 1);
    }
  }
  const topKeywords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word, count]) => ({ word, count }));

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    lines,
    readingTimeMin: words > 0 ? Math.max(1, Math.ceil(words / 225)) : 0,
    speakingTimeMin: words > 0 ? Math.max(1, Math.ceil(words / 130)) : 0,
    topKeywords,
  };
}

export type CaseMode =
  | "upper"
  | "lower"
  | "title"
  | "sentence"
  | "camel"
  | "pascal"
  | "snake"
  | "kebab"
  | "constant";

const TITLE_SMALL_WORDS = new Set([
  "a", "an", "and", "as", "at", "but", "by", "for", "in", "nor", "of", "on", "or", "the", "to", "up",
]);

function splitIntoWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_\-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function convertTextCase(input: string, mode: CaseMode): string {
  switch (mode) {
    case "upper":
      return input.toUpperCase();
    case "lower":
      return input.toLowerCase();
    case "sentence":
      return input
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
    case "title": {
      const words = input.toLowerCase().split(/(\s+)/);
      let wordIndex = 0;
      const totalWords = words.filter((w) => !/^\s+$/.test(w) && w.length > 0).length;
      return words
        .map((token) => {
          if (/^\s+$/.test(token) || token.length === 0) return token;
          const isEdge = wordIndex === 0 || wordIndex === totalWords - 1;
          wordIndex += 1;
          if (!isEdge && TITLE_SMALL_WORDS.has(token)) {
            return token;
          }
          return token.charAt(0).toUpperCase() + token.slice(1);
        })
        .join("");
    }
    case "camel": {
      const words = splitIntoWords(input);
      return words
        .map((w, idx) => {
          const lower = w.toLowerCase();
          return idx === 0 ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join("");
    }
    case "pascal":
      return splitIntoWords(input)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join("");
    case "snake":
      return splitIntoWords(input)
        .map((w) => w.toLowerCase())
        .join("_");
    case "kebab":
      return splitIntoWords(input)
        .map((w) => w.toLowerCase())
        .join("-");
    case "constant":
      return splitIntoWords(input)
        .map((w) => w.toUpperCase())
        .join("_");
  }
}

export function toUrlSlug(
  input: string,
  options: { separator?: "-" | "_"; removeStopWords?: boolean; maxLength?: number } = {}
): string {
  const sep = options.separator || "-";
  const normalized = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s_-]/g, " ")
    .trim();

  let parts = normalized.split(/[\s_-]+/).filter(Boolean);
  if (options.removeStopWords) {
    parts = parts.filter((word) => !STOP_WORDS.has(word));
  }

  let slug = parts.join(sep);
  if (options.maxLength && options.maxLength > 0 && slug.length > options.maxLength) {
    slug = slug.slice(0, options.maxLength).replace(new RegExp(`${sep}+$`), "");
  }
  return slug;
}

const LOREM_SENTENCES = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus, nulla gravida orci a odio.",
  "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "Integer in mauris eu nibh euismod gravida.",
  "Duis ac tellus et risus vulputate vehicula.",
  "Donec lobortis risus a elit, et condimentum mauris.",
  "Maecenas fermentum consequat mi, donec fermentum pellentesque malesuada.",
  "Pellentesque malesuada nulla a mi, duis sapien sem aliquet nec.",
];

export function generateLoremIpsum(options: {
  unit: "paragraphs" | "sentences" | "words";
  count: number;
  startWithClassic: boolean;
  wrapHtml: boolean;
}): string {
  const count = Math.max(1, Math.min(50, options.count));

  if (options.unit === "words") {
    const allWords = LOREM_SENTENCES.join(" ")
      .replace(/[.,]/g, "")
      .toLowerCase()
      .split(/\s+/);
    const out: string[] = [];
    for (let i = 0; i < count; i += 1) {
      const idx = options.startWithClassic ? i : (i + 5) % allWords.length;
      out.push(allWords[idx % allWords.length]);
    }
    if (out.length > 0) {
      out[0] = out[0].charAt(0).toUpperCase() + out[0].slice(1);
    }
    const text = `${out.join(" ")}.`;
    return options.wrapHtml ? `<p>${text}</p>` : text;
  }

  if (options.unit === "sentences") {
    const out: string[] = [];
    for (let i = 0; i < count; i += 1) {
      const idx = options.startWithClassic ? i : i + 2;
      out.push(LOREM_SENTENCES[idx % LOREM_SENTENCES.length]);
    }
    const text = out.join(" ");
    return options.wrapHtml ? `<p>${text}</p>` : text;
  }

  const paragraphs: string[] = [];
  for (let p = 0; p < count; p += 1) {
    const sentences: string[] = [];
    for (let s = 0; s < 4; s += 1) {
      const idx =
        p === 0 && s === 0 && options.startWithClassic
          ? 0
          : (p * 4 + s + (options.startWithClassic ? 0 : 3)) % LOREM_SENTENCES.length;
      sentences.push(LOREM_SENTENCES[idx]);
    }
    const para = sentences.join(" ");
    paragraphs.push(options.wrapHtml ? `<p>${para}</p>` : para);
  }
  return paragraphs.join("\n\n");
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInlineMarkdown(text: string): string {
  let s = escapeHtml(text);
  // Inline code
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  // Bold, italic, and strikethrough
  s = s.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  s = s.replace(/~~([^~]+)~~/g, "<del>$1</del>");
  // Safe links (http, https, mailto, relative /)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, url: string) => {
    const trimmed = url.trim();
    const safe = /^(https?:\/\/|mailto:|\/|#)/i.test(trimmed);
    const href = safe ? trimmed : "#";
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  return s;
}

export function markdownToSafeHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];
  let listType: "ul" | "ol" | null = null;

  const parseTableRow = (row: string) =>
    row
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());

  const isTableSeparator = (row: string) =>
    /^\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?$/.test(row.trim()) ||
    /^\|(\s*:?-{3,}:?\s*\|)+$/.test(row.trim());

  const closeList = () => {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  };

  for (let idx = 0; idx < lines.length; idx += 1) {
    const line = lines[idx];
    if (line.trim().startsWith("```")) {
      closeList();
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeLines = [];
      } else {
        html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        inCodeBlock = false;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    // GFM-style Markdown tables
    if (trimmed.includes("|") && idx + 1 < lines.length && isTableSeparator(lines[idx + 1])) {
      closeList();
      const headers = parseTableRow(trimmed);
      idx += 2; // skip header & separator
      const bodyRows: string[][] = [];
      while (idx < lines.length && lines[idx].trim().includes("|") && !lines[idx].trim().startsWith("```")) {
        bodyRows.push(parseTableRow(lines[idx]));
        idx += 1;
      }
      idx -= 1;

      html.push("<table><thead><tr>");
      for (const h of headers) {
        html.push(`<th>${formatInlineMarkdown(h)}</th>`);
      }
      html.push("</tr></thead><tbody>");
      for (const row of bodyRows) {
        html.push("<tr>");
        for (let c = 0; c < headers.length; c += 1) {
          html.push(`<td>${formatInlineMarkdown(row[c] ?? "")}</td>`);
        }
        html.push("</tr>");
      }
      html.push("</tbody></table>");
      continue;
    }

    if (/^---+$/.test(trimmed) || /^\*\*\*+$/.test(trimmed)) {
      closeList();
      html.push("<hr />");
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      closeList();
      const level = headingMatch[1].length;
      html.push(`<h${level}>${formatInlineMarkdown(headingMatch[2])}</h${level}>`);
      continue;
    }

    if (trimmed.startsWith("> ")) {
      closeList();
      html.push(`<blockquote><p>${formatInlineMarkdown(trimmed.slice(2))}</p></blockquote>`);
      continue;
    }

    const ulMatch = trimmed.match(/^[-*+]\s+(.*)$/);
    if (ulMatch) {
      if (listType !== "ul") {
        closeList();
        listType = "ul";
        html.push("<ul>");
      }
      html.push(`<li>${formatInlineMarkdown(ulMatch[1])}</li>`);
      continue;
    }

    const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (olMatch) {
      if (listType !== "ol") {
        closeList();
        listType = "ol";
        html.push("<ol>");
      }
      html.push(`<li>${formatInlineMarkdown(olMatch[1])}</li>`);
      continue;
    }

    closeList();
    html.push(`<p>${formatInlineMarkdown(trimmed)}</p>`);
  }

  if (inCodeBlock) {
    html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }
  closeList();
  return html.join("\n");
}

export function removeDuplicateLines(
  input: string,
  options: { caseSensitive: boolean; trimLines: boolean; removeEmpty: boolean }
): { output: string; originalCount: number; uniqueCount: number; removedCount: number } {
  const rawLines = input.split(/\r\n|\r|\n/);
  const seen = new Set<string>();
  const kept: string[] = [];

  for (const raw of rawLines) {
    const processed = options.trimLines ? raw.trim() : raw;
    if (options.removeEmpty && processed.trim() === "") {
      continue;
    }
    const key = options.caseSensitive ? processed : processed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      kept.push(processed);
    }
  }

  return {
    output: kept.join("\n"),
    originalCount: rawLines.length,
    uniqueCount: kept.length,
    removedCount: rawLines.length - kept.length,
  };
}

export type SortMode = "az" | "za" | "numeric-asc" | "numeric-desc" | "length-asc" | "length-desc" | "reverse" | "shuffle";

export function sortTextLines(
  input: string,
  mode: SortMode,
  options: { caseInsensitive: boolean; ignoreEmpty: boolean; deduplicate: boolean }
): string {
  let lines = input.split(/\r\n|\r|\n/);
  if (options.ignoreEmpty) {
    lines = lines.filter((l) => l.trim().length > 0);
  }
  if (options.deduplicate) {
    const seen = new Set<string>();
    lines = lines.filter((l) => {
      const k = options.caseInsensitive ? l.toLowerCase() : l;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  const compareStr = (a: string, b: string) =>
    a.localeCompare(b, undefined, {
      sensitivity: options.caseInsensitive ? "base" : "variant",
    });

  switch (mode) {
    case "az":
      lines.sort(compareStr);
      break;
    case "za":
      lines.sort((a, b) => compareStr(b, a));
      break;
    case "numeric-asc":
    case "numeric-desc": {
      lines.sort((a, b) => {
        const na = Number(a.trim());
        const nb = Number(b.trim());
        const aNum = a.trim() !== "" && !Number.isNaN(na);
        const bNum = b.trim() !== "" && !Number.isNaN(nb);
        if (aNum && bNum) return mode === "numeric-asc" ? na - nb : nb - na;
        if (aNum) return -1;
        if (bNum) return 1;
        return mode === "numeric-asc" ? compareStr(a, b) : compareStr(b, a);
      });
      break;
    }
    case "length-asc":
      lines.sort((a, b) => a.length - b.length || compareStr(a, b));
      break;
    case "length-desc":
      lines.sort((a, b) => b.length - a.length || compareStr(a, b));
      break;
    case "reverse":
      lines.reverse();
      break;
    case "shuffle":
      for (let i = lines.length - 1; i > 0; i -= 1) {
        const arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        const j = arr[0] % (i + 1);
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
      break;
  }

  return lines.join("\n");
}
