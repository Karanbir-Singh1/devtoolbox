// Pure browser-side utilities for timestamps, cron, regex, SHA hashing, diffing, and HTML entities

export interface TimestampConversionResult {
  seconds: number;
  milliseconds: number;
  isoUtc: string;
  utcReadable: string;
  localReadable: string;
  relative: string;
  detectedUnit: "seconds" | "milliseconds";
}

function formatRelativeTime(diffMs: number): string {
  const abs = Math.abs(diffMs);
  const suffix = diffMs >= 0 ? "from now" : "ago";
  const sec = Math.round(abs / 1000);
  if (sec < 60) return `${sec} second${sec === 1 ? "" : "s"} ${suffix}`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} minute${min === 1 ? "" : "s"} ${suffix}`;
  const hr = Math.round(min / 60);
  if (hr < 48) return `${hr} hour${hr === 1 ? "" : "s"} ${suffix}`;
  const days = Math.round(hr / 24);
  if (days < 365) return `${days} day${days === 1 ? "" : "s"} ${suffix}`;
  const years = (days / 365.25).toFixed(1);
  return `${years} years ${suffix}`;
}

export function parseUnixTimestamp(
  raw: string,
  unit: "auto" | "seconds" | "milliseconds" = "auto"
): TimestampConversionResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    throw new Error("Enter a Unix timestamp in seconds or milliseconds.");
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    throw new Error("Timestamp must be a valid finite number.");
  }

  const detectedUnit: "seconds" | "milliseconds" =
    unit === "auto" ? (Math.abs(num) >= 1e11 ? "milliseconds" : "seconds") : unit;

  const ms = detectedUnit === "seconds" ? Math.round(num * 1000) : Math.round(num);
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) {
    throw new Error("Timestamp is outside the valid ECMAScript Date range.");
  }

  return {
    seconds: Math.floor(ms / 1000),
    milliseconds: ms,
    isoUtc: date.toISOString(),
    utcReadable: new Intl.DateTimeFormat("en-US", {
      dateStyle: "full",
      timeStyle: "long",
      timeZone: "UTC",
    }).format(date),
    localReadable: new Intl.DateTimeFormat("en-US", {
      dateStyle: "full",
      timeStyle: "long",
    }).format(date),
    relative: formatRelativeTime(ms - Date.now()),
    detectedUnit,
  };
}

export function dateInputToUnix(
  dateTimeLocal: string,
  treatAsUtc: boolean
): { seconds: number; milliseconds: number; isoUtc: string } {
  if (!dateTimeLocal.trim()) {
    throw new Error("Select a date and time.");
  }
  const normalized = treatAsUtc && !dateTimeLocal.endsWith("Z") ? `${dateTimeLocal}:00Z` : dateTimeLocal;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid date/time selection.");
  }
  const ms = date.getTime();
  return {
    seconds: Math.floor(ms / 1000),
    milliseconds: ms,
    isoUtc: date.toISOString(),
  };
}

export interface CronFieldAnalysis {
  name: string;
  value: string;
  explanation: string;
}

export interface CronAnalysis {
  valid: boolean;
  error?: string;
  fields: CronFieldAnalysis[];
  summary: string;
  nextRunsUtc: string[];
  nextRunsLocal: string[];
}

function parseCronFieldValues(token: string, min: number, max: number): Set<number> {
  const result = new Set<number>();
  const parts = token.split(",");

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) throw new Error(`Empty segment in "${token}"`);

    const stepSplit = trimmed.split("/");
    if (stepSplit.length > 2) throw new Error(`Invalid step syntax "${trimmed}"`);

    const rangePart = stepSplit[0];
    const step = stepSplit[1] !== undefined ? Number(stepSplit[1]) : 1;
    if (!Number.isInteger(step) || step <= 0) {
      throw new Error(`Step must be a positive integer in "${trimmed}"`);
    }

    let start = min;
    let end = max;

    if (rangePart === "*") {
      start = min;
      end = max;
    } else if (rangePart.includes("-")) {
      const [rawA, rawB] = rangePart.split("-");
      start = Number(rawA);
      end = Number(rawB);
      if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < min ||
        end > max ||
        start > end
      ) {
        throw new Error(`Range "${rangePart}" must be within ${min}–${max}`);
      }
    } else {
      const single = Number(rangePart);
      if (!Number.isInteger(single) || single < min || single > max) {
        throw new Error(`Value "${rangePart}" must be between ${min} and ${max}`);
      }
      start = single;
      end = stepSplit[1] !== undefined ? max : single;
    }

    for (let v = start; v <= end; v += step) {
      result.add(v);
    }
  }

  return result;
}

const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES = [
  "",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function explainCronPart(value: string, label: string, mapper?: (n: number) => string): string {
  if (value === "*") return `Every ${label}`;
  if (value.startsWith("*/")) return `Every ${value.slice(2)} ${label}(s)`;
  if (mapper && /^\d+$/.test(value)) {
    const n = Number(value);
    return mapper(n) || value;
  }
  return `At ${label}(s): ${value}`;
}

export function describeCronExpression(expression: string): CronAnalysis {
  const parts = expression.trim().split(/\s+/);
  if (parts.length !== 5) {
    return {
      valid: false,
      error: `Expected 5 space-separated fields (minute hour day-of-month month day-of-week), got ${parts.length}.`,
      fields: [],
      summary: "",
      nextRunsUtc: [],
      nextRunsLocal: [],
    };
  }

  const [minTok, hourTok, domTok, monTok, dowTok] = parts;

  try {
    const minutes = parseCronFieldValues(minTok, 0, 59);
    const hours = parseCronFieldValues(hourTok, 0, 23);
    const doms = parseCronFieldValues(domTok, 1, 31);
    const months = parseCronFieldValues(monTok, 1, 12);
    const rawDows = parseCronFieldValues(dowTok, 0, 7);
    const dows = new Set<number>();
    rawDows.forEach((d) => dows.add(d === 7 ? 0 : d));

    const fields: CronFieldAnalysis[] = [
      { name: "Minute (0–59)", value: minTok, explanation: explainCronPart(minTok, "minute") },
      { name: "Hour (0–23)", value: hourTok, explanation: explainCronPart(hourTok, "hour") },
      { name: "Day of Month (1–31)", value: domTok, explanation: explainCronPart(domTok, "day") },
      {
        name: "Month (1–12)",
        value: monTok,
        explanation: explainCronPart(monTok, "month", (n) => MONTH_NAMES[n] || String(n)),
      },
      {
        name: "Day of Week (0–6)",
        value: dowTok,
        explanation: explainCronPart(
          dowTok,
          "weekday",
          (n) => WEEKDAY_NAMES[n === 7 ? 0 : n] || String(n)
        ),
      },
    ];

    const timeDesc =
      minTok === "*" && hourTok === "*"
        ? "Every minute"
        : minTok.startsWith("*/") && hourTok === "*"
        ? `Every ${minTok.slice(2)} minutes`
        : /^\d+$/.test(minTok) && hourTok === "*"
        ? `Every hour at minute ${minTok.padStart(2, "0")}`
        : /^\d+$/.test(minTok) && /^\d+$/.test(hourTok)
        ? `At ${hourTok.padStart(2, "0")}:${minTok.padStart(2, "0")}`
        : `Minutes (${minTok}), Hours (${hourTok})`;

    const dateDesc =
      domTok === "*" && monTok === "*" && dowTok === "*"
        ? "every day"
        : [
            domTok !== "*" ? `on day ${domTok}` : "",
            monTok !== "*" ? `in month ${monTok}` : "",
            dowTok !== "*"
              ? `on ${Array.from(dows)
                  .sort((a, b) => a - b)
                  .map((d) => WEEKDAY_NAMES[d])
                  .join(", ")}`
              : "",
          ]
            .filter(Boolean)
            .join(", ");

    const summary = `${timeDesc}, ${dateDesc} (evaluated against scheduler timezone, typically UTC).`;

    // Compute up to 5 upcoming runs within the next 366 days
    const nextRunsUtc: string[] = [];
    const nextRunsLocal: string[] = [];
    const cursor = new Date();
    cursor.setUTCSeconds(0, 0);
    cursor.setUTCMinutes(cursor.getUTCMinutes() + 1);

    const maxIterations = 60 * 24 * 366;
    const domWildcard = domTok === "*";
    const dowWildcard = dowTok === "*";

    for (let i = 0; i < maxIterations && nextRunsUtc.length < 5; i += 1) {
      const m = cursor.getUTCMinutes();
      const h = cursor.getUTCHours();
      const dom = cursor.getUTCDate();
      const mon = cursor.getUTCMonth() + 1;
      const dow = cursor.getUTCDay();

      if (!months.has(mon)) {
        // Jump to next day 00:00 UTC when month doesn't match
        cursor.setUTCDate(cursor.getUTCDate() + 1);
        cursor.setUTCHours(0, 0, 0, 0);
        i += 24 * 60 - 1;
        continue;
      }

      const dayMatch =
        domWildcard && dowWildcard
          ? true
          : domWildcard
          ? dows.has(dow)
          : dowWildcard
          ? doms.has(dom)
          : doms.has(dom) || dows.has(dow);

      if (dayMatch && hours.has(h) && minutes.has(m)) {
        nextRunsUtc.push(cursor.toISOString().replace(".000Z", " UTC"));
        nextRunsLocal.push(
          new Intl.DateTimeFormat("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
          }).format(cursor)
        );
      }

      cursor.setUTCMinutes(cursor.getUTCMinutes() + 1);
    }

    return { valid: true, fields, summary, nextRunsUtc, nextRunsLocal };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid cron expression.",
      fields: [],
      summary: "",
      nextRunsUtc: [],
      nextRunsLocal: [],
    };
  }
}

export interface RegexMatchDetail {
  fullMatch: string;
  index: number;
  end: number;
  groups: string[];
  namedGroups: Record<string, string>;
}

export function testRegexPattern(
  pattern: string,
  flags: string,
  sampleText: string
): { valid: boolean; error?: string; matches: RegexMatchDetail[] } {
  if (!pattern) {
    return { valid: true, matches: [] };
  }

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : "Invalid regular expression.",
      matches: [],
    };
  }

  const matches: RegexMatchDetail[] = [];
  if (!sampleText) {
    return { valid: true, matches };
  }

  if (flags.includes("g")) {
    let m: RegExpExecArray | null;
    while ((m = regex.exec(sampleText)) !== null && matches.length < 1000) {
      matches.push({
        fullMatch: m[0],
        index: m.index,
        end: m.index + m[0].length,
        groups: m.slice(1).map((g) => (g === undefined ? "" : g)),
        namedGroups: m.groups ? { ...m.groups } : {},
      });
      if (m[0].length === 0) {
        regex.lastIndex += 1;
      }
    }
  } else {
    const m = regex.exec(sampleText);
    if (m) {
      matches.push({
        fullMatch: m[0],
        index: m.index,
        end: m.index + m[0].length,
        groups: m.slice(1).map((g) => (g === undefined ? "" : g)),
        namedGroups: m.groups ? { ...m.groups } : {},
      });
    }
  }

  return { valid: true, matches };
}

export async function computeShaHashes(
  text: string,
  uppercase = false
): Promise<{ sha1: string; sha256: string; sha384: string; sha512: string }> {
  const bytes = new TextEncoder().encode(text);
  const digestHex = async (algo: AlgorithmIdentifier) => {
    const buf = await crypto.subtle.digest(algo, bytes);
    const arr = Array.from(new Uint8Array(buf));
    const hex = arr.map((b) => b.toString(16).padStart(2, "0")).join("");
    return uppercase ? hex.toUpperCase() : hex;
  };

  const [sha1, sha256, sha384, sha512] = await Promise.all([
    digestHex("SHA-1"),
    digestHex("SHA-256"),
    digestHex("SHA-384"),
    digestHex("SHA-512"),
  ]);

  return { sha1, sha256, sha384, sha512 };
}

export interface DiffLineEntry {
  type: "same" | "added" | "removed";
  leftLine?: number;
  rightLine?: number;
  text: string;
}

export function diffTextLines(
  leftText: string,
  rightText: string,
  options: { ignoreCase?: boolean; ignoreWhitespace?: boolean } = {}
): {
  lines: DiffLineEntry[];
  stats: { added: number; removed: number; unchanged: number };
} {
  const leftRaw = leftText.replace(/\r\n/g, "\n").split("\n");
  const rightRaw = rightText.replace(/\r\n/g, "\n").split("\n");

  const normalize = (line: string) => {
    let s = line;
    if (options.ignoreWhitespace) s = s.trim().replace(/\s+/g, " ");
    if (options.ignoreCase) s = s.toLowerCase();
    return s;
  };

  const leftNorm = leftRaw.map(normalize);
  const rightNorm = rightRaw.map(normalize);

  const n = leftRaw.length;
  const m = rightRaw.length;

  // Keep memory bounded for very large inputs
  if (n * m > 400_000) {
    const lines: DiffLineEntry[] = [];
    const maxLen = Math.max(n, m);
    let added = 0;
    let removed = 0;
    let unchanged = 0;
    for (let i = 0; i < maxLen; i += 1) {
      if (i < n && i < m && leftNorm[i] === rightNorm[i]) {
        lines.push({ type: "same", leftLine: i + 1, rightLine: i + 1, text: rightRaw[i] });
        unchanged += 1;
      } else {
        if (i < n) {
          lines.push({ type: "removed", leftLine: i + 1, text: leftRaw[i] });
          removed += 1;
        }
        if (i < m) {
          lines.push({ type: "added", rightLine: i + 1, text: rightRaw[i] });
          added += 1;
        }
      }
    }
    return { lines, stats: { added, removed, unchanged } };
  }

  // Standard LCS table
  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      if (leftNorm[i] === rightNorm[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const lines: DiffLineEntry[] = [];
  let i = 0;
  let j = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  while (i < n && j < m) {
    if (leftNorm[i] === rightNorm[j]) {
      lines.push({ type: "same", leftLine: i + 1, rightLine: j + 1, text: rightRaw[j] });
      unchanged += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({ type: "removed", leftLine: i + 1, text: leftRaw[i] });
      removed += 1;
      i += 1;
    } else {
      lines.push({ type: "added", rightLine: j + 1, text: rightRaw[j] });
      added += 1;
      j += 1;
    }
  }

  while (i < n) {
    lines.push({ type: "removed", leftLine: i + 1, text: leftRaw[i] });
    removed += 1;
    i += 1;
  }
  while (j < m) {
    lines.push({ type: "added", rightLine: j + 1, text: rightRaw[j] });
    added += 1;
    j += 1;
  }

  return { lines, stats: { added, removed, unchanged } };
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: "\u00A0",
  copy: "©",
  reg: "®",
  trade: "™",
  mdash: "—",
  ndash: "–",
  hellip: "…",
  euro: "€",
  pound: "£",
  yen: "¥",
  cent: "¢",
  sect: "§",
  deg: "°",
  plusmn: "±",
  times: "×",
  divide: "÷",
  laquo: "«",
  raquo: "»",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  bull: "•",
  middot: "·",
};

export function encodeHtmlEntities(
  input: string,
  options: { encodeNonAscii?: boolean } = {}
): string {
  let out = input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  if (options.encodeNonAscii) {
    out = out.replace(/[^\x00-\x7F]/g, (ch) => {
      const code = ch.codePointAt(0);
      return code !== undefined ? `&#${code};` : ch;
    });
  }

  return out;
}

export function decodeHtmlEntities(input: string): string {
  return input.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (full, entity: string) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const cp = parseInt(entity.slice(2), 16);
      return Number.isFinite(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : full;
    }
    if (entity.startsWith("#")) {
      const cp = parseInt(entity.slice(1), 10);
      return Number.isFinite(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : full;
    }
    return NAMED_ENTITIES[entity] ?? full;
  });
}
