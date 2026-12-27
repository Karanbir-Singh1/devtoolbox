import { ToolCategory, ToolCategoryInfo, ToolDefinition, ToolGuideContent } from "@/types/tool";
import { TOOL_GUIDES } from "@/data/tool-guides";

export const TOOL_CATEGORIES: Record<ToolCategory, ToolCategoryInfo> = {
  developer: {
    id: "developer",
    name: "Developer Tools",
    slug: "developer",
    href: "/tools/developer",
    description:
      "Format, validate, encode, decode, and minify JSON, HTML, CSS, JavaScript, Base64, URLs, and UUIDs directly in your browser.",
    longDescription:
      "Clean, client-side engineering utilities designed to speed up debugging, payload inspection, asset optimization, and everyday software development without sending data to external servers.",
  },
  text: {
    id: "text",
    name: "Text Utilities",
    slug: "text",
    href: "/tools/text",
    description:
      "Count words and characters, convert text casing, generate URL slugs, preview Markdown, deduplicate lines, and sort lists.",
    longDescription:
      "Reliable writing, editing, and content-formatting utilities built for developers, technical writers, marketers, and students working with structured or plain text.",
  },
  productivity: {
    id: "productivity",
    name: "Productivity Tools",
    slug: "productivity",
    href: "/tools/productivity",
    description:
      "Generate QR codes and strong passwords, calculate percentages, ages, and date differences, and convert everyday units.",
    longDescription:
      "Fast, distraction-free utilities for daily calculations, security hygiene, QR code creation, and accurate unit conversions.",
  },
};

export const TOOLS: ToolDefinition[] = [
  // =========================================================================
  // DEVELOPER TOOLS (8)
  // =========================================================================
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    seoTitle: "JSON Formatter Online — Beautify, Sort & Minify",
    shortDescription: "Beautify, indent, sort keys, or minify JSON payloads with syntax checking.",
    description:
      "Format raw or minified JSON into clean, human-readable indentation (2 spaces, 4 spaces, or tabs) or compress it back into a compact single-line string.",
    seoDescription:
      "Format and beautify JSON online free with 2-space, 4-space, or tab indentation, alphabetical key sorting, and one-click minification—100% locally in your browser.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Braces",
    keywords: ["json", "format", "beautify", "pretty print", "indent", "minify"],
    popular: true,
    supportsDownload: true,
    exampleInput: '{"name":"DevToolBox","version":2,"features":["JSON","Base64","QR Code"],"openSource":false,"meta":{"updated":"2026-12-01"}}',
    instructions: [
      "Paste raw, compact, or unformatted JSON into the input editor, or click Load Example.",
      "Choose your preferred indentation style (2 spaces, 4 spaces, or tab) and optionally enable Alphabetical Key Sorting.",
      "Click Format JSON to beautify, or Minify JSON to strip whitespace.",
      "Use Copy Output or Download .json to save the formatted result.",
    ],
    explanation: [
      "JavaScript Object Notation (JSON) is the standard data interchange format for REST APIs, configuration files, and browser storage. In production, APIs typically transmit minified JSON to save bandwidth, which is difficult for humans to inspect.",
      "The DevToolBox JSON Formatter parses your payload strictly using the browser's built-in JSON parser, reports exact syntax errors if the payload is malformed, and outputs cleanly indented JSON without uploading any text to a remote server.",
    ],
    faqs: [
      {
        question: "Does the JSON Formatter send my API payloads to a server?",
        answer: "No. All parsing, formatting, sorting, and downloading happen entirely inside your browser's memory.",
      },
      {
        question: "Why does trailing comma JSON fail to format?",
        answer: "The official JSON specification (RFC 8259) does not allow trailing commas after the last property or array item, nor single-quoted keys. Removing trailing commas fixes the syntax.",
      },
      {
        question: "When should I sort JSON keys alphabetically?",
        answer: "Sorting keys makes it much easier to diff two large JSON responses or configuration files side by side.",
      },
    ],
    relatedToolSlugs: ["json-validator", "base64-encoder-decoder", "url-encoder-decoder"],
    relatedArticleSlugs: ["what-is-json-and-how-does-it-work", "how-to-format-json-online", "how-to-validate-json-data"],
  },
  {
    slug: "json-validator",
    name: "JSON Validator",
    seoTitle: "Free Online JSON Validator & Error Checker",
    shortDescription: "Validate JSON syntax with line and column error diagnostics plus structure summary.",
    description:
      "Check whether a JSON document conforms to RFC 8259 syntax rules, inspect line and column error locations, and view key, depth, and byte statistics.",
    seoDescription:
      "Validate JSON online free against RFC 8259 syntax rules with exact line and column error diagnostics. Catch trailing commas, missing quotes, and invalid escapes locally.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "CheckCircle2",
    keywords: ["json", "validator", "validate json", "json validated", "lint", "syntax", "check", "error"],
    popular: true,
    supportsDownload: false,
    exampleInput: '{\n  "service": "api-gateway",\n  "status": "healthy",\n  "endpoints": ["/v1/users", "/v1/tools"],\n  "latencyMs": 24\n}',
    instructions: [
      "Paste the JSON snippet or configuration file you want to verify.",
      "Click Validate JSON to run a strict syntax and structural inspection.",
      "Review the status banner: valid payloads show nesting depth, key counts, and byte size; invalid payloads pinpoint the exact line and column.",
    ],
    explanation: [
      "Even a missing quote or stray comma in a JSON configuration file can break a deployment pipeline or cause an API request to return HTTP 400 Bad Request.",
      "This validator verifies strict JSON syntax rules, translates parser error offsets into human-friendly line and column numbers, and summarizes object structure so you can catch mistakes before committing code.",
    ],
    faqs: [
      {
        question: "What is the difference between a JSON Validator and a JSON Formatter?",
        answer: "A validator focuses on verifying syntax compliance and pinpointing errors with structural metrics, whereas a formatter rewrites whitespace and indentation.",
      },
      {
        question: "Are comments allowed in valid JSON?",
        answer: "Standard JSON does not allow // or /* */ comments. Formats like JSONC or JSON5 allow comments, but standard JSON parsers will reject them.",
      },
      {
        question: "Why does JSON validation fail on single quotes or trailing commas?",
        answer: "Strict RFC 8259 JSON requires double quotes around all keys and strings and forbids commas after the last property or array item. Removing trailing commas and switching to double quotes fixes most parse errors.",
      },
      {
        question: "How do I validate required fields and data types in JSON?",
        answer: "Use syntax validation first to ensure the document parses cleanly, then use our JSON Schema Validator to enforce required keys, types, regex patterns, and numeric ranges.",
      },
    ],
    relatedToolSlugs: ["json-formatter", "json-schema-validator", "json-to-csv"],
    relatedArticleSlugs: ["how-to-validate-json-data", "what-is-json-and-how-does-it-work", "what-is-rest-api", "understanding-http-status-codes"],
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder & Decoder",
    seoTitle: "Base64 Encoder & Decoder — Free UTF-8 Tool",
    shortDescription: "Encode text to Base64 or decode Base64 strings safely with full UTF-8 support.",
    description:
      "Convert plain UTF-8 text into standard or URL-safe Base64 strings and decode Base64 payloads back into readable text right in your browser.",
    seoDescription:
      "Encode and decode Base64 online free with full UTF-8 Unicode support and URL-safe Base64url mode. Convert strings and tokens locally with zero server uploads.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Binary",
    keywords: ["base64", "base64 encoder", "base64 decoder", "encode", "decode", "utf8", "urlsafe", "token"],
    popular: true,
    supportsDownload: true,
    exampleInput: "DevToolBox supports UTF-8 characters like café, €100, and 🚀!",
    instructions: [
      "Select Encode to Base64 or Decode from Base64.",
      "Optionally toggle URL-Safe Base64 (replaces + with - and / with _).",
      "Enter your text or Base64 string and view the converted output.",
      "Copy the result or download it as a text file.",
    ],
    explanation: [
      "Base64 represents arbitrary binary bytes using 64 printable ASCII characters. It is commonly used in HTTP Basic Authentication headers, email attachments (MIME), data URIs, and JWT segments.",
      "Older browser snippets using window.btoa() fail on non-ASCII Unicode characters. DevToolBox uses TextEncoder and TextDecoder so emojis, accented characters, and international scripts encode and decode accurately.",
    ],
    faqs: [
      {
        question: "Is Base64 a form of encryption?",
        answer: "No. Base64 is a reversible encoding format, not encryption. Anyone can decode Base64 back to the original data, so never use it to hide secrets.",
      },
      {
        question: "What is URL-safe Base64?",
        answer: "URL-safe Base64 replaces + and / with - and _ and optionally omits = padding so the string can travel safely inside URLs and filenames.",
      },
    ],
    relatedToolSlugs: ["base64-image-converter", "url-encoder-decoder", "sha-hash-generator"],
    relatedArticleSlugs: ["base64-encoding-explained", "how-url-encoding-works", "what-is-rest-api"],
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder & Decoder",
    seoTitle: "URL Encoder & Decoder – Percent-Encode Online",
    shortDescription: "Percent-encode query parameters or decode complex URLs with query inspection.",
    description:
      "Safely encode or decode URLs and query string components using standard RFC 3986 percent-encoding, with automatic query parameter breakdown.",
    seoDescription:
      "Percent-encode and decode URLs and query strings online using RFC 3986 rules. Compare JavaScript encodeURIComponent vs encodeURI with live parameter parsing.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Link2",
    keywords: ["url", "percent encoding", "url encoding", "encode", "decode", "query string", "uri"],
    supportsDownload: false,
    exampleInput: "https://example.com/search?q=json formatter & tools&lang=en-US&tag=web dev",
    instructions: [
      "Choose Encode or Decode mode.",
      "Select Component mode (encodeURIComponent, ideal for query values) or Full URL mode (encodeURI, preserves protocol and slashes).",
      "Paste a URL or parameter value and inspect both the output and parsed query parameters.",
    ],
    explanation: [
      "URLs may only contain a specific set of ASCII characters. Characters like spaces, &, =, ?, and non-ASCII Unicode symbols must be percent-encoded so servers interpret query parameters accurately.",
      "Choosing between encodeURI and encodeURIComponent matters: encodeURIComponent escapes structural delimiters like ? and & inside parameter values, while encodeURI leaves the URL structure intact.",
    ],
    faqs: [
      {
        question: "When should I use Component mode vs Full URL mode?",
        answer: "Use Component mode when encoding a single query parameter value or redirect URL. Use Full URL mode when you have an entire link whose protocol and path slashes should stay unencoded.",
      },
      {
        question: "Why does decoding fail on some strings?",
        answer: "If a string contains a % sign not followed by two valid hexadecimal digits (0-9, A-F), JavaScript's decodeURIComponent throws a URIError.",
      },
    ],
    relatedToolSlugs: ["base64-encoder-decoder", "text-to-slug", "json-formatter"],
    relatedArticleSlugs: ["how-url-encoding-works", "understanding-http-status-codes", "how-apis-work"],
  },
  {
    slug: "html-formatter",
    name: "HTML Formatter",
    seoTitle: "Free HTML Formatter & Beautifier Online",
    shortDescription: "Pretty-print messy HTML markup with clean indentation or minify it for production.",
    description:
      "Cleanly indent nested HTML tags, preserve void elements, or compress HTML markup into a compact string directly in your browser.",
    seoDescription:
      "Free online HTML formatter and beautifier with 2- or 4-space indentation, HTML5 void-element support, and one-click HTML minification locally in your browser.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Code2",
    keywords: ["html", "formatter", "beautify", "indent", "markup", "minify"],
    supportsDownload: true,
    exampleInput: '<section class="card"><h2>DevToolBox</h2><p>Fast <strong>browser-side</strong> utilities.<br>No tracking.</p><ul><li>JSON</li><li>HTML</li></ul></section>',
    instructions: [
      "Paste raw or single-line HTML markup into the input area.",
      "Choose indentation width (2 or 4 spaces) or switch to Minify HTML.",
      "Click Format HTML to generate clean hierarchical markup.",
      "Copy or download the formatted .html file.",
    ],
    explanation: [
      "Hand-edited templates, email markup, and scraped HTML fragments frequently arrive minified or inconsistently indented, making nested tags hard to trace.",
      "This HTML formatter parses tags locally, understands self-closing void tags such as <br>, <img>, <meta>, and <input>, and indents child nodes consistently.",
    ],
    faqs: [
      {
        question: "Does HTML formatting alter inline JavaScript or CSS?",
        answer: "The formatter preserves tag contents carefully, though we recommend testing complex inline script blocks separately with our JavaScript or CSS tools.",
      },
      {
        question: "Are void HTML tags handled properly?",
        answer: "Yes. Standard HTML5 void elements like <meta>, <link>, <img>, <br>, <hr>, and <input> do not increase indentation depth.",
      },
    ],
    relatedToolSlugs: ["css-minifier", "javascript-minifier", "xml-formatter", "markdown-previewer"],
    relatedArticleSlugs: ["html-vs-css-vs-javascript", "introduction-to-web-development", "how-to-improve-website-performance"],
  },
  {
    slug: "css-minifier",
    name: "CSS Minifier & Beautifier",
    seoTitle: "CSS Minifier – Compress CSS Online for Free",
    shortDescription: "Compress stylesheets or beautify minified CSS with calc() protection and byte stats.",
    description:
      "Minify CSS by removing comments and redundant whitespace while preserving strings and calc() operators, or beautify compact stylesheets with 2- or 4-space indentation.",
    seoDescription:
      "Compress and minify CSS online for free with instant byte-size savings. Strip comments and whitespace while preserving calc() and CSS variables, or beautify CSS.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "FileCode2",
    keywords: ["css", "css minify", "minify css", "css minifier", "css minification test", "beautify", "compress", "stylesheet"],
    supportsDownload: true,
    exampleInput: "/* Primary card style */\n.card {\n  background-color: #ffffff;\n  width: calc(100% - 24px);\n  border: 1px solid #e2e8f0;\n  padding: 16px 24px;\n}\n\n.card:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n}",
    instructions: [
      "Paste your CSS rules or minified bundle into the Source CSS editor.",
      "Choose Minify CSS to strip comments and whitespace, or Beautify CSS (with 2 or 4 spaces) to expand compact rules.",
      "Inspect the original vs. output byte count and percentage saved.",
      "Copy the result or download it as a .min.css or .css file.",
    ],
    explanation: [
      "CSS files are render-blocking resources: browsers must download and parse stylesheets before painting styled content. Smaller stylesheets improve First Contentful Paint (FCP) and overall page speed.",
      "Conversely, inspecting minified third-party bundles requires clean line breaks and indentation. Our dual-mode CSS engine handles both minification and beautification locally while protecting string literals and calc() math spacing.",
    ],
    faqs: [
      {
        question: "Does CSS minification break calc() or media queries?",
        answer: "No. Our minifier preserves spaces around math operators inside calc(...) as well as quoted string literals.",
      },
      {
        question: "Can I format minified CSS back to readable lines?",
        answer: "Yes. Click Beautify CSS and pick 2-space or 4-space indentation to expand single-line CSS cleanly.",
      },
      {
        question: "How much file size does CSS minification typically save?",
        answer: "Minifying hand-written CSS typically reduces raw file size by 15% to 35% by stripping comments, indentation, and redundant semicolons, which speeds up render-blocking stylesheet downloads.",
      },
      {
        question: "Should I minify CSS if my server already uses Gzip or Brotli?",
        answer: "Yes. Minification and HTTP compression work together: removing comments and whitespace before Brotli or Gzip compression produces the smallest possible transfer payload and faster browser parsing.",
      },
    ],
    relatedToolSlugs: ["javascript-minifier", "html-formatter", "json-formatter"],
    relatedArticleSlugs: ["how-to-improve-website-performance", "html-vs-css-vs-javascript", "frontend-vs-backend-development"],
  },
  {
    slug: "javascript-minifier",
    name: "JavaScript Minifier",
    seoTitle: "Minify JavaScript Online — Free JS Compressor",
    shortDescription: "Strip JS comments and extra whitespace safely while preserving strings and regexes.",
    description:
      "Compress JavaScript snippets for faster delivery by removing single-line and block comments plus unnecessary whitespace without corrupting string literals or template strings.",
    seoDescription:
      "Minify JavaScript online free without breaking URLs, template literals, or regexes. Strip JS comments and extra whitespace locally with instant byte savings.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "FileCode",
    keywords: ["javascript", "js", "minify", "compress", "optimize"],
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput: "// Compute discount price\nfunction calculateTotal(price, taxRate) {\n  /* Validate inputs */\n  if (price < 0) {\n    return 0;\n  }\n  const total = price * (1 + taxRate);\n  return Number(total.toFixed(2));\n}",
    instructions: [
      "Paste your JavaScript code into the input panel.",
      "Click Minify JavaScript to strip comments and redundant whitespace.",
      "Review byte savings and copy or download the .min.js file.",
    ],
    explanation: [
      "Removing comments and unnecessary whitespace shrinks JavaScript payload size, reducing download and parse overhead on slower mobile networks.",
      "Naive regex-based minifiers often corrupt URLs inside strings (such as 'https://...') because of '//'. DevToolBox uses a character-aware scanner that respects single quotes, double quotes, template literals, and regular expression literals.",
    ],
    faqs: [
      {
        question: "Does this tool obfuscate or rename variables?",
        answer: "No. It performs safe whitespace and comment minification without mangling variable names, keeping stack traces readable for quick snippets.",
      },
      {
        question: "Should I still use a bundler like webpack, Vite, or Next.js for full apps?",
        answer: "Yes. Full applications benefit from AST-based bundlers and tree-shaking; this tool is ideal for quick standalone scripts, bookmarklets, and inline embeds.",
      },
    ],
    relatedToolSlugs: ["css-minifier", "html-formatter", "json-validator"],
    relatedArticleSlugs: ["javascript-fundamentals", "how-to-improve-website-performance", "common-programming-mistakes"],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    seoTitle: "UUID v4 Generator Online — Bulk RFC 4122 IDs",
    shortDescription: "Generate cryptographically secure UUID v4 identifiers in bulk with format options.",
    description:
      "Create 1 to 100 RFC 4122 Version 4 UUIDs using Web Crypto randomness, with toggles for uppercase, hyphens, and URN prefix formatting.",
    seoDescription:
      "Generate 1 to 100 cryptographically secure UUID v4 identifiers online free using Web Crypto. Toggle uppercase, hyphens, or URN format and download as .txt.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Fingerprint",
    keywords: ["uuid", "guid", "v4", "random", "identifier", "crypto"],
    popular: true,
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput: "Generate 5 UUID v4 identifiers",
    instructions: [
      "Choose how many UUIDs to generate (between 1 and 100).",
      "Toggle Uppercase, Include Hyphens, or URN Prefix (urn:uuid:) as needed.",
      "Click Generate UUIDs to produce fresh identifiers using window.crypto.",
      "Copy the full list or download it as a .txt file.",
    ],
    explanation: [
      "Universally Unique Identifiers (UUIDs) allow distributed systems, databases, and client apps to generate globally unique primary keys without coordinating with a central auto-increment sequence.",
      "Version 4 UUIDs contain 122 bits of cryptographically strong randomness, making accidental collisions astronomically improbable in practical workloads.",
    ],
    faqs: [
      {
        question: "How secure are the generated UUIDs?",
        answer: "They are generated using the browser's Web Crypto API (crypto.randomUUID / crypto.getRandomValues), not Math.random().",
      },
      {
        question: "Are UUID and GUID the same?",
        answer: "For practical purposes, yes. GUID is Microsoft's term for the same 128-bit identifier standard defined in RFC 4122.",
      },
    ],
    relatedToolSlugs: ["password-generator", "base64-encoder-decoder", "json-formatter"],
    relatedArticleSlugs: ["introduction-to-sql", "useful-developer-tools-for-beginners", "how-apis-work"],
  },

  // =========================================================================
  // TEXT TOOLS (8)
  // =========================================================================
  {
    slug: "word-counter",
    name: "Word Counter",
    seoTitle: "Word Counter Online — Words, Chars & Read Time",
    shortDescription: "Count words, characters, sentences, paragraphs, reading time, and keyword density.",
    description:
      "Analyze articles, essays, documentation, and social posts in real time for word count, sentence count, estimated reading and speaking time, and top repeated words.",
    seoDescription:
      "Count words, characters, sentences, paragraphs, and reading time online free. Instant text metrics and top keyword density locally in your browser.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "FileText",
    keywords: ["word counter", "word count", "reading time", "sentences", "writing"],
    popular: true,
    supportsDownload: false,
    exampleInput: "Writing clear technical documentation helps developers adopt APIs faster. Good examples, concise headings, and accurate error messages turn confusing workflows into effortless experiences.",
    instructions: [
      "Type or paste your text into the editor.",
      "All metrics—words, characters, sentences, paragraphs, reading time, and top terms—update automatically.",
      "Use Copy Text or Reset when starting a new draft.",
    ],
    explanation: [
      "Whether you are drafting a 1,500-word technical tutorial, tightening an abstract to fit a conference limit, or checking reading duration for a blog post, accurate text metrics keep your writing focused.",
      "DevToolBox calculates reading speed at an average 225 words per minute and speaking pace at 130 words per minute, and surfaces your most frequent non-stop words to help spot unintended repetition.",
    ],
    faqs: [
      {
        question: "Is my draft saved or uploaded anywhere?",
        answer: "No. Everything is computed in memory inside your browser tab and disappears when you reset or close the page.",
      },
      {
        question: "How are words counted?",
        answer: "Words are segmented by whitespace boundaries after trimming leading and trailing spaces, matching standard word processors.",
      },
    ],
    relatedToolSlugs: ["character-counter", "case-converter", "markdown-previewer"],
    relatedArticleSlugs: ["programming-productivity-tips", "useful-developer-tools-for-beginners", "introduction-to-web-development"],
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    seoTitle: "Character Counter — Chars, UTF-8 Bytes & Limits",
    shortDescription: "Track exact character counts, UTF-8 byte length, and SEO/social character limits.",
    description:
      "Count characters with and without spaces, inspect UTF-8 byte sizes, and check progress against common SEO meta title, meta description, and social post limits.",
    seoDescription:
      "Count characters with and without spaces plus UTF-8 bytes online free. Check SEO title (60), meta description (160), and social post limits instantly.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "Hash",
    keywords: ["character counter", "char count", "meta title", "meta description", "bytes"],
    supportsDownload: false,
    exampleInput: "Free online JSON Formatter, Base64 Encoder, Word Counter, and 20+ developer utilities that run privately in your browser.",
    instructions: [
      "Enter or paste your headline, meta description, or snippet into the box.",
      "Check total characters, characters excluding spaces, UTF-8 bytes, words, and lines.",
      "Review the visual limit bars for SEO Title (60 chars), Meta Description (160 chars), and Post (280 chars).",
    ],
    explanation: [
      "Search engines, social networks, SMS gateways, and database VARCHAR columns enforce strict character or byte limits. Exceeding a 60-character title tag or 160-character meta description can cause truncation in search results.",
      "This utility tracks both character length and UTF-8 byte length—helpful when working with emojis or international scripts where one visible character may occupy 2 to 4 bytes.",
    ],
    faqs: [
      {
        question: "Why can UTF-8 byte count be higher than character count?",
        answer: "Standard ASCII letters use 1 byte in UTF-8, while accented characters, CJK characters, and emojis use 2 to 4 bytes.",
      },
      {
        question: "Do spaces count toward character limits?",
        answer: "Yes, spaces and punctuation count toward SEO meta tags, URLs, and social post limits. Both totals are displayed for convenience.",
      },
    ],
    relatedToolSlugs: ["word-counter", "text-to-slug", "case-converter"],
    relatedArticleSlugs: ["how-to-improve-website-performance", "useful-developer-tools-for-beginners", "html-vs-css-vs-javascript"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    seoTitle: "Case Converter Online — Title, camel & snake_case",
    shortDescription: "Convert text between UPPER, lower, Title, camelCase, snake_case, and kebab-case.",
    description:
      "Transform variable names, headings, and paragraphs across 9 popular text and programming naming conventions with one click.",
    seoDescription:
      "Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case online free in one click.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "CaseSensitive",
    keywords: ["case converter", "uppercase", "lowercase", "camelcase", "snake_case", "title case"],
    popular: true,
    supportsDownload: true,
    exampleInput: "convert API response_keys and Page Titles cleanly",
    instructions: [
      "Paste or type text into the input box.",
      "Click any target style button: UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, or CONSTANT_CASE.",
      "Copy the converted output or download it as a .txt file.",
    ],
    explanation: [
      "Developers constantly switch between naming conventions across languages: camelCase in JavaScript, snake_case in Python and SQL, PascalCase for React components, and kebab-case for CSS classes and URLs.",
      "Writers and editors also frequently need to fix accidentally caps-locked paragraphs or standardize article headings into Title Case or Sentence case.",
    ],
    faqs: [
      {
        question: "Does Title Case keep small words lowercase?",
        answer: "Yes, minor words such as 'and', 'or', 'of', 'in', 'the', and 'to' remain lowercase unless they are the first or last word.",
      },
      {
        question: "Can I convert camelCase back to snake_case?",
        answer: "Yes. The converter splits camelCase and PascalCase word boundaries automatically before reformatting.",
      },
    ],
    relatedToolSlugs: ["text-to-slug", "word-counter", "duplicate-line-remover"],
    relatedArticleSlugs: ["javascript-fundamentals", "common-programming-mistakes", "introduction-to-sql"],
  },
  {
    slug: "text-to-slug",
    name: "Text to Slug Converter",
    seoTitle: "Text to Slug Converter — SEO URL Slug Generator",
    shortDescription: "Create clean, SEO-friendly URL slugs from titles and Unicode strings.",
    description:
      "Turn article headlines, product names, and accented phrases into clean, lowercase, URL-safe slugs with customizable separators.",
    seoDescription:
      "Generate clean, SEO-friendly URL slugs from titles and Unicode text online free. Normalize accents, strip stop words, and pick hyphen or underscore separators.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "Route",
    keywords: ["slug", "url slug", "permalink", "seo url", "kebab case"],
    supportsDownload: false,
    exampleInput: "10 Essential Developer Tools & Tips for Fast Web Apps (2026 Edition)!",
    instructions: [
      "Enter an article title or phrase into the input field.",
      "Choose separator (- or _), optionally remove common English stop words, or set a maximum length.",
      "Copy the generated URL slug directly for your CMS or route.",
    ],
    explanation: [
      "Clean, descriptive URL slugs improve both user readability and search engine comprehension compared to opaque IDs like /post?id=4829.",
      "This converter normalizes accented Unicode characters (converting 'café' to 'cafe'), strips punctuation, collapses duplicate separators, and optionally trims short filler words.",
    ],
    faqs: [
      {
        question: "Should I use hyphens or underscores in URL slugs?",
        answer: "Hyphens (-) are strongly recommended for web URLs because search engines treat hyphens as word separators.",
      },
      {
        question: "How are accented characters handled?",
        answer: "Unicode NFKD normalization separates base letters from diacritic marks so characters like é, ü, and ñ convert cleanly to ASCII.",
      },
    ],
    relatedToolSlugs: ["url-encoder-decoder", "case-converter", "character-counter"],
    relatedArticleSlugs: ["how-url-encoding-works", "introduction-to-web-development", "how-to-improve-website-performance"],
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    seoTitle: "Lorem Ipsum Generator — Paragraphs, Words & HTML",
    shortDescription: "Generate clean placeholder paragraphs, sentences, or words for UI mockups.",
    description:
      "Create customizable placeholder copy in paragraphs, sentences, or words, with optional HTML <p> tags for wireframes and layout testing.",
    seoDescription:
      "Generate Lorem Ipsum placeholder paragraphs, sentences, or words online free with optional HTML <p> tag wrapping for UI wireframes and typography layouts.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "AlignLeft",
    keywords: ["lorem ipsum", "placeholder text", "dummy text", "mockup", "wireframe"],
    supportsDownload: true,
    exampleInput: "3 paragraphs",
    instructions: [
      "Select Paragraphs, Sentences, or Words and enter the desired quantity.",
      "Toggle 'Start with Lorem ipsum dolor sit amet' or 'Wrap in HTML <p> tags'.",
      "Copy the generated placeholder text or download it.",
    ],
    explanation: [
      "Designers and frontend developers use Lorem Ipsum to evaluate typography, line spacing, card heights, and responsive grids before final editorial copy is ready.",
      "Because Latin-derived placeholder text approximates natural English word-length distribution without distracting reviewers with readable sentences, it remains a practical wireframing tool.",
    ],
    faqs: [
      {
        question: "Why wrap paragraphs in <p> tags?",
        answer: "If you are pasting placeholder content directly into an HTML template or CMS rich-text source view, pre-wrapped <p> tags save manual editing.",
      },
      {
        question: "Should Lorem Ipsum ever be published on a live site?",
        answer: "Never. Always replace placeholder copy with genuine, useful content before publishing or submitting your site for search indexing or AdSense review.",
      },
    ],
    relatedToolSlugs: ["word-counter", "html-formatter", "markdown-previewer"],
    relatedArticleSlugs: ["html-vs-css-vs-javascript", "introduction-to-web-development", "useful-developer-tools-for-beginners"],
  },
  {
    slug: "markdown-previewer",
    name: "Markdown Previewer",
    seoTitle: "Markdown Previewer — Live Editor & HTML Export",
    shortDescription: "Write Markdown and preview rendered HTML live with safe sanitization and export.",
    description:
      "Edit Markdown headings, lists, code blocks, links, blockquotes, and tables alongside a real-time styled preview and HTML export.",
    seoDescription:
      "Write Markdown and view a live sanitized HTML preview online free. Supports tables, fenced code blocks, and one-click .md or .html download in your browser.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "FileEdit",
    keywords: ["markdown", "preview", "md", "html export", "readme"],
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput: "# DevToolBox README\n\nWrite **clean** documentation with `inline code` and links.\n\n## Features\n\n- Zero server uploads\n- Instant live preview\n- Safe HTML export\n\n> Tip: Great for GitHub READMEs and technical blogs.\n\n```js\nconst ready = true;\nconsole.log({ ready });\n```",
    instructions: [
      "Type or paste Markdown syntax in the left editor.",
      "Inspect the live formatted preview on the right, or switch to Raw HTML output.",
      "Copy the rendered HTML or download either the .md or .html file.",
    ],
    explanation: [
      "Markdown is the standard plain-text formatting language for GitHub READMEs, technical documentation, static site generators, and developer notes.",
      "DevToolBox converts headings, emphasis, fenced code blocks, blockquotes, lists, tables, and safe links directly in the browser while escaping raw HTML tags to prevent script injection.",
    ],
    faqs: [
      {
        question: "Is raw HTML inside Markdown escaped?",
        answer: "Yes. To protect against cross-site scripting (XSS) when previewing untrusted Markdown, raw HTML tags are escaped before formatting.",
      },
      {
        question: "Can I export the rendered HTML?",
        answer: "Yes, toggle the Raw HTML view to copy the HTML snippet or click Download .html.",
      },
    ],
    relatedToolSlugs: ["html-formatter", "word-counter", "case-converter"],
    relatedArticleSlugs: ["introduction-to-git-and-github", "useful-developer-tools-for-beginners", "programming-productivity-tips"],
  },
  {
    slug: "duplicate-line-remover",
    name: "Text Duplicate Line Remover",
    seoTitle: "Remove Duplicate Lines Online — Free Text Tool",
    shortDescription: "Remove duplicate lines from lists, logs, or CSVs while keeping original order.",
    description:
      "Deduplicate multi-line text lists, emails, IDs, or log entries with options for case sensitivity, whitespace trimming, and blank-line removal.",
    seoDescription:
      "Remove duplicate lines from lists, logs, and CSV columns online free while preserving original order. Supports case-insensitive matching and whitespace trimming.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "ListFilter",
    keywords: ["duplicate", "deduplicate", "unique lines", "remove duplicates", "list"],
    supportsDownload: true,
    exampleInput: "react\nnextjs\ntypescript\nReact\nprisma\ntypescript\ntailwind\n\nprisma",
    instructions: [
      "Paste your multi-line list into the input box.",
      "Configure options: Ignore Case, Trim Leading/Trailing Spaces, and Remove Empty Lines.",
      "Click Remove Duplicates to see the cleaned list along with removed line counts.",
    ],
    explanation: [
      "Log exports, keyword spreadsheets, and configuration lists often accumulate duplicate entries. Manually scanning hundreds of lines is slow and error-prone.",
      "This utility preserves the first occurrence order of every unique line and reports exactly how many duplicate lines were stripped.",
    ],
    faqs: [
      {
        question: "Does it preserve the original line order?",
        answer: "Yes. The first occurrence of each line remains in its original position unless you also run it through the Text Sorter.",
      },
      {
        question: "Why did two identical-looking lines stay separate?",
        answer: "One line probably had trailing spaces or different letter casing. Enable 'Trim whitespace' and 'Case-insensitive' to treat them as duplicates.",
      },
    ],
    relatedToolSlugs: ["text-sorter", "case-converter", "word-counter"],
    relatedArticleSlugs: ["programming-productivity-tips", "introduction-to-sql", "useful-developer-tools-for-beginners"],
  },
  {
    slug: "text-sorter",
    name: "Text Sorter",
    seoTitle: "Text Sorter Online — Alphabetical & Numeric Sort",
    shortDescription: "Sort lines alphabetically, numerically, by character length, reverse, or random.",
    description:
      "Organize multi-line lists using A–Z, Z–A, numeric, length-based, reversed, or shuffled ordering, with optional deduplication and case-insensitive sorting.",
    seoDescription:
      "Sort text lines online free alphabetically (A–Z / Z–A), numerically, by line length, reversed, or shuffled—with optional deduplication and blank-line removal.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "ArrowUpDown",
    keywords: ["sort text", "alphabetize", "numeric sort", "sort lines", "reverse"],
    supportsDownload: true,
    exampleInput: "Zebra\napple\n100\n20\nBanana\n3\ncherry",
    instructions: [
      "Paste one item per line into the input panel.",
      "Select a sort mode: Alphabetical (A–Z / Z–A), Numeric, Line Length, Reverse, or Shuffle.",
      "Optionally toggle Case-Insensitive or Remove Duplicates, then copy or download the sorted list.",
    ],
    explanation: [
      "Standard alphabetical sorting treats '100' as smaller than '20' because character '1' precedes '2'. Having dedicated numeric and length sorters avoids common spreadsheet surprises.",
      "Use natural-feeling case-insensitive alphabetical mode for glossaries and imports, or numeric mode for IDs, ports, and metrics.",
    ],
    faqs: [
      {
        question: "How does Numeric Sort handle non-numeric lines?",
        answer: "Numeric lines are ordered by their parsed floating-point value first, and any non-numeric lines are sorted alphabetically afterward.",
      },
      {
        question: "Can I remove blank lines while sorting?",
        answer: "Yes, check 'Ignore empty lines' to strip blank rows from the sorted result.",
      },
    ],
    relatedToolSlugs: ["duplicate-line-remover", "case-converter", "word-counter"],
    relatedArticleSlugs: ["programming-productivity-tips", "javascript-fundamentals", "useful-developer-tools-for-beginners"],
  },

  // =========================================================================
  // PRODUCTIVITY TOOLS (6)
  // =========================================================================
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    seoTitle: "Free QR Code Generator — Static PNG & SVG Export",
    shortDescription: "Create customizable QR codes for URLs, text, or Wi-Fi and download PNG or SVG.",
    description:
      "Generate crisp, scannable QR codes locally in your browser with custom size, foreground/background colors, error correction levels, and instant PNG or SVG export.",
    seoDescription:
      "Create static QR codes online free that never expire. Customize size, colors, and error correction (L/M/Q/H), and download crisp PNG or vector SVG locally.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "QrCode",
    keywords: ["qr code", "qr generator", "barcode", "png", "svg", "link"],
    popular: true,
    supportsDownload: true,
    exampleInput: "https://www.devtool.quest",
    instructions: [
      "Enter a website URL, plain text, contact info, or Wi-Fi payload.",
      "Adjust image size, colors (keep high contrast for reliable scanning), and error correction level.",
      "Preview the generated QR code immediately and download it as PNG or vector SVG.",
    ],
    explanation: [
      "Quick Response (QR) codes encode text or URLs into a two-dimensional matrix readable by smartphone cameras. Error correction levels (L, M, Q, H) allow a code to remain scannable even if part of the label is smudged.",
      "Unlike online generators that route your links through third-party tracking redirects, DevToolBox encodes your exact text directly in the browser with zero intermediaries.",
    ],
    faqs: [
      {
        question: "Do QR codes generated here ever expire?",
        answer: "No. These are static QR codes encoding your exact text or URL directly—there is no redirect server that can expire.",
      },
      {
        question: "Which error correction level should I choose?",
        answer: "Level M (15%) works well for screens and clean printouts. Choose Q (25%) or H (30%) for outdoor stickers or rougher surfaces.",
      },
    ],
    relatedToolSlugs: ["url-encoder-decoder", "password-generator", "uuid-generator"],
    relatedArticleSlugs: ["how-to-create-a-qr-code", "how-url-encoding-works", "useful-developer-tools-for-beginners"],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    seoTitle: "Secure Password Generator — Web Crypto Entropy",
    shortDescription: "Generate high-entropy cryptographic passwords with customizable character sets.",
    description:
      "Create unpredictable passwords between 8 and 128 characters using Web Crypto randomness, complete with entropy bit calculations and batch generation.",
    seoDescription:
      "Generate strong, unpredictable passwords locally using Web Crypto randomness. Customize length, symbols, and ambiguous characters with live entropy bits.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "KeyRound",
    keywords: ["password", "generator", "security", "entropy", "random", "crypto"],
    popular: true,
    supportsDownload: false,
    exampleInput: "Length 16, uppercase + lowercase + numbers + symbols",
    instructions: [
      "Choose password length (16+ characters recommended for important accounts).",
      "Select which character sets to include: uppercase, lowercase, numbers, and symbols.",
      "Optionally exclude ambiguous characters (0, O, 1, l, I) for easier manual typing.",
      "Click Generate Passwords and copy the result to your password manager.",
    ],
    explanation: [
      "Reusing simple passwords across sites is one of the fastest ways accounts get compromised via credential stuffing. Strong passwords combine sufficient length with unpredictable character selection.",
      "DevToolBox uses window.crypto.getRandomValues() with rejection sampling (never Math.random()) so every character is chosen uniformly, and nothing ever leaves your browser.",
    ],
    faqs: [
      {
        question: "Are generated passwords stored or logged anywhere?",
        answer: "Never. Generation happens strictly inside your browser tab with zero network calls.",
      },
      {
        question: "What makes a password strong?",
        answer: "Length is the primary driver of entropy. A random 16-character password across mixed character sets offers over 100 bits of entropy.",
      },
    ],
    relatedToolSlugs: ["uuid-generator", "base64-encoder-decoder", "qr-code-generator"],
    relatedArticleSlugs: ["how-to-generate-secure-passwords", "common-programming-mistakes", "how-apis-work"],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    seoTitle: "Percentage Calculator Online – Free & Instant",
    shortDescription: "Compute percentages, percentage change, reverse percentages, and percentage difference.",
    description:
      "Solve every percentage problem online: find X% of Y, what percent X is of Y, percentage increase/decrease, discounts/markups, reverse percentage, and percentage difference.",
    seoDescription:
      "Free online percentage calculator with instant formulas. Compute X% of a number, percentage increase/decrease, reverse percentages, discounts, and % difference.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "Percent",
    keywords: [
      "percentage calculator",
      "percentage calculator online",
      "percent calculator",
      "percentage finder",
      "percentage increase",
      "percentage decrease",
      "reverse percentage calculator",
      "percentage difference",
    ],
    supportsDownload: false,
    exampleInput: "20% of 250 = 50",
    instructions: [
      "Pick one of the three common percentage modes.",
      "Enter your numbers—calculations update instantly with validation for division by zero.",
      "Review both the final result and the step-by-step formula used.",
    ],
    explanation: [
      "Percentages show up constantly in software engineering (CPU utilization, error budgets, bundle size savings) as well as pricing, discounts, taxes, and growth metrics.",
      "Showing the exact formula alongside the answer helps you double-check your numbers for reports, invoices, or performance audits.",
    ],
    faqs: [
      {
        question: "How is percentage change calculated?",
        answer: "Percentage change equals ((New Value - Original Value) / |Original Value|) × 100. Positive results indicate an increase; negative results indicate a decrease.",
      },
      {
        question: "What happens if the base value is zero?",
        answer: "Dividing by zero is undefined in mathematics, so the calculator displays a clear validation message instead of NaN or Infinity.",
      },
      {
        question: "How do I calculate exam marks percentage?",
        answer: "Divide the marks obtained by the total possible marks and multiply by 100. For example, 425 out of 500 is (425 ÷ 500) × 100 = 85%.",
      },
      {
        question: "How do I calculate a final price after a percentage discount?",
        answer: "Multiply the original price by (1 − Discount% ÷ 100). For example, 20% off $250 is $250 × 0.80 = $200 (saving $50). Use Mode 4 above to calculate discounts and markups instantly.",
      },
      {
        question: "How does reverse percentage calculation work?",
        answer: "Divide the final value by (1 − P/100) for a discount or (1 + P/100) for a tax/increase. For example, if a jacket costs $200 after 20% off, the original price was $200 ÷ 0.80 = $250.",
      },
      {
        question: "What is the difference between percentage change and percentage difference?",
        answer: "Percentage change is directional from an original value to a new value: ((New − Old) ÷ |Old|) × 100. Percentage difference is symmetric between two unordered values: (|A − B| ÷ ((|A| + |B|) ÷ 2)) × 100.",
      },
    ],
    relatedToolSlugs: ["unit-converter", "age-calculator", "date-difference-calculator"],
    relatedArticleSlugs: ["how-to-improve-website-performance", "programming-productivity-tips", "javascript-fundamentals"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    seoTitle: "Age Calculator Online — Exact Years, Months & Days",
    shortDescription: "Calculate exact chronological age in years, months, days, and next birthday countdown.",
    description:
      "Find your exact age as of today or any target date, including total days lived, day of the week born, and days remaining until your next birthday.",
    seoDescription:
      "Calculate your exact chronological age in years, months, and days online free. View total days lived, birth weekday, and countdown to your next birthday.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "Cake",
    keywords: ["age calculator", "birthday", "chronological age", "days lived", "countdown"],
    supportsDownload: false,
    exampleInput: "1998-05-14",
    instructions: [
      "Select your Date of Birth.",
      "Optionally change the 'Calculate Age As Of' date (defaults to today).",
      "Inspect your exact age in years, months, and days, plus total weeks/days and next birthday countdown.",
    ],
    explanation: [
      "Because calendar months range from 28 to 31 days and leap years add February 29 every four years (with century exceptions), computing exact chronological age requires calendar-aware arithmetic.",
      "This calculator accounts for month lengths and leap years accurately using UTC-normalized calendar dates to avoid timezone off-by-one errors.",
    ],
    faqs: [
      {
        question: "How are leap year birthdays (Feb 29) handled?",
        answer: "Exact day counts include all leap days lived, and the next birthday countdown targets the next valid anniversary date.",
      },
      {
        question: "Why might total days differ slightly from years × 365?",
        answer: "Leap years add an extra day roughly every four years, which is accounted for in the exact total day count.",
      },
    ],
    relatedToolSlugs: ["date-difference-calculator", "percentage-calculator", "unit-converter"],
    relatedArticleSlugs: ["programming-productivity-tips", "javascript-fundamentals", "common-programming-mistakes"],
  },
  {
    slug: "date-difference-calculator",
    name: "Date Difference Calculator",
    seoTitle: "Date Difference Calculator — Days & Workdays",
    shortDescription: "Calculate exact duration, total days, weeks, and weekdays between two dates.",
    description:
      "Measure the exact span between a start date and end date in years, months, days, total days, weeks, and Monday–Friday business days.",
    seoDescription:
      "Calculate exact days, weeks, months, and Monday–Friday business days between two dates online free with UTC-safe arithmetic and inclusive end-date toggle.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "CalendarRange",
    keywords: ["date difference", "days between dates", "business days", "duration", "countdown"],
    recentlyAdded: true,
    supportsDownload: false,
    exampleInput: "2026-01-01 to 2026-12-31",
    instructions: [
      "Select a Start Date and an End Date.",
      "Optionally check 'Include end date (+1 day)' for inclusive project day counts.",
      "View the breakdown across calendar years/months/days, total days, weeks, and weekdays.",
    ],
    explanation: [
      "Project timelines, sprint planning, contract terms, and SLA windows frequently require exact day or business-day counts rather than rough month estimates.",
      "By normalizing dates to UTC midnight, this tool prevents daylight saving time transitions from causing 23-hour or 25-hour off-by-one discrepancies.",
    ],
    faqs: [
      {
        question: "What does 'Include end date' do?",
        answer: "By default, Monday to Friday is 4 days of difference. Enabling 'Include end date' counts both boundary days (5 days total), which matches inclusive sprint or leave counts.",
      },
      {
        question: "Are public holidays excluded from business days?",
        answer: "No. Business days count Monday through Friday weekdays, since public holidays vary by country and region.",
      },
    ],
    relatedToolSlugs: ["age-calculator", "percentage-calculator", "unit-converter"],
    relatedArticleSlugs: ["programming-productivity-tips", "common-programming-mistakes", "javascript-fundamentals"],
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    seoTitle: "Unit Converter — Length, Weight, Temp & Data",
    shortDescription: "Convert length, weight, temperature, data storage, time, speed, and area instantly.",
    description:
      "Perform accurate bidirectional conversions across metric, imperial, and digital storage units with a single click swap and reference table.",
    seoDescription:
      "Convert metric, imperial, temperature, and digital storage units (MB vs MiB, GB vs GiB) online free with instant swap and a full unit comparison table.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "ArrowLeftRight",
    keywords: ["unit converter", "metric", "imperial", "bytes", "temperature", "length", "weight"],
    popular: true,
    supportsDownload: false,
    exampleInput: "100 Kilometers to Miles",
    instructions: [
      "Select a measurement category (Length, Weight, Temperature, Data Storage, Time, Speed, or Area).",
      "Enter a value, choose the From and To units, and use Swap Units to reverse direction.",
      "Browse the quick comparison table below to see equivalent values across all units in the category.",
    ],
    explanation: [
      "Software engineers, scientists, and everyday users frequently jump between units—converting megabytes to gibibytes, Celsius to Fahrenheit, or kilometers to miles.",
      "Data Storage supports both decimal SI units (KB, MB, GB = powers of 1,000) and binary IEC units (KiB, MiB, GiB = powers of 1,024) so storage math is never ambiguous.",
    ],
    faqs: [
      {
        question: "What is the difference between MB and MiB?",
        answer: "1 MB (Megabyte) equals 1,000,000 bytes (10^6), whereas 1 MiB (Mebibyte) equals 1,048,576 bytes (2^20).",
      },
      {
        question: "How accurate are the conversion factors?",
        answer: "Standard international definitions are used (for example, 1 inch = exactly 2.54 cm, 1 mile = 1,609.344 meters).",
      },
    ],
    relatedToolSlugs: ["percentage-calculator", "date-difference-calculator", "age-calculator"],
    relatedArticleSlugs: ["how-to-improve-website-performance", "javascript-fundamentals", "useful-developer-tools-for-beginners"],
  },
  // =========================================================================
  // ADDITIONAL DEVELOPER, DATA, SECURITY & CODE TOOLS (11)
  // =========================================================================
  {
    slug: "json-to-csv",
    name: "JSON to CSV Converter",
    seoTitle: "JSON to CSV Converter — Flatten & Export Online",
    shortDescription: "Convert JSON arrays into RFC 4180 CSV or TSV with nested object flattening and download.",
    description:
      "Transform JSON arrays of objects into clean CSV or TSV files locally in your browser, with automatic dot-notation flattening for nested objects, live table preview, and instant .csv download.",
    seoDescription:
      "Convert JSON arrays to RFC 4180 CSV or TSV online free with nested object flattening, spreadsheet table preview, and one-click .csv download in your browser.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Table",
    keywords: ["json to csv", "json", "csv", "tsv", "export", "flatten", "spreadsheet"],
    popular: true,
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput:
      '[\n  { "id": 1, "name": "Ada Lovelace", "plan": "pro", "meta": { "country": "UK", "active": true } },\n  { "id": 2, "name": "Linus Torvalds", "plan": "team", "meta": { "country": "FI", "active": true } },\n  { "id": 3, "name": "Grace Hopper", "plan": "pro", "meta": { "country": "US", "active": false } }\n]',
    instructions: [
      "Paste a JSON array of objects (or a single JSON object) into the Input JSON Array panel.",
      "Choose your delimiter (Comma, Semicolon, or Tab) and whether to flatten nested objects into dot-notation columns.",
      "Inspect the generated CSV text and the rendered spreadsheet preview table below.",
      "Click Copy CSV or Download to save the result as a .csv or .tsv file.",
    ],
    explanation: [
      "REST APIs and document databases return nested JSON objects, while stakeholders, analysts, and spreadsheet apps expect flat tabular CSV files. Manually mapping deeply nested fields is tedious.",
      "DevToolBox builds a unified header set across every record in your JSON array, optionally flattens nested objects (e.g. meta.country), and quotes cells containing commas, quotes, or line breaks according to RFC 4180.",
    ],
    faqs: [
      {
        question: "How are nested JSON objects handled?",
        answer: "When 'Flatten nested objects' is enabled, nested keys become dot-separated columns such as meta.country. Nested arrays are serialized as compact JSON strings inside the cell.",
      },
      {
        question: "What happens if objects in the array have different keys?",
        answer: "All unique keys across every object are collected into the header row, and objects missing a key receive an empty cell.",
      },
      {
        question: "Is my JSON payload sent to a backend server?",
        answer: "No. Conversion and CSV file generation happen strictly in browser memory.",
      },
    ],
    relatedToolSlugs: ["csv-to-json", "json-formatter", "json-schema-validator"],
    relatedArticleSlugs: ["what-is-json-and-how-does-it-work", "how-to-format-json-online", "how-to-validate-json-data"],
  },
  {
    slug: "csv-to-json",
    name: "CSV to JSON Converter",
    seoTitle: "CSV to JSON Converter — Free RFC 4180 Parser",
    shortDescription: "Parse RFC 4180 CSV data into formatted JSON arrays with auto type detection.",
    description:
      "Convert comma-, semicolon-, or tab-delimited CSV data into cleanly indented JSON arrays using a stateful RFC 4180 parser that handles quoted fields, escaped quotes, and multiline cells.",
    seoDescription:
      "Convert CSV or TSV files to formatted JSON arrays online free. Handles quoted commas, multiline cells, and automatic number/boolean type detection locally.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "FileSpreadsheet",
    keywords: ["csv to json", "csv", "tsv", "parser", "json", "spreadsheet"],
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput:
      'id,name,role,active,score\n1,"Ada, Lovelace",Architect,true,98.5\n2,"Grace Hopper","Compiler ""Pioneer""",true,99\n3,Alan Turing,Researcher,false,97',
    instructions: [
      "Paste your CSV or TSV text into the Input CSV panel.",
      "Select the delimiter and toggle whether the first row contains column headers.",
      "Enable or disable automatic number/boolean/null type detection depending on whether you want typed JSON or raw strings.",
      "Copy the formatted JSON array or download it as converted.json.",
    ],
    explanation: [
      "Simple string splitting fails on real-world CSV files whenever a value contains a comma inside quotes, escaped double quotes (\"\"), or embedded newlines.",
      "Our stateful parser scans character by character per RFC 4180, optionally converts numeric, boolean, and null cells into native JSON primitives, and formats the output cleanly.",
    ],
    faqs: [
      {
        question: "How do I preserve leading zeros like '00123' or zip codes?",
        answer: "Uncheck 'Auto-detect numbers & booleans' so every cell stays a JSON string.",
      },
      {
        question: "Does it support semicolon-delimited or TSV files?",
        answer: "Yes. Switch the Delimiter dropdown between Comma (,), Semicolon (;), or Tab (TSV).",
      },
    ],
    relatedToolSlugs: ["json-to-csv", "json-formatter", "json-validator"],
    relatedArticleSlugs: ["what-is-json-and-how-does-it-work", "how-to-validate-json-data", "introduction-to-sql"],
  },
  {
    slug: "json-schema-validator",
    name: "JSON Schema Validator",
    seoTitle: "JSON Schema Validator — Test Payloads Online",
    shortDescription: "Validate JSON payloads against a JSON Schema with JSON Pointer error paths.",
    description:
      "Check whether a JSON document satisfies types, required properties, numeric bounds, regex patterns, enums, formats (email, uuid, date, uri, ipv4), and combinators defined in a JSON Schema.",
    seoDescription:
      "Validate JSON payloads against a JSON Schema online free with JSON Pointer error paths. Check required keys, types, regex patterns, enums, and formats locally.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "FileCheck2",
    keywords: ["json schema", "validator", "contract", "api validation", "draft-07", "2020-12"],
    recentlyAdded: true,
    supportsDownload: false,
    exampleInput:
      '{\n  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",\n  "email": "ada@devtool.quest",\n  "plan": "pro",\n  "seats": 5,\n  "tags": ["dev", "api"]\n}',
    instructions: [
      "Paste the JSON Document you want to test on the left.",
      "Paste or edit your JSON Schema definition on the right.",
      "Review the live validation banner: passing payloads show checked node counts, while failures list each JSON Pointer path (#/field) and violated rule.",
    ],
    explanation: [
      "Syntax validation only proves a file is parseable JSON—it does not verify whether required fields exist, integers fall in range, or strings match expected formats like email or UUID.",
      "Validating payloads against a JSON Schema catches API contract mismatches early before deploying backend endpoints or webhooks.",
    ],
    faqs: [
      {
        question: "Which JSON Schema keywords are supported?",
        answer: "It supports type, required, properties, additionalProperties, items, minItems, maxItems, uniqueItems, minimum, maximum, exclusiveMinimum/Maximum, minLength, maxLength, pattern, enum, const, format (email, uuid, date, date-time, uri, ipv4), allOf, anyOf, and oneOf.",
      },
      {
        question: "Are external $ref URLs fetched?",
        answer: "No. Everything runs offline in your browser without network requests; inline schemas are validated directly.",
      },
    ],
    relatedToolSlugs: ["json-validator", "json-formatter", "json-to-csv"],
    relatedArticleSlugs: ["how-to-validate-json-data", "what-is-rest-api", "what-is-json-and-how-does-it-work"],
  },
  {
    slug: "xml-formatter",
    name: "XML Formatter & Validator",
    seoTitle: "XML Formatter & Validator — Beautify & Minify",
    shortDescription: "Format, minify, and validate XML syntax using the browser XML parser.",
    description:
      "Pretty-print XML documents with 2- or 4-space indentation, compress XML by removing whitespace and comments, and check well-formed syntax via DOMParser.",
    seoDescription:
      "Format, minify, and validate XML syntax online free in your browser. Indent nested tags cleanly, catch malformed XML entities, and download .xml files.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Code",
    keywords: ["xml", "formatter", "validator", "pretty print", "minify", "soap", "rss"],
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput:
      '<?xml version="1.0" encoding="UTF-8"?><sitemapindex><url><loc>https://www.devtool.quest/</loc><priority>1.0</priority></url><url><loc>https://www.devtool.quest/tools</loc><priority>0.9</priority></url></sitemapindex>',
    instructions: [
      "Paste raw or minified XML markup into the Input XML editor.",
      "Switch between Format XML (with 2- or 4-space indentation) and Minify XML.",
      "Check the status badge for Valid XML element counts or parser error diagnostics.",
      "Copy or download the resulting .xml file.",
    ],
    explanation: [
      "XML remains widespread in sitemaps, RSS/Atom feeds, SVG assets, Maven configs, and enterprise SOAP APIs. Because XML is strict about matching closing tags and escaped ampersands, a single syntax error breaks downstream parsers.",
      "DevToolBox validates well-formedness locally with DOMParser('application/xml') and formats nested elements cleanly.",
    ],
    faqs: [
      {
        question: "Why does my XML fail with an entity error on '&'?",
        answer: "In XML, literal ampersands inside text or attribute URLs must be escaped as &amp;.",
      },
      {
        question: "Does this validator execute external DTDs?",
        answer: "No. Browser DOMParser disables external DTD network loading by default.",
      },
    ],
    relatedToolSlugs: ["html-formatter", "json-formatter", "html-entity-encoder-decoder"],
    relatedArticleSlugs: ["what-is-json-and-how-does-it-work", "how-apis-work", "html-vs-css-vs-javascript"],
  },
  {
    slug: "unix-timestamp-converter",
    name: "Unix Timestamp Converter",
    seoTitle: "Unix Timestamp Converter — Epoch to UTC & Local",
    shortDescription: "Convert Unix epoch seconds/milliseconds to UTC & local dates and back.",
    description:
      "Bidirectional Unix epoch converter displaying UTC, your local browser timezone, ISO 8601 strings, and relative time offsets alongside a live ticking epoch clock.",
    seoDescription:
      "Convert Unix epoch timestamps (seconds or milliseconds) to UTC, local time, and ISO 8601 online free—or turn any calendar date back into Unix time.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Clock",
    keywords: ["unix timestamp", "epoch", "utc", "iso 8601", "seconds", "milliseconds", "date"],
    popular: true,
    recentlyAdded: true,
    supportsDownload: false,
    exampleInput: "1765886400",
    instructions: [
      "Enter a Unix timestamp in seconds or milliseconds (or click Use Current Timestamp).",
      "Leave Unit on Auto-detect or manually lock Seconds / Milliseconds.",
      "Use Section 2 to pick any calendar date and time (UTC or local) and convert it back to Unix seconds and milliseconds.",
    ],
    explanation: [
      "Unix time tracks the number of non-leap seconds elapsed since 1970-01-01T00:00:00Z. APIs, JWT claims (exp, iat), and databases frequently store timestamps as 10-digit seconds or 13-digit milliseconds.",
      "Seeing both UTC and local timezone representations side-by-side prevents off-by-timezone bugs during incident debugging.",
    ],
    faqs: [
      {
        question: "How does Auto-detect tell seconds from milliseconds?",
        answer: "Values with magnitude >= 100,000,000,000 (1e11, roughly 1973 in ms or year 5138 in seconds) are treated as milliseconds; smaller values are treated as seconds.",
      },
      {
        question: "Can I convert a date back into Unix epoch format?",
        answer: "Yes. Section 2 converts any date/time input into both Unix seconds and milliseconds, with an optional UTC interpretation toggle.",
      },
    ],
    relatedToolSlugs: ["cron-expression-generator", "date-difference-calculator", "age-calculator"],
    relatedArticleSlugs: ["common-programming-mistakes", "how-apis-work", "javascript-fundamentals"],
  },
  {
    slug: "cron-expression-generator",
    name: "Cron Expression Generator",
    seoTitle: "Cron Expression Generator — Next Runs & Explain",
    shortDescription: "Build 5-field cron schedules, explain fields, and preview next 5 run times.",
    description:
      "Create and validate standard 5-field cron expressions with one-click presets, per-field breakdowns, plain-English summaries, and the next 5 execution times in UTC and local time.",
    seoDescription:
      "Build and explain 5-field cron expressions online free with presets, field breakdowns, and the next 5 scheduled run times in both UTC and local time.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "CalendarClock",
    keywords: ["cron", "crontab", "schedule", "vercel cron", "github actions", "utc"],
    recentlyAdded: true,
    supportsDownload: false,
    exampleInput: "0 9 * * 1-5",
    instructions: [
      "Click a preset schedule or edit the 5-field expression directly (Minute Hour Day Month Weekday).",
      "Review the plain-English Schedule Summary and per-field breakdown table.",
      "Verify the next 5 upcoming execution times in both UTC and your local timezone before deploying.",
    ],
    explanation: [
      "Standard Unix cron uses five space-separated fields to define recurring jobs in Linux crontabs, GitHub Actions, Kubernetes CronJobs, and Vercel Cron. A single misplaced asterisk can turn an hourly task into a per-minute flood.",
      "Because almost all cloud schedulers evaluate cron in UTC, viewing both UTC and local preview timestamps makes schedule verification straightforward.",
    ],
    faqs: [
      {
        question: "Which timezone do cloud cron schedulers use?",
        answer: "Most cloud platforms—including Vercel Cron, GitHub Actions, and AWS EventBridge—evaluate cron schedules in UTC by default unless explicitly configured otherwise.",
      },
      {
        question: "What happens if both Day-of-Month and Day-of-Week are set?",
        answer: "In standard POSIX cron, specifying both runs the job when EITHER day-of-month OR day-of-week matches.",
      },
    ],
    relatedToolSlugs: ["unix-timestamp-converter", "date-difference-calculator", "regex-tester"],
    relatedArticleSlugs: ["programming-productivity-tips", "useful-developer-tools-for-beginners", "common-programming-mistakes"],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    seoTitle: "Regex Tester Online — Live Match & Capture Groups",
    shortDescription: "Test JavaScript regular expressions with live match highlights and capture groups.",
    description:
      "Evaluate ECMAScript regular expressions against sample text with interactive g, i, m, s, and u flags, inline match highlighting, and a detailed capture group table.",
    seoDescription:
      "Test JavaScript regular expressions online free with live match highlights, interactive g/i/m/s/u flags, and a capture group breakdown table in your browser.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Regex",
    keywords: ["regex", "regular expression", "pattern", "capture group", "match", "javascript"],
    popular: true,
    recentlyAdded: true,
    supportsDownload: false,
    exampleInput:
      "Support emails: dev@devtool.quest, alerts@example.org\nBackup contact: admin@localhost.localdomain",
    instructions: [
      "Type your regular expression pattern between the /.../ delimiters.",
      "Toggle flags (g, i, m, s, u) as needed.",
      "Paste sample input into Test String to inspect highlighted matches and capture groups ($1, $2, ...).",
    ],
    explanation: [
      "Regular expressions are concise pattern-matching tools used for validation, log parsing, and search-and-replace. Testing edge cases visually prevents subtle greedy-quantifier or missing-anchor bugs.",
      "Matches are highlighted using safe React elements inside your browser without injecting raw HTML.",
    ],
    faqs: [
      {
        question: "Which regex engine does this tester use?",
        answer: "It executes your browser's native JavaScript (ECMAScript) RegExp engine.",
      },
      {
        question: "Why does only one match appear?",
        answer: "Ensure the 'g' (global) flag is enabled if you want to find all occurrences rather than stopping after the first match.",
      },
    ],
    relatedToolSlugs: ["text-diff-checker", "json-schema-validator", "url-encoder-decoder"],
    relatedArticleSlugs: ["javascript-fundamentals", "common-programming-mistakes", "useful-developer-tools-for-beginners"],
  },
  {
    slug: "base64-image-converter",
    name: "Base64 Image Encoder & Decoder",
    seoTitle: "Base64 Image Converter — Image to Data URL Tool",
    shortDescription: "Convert images to Base64 Data URLs or preview & download decoded Base64 images.",
    description:
      "Encode PNG, JPEG, WebP, GIF, or SVG images into Base64 Data URLs locally using FileReader, or paste an image Data URL to preview and download the decoded image.",
    seoDescription:
      "Convert PNG, JPG, WebP, GIF, or SVG images to Base64 Data URLs locally, or decode and preview Base64 image strings with instant download—zero uploads.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Image",
    keywords: ["base64 image", "data url", "png to base64", "svg to base64", "image decoder"],
    recentlyAdded: true,
    supportsDownload: false,
    exampleInput:
      "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmlld0JveD0iMCAwIDY0IDY0Ij48cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSIxNiIgZmlsbD0iIzI1NjNlYiIvPjxjaXJjbGUgY3g9IjMyIiBjeT0iMzIiIHI9IjE0IiBmaWxsPSIjZmZmIi8+PC9zdmc+",
    instructions: [
      "In Image → Base64 mode, click the upload area to select a local PNG, JPG, WebP, GIF, or SVG file (up to 5 MB).",
      "Copy either the raw Base64 payload or full Data URL.",
      "Switch to Base64 → Image Preview mode to inspect and download an existing image Data URL.",
    ],
    explanation: [
      "Data URLs let browsers render small icons or assets inline without extra HTTP round-trips. Base64 encoding increases payload size by ~33%, so it works best for tiny assets rather than large photos.",
      "All file reading and preview rendering stay strictly inside your browser tab.",
    ],
    faqs: [
      {
        question: "Are uploaded images sent to a server?",
        answer: "No. Images are read locally with window.FileReader and never leave your device.",
      },
      {
        question: "What Data URL format is required for decoding?",
        answer: "Provide a valid image Data URL starting with data:image/png|jpeg|gif|webp|svg+xml;base64,...",
      },
    ],
    relatedToolSlugs: ["base64-encoder-decoder", "qr-code-generator", "html-formatter"],
    relatedArticleSlugs: ["base64-encoding-explained", "how-to-improve-website-performance", "html-vs-css-vs-javascript"],
  },
  {
    slug: "sha-hash-generator",
    name: "SHA Hash Generator",
    seoTitle: "SHA-256 & SHA-512 Hash Generator — Web Crypto",
    shortDescription: "Compute SHA-1, SHA-256, SHA-384, and SHA-512 hashes locally via Web Crypto.",
    description:
      "Generate cryptographic SHA-1, SHA-256, SHA-384, and SHA-512 hex digests from UTF-8 text using the browser Web Crypto API, and compare outputs against an expected hash.",
    seoDescription:
      "Generate SHA-256, SHA-384, SHA-512, and SHA-1 hashes locally using Web Crypto. Compare checksums against an expected digest with zero server uploads.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Shield",
    keywords: ["sha256", "sha512", "sha1", "sha384", "hash", "digest", "checksum", "web crypto"],
    popular: true,
    recentlyAdded: true,
    supportsDownload: false,
    exampleInput: "DevToolBox integrity check payload",
    instructions: [
      "Enter or paste any UTF-8 text into the input editor.",
      "Inspect the generated SHA-256, SHA-384, SHA-512, and legacy SHA-1 digests.",
      "Optionally paste an expected hash into the comparison box to verify an exact match.",
    ],
    explanation: [
      "Cryptographic hash functions map arbitrary input text into a fixed-length deterministic fingerprint. Unlike encryption or Base64, hashing is strictly one-way—you cannot recover the original input from a SHA digest.",
      "Using Web Crypto subtle.digest ensures fast, standards-compliant hashing right inside your browser.",
    ],
    faqs: [
      {
        question: "Can a SHA-256 hash be decrypted?",
        answer: "No. SHA algorithms are one-way cryptographic digests, not reversible encryption.",
      },
      {
        question: "Should I use bare SHA-256 to store user passwords?",
        answer: "No. For password storage, use a slow salted key-derivation function such as Argon2id, scrypt, or bcrypt.",
      },
      {
        question: "Why is SHA-1 labeled deprecated?",
        answer: "Practical collision attacks exist against SHA-1. Use SHA-256 or SHA-512 for security integrity checks.",
      },
    ],
    relatedToolSlugs: ["password-generator", "base64-encoder-decoder", "uuid-generator"],
    relatedArticleSlugs: ["how-to-generate-secure-passwords", "base64-encoding-explained", "common-programming-mistakes"],
  },
  {
    slug: "text-diff-checker",
    name: "Text Diff Checker",
    seoTitle: "Text Diff Checker — Compare Text & Code Online",
    shortDescription: "Compare two text or code blocks line-by-line with added/removed highlights.",
    description:
      "Find exact line additions, deletions, and unchanged rows between two versions of text, JSON, or configuration files using an LCS diff algorithm with whitespace and case options.",
    seoDescription:
      "Compare two text, JSON, or code blocks line-by-line online free. Highlight additions and deletions with whitespace/case toggles and export .diff locally.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "Diff",
    keywords: ["diff", "text compare", "file compare", "changes", "patch"],
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput: '{\n  "service": "gateway",\n  "port": 3000,\n  "cache": false,\n  "region": "iad1"\n}',
    instructions: [
      "Paste the baseline text in Original Text and the updated version in Modified Text.",
      "Toggle 'Ignore extra whitespace' or 'Case-insensitive' to reduce formatting noise.",
      "Review the color-coded diff and +/- summary counts, or export changes.diff.",
    ],
    explanation: [
      "Comparing config files, prompt revisions, or API outputs by eye is error-prone. A Longest Common Subsequence (LCS) line diff aligns matching lines automatically and highlights only real insertions and deletions.",
    ],
    faqs: [
      {
        question: "Does this upload my code or configs to compare them?",
        answer: "No. The LCS diff runs 100% locally in your browser.",
      },
      {
        question: "How do I ignore indentation differences?",
        answer: "Enable 'Ignore extra whitespace' above the editors.",
      },
    ],
    relatedToolSlugs: ["duplicate-line-remover", "text-sorter", "json-formatter"],
    relatedArticleSlugs: ["introduction-to-git-and-github", "programming-productivity-tips", "how-to-format-json-online"],
  },
  {
    slug: "html-entity-encoder-decoder",
    name: "HTML Entity Encoder & Decoder",
    seoTitle: "HTML Entity Encoder & Decoder — Escape HTML",
    shortDescription: "Encode HTML characters to entities or decode named and numeric HTML entities.",
    description:
      "Safely escape <, >, &, quotes, and optional non-ASCII Unicode characters into HTML entities, or decode named and numeric entities without executing embedded markup.",
    seoDescription:
      "Encode and decode HTML entities online free without innerHTML XSS risk. Escape <, >, &, quotes, and non-ASCII Unicode symbols into named or numeric entities.",
    category: "text",
    categoryLabel: "Text Utilities",
    iconName: "Code2",
    keywords: ["html entities", "escape html", "unescape", "encode", "decode", "xss"],
    recentlyAdded: true,
    supportsDownload: true,
    exampleInput: '<div class="banner">DevTool &amp; "Friends" — 2026 ©</div>',
    instructions: [
      "Choose Encode Entities or Decode Entities.",
      "Optionally enable 'Encode non-ASCII' to convert accented characters and symbols into numeric entities (&#...;).",
      "Paste your snippet and copy or swap the converted output.",
    ],
    explanation: [
      "Displaying HTML snippets literally inside tutorials, emails, or XML documents requires escaping syntax characters such as < (&lt;), > (&gt;), and & (&amp;).",
      "Our decoder uses a pure lookup dictionary and Unicode code-point parser rather than innerHTML, avoiding DOM script injection risks.",
    ],
    faqs: [
      {
        question: "Is decoding untrusted HTML entities safe here?",
        answer: "Yes. Decoding runs purely in string memory without assigning innerHTML.",
      },
      {
        question: "What is the difference between &quot; and &#34;?",
        answer: "&quot; is a named entity and &#34; is its decimal numeric equivalent—both represent a double quotation mark.",
      },
    ],
    relatedToolSlugs: ["html-formatter", "url-encoder-decoder", "markdown-previewer"],
    relatedArticleSlugs: ["html-vs-css-vs-javascript", "how-url-encoding-works", "introduction-to-web-development"],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === category);
}

export function getPopularTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.popular);
}

export function getRecentlyAddedTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.recentlyAdded);
}

export function getToolGuide(slug: string): ToolGuideContent | undefined {
  return TOOL_GUIDES[slug];
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));
}
