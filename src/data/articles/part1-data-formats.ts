import type { Article } from "@/types/article";

export const PART1_DATA_FORMAT_ARTICLES: Article[] = [
  {
    slug: "what-is-json-and-how-does-it-work",
    title: "What Is JSON and How Does It Work?",
    seoTitle: "What Is JSON? Syntax, Data Types & Examples",
    excerpt:
      "Learn the structure, data types, syntax rules, and real-world uses of JSON (JavaScript Object Notation) across web APIs and configuration files.",
    seoDescription:
      "Learn what JSON is, its six data types, RFC 8259 syntax rules, nested object examples, and how JSON powers REST APIs and config files.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["JSON", "APIs", "Data Interchange", "Web Development"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-10-14",
    updatedAt: "2026-12-19",
    readingTimeMin: 7,
    featured: true,
    relatedToolSlugs: ["json-formatter", "json-validator", "json-schema-validator", "json-to-csv", "csv-to-json", "xml-formatter"],
    relatedArticleSlugs: [
      "how-to-format-json-online",
      "how-to-validate-json-data",
      "what-is-rest-api",
    ],
    content: `## Why JSON Became the Language of Modern APIs

Every time a web application fetches a user profile, submits a checkout form, or reads a project configuration file like \`package.json\`, there is a high chance the underlying data travels as **JSON (JavaScript Object Notation)**. Originally derived from JavaScript object syntax by Douglas Crockford in the early 2000s, JSON is now an independent, language-agnostic open standard specified in **RFC 8259**.

Before JSON, XML dominated web services. While XML is expressive, its opening and closing tags add significant verbosity and parsing overhead. JSON replaced much of that boilerplate with lightweight key-value pairs and ordered lists that map almost one-to-one onto dictionaries, hash maps, and arrays in Python, Go, Java, Rust, TypeScript, and C#.

## The Six Supported JSON Data Types

JSON intentionally keeps its type system small so any programming language can parse it predictably:

1. **String:** Text enclosed in double quotes, such as \`"DevToolBox"\`. Special characters like newlines (\`\\n\`) or quotes (\`\\"\`) must be escaped with a backslash.
2. **Number:** Integer or floating-point numbers such as \`42\` or \`3.1415\`. JSON does not distinguish between integers and floats, and values like \`NaN\` or \`Infinity\` are not valid JSON.
3. **Boolean:** Either \`true\` or \`false\` in lowercase.
4. **Null:** Written literally as \`null\` to represent an intentionally empty value.
5. **Array:** An ordered list wrapped in square brackets, for example \`["json", "base64", "uuid"]\`.
6. **Object:** An unordered collection of key-value pairs wrapped in curly braces, where every key must be a double-quoted string.

## A Practical JSON Example

Here is how an API might represent a customer order using nested objects and arrays:

\`\`\`json
{
  "orderId": "ord_94821",
  "paid": true,
  "totalUsd": 49.5,
  "customer": {
    "name": "Maya Lin",
    "email": "maya@example.com"
  },
  "items": [
    { "sku": "BOOK-JS", "qty": 1 },
    { "sku": "STICKER-DEV", "qty": 2 }
  ],
  "notes": null
}
\`\`\`

## Strict Syntax Rules Every Developer Should Remember

Because JSON is a strict interchange format rather than JavaScript code, several patterns that work in JS source files will fail in a JSON parser:

- **Double quotes only:** Both object keys and string values must use \`"\` rather than single quotes \`'\`.
- **No trailing commas:** Placing a comma after the last item in an array or object causes a parse error.
- **No comments:** Standard JSON does not support \`//\` or \`/* */\` comments. Use JSONC or YAML if human annotations are required.

## Parsing and Serializing JSON in Code

In browser JavaScript and Node.js, conversion between text and live objects uses two built-in methods:

\`\`\`javascript
// Convert a JSON string into a JavaScript object
const parsed = JSON.parse('{"tool":"JSON Formatter","ready":true}');

// Convert a JavaScript object back into a JSON string
const compact = JSON.stringify(parsed);
const pretty = JSON.stringify(parsed, null, 2);
\`\`\`

> Tip: When inspecting compact payloads returned by network requests, paste them into the [DevToolBox JSON Formatter](/tools/json-formatter) or verify structure with the [JSON Validator](/tools/json-validator) directly in your browser without sending sensitive payloads to third-party servers.`,
  },
  {
    slug: "how-to-format-json-online",
    title: "How to Format JSON Online Safely and Readably",
    seoTitle: "How to Format JSON Online — Pretty-Print Safely",
    excerpt:
      "Discover why APIs return minified JSON, how pretty-printing and alphabetical key sorting speed up debugging, and how to keep private payloads in your browser.",
    seoDescription:
      "Format and pretty-print minified JSON online safely without uploading sensitive API payloads. Learn indentation, key sorting, and syntax fixes.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["JSON", "Debugging", "Developer Workflow", "Privacy"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-10-18",
    updatedAt: "2026-12-19",
    readingTimeMin: 6,
    featured: false,
    relatedToolSlugs: ["json-formatter", "json-validator", "text-diff-checker", "json-to-csv"],
    relatedArticleSlugs: [
      "what-is-json-and-how-does-it-work",
      "how-to-validate-json-data",
      "how-apis-work",
    ],
    content: `## Why Production JSON Arrives Minified

Open your browser DevTools Network tab on any modern web application and inspect an XHR or Fetch response. Instead of neat indentation, you will usually see one dense wall of characters with every space and newline stripped out. Servers minify JSON because removing whitespace trims 15% to 40% of raw payload bytes—saving bandwidth and speeding up parsing over mobile connections.

While minification is great for machines, reading a 3,000-character single-line payload during an incident or integration test is exhausting. That is where formatting (often called pretty-printing) comes in.

## Step-by-Step: Formatting JSON Without Exposing Sensitive Data

Many developers habitually paste API responses—sometimes containing bearer tokens, internal hostnames, or customer test records—into random websites. Before using any online utility, check whether it processes text locally in your browser or uploads it to a backend API.

With the [DevToolBox JSON Formatter](/tools/json-formatter), every transformation executes locally via JavaScript inside your browser tab:

1. **Paste your raw payload:** Copy the compact response from your terminal, log viewer, or browser network inspector and paste it into the input pane.
2. **Select indentation width:** Choose **2 spaces** for compact JavaScript/TypeScript configs, **4 spaces** for high visual contrast, or **Tabs** if your repository prefers tab indentation.
3. **Toggle Alphabetical Key Sorting (Optional):** Enable **Sort keys A–Z** when comparing two large payloads so identical fields line up predictably regardless of backend serialization order.
4. **Format, Copy, or Download:** Click **Format JSON**, inspect the indented tree, and copy or download the \`.json\` file.

## Example: Before and After Formatting

Minified input:

\`\`\`json
{"status":"ok","page":1,"items":[{"id":10,"active":true},{"id":11,"active":false}]}
\`\`\`

Formatted with 2-space indentation:

\`\`\`json
{
  "status": "ok",
  "page": 1,
  "items": [
    {
      "id": 10,
      "active": true
    },
    {
      "id": 11,
      "active": false
    }
  ]
}
\`\`\`

## Re-Minifying JSON for Environment Variables and Payloads

Once you finish editing a formatted configuration object, you often need to collapse it back onto a single line—for example when storing a JSON config block inside a Docker environment variable or a \`curl\` request body. Switching from Format to **Minify JSON** strips unnecessary whitespace again in one click.

## Troubleshooting Common Formatting Failures

If formatting fails with a syntax error, check for these three frequent culprits:

- **Escaped JSON inside a string:** Logs often wrap JSON in outer quotes with \`\\"\`. Unescape the string first before formatting.
- **JavaScript object literals:** Unquoted keys like \`{ id: 1 }\` are valid JS, not valid JSON.
- **Single quotes or trailing commas:** Replace single quotes with double quotes and remove the comma after the final property.

For deeper error line diagnostics, run your snippet through our [JSON Validator](/tools/json-validator).`,
  },
  {
    slug: "base64-encoding-explained",
    title: "Base64 Encoding Explained: How It Works and When to Use It",
    seoTitle: "Base64 Encoding Explained: UTF-8 & URL-Safe Guide",
    excerpt:
      "Understand why Base64 exists, how binary bytes convert to 64 ASCII characters, the difference with URL-safe Base64, and why Base64 is not encryption.",
    seoDescription:
      "Learn how Base64 encoding converts binary bytes into 64 ASCII characters, standard vs URL-safe Base64url for JWTs, and why Base64 is not encryption.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["Base64", "Encoding", "HTTP", "Security Basics"],
    authorName: "Elena Novak",
    authorRole: "Security & Platform Architect",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-19",
    readingTimeMin: 7,
    featured: true,
    relatedToolSlugs: ["base64-encoder-decoder", "base64-image-converter", "sha-hash-generator", "url-encoder-decoder"],
    relatedArticleSlugs: [
      "how-url-encoding-works",
      "how-apis-work",
      "how-to-generate-secure-passwords",
    ],
    content: `## What Problem Does Base64 Solve?

Text-based protocols such as SMTP email, HTTP headers, JSON payloads, and URLs were historically designed to carry printable ASCII characters safely. When you try to embed raw binary bytes—like an image thumbnail, a cryptographic signature, or non-ASCII text—directly inside a text-only channel, control bytes or character-set conversions can corrupt the data.

**Base64** solves this by translating any sequence of raw 8-bit bytes into a restricted alphabet of **64 printable ASCII characters**: uppercase letters (\`A–Z\`), lowercase letters (\`a–z\`), digits (\`0–9\`), plus two symbols (\`+\` and \`/\`), with \`=\` used for padding at the end.

## How the Byte-to-Character Math Works

Every ASCII character in Base64 represents **6 bits** of data (because 2^6 = 64). Standard bytes contain **8 bits**. The least common multiple of 6 and 8 is **24 bits**, so Base64 groups input bytes in chunks of 3 bytes (24 bits) and splits each chunk into 4 Base64 characters (4 × 6 = 24 bits):

1. Take the ASCII text \`Man\`. Its 3 bytes are \`77\`, \`97\`, \`110\` (\`01001101 01100001 01101110\`).
2. Re-group those 24 bits into four 6-bit numbers: \`010011\` (19), \`010110\` (22), \`000101\` (5), \`101110\` (46).
3. Look up each index in the Base64 table: \`T\`, \`W\`, \`F\`, \`u\`. Result: \`TWFu\`.

If the input length is not divisible by 3, Base64 appends one or two \`=\` padding characters so decoders know the exact boundary. Because 3 bytes expand into 4 characters, Base64 output is always roughly **33% larger** than the original binary input.

## Standard Base64 vs. URL-Safe Base64

Standard Base64 includes \`+\`, \`/\`, and \`=\`, which have special meaning in URLs and query strings (\`+\` often decodes as a space, \`/\` separates path segments). **URL-safe Base64** (defined in RFC 4648 Section 5) swaps \`+\` for \`-\` and \`/\` for \`_\`, and commonly omits trailing \`=\` padding. This is the exact variant used inside **JSON Web Tokens (JWTs)**.

## Common Real-World Uses of Base64

- **HTTP Basic Authentication:** Clients encode \`username:password\` in Base64 after \`Authorization: Basic ...\`.
- **Data URIs:** Embedding tiny inline SVG or PNG icons directly inside CSS or HTML (\`data:image/png;base64,...\`).
- **Email Attachments (MIME):** Safely transporting PDFs and images across mail servers.
- **Cryptographic Tokens & Webhooks:** Encoding binary HMAC signatures or public keys as copyable strings.

## Crucial Warning: Base64 Is Encoding, Not Encryption

> Never use Base64 to hide passwords, API keys, or sensitive customer data. Anyone can reverse a Base64 string in milliseconds without a key.

Want to test UTF-8 text, emojis, or URL-safe Base64 tokens right now? Try the [DevToolBox Base64 Encoder & Decoder](/tools/base64-encoder-decoder), which handles multi-byte UTF-8 characters cleanly using \`TextEncoder\`.`,
  },
  {
    slug: "how-url-encoding-works",
    title: "How URL Encoding Works (Percent-Encoding in JavaScript Explained)",
    seoTitle: "Percent-Encoding in JavaScript: URL Encoding Guide",
    excerpt:
      "Learn how percent-encoding works per RFC 3986, when to use encodeURIComponent vs encodeURI vs URLSearchParams in JavaScript, and how to avoid double-encoding bugs.",
    seoDescription:
      "Master percent-encoding in JavaScript and URLs (RFC 3986). Compare encodeURIComponent vs encodeURI vs URLSearchParams with working examples and common bug fixes.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["Percent-Encode", "URL Encoding", "JavaScript", "HTTP", "RFC 3986"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-10-25",
    updatedAt: "2026-12-27",
    readingTimeMin: 8,
    featured: true,
    relatedToolSlugs: ["url-encoder-decoder", "text-to-slug", "html-entity-encoder-decoder", "base64-encoder-decoder"],
    relatedArticleSlugs: [
      "base64-encoding-explained",
      "understanding-http-status-codes",
      "what-is-rest-api",
      "how-apis-work",
    ],
    faqs: [
      {
        question: "What is the difference between encodeURI and encodeURIComponent in JavaScript?",
        answer:
          "encodeURIComponent() escapes structural URL delimiters such as ?, &, =, /, and : so it is safe for individual query parameter values or path segments. encodeURI() leaves those structural characters untouched and should only be used on a complete URL.",
      },
      {
        question: "Why do spaces sometimes appear as %20 and sometimes as + in URLs?",
        answer:
          "RFC 3986 percent-encoding encodes spaces as %20 everywhere (including URL paths). The application/x-www-form-urlencoded format used by HTML forms and URLSearchParams encodes spaces as + inside query strings.",
      },
      {
        question: "How do I avoid double percent-encoding (turning %20 into %2520)?",
        answer:
          "Always encode raw, unencoded values once at the boundary where you construct the URL—never pass an already-encoded URL string back into encodeURIComponent().",
      },
    ],
    content: `## Why Certain Characters Must Be Percent-Encoded in URLs

Look closely at a search URL in your browser address bar:

\`https://www.devtool.quest/tools?q=json%20formatter%20%26%20validator\`

Notice how spaces became \`%20\` and the ampersand \`&\` inside the query value became \`%26\`. That transformation is called **URL encoding** or **percent-encoding**, standardized in **RFC 3986**.

URLs reserve specific ASCII characters as structural delimiters:

| Character | Structural Role in a URL | Percent-Encoded Form |
| --- | --- | --- |
| \`?\` | Starts the query string | \`%3F\` |
| \`&\` | Separates key-value query pairs | \`%26\` |
| \`=\` | Separates a parameter name from its value | \`%3D\` |
| \`#\` | Starts a client-side fragment identifier | \`%23\` |
| \`/\` | Separates path segments | \`%2F\` |
| \` \` (space) | Invalid raw character in URIs | \`%20\` (or \`+\` in form queries) |

If a user searches for \`C++ & JavaScript\` and your code builds \`?q=C++ & JavaScript\` without encoding, the server interprets \`& JavaScript\` as a separate empty parameter and truncates the search term at the ampersand.

## How Percent-Encoding Converts UTF-8 Bytes

Percent-encoding converts each character into its **UTF-8 byte sequence** and writes every byte as \`%\` followed by two uppercase hexadecimal digits:

- Space (ASCII 32, hex \`0x20\`) → \`%20\`
- Ampersand \`&\` (ASCII 38, hex \`0x26\`) → \`%26\`
- Slash \`/\` (ASCII 47, hex \`0x2F\`) → \`%2F\`
- Euro sign \`€\` (3 UTF-8 bytes: \`E2 82 AC\`) → \`%E2%82%AC\`

Only **unreserved characters**—\`A–Z\`, \`a–z\`, \`0–9\`, hyphen \`-\`, underscore \`_\`, period \`.\`, and tilde \`~\`—never require percent-encoding.

## Percent-Encoding in JavaScript: \`encodeURI\` vs. \`encodeURIComponent\` vs. \`URLSearchParams\`

| JavaScript API | Escapes \`? & = /\`? | Encodes Space As | Best Use Case |
| --- | --- | --- | --- |
| \`encodeURIComponent(str)\` | Yes | \`%20\` | Single query value, path segment, or nested redirect URL |
| \`encodeURI(url)\` | No | \`%20\` | Escaping spaces/Unicode in a complete, already-structured URL |
| \`new URLSearchParams({ ... })\` | Yes | \`+\` | Building multi-parameter query strings cleanly without string concatenation |

### Incorrect vs. Corrected JavaScript Examples

\`\`\`javascript
const redirectUrl = "https://www.devtool.quest/tools?cat=text&sort=asc";

// INCORRECT: encodeURI leaves ? & = unencoded, breaking the outer query string
const brokenLink = "/login?next=" + encodeURI(redirectUrl);

// CORRECT: encodeURIComponent escapes ?, &, =, :, and /
const safeLink = "/login?next=" + encodeURIComponent(redirectUrl);

// BEST for multiple query parameters: URL + URLSearchParams
const apiUrl = new URL("https://api.example.com/v1/search");
apiUrl.searchParams.set("q", "C++ & JavaScript");
apiUrl.searchParams.set("page", "1");
console.log(apiUrl.toString());
// https://api.example.com/v1/search?q=C%2B%2B+%26+JavaScript&page=1
\`\`\`

### Strict RFC 3986 Percent-Encoding Helper in JavaScript

JavaScript's \`encodeURIComponent()\` leaves \`!\`, \`'\`, \`(\`, \`)\`, and \`*\` unencoded. Some OAuth 1.0a and AWS SigV4 signing algorithms require encoding those five characters as well:

\`\`\`javascript
export function fixedEncodeURIComponent(str) {
  return encodeURIComponent(str).replace(
    /[!'()*]/g,
    (c) => \`%\${c.charCodeAt(0).toString(16).toUpperCase()}\`
  );
}
\`\`\`

## Common Percent-Encoding Mistakes and Fixes

- **Double-encoding (\`%2520\`):** Encoding a string twice turns \`%20\` into \`%2520\`. Always decode or inspect suspicious strings with our [URL Encoder & Decoder](/tools/url-encoder-decoder) before debugging backend routes.
- **Unhandled \`URIError\` during decoding:** Calling \`decodeURIComponent("100%")\` throws \`URIError: URI malformed\` because \`%\` is not followed by two hex digits. Always wrap untrusted decode calls in \`try/catch\`.
- **Confusing percent-encoding with HTML escaping:** Percent-encoding is for URLs, not HTML markup. When rendering decoded query values inside HTML, escape \`<\`, \`>\`, and \`&\` with our [HTML Entity Encoder & Decoder](/tools/html-entity-encoder-decoder).

## Percent-Encoding vs. SEO Slugs

While percent-encoding keeps dynamic query parameters valid, human-facing blog and tool routes should use clean lowercase hyphenated slugs—generate them instantly with our [Text to Slug Converter](/tools/text-to-slug) and test full query strings with the [URL Encoder & Decoder](/tools/url-encoder-decoder).

## Authoritative References

- [RFC 3986 — Uniform Resource Identifier (URI): Generic Syntax](https://datatracker.ietf.org/doc/html/rfc3986)
- [MDN Web Docs — encodeURIComponent()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent)
- [MDN Web Docs — URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)`,
  },
  {
    slug: "how-to-validate-json-data",
    title: "How to Validate JSON Data: Syntax Rules, Line Diagnostics & Schemas",
    seoTitle: "How to Validate JSON: Syntax, Errors & Schema",
    excerpt:
      "Stop debugging cryptic JSON parse failures by understanding syntax validation vs. schema validation, common pitfalls, CLI checks, and local validation workflows.",
    seoDescription:
      "Learn how to validate JSON syntax and schemas with valid vs. invalid examples, common error fixes, JSON Schema rules, and Zod/CLI validation commands.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["JSON", "Validate JSON", "Validation", "JSON Schema", "APIs"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-19",
    readingTimeMin: 9,
    featured: true,
    relatedToolSlugs: [
      "json-validator",
      "json-schema-validator",
      "json-formatter",
      "json-to-csv",
      "csv-to-json",
    ],
    relatedArticleSlugs: [
      "what-is-json-and-how-does-it-work",
      "how-to-format-json-online",
      "what-is-rest-api",
      "understanding-http-status-codes",
    ],
    faqs: [
      {
        question: "What is the fastest way to validate JSON online without uploading sensitive data?",
        answer:
          "Use a client-side browser validator like the DevToolBox JSON Validator, which parses your JSON locally in browser memory using RFC 8259 rules and pinpoints exact line and column errors with zero server uploads.",
      },
      {
        question: "What is the difference between JSON syntax validation and JSON Schema validation?",
        answer:
          "Syntax validation verifies that a string is well-formed JSON (matching quotes, brackets, and commas) so JSON.parse() succeeds. JSON Schema validation checks the data contract—ensuring required keys exist, numbers stay in range, and strings match formats like email or UUID.",
      },
      {
        question: "Why does valid JavaScript object syntax often fail JSON validation?",
        answer:
          "JavaScript allows unquoted property keys, single-quoted strings, trailing commas, comments, and undefined values. Strict RFC 8259 JSON forbids all five of those constructs.",
      },
      {
        question: "Which HTTP status code should an API return when incoming JSON is invalid?",
        answer:
          "Return 400 Bad Request when the raw JSON body cannot be parsed at all, and 422 Unprocessable Entity (or 400 with field errors) when the JSON syntax is valid but fails schema or business rules.",
      },
    ],
    content: `## Syntax Validation vs. Schema Validation

When engineering teams talk about how to **validate JSON**, they usually mean one of two complementary layers. Treating both layers separately prevents both parser crashes and subtle data corruption:

| Validation Layer | What It Checks | Example Failure | HTTP Status | Browser Tool |
| --- | --- | --- | --- | --- |
| **JSON Syntax Validation** | Strict RFC 8259 grammar so \`JSON.parse()\` succeeds | Trailing comma, unquoted key, invalid escape | \`400 Bad Request\` | [JSON Validator](/tools/json-validator) |
| **JSON Schema Validation** | Application contract: required fields, types, ranges, formats | \`"seats": "five"\` instead of integer \`>= 1\` | \`422 Unprocessable Entity\` | [JSON Schema Validator](/tools/json-schema-validator) |

Syntax errors fail immediately at the parser boundary. Schema mismatches pass \`JSON.parse()\` silently and corrupt downstream databases or UI components if left unchecked.

## Common JSON Syntax Errors (Cheat Sheet)

Most JSON validation failures come from just six recurring syntax mistakes—especially when copying snippets from JavaScript code, logs, or chat tools:

| Parser Error Message | Root Cause | How to Fix |
| --- | --- | --- |
| \`Unexpected token '}'\` | Trailing comma after the final key or array item | Delete the comma before \`}\` or \`]\` |
| \`Expected ',' or '}'\` | Missing comma between two object properties | Add a comma at the end of the previous line |
| \`Expected property name\` | Unquoted key (\`{ id: 1 }\`) or single quotes (\`{'id': 1}\`) | Wrap every key and string in double quotes \`"\` |
| \`Bad escaped character\` | Unescaped Windows path \`C:\\Users\\dev\` | Escape backslashes as \`C:\\\\Users\\\\dev\` |
| \`Unexpected token '/'\` | \`//\` or \`/* */\` comments inside standard JSON | Remove comments or switch config format to JSONC |
| \`Unexpected non-whitespace\` | Two concatenated JSON objects or trailing garbage | Wrap multiple objects in an array \`[ {...}, {...} ]\` |

## Valid vs. Invalid JSON Examples Side by Side

### 1. Trailing Comma
\`\`\`json
// Invalid: trailing comma after 8080
{
  "service": "billing",
  "port": 8080,
}

// Valid
{
  "service": "billing",
  "port": 8080
}
\`\`\`

### 2. Missing Comma Between Properties
\`\`\`json
// Invalid: missing comma after "Ada"
{
  "name": "Ada"
  "role": "Engineer"
}

// Valid
{
  "name": "Ada",
  "role": "Engineer"
}
\`\`\`

### 3. Unquoted Keys or Single Quotes
\`\`\`json
// Invalid: JavaScript object literal, not strict JSON
{ env: 'production', debug: false }

// Valid: double-quoted keys and strings
{ "env": "production", "debug": false }
\`\`\`

### 4. Unescaped Backslashes or Control Characters
\`\`\`json
// Invalid: unescaped Windows backslash (\\U is not a valid JSON escape)
{ "path": "C:\\Users\\dev" }

// Valid: double backslashes inside strings
{ "path": "C:\\\\Users\\\\dev" }
\`\`\`

### 5. Non-Standard Numbers (\`NaN\`, \`Infinity\`, Leading Zeros)
\`\`\`json
// Invalid: leading zero and NaN are rejected by RFC 8259
{ "zip": 01234, "ratio": NaN }

// Valid: quote identifiers with leading zeros, use null for missing numbers
{ "zip": "01234", "ratio": null }
\`\`\`

## Diagnosing Line and Column Errors Quickly

Native parser errors like \`Unexpected token } in JSON at position 418\` are frustrating to trace inside minified webhook payloads because character offsets do not show which line broke. Pasting the payload into our [JSON Validator](/tools/json-validator) translates parser offsets into exact **line and column coordinates** while reporting root type, nested key count, maximum nesting depth, and UTF-8 byte size.

Once the syntax passes, you can pretty-print and sort keys alphabetically in the [JSON Formatter](/tools/json-formatter) or export arrays to spreadsheets with our [JSON to CSV Converter](/tools/json-to-csv).

## Validating JSON Against a JSON Schema

Even when JSON is syntactically valid, an API consumer might omit a required field or send a string where your database expects an integer. **JSON Schema** (Draft 2020-12 / Draft-07) lets you declare an explicit contract:

\`\`\`json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": ["id", "email", "plan", "seats"],
  "additionalProperties": false,
  "properties": {
    "id": { "type": "string", "format": "uuid" },
    "email": { "type": "string", "format": "email" },
    "plan": { "type": "string", "enum": ["free", "pro", "team"] },
    "seats": { "type": "integer", "minimum": 1, "maximum": 500 }
  }
}
\`\`\`

Test payloads interactively against schemas and inspect exact JSON Pointer paths (\`#/seats\`, \`#/email\`) in our [JSON Schema Validator](/tools/json-schema-validator).

## Validating JSON from the Command Line (CI/CD & Local Scripts)

You can also validate JSON files automatically in pre-commit hooks or CI pipelines:

\`\`\`bash
# 1. Validate with jq (exits non-zero on syntax errors)
jq empty config.json && echo "Valid JSON"

# 2. Validate with Node.js (zero extra dependencies)
node -e 'JSON.parse(require("fs").readFileSync("config.json", "utf8")); console.log("Valid JSON");'

# 3. Validate with Python's built-in json.tool
python3 -m json.tool config.json > /dev/null && echo "Valid JSON"
\`\`\`

## Validating API Payloads in Production TypeScript (Zod)

Never trust incoming request JSON or third-party webhook responses blindly. Parse safely and validate against a runtime schema before writing to a database, returning \`400\` or \`422\` errors as explained in our [HTTP Status Codes Guide](/blog/understanding-http-status-codes):

\`\`\`typescript
import { z } from "zod";

const CreateArticleSchema = z.object({
  title: z.string().min(5).max(160),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  published: z.boolean().default(true),
  tags: z.array(z.string().min(1)).max(10).default([]),
});

export function parseArticlePayload(rawText: string) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (err) {
    return { ok: false as const, status: 400, error: "Malformed JSON syntax" };
  }

  const result = CreateArticleSchema.safeParse(parsed);
  if (!result.success) {
    return {
      ok: false as const,
      status: 422,
      error: "Schema validation failed",
      issues: result.error.flatten().fieldErrors,
    };
  }

  return { ok: true as const, data: result.data };
}
\`\`\`

## Recommended Next Steps

- Run quick browser-side syntax checks with the [JSON Validator](/tools/json-validator) and contract checks with the [JSON Schema Validator](/tools/json-schema-validator).
- Pair strict JSON validation with clean HTTP methods and status codes in our [How to Use a REST API Guide](/blog/what-is-rest-api).
- Working with legacy XML sitemaps or SOAP feeds instead? Inspect them with the [XML Formatter & Validator](/tools/xml-formatter).`,
  },
];
