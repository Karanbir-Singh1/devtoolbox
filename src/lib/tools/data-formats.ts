// Pure browser-side JSON, CSV, Schema, and XML processing engines

function flattenRecord(
  obj: Record<string, unknown>,
  prefix = "",
  out: Record<string, unknown> = {}
): Record<string, unknown> {
  for (const [key, val] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      const entries = Object.entries(val as Record<string, unknown>);
      if (entries.length === 0) {
        out[nextKey] = "{}";
      } else {
        flattenRecord(val as Record<string, unknown>, nextKey, out);
      }
    } else {
      out[nextKey] = val;
    }
  }
  return out;
}

function escapeCsvCell(value: unknown, delimiter: string): string {
  let str: string;
  if (value === null || value === undefined) {
    str = "";
  } else if (typeof value === "object") {
    str = JSON.stringify(value);
  } else {
    str = String(value);
  }

  const mustQuote =
    str.includes(delimiter) ||
    str.includes('"') ||
    str.includes("\n") ||
    str.includes("\r");

  if (!mustQuote) return str;
  return `"${str.replace(/"/g, '""')}"`;
}

export function jsonToCsv(
  input: string,
  options: { delimiter?: "," | ";" | "\t"; flattenNested?: boolean; includeHeaders?: boolean } = {}
): {
  csv: string;
  rowCount: number;
  columnCount: number;
  headers: string[];
  rows: string[][];
} {
  const delimiter = options.delimiter ?? ",";
  const flattenNested = options.flattenNested ?? true;
  const includeHeaders = options.includeHeaders ?? true;

  if (!input.trim()) {
    throw new Error("Please enter JSON data to convert.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(input);
  } catch (err) {
    throw new Error(err instanceof Error ? `Invalid JSON: ${err.message}` : "Invalid JSON syntax.");
  }

  const items: unknown[] = Array.isArray(parsed)
    ? parsed
    : parsed !== null && typeof parsed === "object"
    ? [parsed]
    : (() => {
        throw new Error("JSON root must be an array of objects or a JSON object.");
      })();

  if (items.length === 0) {
    throw new Error("JSON array is empty. Provide at least one object row.");
  }

  const normalizedRecords: Array<Record<string, unknown>> = items.map((item, idx) => {
    if (item !== null && typeof item === "object" && !Array.isArray(item)) {
      return flattenNested
        ? flattenRecord(item as Record<string, unknown>)
        : (item as Record<string, unknown>);
    }
    if (Array.isArray(item)) {
      const rec: Record<string, unknown> = {};
      item.forEach((cell, cIdx) => {
        rec[`col_${cIdx + 1}`] = cell;
      });
      return rec;
    }
    throw new Error(`Row ${idx + 1} is a primitive value; expected an object or array.`);
  });

  const headerSet = new Set<string>();
  for (const rec of normalizedRecords) {
    for (const k of Object.keys(rec)) {
      headerSet.add(k);
    }
  }
  const headers = Array.from(headerSet);

  const rawRows: string[][] = normalizedRecords.map((rec) =>
    headers.map((h) => {
      const v = rec[h];
      if (v === null || v === undefined) return "";
      return typeof v === "object" ? JSON.stringify(v) : String(v);
    })
  );

  const lines: string[] = [];
  if (includeHeaders) {
    lines.push(headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter));
  }
  for (const rec of normalizedRecords) {
    lines.push(headers.map((h) => escapeCsvCell(rec[h], delimiter)).join(delimiter));
  }

  return {
    csv: lines.join("\n"),
    rowCount: normalizedRecords.length,
    columnCount: headers.length,
    headers,
    rows: rawRows,
  };
}

function parseCsvMatrix(text: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  let i = 0;

  // Strip optional UTF-8 BOM
  const input = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;

  while (i < input.length) {
    const ch = input[i];

    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }

    if (ch === '"') {
      if (field.length === 0) {
        inQuotes = true;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }

    if (ch === delimiter) {
      row.push(field);
      field = "";
      i += 1;
      continue;
    }

    if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && input[i + 1] === "\n") {
        i += 1;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      i += 1;
      continue;
    }

    field += ch;
    i += 1;
  }

  if (inQuotes) {
    throw new Error("Unterminated quoted field in CSV input.");
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => !(r.length === 1 && r[0] === ""));
}

function coerceCsvCell(val: string): unknown {
  const trimmed = val.trim();
  if (trimmed === "") return "";
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (trimmed === "null") return null;
  if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(trimmed)) {
    const n = Number(trimmed);
    if (Number.isFinite(n)) return n;
  }
  return val;
}

export function csvToJson(
  input: string,
  options: { delimiter?: "," | ";" | "\t"; hasHeader?: boolean; autoType?: boolean; indent?: 2 | 4 } = {}
): { json: string; rowCount: number; columnCount: number; data: unknown[] } {
  const delimiter = options.delimiter ?? ",";
  const hasHeader = options.hasHeader ?? true;
  const autoType = options.autoType ?? true;
  const indent = options.indent ?? 2;

  if (!input.trim()) {
    throw new Error("Please enter CSV text to convert.");
  }

  const matrix = parseCsvMatrix(input, delimiter);
  if (matrix.length === 0) {
    throw new Error("No CSV rows found.");
  }

  const maxCols = Math.max(...matrix.map((r) => r.length));
  let data: unknown[];

  if (hasHeader) {
    const rawHeaders = matrix[0];
    const headers = Array.from({ length: maxCols }, (_, idx) => {
      const h = (rawHeaders[idx] ?? "").trim();
      return h || `column_${idx + 1}`;
    });

    const dataRows = matrix.slice(1);
    data = dataRows.map((cells) => {
      const obj: Record<string, unknown> = {};
      headers.forEach((header, idx) => {
        const raw = cells[idx] ?? "";
        obj[header] = autoType ? coerceCsvCell(raw) : raw;
      });
      return obj;
    });
  } else {
    data = matrix.map((cells) =>
      Array.from({ length: maxCols }, (_, idx) => {
        const raw = cells[idx] ?? "";
        return autoType ? coerceCsvCell(raw) : raw;
      })
    );
  }

  return {
    json: JSON.stringify(data, null, indent),
    rowCount: data.length,
    columnCount: maxCols,
    data,
  };
}

export interface SchemaValidationError {
  path: string;
  message: string;
}

function getJsonType(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number") {
    return Number.isInteger(value) ? "integer" : "number";
  }
  return typeof value;
}

function matchesSchemaType(value: unknown, expected: string): boolean {
  const actual = getJsonType(value);
  if (expected === "number") {
    return actual === "number" || actual === "integer";
  }
  return actual === expected;
}

function checkStringFormat(value: string, format: string): boolean {
  switch (format) {
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    case "uuid":
      return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
    case "date":
      return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
    case "date-time":
      return !Number.isNaN(Date.parse(value)) && value.includes("T");
    case "uri":
    case "url":
      try {
        const u = new URL(value);
        return Boolean(u.protocol);
      } catch {
        return false;
      }
    case "ipv4":
      return /^(25[0-5]|2[0-4]\d|[01]?\d\d?)(\.(25[0-5]|2[0-4]\d|[01]?\d\d?)){3}$/.test(value);
    default:
      return true;
  }
}

export function validateJsonAgainstSchema(
  dataText: string,
  schemaText: string
): { valid: boolean; errors: SchemaValidationError[]; checkedNodes: number } {
  if (!dataText.trim() || !schemaText.trim()) {
    return {
      valid: false,
      errors: [{ path: "#", message: "Provide both a JSON Document and a JSON Schema." }],
      checkedNodes: 0,
    };
  }

  let data: unknown;
  let schema: unknown;
  try {
    data = JSON.parse(dataText);
  } catch (err) {
    return {
      valid: false,
      errors: [
        {
          path: "# (JSON Document)",
          message: err instanceof Error ? err.message : "Invalid JSON document syntax.",
        },
      ],
      checkedNodes: 0,
    };
  }

  try {
    schema = JSON.parse(schemaText);
  } catch (err) {
    return {
      valid: false,
      errors: [
        {
          path: "# (JSON Schema)",
          message: err instanceof Error ? err.message : "Invalid JSON schema syntax.",
        },
      ],
      checkedNodes: 0,
    };
  }

  if (schema === null || typeof schema !== "object" || Array.isArray(schema)) {
    return {
      valid: false,
      errors: [{ path: "#", message: "Root JSON Schema must be an object." }],
      checkedNodes: 0,
    };
  }

  const errors: SchemaValidationError[] = [];
  let checkedNodes = 0;

  const validateNode = (val: unknown, sch: Record<string, unknown>, path: string, depth: number) => {
    if (depth > 40) {
      errors.push({ path, message: "Maximum schema recursion depth (40) exceeded." });
      return;
    }
    checkedNodes += 1;

    if (sch.type !== undefined) {
      const allowedTypes = Array.isArray(sch.type)
        ? sch.type.filter((t): t is string => typeof t === "string")
        : typeof sch.type === "string"
        ? [sch.type]
        : [];
      if (allowedTypes.length > 0 && !allowedTypes.some((t) => matchesSchemaType(val, t))) {
        errors.push({
          path,
          message: `Expected type ${allowedTypes.join(" | ")}, received ${getJsonType(val)}.`,
        });
        return;
      }
    }

    if (sch.const !== undefined && JSON.stringify(val) !== JSON.stringify(sch.const)) {
      errors.push({
        path,
        message: `Value must equal constant ${JSON.stringify(sch.const)}.`,
      });
    }

    if (Array.isArray(sch.enum)) {
      const serialized = JSON.stringify(val);
      if (!sch.enum.some((opt) => JSON.stringify(opt) === serialized)) {
        errors.push({
          path,
          message: `Value must be one of: ${sch.enum.map((v) => JSON.stringify(v)).join(", ")}.`,
        });
      }
    }

    if (typeof val === "string") {
      if (typeof sch.minLength === "number" && val.length < sch.minLength) {
        errors.push({
          path,
          message: `String length (${val.length}) is shorter than minLength (${sch.minLength}).`,
        });
      }
      if (typeof sch.maxLength === "number" && val.length > sch.maxLength) {
        errors.push({
          path,
          message: `String length (${val.length}) exceeds maxLength (${sch.maxLength}).`,
        });
      }
      if (typeof sch.pattern === "string") {
        try {
          const re = new RegExp(sch.pattern);
          if (!re.test(val)) {
            errors.push({
              path,
              message: `String does not match pattern /${sch.pattern}/.`,
            });
          }
        } catch {
          errors.push({ path, message: `Invalid regex pattern in schema: ${sch.pattern}` });
        }
      }
      if (typeof sch.format === "string" && !checkStringFormat(val, sch.format)) {
        errors.push({
          path,
          message: `String does not match expected format "${sch.format}".`,
        });
      }
    }

    if (typeof val === "number") {
      if (typeof sch.minimum === "number" && val < sch.minimum) {
        errors.push({ path, message: `Value (${val}) is less than minimum (${sch.minimum}).` });
      }
      if (typeof sch.maximum === "number" && val > sch.maximum) {
        errors.push({ path, message: `Value (${val}) exceeds maximum (${sch.maximum}).` });
      }
      if (typeof sch.exclusiveMinimum === "number" && val <= sch.exclusiveMinimum) {
        errors.push({
          path,
          message: `Value (${val}) must be greater than ${sch.exclusiveMinimum}.`,
        });
      }
      if (typeof sch.exclusiveMaximum === "number" && val >= sch.exclusiveMaximum) {
        errors.push({
          path,
          message: `Value (${val}) must be less than ${sch.exclusiveMaximum}.`,
        });
      }
    }

    if (Array.isArray(val)) {
      if (typeof sch.minItems === "number" && val.length < sch.minItems) {
        errors.push({
          path,
          message: `Array has ${val.length} items, minimum required is ${sch.minItems}.`,
        });
      }
      if (typeof sch.maxItems === "number" && val.length > sch.maxItems) {
        errors.push({
          path,
          message: `Array has ${val.length} items, maximum allowed is ${sch.maxItems}.`,
        });
      }
      if (sch.uniqueItems === true) {
        const seen = new Set<string>();
        val.forEach((item, idx) => {
          const s = JSON.stringify(item);
          if (seen.has(s)) {
            errors.push({
              path: `${path}/${idx}`,
              message: "Duplicate array item violates uniqueItems: true.",
            });
          }
          seen.add(s);
        });
      }
      if (sch.items && typeof sch.items === "object" && !Array.isArray(sch.items)) {
        val.forEach((item, idx) => {
          validateNode(item, sch.items as Record<string, unknown>, `${path}/${idx}`, depth + 1);
        });
      }
    }

    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      const record = val as Record<string, unknown>;
      if (Array.isArray(sch.required)) {
        for (const reqKey of sch.required) {
          if (typeof reqKey === "string" && !(reqKey in record)) {
            errors.push({
              path: `${path}/${reqKey}`,
              message: `Missing required property "${reqKey}".`,
            });
          }
        }
      }

      const props =
        sch.properties && typeof sch.properties === "object" && !Array.isArray(sch.properties)
          ? (sch.properties as Record<string, unknown>)
          : {};

      for (const [k, propVal] of Object.entries(record)) {
        const childSchema = props[k];
        if (childSchema && typeof childSchema === "object" && !Array.isArray(childSchema)) {
          validateNode(propVal, childSchema as Record<string, unknown>, `${path}/${k}`, depth + 1);
        } else if (sch.additionalProperties === false) {
          errors.push({
            path: `${path}/${k}`,
            message: `Additional property "${k}" is not allowed.`,
          });
        } else if (
          sch.additionalProperties &&
          typeof sch.additionalProperties === "object" &&
          !Array.isArray(sch.additionalProperties)
        ) {
          validateNode(
            propVal,
            sch.additionalProperties as Record<string, unknown>,
            `${path}/${k}`,
            depth + 1
          );
        }
      }
    }

    if (Array.isArray(sch.allOf)) {
      sch.allOf.forEach((sub) => {
        if (sub && typeof sub === "object" && !Array.isArray(sub)) {
          validateNode(val, sub as Record<string, unknown>, path, depth + 1);
        }
      });
    }

    if (Array.isArray(sch.anyOf)) {
      const validAny = sch.anyOf.some((sub) => {
        if (!sub || typeof sub !== "object" || Array.isArray(sub)) return false;
        const snapshotLen = errors.length;
        validateNode(val, sub as Record<string, unknown>, path, depth + 1);
        const passed = errors.length === snapshotLen;
        errors.length = snapshotLen;
        return passed;
      });
      if (!validAny) {
        errors.push({ path, message: "Value does not match any schema in anyOf." });
      }
    }

    if (Array.isArray(sch.oneOf)) {
      let passCount = 0;
      sch.oneOf.forEach((sub) => {
        if (!sub || typeof sub !== "object" || Array.isArray(sub)) return;
        const snapshotLen = errors.length;
        validateNode(val, sub as Record<string, unknown>, path, depth + 1);
        if (errors.length === snapshotLen) passCount += 1;
        errors.length = snapshotLen;
      });
      if (passCount !== 1) {
        errors.push({
          path,
          message: `Value must match exactly 1 schema in oneOf (matched ${passCount}).`,
        });
      }
    }
  };

  validateNode(data, schema as Record<string, unknown>, "#", 0);

  return {
    valid: errors.length === 0,
    errors,
    checkedNodes,
  };
}

export function formatAndValidateXml(
  input: string,
  options: { mode?: "format" | "minify"; indentSize?: 2 | 4 } = {}
): {
  valid: boolean;
  output: string;
  error?: string;
  stats?: { rootTag: string; elementCount: number; byteSize: number };
} {
  const mode = options.mode ?? "format";
  const indentSize = options.indentSize ?? 2;

  if (!input.trim()) {
    return { valid: false, output: "", error: "Please paste XML markup to format or validate." };
  }

  if (typeof DOMParser === "undefined") {
    return {
      valid: true,
      output: input,
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(input, "application/xml");
  const parseError = doc.querySelector("parsererror");
  if (parseError) {
    return {
      valid: false,
      output: "",
      error: parseError.textContent?.replace(/\s+/g, " ").trim() || "Malformed XML document.",
    };
  }

  const rootTag = doc.documentElement.tagName;
  const elementCount = doc.getElementsByTagName("*").length;
  const byteSize = new TextEncoder().encode(input).length;

  if (mode === "minify") {
    const minified = input
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/>\s+</g, "><")
      .trim();
    return {
      valid: true,
      output: minified,
      stats: { rootTag, elementCount, byteSize },
    };
  }

  const indentUnit = " ".repeat(indentSize);
  const tokens = input
    .replace(/>\s+</g, "><")
    .trim()
    .split(/(<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->|<[^>]+>)/g)
    .map((t) => t.trim())
    .filter(Boolean);

  const lines: string[] = [];
  let depth = 0;

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    const next = tokens[i + 1];
    const afterNext = tokens[i + 2];

    // Keep short inline text inside <tag>text</tag> on a single line
    if (
      token.startsWith("<") &&
      !token.startsWith("</") &&
      !token.startsWith("<?") &&
      !token.startsWith("<!") &&
      !token.endsWith("/>") &&
      next &&
      !next.startsWith("<") &&
      afterNext &&
      afterNext.startsWith("</")
    ) {
      lines.push(`${indentUnit.repeat(depth)}${token}${next}${afterNext}`);
      i += 2;
      continue;
    }

    if (token.startsWith("</")) {
      depth = Math.max(0, depth - 1);
      lines.push(`${indentUnit.repeat(depth)}${token}`);
    } else if (token.startsWith("<?") || token.startsWith("<!") || token.endsWith("/>")) {
      lines.push(`${indentUnit.repeat(depth)}${token}`);
    } else if (token.startsWith("<")) {
      lines.push(`${indentUnit.repeat(depth)}${token}`);
      depth += 1;
    } else {
      lines.push(`${indentUnit.repeat(depth)}${token}`);
    }
  }

  return {
    valid: true,
    output: lines.join("\n"),
    stats: { rootTag, elementCount, byteSize },
  };
}
