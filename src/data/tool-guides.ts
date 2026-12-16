import type { ToolGuideContent } from "@/types/tool";

export const TOOL_GUIDES: Record<string, ToolGuideContent> = {
  "json-formatter": {
    whatIs:
      "A JSON Formatter is a browser-based parser and serializer that converts compact or inconsistently indented JavaScript Object Notation (JSON) into clean, human-readable text—or compresses formatted JSON back into a single-line payload.",
    keyFeatures: [
      "Strict RFC 8259 syntax parsing via the native JSON.parse engine with line and column error pinpointing.",
      "Configurable indentation width: 2 spaces, 4 spaces, or tab characters.",
      "Deep recursive alphabetical key sorting for deterministic configuration diffs.",
      "One-click minification and .json file download without uploading payloads to any server.",
    ],
    useCases: [
      "Inspecting minified REST or GraphQL API responses copied from browser DevTools Network logs.",
      "Standardizing package.json, tsconfig.json, or Kubernetes/Terraform JSON templates before committing.",
      "Sorting object keys alphabetically so git diff highlights real value changes instead of key ordering.",
    ],
    commonMistakes: [
      "Leaving a trailing comma after the final property or array item, which violates RFC 8259.",
      "Using single quotes ('key') or unquoted JavaScript object keys instead of standard double quotes.",
      "Pasting escaped JSON log strings (wrapped in outer quotes with \\\") without unescaping first.",
    ],
    limitationsAndSecurity: [
      "Comments (// or /* */) and undefined/NaN values are invalid in standard JSON and will fail parsing.",
      "JavaScript numbers are IEEE-754 double-precision floats; integers exceeding 2^53 - 1 (9,007,199,254,740,991) may lose precision when parsed by JSON.parse.",
      "All parsing runs strictly in your browser tab so bearer tokens or staging payloads never leave your machine.",
    ],
    sampleExample: {
      title: "Beautifying a compact webhook payload",
      inputLabel: "Minified Input",
      input: '{"event":"invoice.paid","amount":4900,"currency":"USD","meta":{"retry":0}}',
      outputLabel: "Formatted Output (2 spaces)",
      output:
        '{\n  "event": "invoice.paid",\n  "amount": 4900,\n  "currency": "USD",\n  "meta": {\n    "retry": 0\n  }\n}',
      notes: "Use Minify JSON afterward if you need to paste the edited object back into an environment variable.",
    },
  },
  "json-validator": {
    whatIs:
      "The JSON Validator verifies whether a text document strictly conforms to RFC 8259 JSON grammar and inspects its structural depth, key count, root type, and UTF-8 byte size.",
    keyFeatures: [
      "Translates native JavaScript parser character offsets into exact line and column coordinates.",
      "Reports root data type (Object, Array, or primitive), total nested object keys, maximum depth, and payload byte size.",
      "Highlights common non-standard extensions such as trailing commas or comments immediately.",
    ],
    useCases: [
      "Verifying hand-edited configuration files before pushing to CI/CD pipelines.",
      "Diagnosing HTTP 400 Bad Request errors caused by malformed JSON request bodies.",
      "Checking payload byte sizes and nesting depth against API gateway limits.",
    ],
    commonMistakes: [
      "Confusing JSON5 or JSONC (which allow comments and trailing commas) with strict JSON.",
      "Copying smart/curly quotes (“ ”) from rich-text editors or chat apps into a JSON file.",
      "Including raw unescaped line breaks or tab characters inside JSON string literals.",
    ],
    limitationsAndSecurity: [
      "This tool validates JSON syntax and structural metrics; to enforce required fields or data types against a contract, use the JSON Schema Validator.",
      "Extremely deeply nested documents (thousands of levels) may hit browser call-stack recursion limits.",
    ],
    sampleExample: {
      title: "Detecting a trailing comma error",
      inputLabel: "Invalid JSON Input",
      input: '{\n  "service": "auth",\n  "port": 8080,\n}',
      outputLabel: "Diagnostic Result",
      output: "Invalid JSON at line 4, column 1: Unexpected token '}' (trailing comma after 8080)",
      notes: "Removing the comma after 8080 produces a valid 2-key object (depth 1).",
    },
  },
  "base64-encoder-decoder": {
    whatIs:
      "A Base64 Encoder & Decoder converts UTF-8 text into 64-character ASCII strings (or URL-safe Base64 variants) and reverses valid Base64 payloads back into readable text.",
    keyFeatures: [
      "Full UTF-8 multi-byte support using TextEncoder and TextDecoder—handles emojis and international scripts without crashing.",
      "Toggle between standard RFC 4648 (+ and /) and URL-safe Base64 (- and _ without trailing = padding).",
      "Instant Swap button to verify round-trip encoding and decoding in one click.",
    ],
    useCases: [
      "Constructing or inspecting HTTP Basic Authorization headers (Authorization: Basic <base64>).",
      "Decoding Base64url-encoded header and payload segments inside JSON Web Tokens (JWTs).",
      "Safely embedding small text configurations inside environment variables or query parameters.",
    ],
    commonMistakes: [
      "Treating Base64 as encryption—anyone can decode a Base64 string back to plaintext immediately.",
      "Using standard window.btoa() in browser code on Unicode text, which throws InvalidCharacterError for code points above U+00FF.",
      "Forgetting that URL-safe Base64 replaces + and / with - and _ and often strips = padding.",
    ],
    limitationsAndSecurity: [
      "Base64 increases payload size by roughly 33% (3 bytes become 4 ASCII characters).",
      "Never store passwords or API secrets encoded only in Base64; use proper encryption or hashing.",
      "Decoding malformed Base64 or non-UTF-8 raw binary bytes triggers a clear decoding error.",
    ],
    sampleExample: {
      title: "Encoding UTF-8 text with non-ASCII characters",
      inputLabel: "Plain Text (UTF-8)",
      input: "cafe €100",
      outputLabel: "Standard Base64",
      output: "Y2FmZSDigqwxMDA=",
      notes: "Enable URL-Safe Base64 to omit '=' padding and keep the string safe in query parameters.",
    },
  },
  "url-encoder-decoder": {
    whatIs:
      "The URL Encoder & Decoder converts reserved characters and UTF-8 symbols into percent-encoded triplets (%XX) per RFC 3986 and parses query strings into an easy-to-read key/value table.",
    keyFeatures: [
      "Supports both Component mode (encodeURIComponent) and Full URL mode (encodeURI).",
      "Automatic query parameter extraction table showing decoded keys and values.",
      "Live UTF-8 input and output byte size counters plus malformed-% error reporting.",
    ],
    useCases: [
      "Escaping nested redirect URLs inside ?next=... or ?callback=... query parameters.",
      "Debugging OAuth authorization URLs or webhook endpoints with multiple encoded parameters.",
      "Decoding analytics UTM parameters or search queries copied from server access logs.",
    ],
    commonMistakes: [
      "Using encodeURI() on a query parameter value—it leaves &, =, and ? unencoded and breaks parameter parsing.",
      "Double-encoding an already percent-encoded URL, turning %20 into %2520.",
      "Assuming + always decodes to a space in path segments (form-urlencoded uses +, whereas RFC 3986 URI encoding uses %20).",
    ],
    limitationsAndSecurity: [
      "URL encoding provides syntactic safety, not XSS protection—always sanitize decoded values before rendering in HTML.",
      "Incomplete percent sequences (such as '%2' or '%ZZ') are rejected by decodeURIComponent with a clear diagnostic.",
    ],
    sampleExample: {
      title: "Encoding a search query parameter",
      inputLabel: "Component Input",
      input: "json & csv tools (2026)",
      outputLabel: "Percent-Encoded Output",
      output: "json%20%26%20csv%20tools%20(2026)",
      notes: "Use Component mode for individual parameter values and Full URL mode when keeping https:// and / intact.",
    },
  },
  "html-formatter": {
    whatIs:
      "The HTML Formatter parses raw, single-line, or poorly indented HTML markup and prints a cleanly nested hierarchy—or strips whitespace and comments for compact output.",
    keyFeatures: [
      "Respects HTML5 void elements (<br>, <img>, <meta>, <link>, <hr>, <input>) so indentation stays balanced.",
      "Supports 2-space or 4-space indentation plus one-click HTML minification.",
      "Downloads formatted output directly as a .html file.",
    ],
    useCases: [
      "Cleaning up minified HTML templates captured from email builders or CMS exports.",
      "Auditing nested div structures and missing closing tags during frontend debugging.",
      "Compressing static HTML snippets before embedding into JavaScript template strings.",
    ],
    commonMistakes: [
      "Writing unclosed non-void tags (like <p> or <div>), which shifts subsequent indentation levels.",
      "Minifying inline <pre> or <textarea> blocks without verifying preserved whitespace.",
    ],
    limitationsAndSecurity: [
      "Formatting does not sanitize untrusted HTML against XSS; never inject untrusted user markup into the DOM without sanitization.",
      "Complex inline <script> or <style> blocks inside HTML should be formatted separately with dedicated JS/CSS tools.",
    ],
    sampleExample: {
      title: "Indenting a compact HTML card",
      inputLabel: "Minified HTML",
      input: '<article><h2>Title</h2><p>Line one<br>Line two</p></article>',
      outputLabel: "Formatted HTML (2 spaces)",
      output: "<article>\n  <h2>\n    Title\n  </h2>\n  <p>\n    Line one\n    <br>\n    Line two\n  </p>\n</article>",
    },
  },
  "css-minifier": {
    whatIs:
      "The CSS Minifier & Beautifier compresses stylesheets by stripping comments and redundant whitespace while preserving quoted strings, CSS custom properties (--var), and calc() operator spacing—and also reformats minified CSS back into readable rules.",
    keyFeatures: [
      "Dual mode: Minify CSS for production byte savings or Beautify CSS with 2-space or 4-space indentation.",
      "Preserves quoted strings, CSS custom properties, and required whitespace around + and - operators inside calc(...).",
      "Displays original byte size, output byte size, and exact percentage saved for quick CSS minification tests.",
    ],
    useCases: [
      "Shrinking inline critical CSS before embedding in <style> tags to reduce transfer size and improve First Contentful Paint.",
      "Running a quick CSS minification test to estimate byte savings before configuring a build pipeline.",
      "Unpacking a minified third-party .min.css bundle during layout debugging.",
    ],
    commonMistakes: [
      "Stripping spaces around + or - inside CSS calc(100% - var(--gap)), which invalidates the expression in browsers.",
      "Relying on manual minification for multi-file apps instead of integrating PostCSS or Lightning CSS in CI/CD.",
    ],
    limitationsAndSecurity: [
      "Does not rewrite color hex codes, merge duplicate selectors, or perform vendor-prefix transformations.",
      "Minification reduces raw transfer size, though production servers should also enable Brotli or Gzip compression for maximum savings.",
      "Avoid minifying invalid CSS with unclosed braces or unterminated /* comments.",
    ],
    sampleExample: {
      title: "Minifying a stylesheet with custom properties and calc()",
      inputLabel: "Source CSS (95 bytes)",
      input: "/* Card */\n:root {\n  --gap: 24px;\n}\n.box {\n  width: calc(100% - var(--gap));\n  padding: 16px;\n}",
      outputLabel: "Minified CSS (65 bytes — 32% smaller)",
      output: ":root{--gap:24px}.box{width:calc(100% - var(--gap));padding:16px}",
      notes: "Custom properties (--gap) and spaces around '-' inside calc() remain intact per the CSS Values specification.",
    },
  },
  "javascript-minifier": {
    whatIs:
      "The JavaScript Minifier uses a character-aware lexical scanner to strip single-line comments, block comments, and redundant whitespace while keeping string literals, template literals, and URLs intact.",
    keyFeatures: [
      "Protects '//' inside strings (such as 'https://example.com') from being mistaken for comments.",
      "Retains necessary newlines between identifiers to avoid breaking automatic semicolon insertion (ASI).",
      "Shows original vs. minified byte counts and exports directly to .min.js.",
    ],
    useCases: [
      "Compressing lightweight bookmarklets, embed widgets, or inline initialization scripts.",
      "Quickly trimming comments from standalone helper snippets before sharing.",
    ],
    commonMistakes: [
      "Using naive regexes like code.replace(/\\/\\/.*$/gm, '') which corrupt URLs inside strings.",
      "Omitting semicolons in multi-line code before minification without an AST parser.",
    ],
    limitationsAndSecurity: [
      "Performs safe comment and whitespace compression only—it does not rename variables, tree-shake, or transpile modern syntax.",
      "For production web applications, always use an AST-based bundler such as webpack, Vite, esbuild, or SWC.",
    ],
    sampleExample: {
      title: "Minifying a helper function with a URL string",
      inputLabel: "Source JS",
      input: '// Build API URL\nfunction apiUrl(id) {\n  return "https://api.example.com/" + id;\n}',
      outputLabel: "Minified JS",
      output: 'function apiUrl(id){return"https://api.example.com/"+id;}',
    },
  },
  "uuid-generator": {
    whatIs:
      "The UUID Generator creates 1 to 100 RFC 4122 Version 4 Universally Unique Identifiers directly in your browser using the Web Crypto API.",
    keyFeatures: [
      "Backed by crypto.randomUUID() for 122 bits of cryptographically strong randomness.",
      "Bulk generation (1–100 IDs) with toggles for uppercase, hyphen removal, and urn:uuid: prefix.",
      "One-click copy and .txt download.",
    ],
    useCases: [
      "Seeding primary keys in PostgreSQL, MySQL, or MongoDB development fixtures.",
      "Generating unique Idempotency-Key headers when testing payment or webhook APIs.",
      "Creating correlation IDs or test tenant identifiers.",
    ],
    commonMistakes: [
      "Using Math.random() to construct UUIDs, which is not cryptographically unpredictable and risks collisions.",
      "Assuming UUID v4 values sort chronologically (use UUID v7 or ULID when time-ordered B-tree indexes are needed).",
    ],
    limitationsAndSecurity: [
      "UUID v4 proves uniqueness, not secrecy—do not use a bare UUID as an unauthenticated access token unless sufficient entropy and rate limiting are enforced.",
    ],
    sampleExample: {
      title: "Generating standard vs. compact uppercase UUIDs",
      inputLabel: "Settings",
      input: "Count: 2, Uppercase: true, Hyphens: false",
      outputLabel: "Generated Output",
      output: "F47AC10B58CC4372A5670E02B2C3D479\n9B1DEB4D3B7D4BAD9BDD2B0D7B3DCB6D",
    },
  },
  "word-counter": {
    whatIs:
      "The Word Counter analyzes essays, documentation, and blog drafts in real time—reporting word count, character counts, sentence and paragraph totals, estimated reading/speaking duration, and top repeated keywords.",
    keyFeatures: [
      "Real-time counts for words, characters (with and without spaces), sentences, and paragraphs.",
      "Estimated reading time (225 words/min) and speaking time (130 words/min).",
      "Automatic top repeated keyword detection excluding common English stop words.",
    ],
    useCases: [
      "Checking article length against editorial targets or academic word limits.",
      "Estimating talk duration for conference presentations or video scripts.",
      "Spotting overused words while editing technical documentation.",
    ],
    commonMistakes: [
      "Assuming hyphenated compounds count identically across every word processor (whitespace splitting vs. punctuation splitting).",
      "Ignoring reading time when writing long-form tutorials.",
    ],
    limitationsAndSecurity: [
      "Counts are calculated in memory; drafts are cleared when you reset or close the tab.",
      "Keyword extraction targets ASCII alphanumeric tokens and ignores punctuation.",
    ],
    sampleExample: {
      title: "Analyzing a short release note",
      inputLabel: "Sample Text",
      input: "DevToolBox runs locally in your browser. Zero server uploads.",
      outputLabel: "Computed Metrics",
      output: "Words: 9 | Characters: 61 | No Spaces: 53 | Sentences: 2 | Reading Time: 1 min",
    },
  },
  "character-counter": {
    whatIs:
      "The Character Counter measures exact character length alongside UTF-8 byte size and compares your text visually against common SEO title (60), meta description (160), and social post (280) thresholds.",
    keyFeatures: [
      "Simultaneous display of total characters, characters without spaces, UTF-8 bytes, words, and line count.",
      "Live progress bars for SEO Meta Title, SEO Meta Description, and Social Post limits.",
    ],
    useCases: [
      "Crafting search meta titles and descriptions that won't truncate in Google search snippets.",
      "Checking whether Unicode strings fit inside fixed-byte database columns (e.g., MySQL utf8mb4 limits).",
    ],
    commonMistakes: [
      "Assuming 1 character always equals 1 byte—emojis and accented characters take 2 to 4 bytes in UTF-8.",
      "Forgetting that spaces and punctuation count toward character limits.",
    ],
    limitationsAndSecurity: [
      "JavaScript string .length counts UTF-16 code units, so certain surrogate-pair emojis count as 2 characters in .length while occupying 4 bytes in UTF-8.",
    ],
    sampleExample: {
      title: "Checking a meta description with emojis",
      inputLabel: "Input Text",
      input: "Fast JSON & Base64 tools 🚀",
      outputLabel: "Metrics",
      output: "Characters: 27 | Without Spaces: 22 | UTF-8 Bytes: 29 | SEO Meta Description: 27/160",
    },
  },
  "case-converter": {
    whatIs:
      "The Case Converter transforms text and programming identifiers across nine common casing styles—UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE.",
    keyFeatures: [
      "Automatically detects camelCase, PascalCase, underscore, and hyphen word boundaries before converting.",
      "Applies editorial Title Case rules (keeping minor conjunctions and prepositions lowercase inside titles).",
      "One-click copy and .txt export.",
    ],
    useCases: [
      "Converting snake_case SQL/Python fields into camelCase TypeScript interfaces.",
      "Fixing accidentally Caps-Locked paragraphs back to Sentence case.",
      "Normalizing article headlines into consistent Title Case.",
    ],
    commonMistakes: [
      "Applying Title Case blindly to code snippets containing acronyms like API or HTTP without reviewing casing.",
      "Forgetting to split camelCase before converting to snake_case.",
    ],
    limitationsAndSecurity: [
      "Acronyms like 'HTMLParser' split at lowercase-to-uppercase boundaries; review acronym capitalization when converting identifiers.",
    ],
    sampleExample: {
      title: "Converting a mixed phrase to programming conventions",
      inputLabel: "Input",
      input: "user_profile_id",
      outputLabel: "camelCase / PascalCase / kebab-case",
      output: "userProfileId  |  UserProfileId  |  user-profile-id",
    },
  },
  "text-to-slug": {
    whatIs:
      "The Text to Slug Converter transforms article titles, product names, and accented Unicode strings into clean, lowercase, URL-safe permalinks.",
    keyFeatures: [
      "Applies Unicode NFKD normalization to strip diacritic marks (converting café → cafe).",
      "Configurable hyphen (-) or underscore (_) separator, optional stop-word removal, and max length truncation.",
      "Displays a live preview URL.",
    ],
    useCases: [
      "Generating SEO-friendly blog post slugs and documentation anchor IDs.",
      "Sanitizing user-submitted titles into safe filenames or S3 object keys.",
    ],
    commonMistakes: [
      "Using underscores instead of hyphens in web URLs (search engines treat hyphens as word separators).",
      "Changing live published URL slugs without setting up 301 redirects.",
    ],
    limitationsAndSecurity: [
      "Non-Latin scripts without ASCII decomposition are stripped; transliterate non-Latin languages before slugifying if needed.",
    ],
    sampleExample: {
      title: "Turning an accented headline into an SEO slug",
      inputLabel: "Title Input",
      input: "Café Guide: 10 JSON & API Tips (2026)!",
      outputLabel: "Generated Slug",
      output: "cafe-guide-10-json-api-tips-2026",
    },
  },
  "lorem-ipsum-generator": {
    whatIs:
      "The Lorem Ipsum Generator produces customizable placeholder text in paragraphs, sentences, or words—with optional HTML <p> wrapping—for layout prototyping and typography checks.",
    keyFeatures: [
      "Choose between 1–50 paragraphs, sentences, or words.",
      "Toggle classic 'Lorem ipsum dolor sit amet...' opening and optional <p> HTML tags.",
    ],
    useCases: [
      "Testing line wrapping, card height alignment, and responsive overflow in UI wireframes.",
      "Populating mockup blog templates before final copywriting arrives.",
    ],
    commonMistakes: [
      "Accidentally deploying Lorem Ipsum placeholder copy to production or indexed pages.",
    ],
    limitationsAndSecurity: [
      "Never leave placeholder text on live public routes; search engines and ad networks flag Lorem Ipsum as incomplete or low-value content.",
    ],
    sampleExample: {
      title: "Generating wrapped HTML placeholder paragraphs",
      inputLabel: "Options",
      input: "Type: Paragraphs, Count: 1, Wrap in <p> tags: true",
      outputLabel: "Generated Output",
      output: "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>",
    },
  },
  "markdown-previewer": {
    whatIs:
      "The Markdown Previewer lets you author Markdown headings, lists, code blocks, tables, blockquotes, strikethrough, and links alongside a live sanitized HTML preview and export.",
    keyFeatures: [
      "Supports headings (H1–H6), bold, italic, strikethrough (~~text~~), inline code, fenced code blocks, tables, lists, blockquotes, and links.",
      "Escapes raw HTML tags before rendering and blocks unsafe javascript:/data: link schemes to prevent XSS.",
      "Switch between Visual Preview and Sanitized HTML source with one-click .html download.",
    ],
    useCases: [
      "Drafting GitHub README.md files, changelogs, and release notes with instant visual verification.",
      "Converting clean Markdown notes into sanitized HTML snippets.",
    ],
    commonMistakes: [
      "Rendering untrusted Markdown via permissive parsers that allow raw <script> or onclick= attributes.",
      "Forgetting a blank line before fenced code blocks or lists.",
    ],
    limitationsAndSecurity: [
      "Raw HTML tags entered inside Markdown are intentionally escaped as literal text to guarantee XSS safety.",
    ],
    sampleExample: {
      title: "Rendering a Markdown table and inline code",
      inputLabel: "Markdown Input",
      input: "## Release\nUse `npm run build`.\n\n| Env | Ready |\n| --- | --- |\n| Prod | Yes |",
      outputLabel: "Sanitized HTML",
      output: "<h2>Release</h2>\n<p>Use <code>npm run build</code>.</p>\n<table>...</table>",
    },
  },
  "duplicate-line-remover": {
    whatIs:
      "The Duplicate Line Remover scans multi-line text lists, logs, or CSV columns and removes repeated lines while preserving the original order of first appearance.",
    keyFeatures: [
      "Configurable case-sensitivity, leading/trailing whitespace trimming, and empty-line removal.",
      "Reports exact counts for original lines, unique lines kept, and duplicate lines removed.",
    ],
    useCases: [
      "Deduplicating email lists, IP logs, or SKU identifiers exported from monitoring tools.",
      "Cleaning repeated lines in .env files or ignore lists.",
    ],
    commonMistakes: [
      "Leaving trailing spaces on lines, which makes visually identical lines appear distinct unless 'Trim whitespace' is checked.",
    ],
    limitationsAndSecurity: [
      "Runs locally in memory; suitable for tens of thousands of lines without server uploads.",
    ],
    sampleExample: {
      title: "Deduplicating case-insensitive tags",
      inputLabel: "Input (4 lines)",
      input: "react\nnextjs\nReact\ntypescript",
      outputLabel: "Output (3 unique, 1 removed)",
      output: "react\nnextjs\ntypescript",
    },
  },
  "text-sorter": {
    whatIs:
      "The Text Sorter organizes multi-line lists alphabetically (A–Z / Z–A), numerically, by line length, reversed, or cryptographically shuffled—with optional deduplication.",
    keyFeatures: [
      "8 sort modes including true numeric ordering (so 20 comes before 100).",
      "Case-insensitive collation, blank-line filtering, and inline deduplication.",
      "Unbiased Fisher–Yates shuffle powered by crypto.getRandomValues.",
    ],
    useCases: [
      "Alphabetizing dependency lists, glossary terms, or environment variable keys.",
      "Sorting numeric port lists or latency measurements without lexicographic '100 < 20' bugs.",
    ],
    commonMistakes: [
      "Using standard alphabetical sort on numbers, which places '100' before '20'.",
    ],
    limitationsAndSecurity: [
      "Non-numeric lines in Numeric mode are placed after numeric lines and sorted alphabetically.",
    ],
    sampleExample: {
      title: "Numeric sorting vs alphabetical sorting",
      inputLabel: "Input",
      input: "100\n20\n3",
      outputLabel: "Numeric (Low → High)",
      output: "3\n20\n100",
    },
  },
  "qr-code-generator": {
    whatIs:
      "The QR Code Generator encodes URLs, Wi-Fi payloads, or plain text into static, scannable QR codes right in your browser and exports crisp PNG or scalable vector SVG files.",
    keyFeatures: [
      "Customizable dimensions (180px–512px), foreground/background colors, and Reed–Solomon error correction (L, M, Q, H).",
      "Generates static QR codes with zero tracking redirects or expiration.",
      "Instant PNG and vector SVG downloads.",
    ],
    useCases: [
      "Adding scannable documentation or app download links to slide decks and print flyers.",
      "Sharing local staging URLs quickly between desktop and mobile devices during testing.",
    ],
    commonMistakes: [
      "Using low-contrast colors (like light yellow on white) or inverted dark backgrounds that fail older camera scanners.",
      "Relying on third-party 'dynamic' QR shorteners that expire or add paywalls later.",
    ],
    limitationsAndSecurity: [
      "Very long text payloads increase module density and require larger print sizes or lower error correction levels.",
      "Always test printed QR codes with multiple smartphone cameras before mass printing.",
    ],
    sampleExample: {
      title: "Creating a crisp SVG QR code for a production URL",
      inputLabel: "Payload & Settings",
      input: "https://www.devtool.quest | Size: 256px | Error Correction: M (15%)",
      outputLabel: "Output",
      output: "Static PNG data URL + scalable <svg> vector markup with zero redirect intermediaries.",
    },
  },
  "password-generator": {
    whatIs:
      "The Password Generator builds high-entropy random passwords between 8 and 64 characters using Web Crypto rejection sampling to eliminate modulo bias.",
    keyFeatures: [
      "Uses window.crypto.getRandomValues() with rejection sampling—never Math.random().",
      "Batch generation (1–10 passwords), ambiguous character exclusion (0, O, 1, l, I), and live entropy bit estimation.",
    ],
    useCases: [
      "Creating unique credentials for cloud dashboards, databases, and API admin panels.",
      "Generating strong passphrases or seed secrets during local setup.",
    ],
    commonMistakes: [
      "Choosing short 8-character passwords with complex symbol substitutions instead of 16+ random characters.",
      "Reusing generated passwords across multiple services.",
    ],
    limitationsAndSecurity: [
      "Generated passwords are never transmitted or saved; copy them straight into a reputable password manager.",
      "Calculated entropy assumes independent uniform character selection across the active character pool.",
    ],
    sampleExample: {
      title: "High-entropy 16-character credential",
      inputLabel: "Policy",
      input: "Length: 16 | Uppercase + Lowercase + Numbers + Symbols",
      outputLabel: "Strength Assessment",
      output: "~104 bits of entropy (Very Strong) across a 91-character pool.",
    },
  },
  "percentage-calculator": {
    whatIs:
      "The Percentage Calculator & Percentage Finder solves three essential percentage formulas simultaneously—X% of a number, what percent X is of Y, and percentage increase or decrease—showing every worked formula live.",
    keyFeatures: [
      "Percentage of a number: (X ÷ 100) × Y — ideal for shopping discounts, tips, and sales tax.",
      "Percentage finder: (X ÷ Y) × 100 — ideal for exam marks percentages and progress ratios.",
      "Percentage increase and decrease: ((New − Old) ÷ |Old|) × 100 with division-by-zero protection.",
    ],
    useCases: [
      "Calculating exam marks percentages (e.g., 425 out of 500 = 85%).",
      "Checking shopping discounts (e.g., 20% off $250 saves $50, final price $200) and price markups.",
      "Measuring bundle size reductions, API latency improvements, and month-over-month growth rates.",
    ],
    commonMistakes: [
      "Using the new value as the denominator instead of the original baseline when computing percentage change.",
      "Assuming a +20% increase followed by a -20% decrease returns to the original number (100 → 120 → 96).",
    ],
    limitationsAndSecurity: [
      "Uses standard IEEE-754 floating-point math rounded to 4 decimal places; verify statutory financial or tax figures independently.",
    ],
    sampleExample: {
      title: "Worked examples: discount, exam marks, and percentage change",
      inputLabel: "Three Common Percentage Queries",
      input: "1) 20% of 250 (discount)\n2) 425 is what % of 500 (exam marks)\n3) Change from 120 to 90 (decrease)\n4) Change from 80 to 100 (increase)",
      outputLabel: "Verified Results & Formulas",
      output:
        "1) (20 ÷ 100) × 250 = 50\n2) (425 ÷ 500) × 100 = 85%\n3) ((90 - 120) ÷ |120|) × 100 = -25% (decrease)\n4) ((100 - 80) ÷ |80|) × 100 = +25% (increase)",
      notes: "All three calculator modes update simultaneously above with zero server round-trips.",
    },
  },
  "age-calculator": {
    whatIs:
      "The Age Calculator computes exact chronological age in calendar years, months, and days—alongside total days lived, birth weekday, and a next-birthday countdown.",
    keyFeatures: [
      "UTC-normalized calendar arithmetic handles variable month lengths (28–31 days) and leap years accurately.",
      "Supports custom 'As Of' target dates for historical or future age checks.",
    ],
    useCases: [
      "Checking exact age eligibility as of a specific cutoff date.",
      "Calculating milestone anniversaries or total days elapsed since a launch date.",
    ],
    commonMistakes: [
      "Approximating age by dividing total days by 365, which drifts due to leap years.",
    ],
    limitationsAndSecurity: [
      "Computes strictly by calendar dates in UTC without time-of-day or timezone offsets.",
    ],
    sampleExample: {
      title: "Calculating chronological age",
      inputLabel: "DOB: 1998-05-14 | As Of: 2026-12-16",
      input: "Birth: 1998-05-14, Target: 2026-12-16",
      outputLabel: "Calculated Age",
      output: "28y 7m 2d · 10,443 days lived · Born on Thursday",
    },
  },
  "date-difference-calculator": {
    whatIs:
      "The Date Difference Calculator measures the exact duration between any two calendar dates in years, months, days, total days, weeks, and Monday–Friday business days.",
    keyFeatures: [
      "UTC midnight normalization avoids daylight saving time 23-hour/25-hour off-by-one bugs.",
      "Optional 'Include end date (+1 day)' toggle for inclusive sprint or leave calculations.",
    ],
    useCases: [
      "Planning sprint capacities and estimating weekday counts between project milestones.",
      "Verifying SLA contract durations and billing period day counts.",
    ],
    commonMistakes: [
      "Forgetting whether boundary dates are inclusive (Mon–Fri exclusive is 4 days; inclusive is 5 workdays).",
    ],
    limitationsAndSecurity: [
      "Business-day count includes all Monday–Friday weekdays and does not exclude regional public holidays.",
    ],
    sampleExample: {
      title: "Counting weekdays in a sprint",
      inputLabel: "2026-01-01 to 2026-12-31 (Exclusive)",
      input: "Start: 2026-01-01, End: 2026-12-31",
      outputLabel: "Breakdown",
      output: "11m 30d | 364 total days | 52w 0d | 260 weekdays (Mon–Fri)",
    },
  },
  "unit-converter": {
    whatIs:
      "The Unit Converter performs instant bidirectional conversions across Length, Weight, Temperature, Data Storage (SI decimal and IEC binary), Time, Speed, and Area, accompanied by a full reference table.",
    keyFeatures: [
      "Supports both decimal storage (KB, MB, GB = 1000^n) and binary storage (KiB, MiB, GiB = 1024^n).",
      "One-click unit swap and live comparison grid across all units in the selected category.",
    ],
    useCases: [
      "Converting cloud storage quotas between GiB and GB or Mbps to MB/s.",
      "Translating imperial measurements to metric standards in engineering specs.",
    ],
    commonMistakes: [
      "Confusing Megabytes (MB = 1,000,000 bytes) with Mebibytes (MiB = 1,048,576 bytes) when sizing memory or disks.",
    ],
    limitationsAndSecurity: [
      "Outputs are formatted up to 8 significant digits; verify high-precision scientific tolerances independently.",
    ],
    sampleExample: {
      title: "Comparing binary GiB vs decimal GB",
      inputLabel: "1 Gibibyte (GiB) to Gigabyte (GB)",
      input: "1 GiB → GB",
      outputLabel: "Converted Result",
      output: "1.0737418 GB (1,073,741,824 bytes)",
    },
  },
  "json-to-csv": {
    whatIs:
      "The JSON to CSV Converter transforms JSON arrays of objects into RFC 4180 compliant CSV or TSV spreadsheets, automatically flattening nested objects with dot notation and rendering a live table preview.",
    keyFeatures: [
      "Recursively flattens nested JSON objects (e.g., user.address.city) or keeps them serialized as JSON strings.",
      "Supports Comma (,), Semicolon (;), and Tab (TSV) delimiters with proper double-quote escaping.",
      "Generates an interactive preview table and downloads directly as .csv or .tsv.",
    ],
    useCases: [
      "Exporting paginated API responses or MongoDB/Firestore documents into Excel or Google Sheets.",
      "Preparing structured analytics payloads for BI tools and reporting pipelines.",
    ],
    commonMistakes: [
      "Passing heterogeneous JSON arrays without realizing missing keys in earlier objects become empty cells in the unified header union.",
      "Forgetting to quote fields containing commas or line breaks.",
    ],
    limitationsAndSecurity: [
      "Root JSON must be an array of objects (or a single object); primitive arrays are rejected.",
      "CSV formula injection note: values starting with =, +, -, or @ may be interpreted as formulas by spreadsheet software—audit untrusted input before opening in Excel.",
    ],
    sampleExample: {
      title: "Flattening nested JSON records into CSV",
      inputLabel: "JSON Array Input",
      input: '[{"id":1,"user":{"name":"Ada","role":"admin"}},{"id":2,"user":{"name":"Lin","role":"editor"}}]',
      outputLabel: "CSV Output",
      output: "id,user.name,user.role\n1,Ada,admin\n2,Lin,editor",
    },
  },
  "csv-to-json": {
    whatIs:
      "The CSV to JSON Converter parses RFC 4180 delimited text—including quoted commas, escaped double quotes (\"\"), and multiline cells—into structured JSON arrays.",
    keyFeatures: [
      "Stateful RFC 4180 CSV parser supporting commas, semicolons, tabs, and embedded newlines inside quotes.",
      "Optional automatic type coercion converts numbers, booleans (true/false), and null values cleanly.",
      "Supports headerless CSV (outputs arrays) or header-keyed object arrays, with 2/4-space indent and .json download.",
    ],
    useCases: [
      "Converting spreadsheet exports into JSON seed fixtures for frontend apps or test suites.",
      "Transforming semicolon-delimited European CSV exports into API-ready JSON payloads.",
    ],
    commonMistakes: [
      "Splitting CSV rows with .split(',')—which breaks whenever a text cell contains a comma inside quotes.",
      "Auto-converting leading-zero ZIP codes or IDs like '00421' into numbers (turn off auto-type to preserve exact strings).",
    ],
    limitationsAndSecurity: [
      "Malformed quotes (unterminated '\"') produce a clear parser error.",
      "Entirely client-side; sensitive customer exports never leave your browser.",
    ],
    sampleExample: {
      title: "Parsing quoted fields with type coercion",
      inputLabel: "CSV Input",
      input: 'id,name,notes,active\n101,"Ada, Lovelace","First ""programmer""",true',
      outputLabel: "JSON Output",
      output: '[\n  {\n    "id": 101,\n    "name": "Ada, Lovelace",\n    "notes": "First \\"programmer\\"",\n    "active": true\n  }\n]',
    },
  },
  "json-schema-validator": {
    whatIs:
      "The JSON Schema Validator checks whether a JSON document satisfies constraints defined in a JSON Schema—reporting exact JSON Pointer paths (#/property) for every failing rule.",
    keyFeatures: [
      "Validates types (string, number, integer, boolean, object, array, null), required fields, properties, and additionalProperties.",
      "Supports numeric bounds (minimum, maximum, exclusiveMinimum/Maximum), string minLength/maxLength/pattern, enum, const, uniqueItems, allOf, anyOf, and oneOf.",
      "Validates common string formats: email, uuid, date, date-time, uri, and ipv4.",
    ],
    useCases: [
      "Testing API request/response contracts against a JSON Schema before writing server code.",
      "Debugging schema rules for configuration files, webhook payloads, or form validators.",
    ],
    commonMistakes: [
      "Assuming additionalProperties defaults to false (in JSON Schema it defaults to true unless explicitly set to false).",
      "Using 'type': 'number' when only whole integers ('integer') should be permitted.",
    ],
    limitationsAndSecurity: [
      "Runs offline in your browser without external $ref network fetching; remote HTTP $ref links are not dereferenced.",
      "Recursion depth is capped at 40 levels to protect browser responsiveness.",
    ],
    sampleExample: {
      title: "Catching a missing required field and invalid email",
      inputLabel: "Document vs. Schema",
      input: 'Data: {"email": "bad-email", "seats": 0}\nSchema requires ["id","email","seats>=1"]',
      outputLabel: "Validation Errors",
      output: '#/id — Missing required property "id".\n#/email — String does not match expected format "email".\n#/seats — Value (0) is less than minimum (1).',
    },
  },
  "xml-formatter": {
    whatIs:
      "The XML Formatter & Validator parses XML documents using the browser's strict XML DOMParser to verify well-formed syntax and prints neatly indented—or minified—XML.",
    keyFeatures: [
      "Strict XML syntax checking via DOMParser('application/xml') with error reporting.",
      "Preserves XML declarations (<?xml ...?>), comments, CDATA sections, attributes, and inline leaf elements.",
      "Reports root element tag, total element count, and exports directly as .xml.",
    ],
    useCases: [
      "Inspecting SOAP payloads, RSS/Atom feeds, SVG markup, or sitemap.xml files.",
      "Validating Maven pom.xml or AndroidManifest.xml edits for unclosed tags.",
    ],
    commonMistakes: [
      "Leaving unescaped '&' characters inside XML text nodes (must be written as '&amp;').",
      "Using mismatched tag casing (<User>...</user>)—XML is strictly case-sensitive.",
    ],
    limitationsAndSecurity: [
      "Validates well-formedness only; external DTD or XSD schema fetching is disabled in browser DOMParser (preventing XXE network calls).",
    ],
    sampleExample: {
      title: "Formatting a compact XML snippet",
      inputLabel: "Minified XML",
      input: '<?xml version="1.0"?><catalog><book id="1"><title>Clean Code</title></book></catalog>',
      outputLabel: "Formatted XML (2 spaces)",
      output: '<?xml version="1.0"?>\n<catalog>\n  <book id="1">\n    <title>Clean Code</title>\n  </book>\n</catalog>',
    },
  },
  "unix-timestamp-converter": {
    whatIs:
      "The Unix Timestamp Converter translates epoch integers (in seconds or milliseconds since 1970-01-01T00:00:00Z) into human-readable UTC and local browser dates—and converts date/time pickers back into epoch numbers.",
    keyFeatures: [
      "Live ticking current Unix epoch readout in both seconds and milliseconds.",
      "Auto-detects 10-digit seconds vs. 13-digit milliseconds (or lets you lock the unit explicitly).",
      "Displays UTC, your local browser timezone, ISO 8601, and relative time offset.",
    ],
    useCases: [
      "Inspecting JWT exp/iat claims, Stripe webhook timestamps, and database created_at integers.",
      "Generating epoch expiration timestamps for Redis TTLs or API cache tests.",
    ],
    commonMistakes: [
      "Mixing seconds (10 digits, e.g., 1765886400) with milliseconds (13 digits, e.g., 1765886400000), resulting in dates in January 1970.",
      "Interpreting a local datetime string as UTC without checking timezone offsets.",
    ],
    limitationsAndSecurity: [
      "Local time display relies on your operating system's current timezone and DST rules.",
      "ECMAScript Date supports ±8,640,000,000,000,000 milliseconds around the Unix epoch.",
    ],
    sampleExample: {
      title: "Converting a JWT expiration timestamp",
      inputLabel: "Unix Timestamp (seconds)",
      input: "1765886400",
      outputLabel: "ISO 8601 UTC",
      output: "2025-12-16T12:00:00.000Z",
      notes: "Use the 'Interpret input as UTC' toggle when converting date pickers back to epoch seconds.",
    },
  },
  "cron-expression-generator": {
    whatIs:
      "The Cron Expression Generator builds, validates, and translates standard 5-field cron schedules into plain-English explanations alongside the next five upcoming execution timestamps.",
    keyFeatures: [
      "One-click common presets plus individual editors for Minute, Hour, Day of Month, Month, and Day of Week.",
      "Supports wildcards (*), lists (1,15), ranges (1-5), and step intervals (*/15).",
      "Computes the next 5 matching run times in both UTC and your local browser timezone.",
    ],
    useCases: [
      "Configuring GitHub Actions workflows, Vercel Cron Jobs, Kubernetes CronJobs, or Linux crontab.",
      "Verifying that weekday/day-of-month rules fire at the intended hour.",
    ],
    commonMistakes: [
      "Assuming cron runs in your local timezone—most cloud schedulers (including Vercel Cron & GitHub Actions) evaluate cron expressions in UTC.",
      "Specifying both Day-of-Month and Day-of-Week: standard POSIX cron treats them with OR logic (runs if either matches), not AND.",
      "Confusing 5-field Unix cron with 6-field Quartz/AWS EventBridge expressions that add seconds or years.",
    ],
    limitationsAndSecurity: [
      "Supports standard 5-field expressions; non-standard macros (@daily) and seconds fields are excluded.",
      "Lookahead searches up to 366 days from now in UTC.",
    ],
    sampleExample: {
      title: "Weekday morning batch job",
      inputLabel: "Cron Expression",
      input: "0 9 * * 1-5",
      outputLabel: "Plain-English Explanation",
      output: "At 09:00, on Monday, Tuesday, Wednesday, Thursday, Friday (scheduler timezone, typically UTC).",
    },
  },
  "regex-tester": {
    whatIs:
      "The Regex Tester evaluates JavaScript (ECMAScript) regular expressions against sample text in real time, highlighting matches inline and listing every captured group.",
    keyFeatures: [
      "Interactive flag toggles: g (global), i (ignore case), m (multiline), s (dotAll), and u (unicode).",
      "Inline match highlighting rendered safely with React elements (zero unsafe HTML injection).",
      "Detailed index, full match, and capture group ($1, $2, ...) breakdown table.",
    ],
    useCases: [
      "Validating input formats such as SKUs, semantic versions, or log line identifiers.",
      "Extracting structured fields from server logs using capture groups.",
    ],
    commonMistakes: [
      "Forgetting the 'g' (global) flag and wondering why only the first match is highlighted.",
      "Writing nested quantifiers like (a+)+ that can trigger catastrophic backtracking (ReDoS) on adversarial input.",
      "Forgetting that JavaScript regex behavior differs slightly from PCRE or Python (e.g., flag support).",
    ],
    limitationsAndSecurity: [
      "Matches are capped at 1,000 per run with zero-length match advancement to prevent infinite loops.",
      "Test suspicious user-facing patterns against worst-case inputs to avoid ReDoS in production.",
    ],
    sampleExample: {
      title: "Extracting email user and domain parts",
      inputLabel: "Pattern & Text",
      input: 'Pattern: /\\b([\\w.+-]+)@([\\w.-]+\\.[a-z]{2,})\\b/g\nText: Contact dev@devtool.quest',
      outputLabel: "Captured Match #1",
      output: 'Full: "dev@devtool.quest" | $1: "dev" | $2: "devtool.quest"',
    },
  },
  "base64-image-converter": {
    whatIs:
      "The Base64 Image Converter encodes local PNG, JPEG, WebP, GIF, or SVG image files into Data URLs / raw Base64 strings—and safely previews or downloads decoded Base64 image payloads.",
    keyFeatures: [
      "Reads local image files via the browser FileReader API with zero server uploads.",
      "Switches cleanly between Image → Base64 Data URL and Base64 → Live Image Preview + Download.",
      "Compares original image byte size against resulting Base64 character length.",
    ],
    useCases: [
      "Inlining tiny icons or email signatures directly inside CSS or HTML templates.",
      "Inspecting Base64-encoded image responses returned by document or OCR APIs.",
    ],
    commonMistakes: [
      "Embedding large photos (>50 KB) as Base64 in CSS or HTML, which bloats bundles by ~33% and bypasses browser image caching.",
      "Pasting raw Base64 bytes without the 'data:image/png;base64,' MIME prefix when testing in an <img> tag.",
    ],
    limitationsAndSecurity: [
      "Decode mode strictly allows image/* base64 Data URLs (png, jpeg, gif, webp, svg+xml) and blocks non-image MIME types.",
      "Files above 5 MB are blocked to keep browser memory responsive.",
    ],
    sampleExample: {
      title: "Converting a small SVG icon to a Data URL",
      inputLabel: "Image File",
      input: "badge.svg (145 bytes)",
      outputLabel: "Data URL",
      output: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmci...",
    },
  },
  "sha-hash-generator": {
    whatIs:
      "The SHA Hash Generator computes SHA-1, SHA-256, SHA-384, and SHA-512 cryptographic digests locally in your browser using the native Web Crypto subtle.digest API.",
    keyFeatures: [
      "Computes all four SHA digests simultaneously in real time with uppercase/lowercase hex toggles.",
      "Built-in Hash Comparison verifier checks an expected digest against the computed hashes.",
      "Uses native hardware-accelerated crypto.subtle.digest without sending secrets to any backend.",
    ],
    useCases: [
      "Computing SHA-256 checksums for configuration strings, webhook secrets, or integrity verification.",
      "Generating Content-Security-Policy (CSP) script hashes or comparing file/text signatures.",
    ],
    commonMistakes: [
      "Confusing hashing with encryption—cryptographic hashes are one-way digests and cannot be decrypted back into plaintext.",
      "Using bare SHA-256 without a slow salted KDF (like Argon2id or bcrypt) for storing user passwords.",
      "Using SHA-1 for new security signatures (SHA-1 has known practical collision attacks).",
    ],
    limitationsAndSecurity: [
      "Web Crypto requires a secure context (HTTPS or localhost).",
      "SHA-1 is provided strictly for legacy checksum compatibility and is marked deprecated for security use.",
    ],
    sampleExample: {
      title: "Computing SHA-256 for a string",
      inputLabel: "UTF-8 Input",
      input: "hello",
      outputLabel: "SHA-256 Hex Digest",
      output: "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
    },
  },
  "text-diff-checker": {
    whatIs:
      "The Text Diff Checker compares two blocks of text or code line-by-line using a Longest Common Subsequence (LCS) algorithm, highlighting added and removed lines with line numbers.",
    keyFeatures: [
      "Side-by-side Original and Modified editors with live +added, -removed, and unchanged counters.",
      "Optional 'Ignore extra whitespace' and 'Case-insensitive' normalization toggles.",
      "Exports a unified +/- diff snippet to clipboard or .diff file.",
    ],
    useCases: [
      "Comparing two versions of an .env, nginx.conf, or JSON config before deploying.",
      "Reviewing copy edits in documentation or API error messages.",
    ],
    commonMistakes: [
      "Comparing files that differ only in indentation without toggling 'Ignore extra whitespace', creating noisy diffs.",
    ],
    limitationsAndSecurity: [
      "Compares at line granularity; very large comparisons (>400,000 line-pair cells) fall back to fast index-by-index line diffing to avoid freezing the browser tab.",
    ],
    sampleExample: {
      title: "Comparing two JSON config revisions",
      inputLabel: "Original vs. Modified",
      input: '- "port": 3000\n+ "port": 8080',
      outputLabel: "Diff Stats",
      output: "+1 added  |  -1 removed  |  unchanged lines preserved with dual line numbers.",
    },
  },
  "html-entity-encoder-decoder": {
    whatIs:
      "The HTML Entity Encoder & Decoder escapes reserved HTML syntax characters (<, >, &, \", ') into safe character entities and decodes named, decimal (&#123;), and hex (&#x7B;) entities back into text.",
    keyFeatures: [
      "Encodes all five HTML-significant characters plus optional numeric entities for non-ASCII characters.",
      "Decodes via a pure lookup map and code-point parser—never uses innerHTML, making XSS execution impossible.",
      "Includes a quick entity reference bar and one-click Input/Output swap.",
    ],
    useCases: [
      "Displaying HTML code snippets literally inside blog posts, emails, or documentation pages.",
      "Decoding &amp;, &quot;, or &#39; entities scraped from XML feeds or legacy API responses.",
    ],
    commonMistakes: [
      "Decoding untrusted HTML entities via element.innerHTML in client code, which can trigger script execution if embedded markup is unescaped.",
      "Forgetting to escape '&' before '<' and '>', resulting in double-escaped '&amp;lt;'.",
    ],
    limitationsAndSecurity: [
      "Handles the core HTML/XML named entities and all valid Unicode numeric/hex entities safely without DOM execution.",
    ],
    sampleExample: {
      title: "Escaping an HTML snippet for safe display",
      inputLabel: "Raw HTML",
      input: '<a href="/tools?a=1&b=2">"DevTool"</a>',
      outputLabel: "Encoded Entities",
      output: "&lt;a href=&quot;/tools?a=1&amp;b=2&quot;&gt;&quot;DevTool&quot;&lt;/a&gt;",
    },
  },
};
