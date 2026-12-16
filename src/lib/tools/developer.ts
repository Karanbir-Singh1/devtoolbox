// Pure browser-side Developer Tool processing engines

export function sortObjectKeysDeep(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortObjectKeysDeep);
  }
  if (value !== null && typeof value === "object") {
    const sorted: Record<string, unknown> = {};
    const keys = Object.keys(value as Record<string, unknown>).sort((a, b) =>
      a.localeCompare(b)
    );
    for (const key of keys) {
      sorted[key] = sortObjectKeysDeep((value as Record<string, unknown>)[key]);
    }
    return sorted;
  }
  return value;
}

export function extractJsonErrorLocation(
  input: string,
  errorMessage: string
): { line: number; column: number; message: string } {
  const posMatch = errorMessage.match(/position\s+(\d+)/i);
  const lineColMatch = errorMessage.match(/line\s+(\d+)\s+column\s+(\d+)/i);

  if (lineColMatch) {
    return {
      line: Number(lineColMatch[1]),
      column: Number(lineColMatch[2]),
      message: errorMessage,
    };
  }

  if (posMatch) {
    const pos = Math.min(Number(posMatch[1]), input.length);
    const upToPos = input.slice(0, pos);
    const lines = upToPos.split("\n");
    return {
      line: lines.length,
      column: lines[lines.length - 1].length + 1,
      message: errorMessage,
    };
  }

  return { line: 1, column: 1, message: errorMessage };
}

export interface JsonValidationSummary {
  valid: boolean;
  error?: { line: number; column: number; message: string };
  stats?: {
    rootType: string;
    totalKeys: number;
    maxDepth: number;
    byteSize: number;
  };
}

export function validateJsonDocument(input: string): JsonValidationSummary {
  if (!input.trim()) {
    return {
      valid: false,
      error: { line: 1, column: 1, message: "Input is empty. Paste JSON to validate." },
    };
  }
  try {
    const parsed = JSON.parse(input);
    let totalKeys = 0;

    const getDepth = (val: unknown): number => {
      if (Array.isArray(val)) {
        if (val.length === 0) return 1;
        return 1 + Math.max(...val.map(getDepth));
      }
      if (val !== null && typeof val === "object") {
        const entries = Object.values(val as Record<string, unknown>);
        totalKeys += entries.length;
        if (entries.length === 0) return 1;
        return 1 + Math.max(...entries.map(getDepth));
      }
      return 0;
    };

    const rootType = Array.isArray(parsed)
      ? `Array (${parsed.length} items)`
      : parsed === null
      ? "null"
      : typeof parsed === "object"
      ? `Object (${Object.keys(parsed as object).length} top-level keys)`
      : typeof parsed;

    const maxDepth = getDepth(parsed);
    const byteSize = new TextEncoder().encode(input).length;

    return {
      valid: true,
      stats: { rootType, totalKeys, maxDepth, byteSize },
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Invalid JSON syntax";
    return {
      valid: false,
      error: extractJsonErrorLocation(input, msg),
    };
  }
}

export function encodeBase64Utf8(text: string, urlSafe = false): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  let encoded = btoa(binary);
  if (urlSafe) {
    encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  return encoded;
}

export function decodeBase64Utf8(input: string, urlSafe = false): string {
  let normalized = input.trim().replace(/\s+/g, "");
  if (urlSafe || normalized.includes("-") || normalized.includes("_")) {
    normalized = normalized.replace(/-/g, "+").replace(/_/g, "/");
  }
  while (normalized.length % 4 !== 0) {
    normalized += "=";
  }
  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

const VOID_HTML_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

export function formatHtmlMarkup(html: string, indentSize = 2): string {
  const indentUnit = " ".repeat(indentSize);
  const tokens = html
    .replace(/>\s+</g, "><")
    .trim()
    .split(/(<[^>]+>)/g)
    .map((t) => t.trim())
    .filter(Boolean);

  let depth = 0;
  const lines: string[] = [];

  for (const token of tokens) {
    if (token.startsWith("</")) {
      depth = Math.max(0, depth - 1);
      lines.push(`${indentUnit.repeat(depth)}${token}`);
    } else if (token.startsWith("<!") || token.startsWith("<?")) {
      lines.push(`${indentUnit.repeat(depth)}${token}`);
    } else if (token.startsWith("<")) {
      const tagMatch = token.match(/^<([a-zA-Z0-9-]+)/);
      const tagName = tagMatch ? tagMatch[1].toLowerCase() : "";
      const selfClosing = token.endsWith("/>") || VOID_HTML_TAGS.has(tagName);
      lines.push(`${indentUnit.repeat(depth)}${token}`);
      if (!selfClosing) {
        depth += 1;
      }
    } else {
      lines.push(`${indentUnit.repeat(depth)}${token}`);
    }
  }

  return lines.join("\n");
}

export function minifyHtmlMarkup(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+/g, " ")
    .replace(/>\s+</g, "><")
    .trim();
}

export function minifyCssCode(css: string): string {
  // Preserve strings and calc() expressions while stripping comments and redundant whitespace safely
  const strings: string[] = [];
  let tokenized = css.replace(/(["'])(?:\\.|(?!\1)[^\\])*\1/g, (match) => {
    const idx = strings.push(match) - 1;
    return `__CSS_STR_${idx}__`;
  });

  const calcs: string[] = [];
  tokenized = tokenized.replace(/calc\(((?:[^()]|\([^()]*\))+)\)/gi, (_, expr: string) => {
    const cleaned = expr.replace(/\s+/g, " ").trim();
    const idx = calcs.push(`calc(${cleaned})`) - 1;
    return `__CSS_CALC_${idx}__`;
  });

  tokenized = tokenized
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>~])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();

  tokenized = tokenized.replace(/__CSS_CALC_(\d+)__/g, (_, i) => calcs[Number(i)]);
  return tokenized.replace(/__CSS_STR_(\d+)__/g, (_, i) => strings[Number(i)]);
}

export function beautifyCssCode(css: string, indentSize = 2): string {
  const indentUnit = " ".repeat(indentSize);
  const strings: string[] = [];
  let src = css.replace(/(["'])(?:\\.|(?!\1)[^\\])*\1/g, (match) => {
    const idx = strings.push(match) - 1;
    return `__CSS_STR_${idx}__`;
  });

  const comments: string[] = [];
  src = src.replace(/\/\*[\s\S]*?\*\//g, (match) => {
    const idx = comments.push(match.trim()) - 1;
    return `\n__CSS_CMT_${idx}__\n`;
  });

  let out = "";
  let depth = 0;
  let current = "";

  const flushLine = () => {
    const trimmed = current.replace(/\s+/g, " ").trim();
    if (trimmed) {
      out += `${indentUnit.repeat(depth)}${trimmed}\n`;
    }
    current = "";
  };

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (ch === "{") {
      const selector = current.replace(/\s+/g, " ").trim();
      if (selector) {
        out += `${indentUnit.repeat(depth)}${selector} {\n`;
      } else {
        out += `${indentUnit.repeat(depth)}{\n`;
      }
      depth += 1;
      current = "";
    } else if (ch === "}") {
      flushLine();
      depth = Math.max(0, depth - 1);
      out += `${indentUnit.repeat(depth)}}\n`;
      if (depth === 0) out += "\n";
    } else if (ch === ";") {
      const decl = current.replace(/\s+/g, " ").trim();
      if (decl) {
        const colonIdx = decl.indexOf(":");
        if (colonIdx > 0 && !decl.startsWith("@")) {
          const prop = decl.slice(0, colonIdx).trim();
          const val = decl.slice(colonIdx + 1).trim();
          out += `${indentUnit.repeat(depth)}${prop}: ${val};\n`;
        } else {
          out += `${indentUnit.repeat(depth)}${decl};\n`;
        }
      }
      current = "";
    } else if (ch === "\n") {
      if (current.trim().startsWith("__CSS_CMT_")) {
        flushLine();
      } else {
        current += " ";
      }
    } else {
      current += ch;
    }
  }

  flushLine();

  return out
    .replace(/__CSS_CMT_(\d+)__/g, (_, i) => comments[Number(i)])
    .replace(/__CSS_STR_(\d+)__/g, (_, i) => strings[Number(i)])
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function minifyJsCode(code: string): string {
  let out = "";
  let i = 0;
  const len = code.length;
  let lastNonWs = "";

  const isIdent = (ch: string) => /[a-zA-Z0-9_$]/.test(ch);

  while (i < len) {
    const ch = code[i];
    const next = code[i + 1] ?? "";

    // Single-line comment
    if (ch === "/" && next === "/") {
      i += 2;
      while (i < len && code[i] !== "\n") i += 1;
      continue;
    }

    // Block comment
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < len && !(code[i] === "*" && code[i + 1] === "/")) i += 1;
      i += 2;
      continue;
    }

    // String or template literal
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      let lit = ch;
      i += 1;
      while (i < len) {
        const cur = code[i];
        lit += cur;
        if (cur === "\\" && i + 1 < len) {
          i += 1;
          lit += code[i];
        } else if (cur === quote) {
          i += 1;
          break;
        }
        i += 1;
      }
      out += lit;
      lastNonWs = quote;
      continue;
    }

    // Whitespace handling
    if (/\s/.test(ch)) {
      let hasNewline = ch === "\n" || ch === "\r";
      while (i < len && /\s/.test(code[i])) {
        if (code[i] === "\n" || code[i] === "\r") hasNewline = true;
        i += 1;
      }
      const upcoming = code[i] ?? "";
      if (!upcoming) break;
      if (isIdent(lastNonWs) && isIdent(upcoming)) {
        out += hasNewline ? "\n" : " ";
      } else if (
        hasNewline &&
        /[a-zA-Z0-9_$)\]"'`]/.test(lastNonWs) &&
        /[a-zA-Z0-9_$(\["'`]/.test(upcoming)
      ) {
        out += "\n";
      }
      continue;
    }

    out += ch;
    lastNonWs = ch;
    i += 1;
  }

  return out.trim();
}

export function generateUuidV4List(
  count: number,
  options: { uppercase?: boolean; hyphens?: boolean; urn?: boolean }
): string[] {
  const safeCount = Math.max(1, Math.min(100, count));
  const results: string[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    let uuid = crypto.randomUUID();
    if (!options.hyphens) {
      uuid = uuid.replace(/-/g, "");
    }
    if (options.uppercase) {
      uuid = uuid.toUpperCase();
    }
    if (options.urn) {
      uuid = `urn:uuid:${uuid}`;
    }
    results.push(uuid);
  }

  return results;
}
