import { ToolCategory, ToolCategoryInfo, ToolDefinition } from "@/types/tool";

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
    shortDescription: "Beautify, indent, sort keys, or minify JSON payloads with syntax checking.",
    description:
      "Format raw or minified JSON into clean, human-readable indentation (2 spaces, 4 spaces, or tabs) or compress it back into a compact single-line string.",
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
    shortDescription: "Validate JSON syntax with line and column error diagnostics plus structure summary.",
    description:
      "Check whether a JSON document conforms to RFC 8259 syntax rules, inspect line and column error locations, and view key, depth, and byte statistics.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "CheckCircle2",
    keywords: ["json", "validator", "lint", "syntax", "check", "error"],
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
    ],
    relatedToolSlugs: ["json-formatter", "html-formatter", "javascript-minifier"],
    relatedArticleSlugs: ["how-to-validate-json-data", "what-is-json-and-how-does-it-work", "what-is-rest-api"],
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder & Decoder",
    shortDescription: "Encode text to Base64 or decode Base64 strings safely with full UTF-8 support.",
    description:
      "Convert plain UTF-8 text into standard or URL-safe Base64 strings and decode Base64 payloads back into readable text right in your browser.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Binary",
    keywords: ["base64", "encode", "decode", "utf8", "urlsafe", "token"],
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
    relatedToolSlugs: ["url-encoder-decoder", "json-formatter", "uuid-generator"],
    relatedArticleSlugs: ["base64-encoding-explained", "how-url-encoding-works", "how-apis-work"],
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder & Decoder",
    shortDescription: "Percent-encode query parameters or decode complex URLs with query inspection.",
    description:
      "Safely encode or decode URLs and query string components using standard RFC 3986 percent-encoding, with automatic query parameter breakdown.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "Link2",
    keywords: ["url", "encode", "decode", "percent", "query string", "uri"],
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
    shortDescription: "Pretty-print messy HTML markup with clean indentation or minify it for production.",
    description:
      "Cleanly indent nested HTML tags, preserve void elements, or compress HTML markup into a compact string directly in your browser.",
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
    relatedToolSlugs: ["css-minifier", "javascript-minifier", "markdown-previewer"],
    relatedArticleSlugs: ["html-vs-css-vs-javascript", "introduction-to-web-development", "how-to-improve-website-performance"],
  },
  {
    slug: "css-minifier",
    name: "CSS Minifier",
    shortDescription: "Compress stylesheets by stripping comments and redundant whitespace with byte stats.",
    description:
      "Reduce CSS file size by removing comments, unnecessary spaces, newlines, and trailing semicolons while preserving string literals and calc() expressions.",
    category: "developer",
    categoryLabel: "Developer Tools",
    iconName: "FileCode2",
    keywords: ["css", "minify", "compress", "stylesheet", "optimize", "performance"],
    supportsDownload: true,
    exampleInput: "/* Primary card style */\n.card {\n  background-color: #ffffff;\n  border: 1px solid #e2e8f0;\n  padding: 16px 24px;\n  margin: 0px auto;\n}\n\n.card:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n}",
    instructions: [
      "Paste your CSS rules into the input box or click Load Example.",
      "Click Minify CSS to strip comments and redundant whitespace.",
      "Inspect the original vs. minified byte count and percentage saved.",
      "Copy the output or download it as a .min.css file.",
    ],
    explanation: [
      "CSS files are render-blocking resources: browsers must download and parse stylesheets before painting styled content. Smaller stylesheets improve First Contentful Paint (FCP) and overall page speed.",
      "Our browser-side CSS minifier safely strips /* ... */ comments, collapses whitespace around braces, colons, and semicolons, and removes unnecessary trailing semicolons inside declaration blocks.",
    ],
    faqs: [
      {
        question: "Does CSS minification break calc() or media queries?",
        answer: "Standard minifiers keep required spaces inside calc() operators and media query conditions intact. Always test your minified stylesheet in your target browsers.",
      },
      {
        question: "How much size does CSS minification typically save?",
        answer: "Depending on comments and formatting, CSS minification commonly reduces raw file size by 15% to 35% before Gzip or Brotli compression.",
      },
    ],
    relatedToolSlugs: ["javascript-minifier", "html-formatter", "json-formatter"],
    relatedArticleSlugs: ["how-to-improve-website-performance", "html-vs-css-vs-javascript", "frontend-vs-backend-development"],
  },
  {
    slug: "javascript-minifier",
    name: "JavaScript Minifier",
    shortDescription: "Strip JS comments and extra whitespace safely while preserving strings and regexes.",
    description:
      "Compress JavaScript snippets for faster delivery by removing single-line and block comments plus unnecessary whitespace without corrupting string literals or template strings.",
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
    shortDescription: "Generate cryptographically secure UUID v4 identifiers in bulk with format options.",
    description:
      "Create 1 to 100 RFC 4122 Version 4 UUIDs using Web Crypto randomness, with toggles for uppercase, hyphens, and URN prefix formatting.",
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
    shortDescription: "Count words, characters, sentences, paragraphs, reading time, and keyword density.",
    description:
      "Analyze articles, essays, documentation, and social posts in real time for word count, sentence count, estimated reading and speaking time, and top repeated words.",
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
    shortDescription: "Track exact character counts, UTF-8 byte length, and SEO/social character limits.",
    description:
      "Count characters with and without spaces, inspect UTF-8 byte sizes, and check progress against common SEO meta title, meta description, and social post limits.",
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
    shortDescription: "Convert text between UPPER, lower, Title, camelCase, snake_case, and kebab-case.",
    description:
      "Transform variable names, headings, and paragraphs across 9 popular text and programming naming conventions with one click.",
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
    shortDescription: "Create clean, SEO-friendly URL slugs from titles and Unicode strings.",
    description:
      "Turn article headlines, product names, and accented phrases into clean, lowercase, URL-safe slugs with customizable separators.",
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
    shortDescription: "Generate clean placeholder paragraphs, sentences, or words for UI mockups.",
    description:
      "Create customizable placeholder copy in paragraphs, sentences, or words, with optional HTML <p> tags for wireframes and layout testing.",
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
    shortDescription: "Write Markdown and preview rendered HTML live with safe sanitization and export.",
    description:
      "Edit Markdown headings, lists, code blocks, links, blockquotes, and tables alongside a real-time styled preview and HTML export.",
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
    shortDescription: "Remove duplicate lines from lists, logs, or CSVs while keeping original order.",
    description:
      "Deduplicate multi-line text lists, emails, IDs, or log entries with options for case sensitivity, whitespace trimming, and blank-line removal.",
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
    shortDescription: "Sort lines alphabetically, numerically, by character length, reverse, or random.",
    description:
      "Organize multi-line lists using A–Z, Z–A, numeric, length-based, reversed, or shuffled ordering, with optional deduplication and case-insensitive sorting.",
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
    shortDescription: "Create customizable QR codes for URLs, text, or Wi-Fi and download PNG or SVG.",
    description:
      "Generate crisp, scannable QR codes locally in your browser with custom size, foreground/background colors, error correction levels, and instant PNG or SVG export.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "QrCode",
    keywords: ["qr code", "qr generator", "barcode", "png", "svg", "link"],
    popular: true,
    supportsDownload: true,
    exampleInput: "https://devtoolbox.example.com",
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
    shortDescription: "Generate high-entropy cryptographic passwords with customizable character sets.",
    description:
      "Create unpredictable passwords between 8 and 128 characters using Web Crypto randomness, complete with entropy bit calculations and batch generation.",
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
    shortDescription: "Compute percentages, percentage share, and percentage change with step-by-step math.",
    description:
      "Solve everyday percentage problems cleanly: find X% of Y, determine what percentage X is of Y, and calculate percentage increase or decrease.",
    category: "productivity",
    categoryLabel: "Productivity Tools",
    iconName: "Percent",
    keywords: ["percentage", "percent", "discount", "growth", "ratio", "calculator"],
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
    ],
    relatedToolSlugs: ["unit-converter", "age-calculator", "date-difference-calculator"],
    relatedArticleSlugs: ["how-to-improve-website-performance", "programming-productivity-tips", "javascript-fundamentals"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    shortDescription: "Calculate exact chronological age in years, months, days, and next birthday countdown.",
    description:
      "Find your exact age as of today or any target date, including total days lived, day of the week born, and days remaining until your next birthday.",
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
    shortDescription: "Calculate exact duration, total days, weeks, and weekdays between two dates.",
    description:
      "Measure the exact span between a start date and end date in years, months, days, total days, weeks, and Monday–Friday business days.",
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
    shortDescription: "Convert length, weight, temperature, data storage, time, speed, and area instantly.",
    description:
      "Perform accurate bidirectional conversions across metric, imperial, and digital storage units with a single click swap and reference table.",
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

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));
}
