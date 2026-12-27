import type { Article } from "@/types/article";

export const PART3_TOOLING_PRODUCTIVITY_ARTICLES: Article[] = [
  {
    slug: "common-programming-mistakes",
    title: "Common Programming Mistakes and How to Fix Them",
    seoTitle: "Common Programming Mistakes and How to Fix Them",
    excerpt:
      "Recognize and prevent realistic software bugs—unvalidated JSON, unhandled fetch errors, floating-point currency math, UTC date traps, mutated state, and exposed secrets.",
    seoDescription:
      "Fix 10 common programming mistakes with incorrect vs. corrected JavaScript & TypeScript examples covering JSON validation, fetch(), dates, floats, and security.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Programming Mistakes", "Best Practices", "Debugging", "Code Quality", "Security"],
    authorName: "Elena Novak",
    authorRole: "Security & Platform Architect",
    publishedAt: "2026-11-02",
    updatedAt: "2026-12-27",
    readingTimeMin: 9,
    featured: true,
    relatedToolSlugs: ["json-validator", "regex-tester", "unix-timestamp-converter", "date-difference-calculator", "case-converter"],
    relatedArticleSlugs: [
      "javascript-fundamentals",
      "how-to-validate-json-data",
      "what-is-rest-api",
      "programming-productivity-tips",
    ],
    faqs: [
      {
        question: "What is the most common bug when calling REST APIs with JavaScript fetch()?",
        answer:
          "Forgetting to check response.ok before parsing JSON. fetch() only rejects on network failures, so 404 or 500 responses resolve normally and cause confusing parse errors unless you check if (!response.ok) first.",
      },
      {
        question: "Why does 0.1 + 0.2 not equal 0.3 in JavaScript and Python?",
        answer:
          "Binary IEEE-754 floating-point numbers cannot represent base-10 fractions like 0.1 or 0.2 exactly. Store currency amounts as integer minor units (cents) and format to decimals only for display.",
      },
      {
        question: "How can developers catch common bugs before code reaches production?",
        answer:
          "Enable TypeScript strict mode, run ESLint in CI, validate external JSON payloads with Zod or JSON Schema, normalize calendar math to UTC, and write unit tests for boundary inputs.",
      },
    ],
    content: `## Why Production Bugs Repeat—and How to Eliminate Them

Most production outages are not caused by obscure compiler quirks—they come from predictable patterns written under deadline pressure. Learning to spot these **common programming mistakes** during development and code review turns hours of incident debugging into routine 30-second fixes.

| Mistake Category | Symptom in Production | Reliable Prevention |
| --- | --- | --- |
| **Unvalidated JSON / API input** | \`TypeError: Cannot read properties of undefined\` | Validate boundaries with Zod or [JSON Validator](/tools/json-validator) |
| **Ignoring \`response.ok\` in \`fetch()\`** | Silent \`404\`/\`500\` treated as valid data | Throw on \`!res.ok\` before calling \`res.json()\` |
| **Floating-point currency math** | \`$19.999999999999996\` invoice totals | Store money as integer cents |
| **Local-timezone date parsing** | Off-by-one day bugs across timezones | Normalize calendar dates to UTC midnight |
| **In-place React state mutation** | UI fails to re-render after updates | Use immutable copies (\`map\`, \`filter\`, spread) |
| **Leaked \`NEXT_PUBLIC_\` secrets** | API keys exposed in browser bundles | Keep secrets strictly in server-only env vars |

## 1. Trusting Unvalidated User or API Input

Assuming an incoming JSON payload always contains expected fields leads straight to runtime crashes. Always validate syntax and shape at the boundary (see our [How to Validate JSON Guide](/blog/how-to-validate-json-data)):

\`\`\`typescript
// INCORRECT: crashes if payload.user is missing
function getEmail(payload: any) {
  return payload.user.email.toLowerCase();
}

// CORRECT: narrow and validate before reading nested properties
function getEmailSafe(payload: unknown): string | null {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "user" in payload &&
    typeof (payload as { user?: { email?: unknown } }).user?.email === "string"
  ) {
    return (payload as { user: { email: string } }).user.email.trim().toLowerCase();
  }
  return null;
}
\`\`\`

## 2. Ignoring \`response.ok\` in \`fetch()\` Calls

Unlike Axios, native \`fetch()\` does **not** reject on HTTP \`404\` or \`500\` responses—it only rejects on network failures:

\`\`\`javascript
// INCORRECT: tries to parse an HTML 502 error page as JSON
const data = await fetch("/api/orders").then((r) => r.json());

// CORRECT: check status first and surface actionable errors
const response = await fetch("/api/orders");
if (!response.ok) {
  throw new Error(\`API failed with HTTP \${response.status}\`);
}
const data = await response.json();
\`\`\`

## 3. Floating-Point Arithmetic for Currency

In IEEE-754 floating point, \`0.1 + 0.2 === 0.30000000000000004\`. Never sum prices as raw floats:

\`\`\`javascript
// INCORRECT: floating-point drift
const total = 0.1 + 0.2; // 0.30000000000000004

// CORRECT: compute in integer cents, format only at display time
const totalCents = 10 + 20; // 30
const formatted = \`$\${(totalCents / 100).toFixed(2)}\`; // "$0.30"
\`\`\`

## 4. Off-by-One and Timezone Bugs in Dates

Parsing \`new Date("2026-03-01")\` in UTC and reading \`.getDate()\` in a negative UTC offset shifts the date back to February 28. Always normalize calendar math to UTC—check exact spans with our [Date Difference Calculator](/tools/date-difference-calculator) or inspect epoch values with the [Unix Timestamp Converter](/tools/unix-timestamp-converter).

## 5. Mutating Shared React State Directly

\`\`\`javascript
// INCORRECT: mutates array in place; React skips re-render
items.push(newItem);
setItems(items);

// CORRECT: create a new array reference
setItems((prev) => [...prev, newItem]);
\`\`\`

## 6. Swallowing Errors Silently & Hardcoding Frontend Secrets

- **Never write empty \`catch (err) {}\` blocks:** Log structured error context and show a clear recovery message in the UI.
- **Never prefix secrets with \`NEXT_PUBLIC_\`:** Any variable prefixed with \`NEXT_PUBLIC_\` is compiled into client JavaScript visible in browser DevTools. Keep database URLs, admin passwords, and private API tokens strictly server-side.
- **Standardize naming conventions:** Avoid mixing \`user_id\` and \`userId\` in the same layer; convert cleanly with our [Case Converter](/tools/case-converter) and verify regex validation patterns with our [Regex Tester](/tools/regex-tester).

## Authoritative References

- [MDN Web Docs — Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [OWASP Top 10 Web Application Security Risks](https://owasp.org/www-project-top-ten/)`,
  },
  {
    slug: "useful-developer-tools-for-beginners",
    title: "Useful Developer Tools for Beginners: Build Faster Without Bloat",
    seoTitle: "Useful Developer Tools for Beginners (Complete List)",
    excerpt:
      "A curated checklist of essential everyday utilities—code editors, browser DevTools, JSON formatters, regex testers, Markdown previewers, and Git—for new programmers.",
    seoDescription:
      "Essential free developer tools for beginners: VS Code, browser DevTools, JSON Formatter & Validator, CSS Minifier, Regex Tester, Markdown Previewer, and Git.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Beginners", "Developer Tools", "Productivity", "Web Development"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-27",
    readingTimeMin: 8,
    featured: false,
    relatedToolSlugs: ["json-formatter", "css-minifier", "regex-tester", "lorem-ipsum-generator", "markdown-previewer"],
    relatedArticleSlugs: [
      "introduction-to-web-development",
      "introduction-to-git-and-github",
      "programming-productivity-tips",
      "common-programming-mistakes",
    ],
    faqs: [
      {
        question: "Do beginner developers need paid software to start coding?",
        answer:
          "No. Free tools like VS Code, Git, browser DevTools, Node.js, Python, and browser-based utilities on DevToolBox cover virtually every requirement from learning fundamentals to shipping production web apps.",
      },
      {
        question: "Why should I use browser-local online developer tools instead of server-based ones?",
        answer:
          "Browser-local utilities process JSON, Base64, URLs, and configs inside your browser's memory so staging tokens, API payloads, and private drafts are never uploaded to third-party servers.",
      },
    ],
    content: `## Great Tools Remove Friction So You Can Focus on Logic

When starting out in software development, you do not need dozens of paid subscriptions or complex desktop suites. A lean, standards-based toolkit covers 95% of everyday engineering tasks from day one:

| Category | Recommended Tool | What It Solves Daily |
| --- | --- | --- |
| **Code Editor** | VS Code / Zed | Syntax highlighting, TypeScript autocomplete, integrated terminal |
| **Browser Inspection** | Chrome / Firefox DevTools (\`F12\`) | Live CSS edits, Network status codes, Console debugging, Lighthouse |
| **API & Data Cleanup** | [JSON Formatter](/tools/json-formatter) & [JSON Validator](/tools/json-validator) | Pretty-printing and line-checking compact API payloads locally |
| **Encoding & URLs** | [URL Encoder](/tools/url-encoder-decoder) & [Base64 Tool](/tools/base64-encoder-decoder) | Escaping query params and inspecting UTF-8 Base64 tokens |
| **Pattern & Diff Checks** | [Regex Tester](/tools/regex-tester) & [Text Diff Checker](/tools/text-diff-checker) | Verifying regular expressions and comparing config file edits |
| **Documentation** | [Markdown Previewer](/tools/markdown-previewer) & [Word Counter](/tools/word-counter) | Polishing GitHub READMEs and checking meta character limits |

## 1. Master Your Code Editor & Terminal First

Learn five keyboard shortcuts in your first week—they save hours every month:

- **Quick file open** (\`Ctrl+P\` / \`Cmd+P\`): Jump to any file without clicking through folders.
- **Global search** (\`Ctrl+Shift+F\` / \`Cmd+Shift+F\`): Trace functions and error messages across the repo.
- **Multi-cursor edit** (\`Ctrl+D\` / \`Cmd+D\`): Rename repeated tokens cleanly in seconds.
- **Integrated terminal** (\`Ctrl+~\` / \`Ctrl+Backtick\`): Run \`npm run dev\`, \`git status\`, and tests side by side.

## 2. Use Browser DevTools Like a Pro

Pressing \`F12\` (or \`Cmd+Option+I\`) gives you immediate visibility into every web page:

- **Elements Panel:** Inspect semantic HTML landmarks and test CSS spacing changes live.
- **Network Panel:** Check exact HTTP status codes (\`200\`, \`301\`, \`400\`, \`500\`), headers, and JSON bodies (see our [HTTP Status Codes Guide](/blog/understanding-http-status-codes)).
- **Console & Lighthouse:** Catch runtime JavaScript errors and audit Core Web Vitals locally.

## 3. Keep Fast Browser-Side Utilities Bookmarked

Instead of spinning up a scratch script just to sort a list, minify a CSS snippet, or check an ISO timestamp, use single-purpose browser tools:

- Format messy markup with the [HTML Formatter](/tools/html-formatter) and shrink stylesheets with the [CSS Minifier](/tools/css-minifier).
- Generate wireframing copy with the [Lorem Ipsum Generator](/tools/lorem-ipsum-generator) (and always replace placeholder text before publishing!).
- Check SEO title and description lengths with the [Character Counter](/tools/character-counter).

## 4. Adopt Git Early—Even on Solo Projects

Version control lets you experiment freely on feature branches and revert broken experiments in one command. Follow our [Git and GitHub for Beginners Guide](/blog/introduction-to-git-and-github) to build clean commit habits from your very first repository.

## Authoritative References

- [Chrome DevTools Official Documentation](https://developer.chrome.com/docs/devtools/)
- [Visual Studio Code Tips and Tricks](https://code.visualstudio.com/docs/getstarted/tips-and-tricks)`,
  },
  {
    slug: "how-to-create-a-qr-code",
    title: "How to Create a QR Code: Static vs Dynamic, Error Correction & Print Tips",
    seoTitle: "How to Create a QR Code: Static vs Dynamic Guide",
    excerpt:
      "Learn how QR codes store URLs and text, what error correction levels (L, M, Q, H) mean, and how to export crisp PNG and SVG codes that never expire.",
    seoDescription:
      "Learn how to create static QR codes that never expire, compare L/M/Q/H error correction levels, encode Wi-Fi payloads, and export print-ready PNG or SVG.",
    category: "Productivity & Security",
    categorySlug: "productivity-security",
    tags: ["QR Code", "Productivity", "SVG", "Marketing"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-27",
    readingTimeMin: 7,
    featured: false,
    relatedToolSlugs: ["qr-code-generator", "base64-image-converter", "url-encoder-decoder", "text-to-slug"],
    relatedArticleSlugs: [
      "how-url-encoding-works",
      "useful-developer-tools-for-beginners",
      "how-to-generate-secure-passwords",
    ],
    faqs: [
      {
        question: "Do static QR codes ever expire?",
        answer:
          "No. A static QR code encodes your exact URL or text directly into the matrix pattern with no intermediary redirect server, so it works forever as long as your destination URL stays live.",
      },
      {
        question: "What is the minimum recommended print size for a QR code?",
        answer:
          "For close-range scanning (business cards, flyers, packaging), print QR codes at least 2 cm × 2 cm (0.8 × 0.8 inches) with a clean white quiet-zone border around all four sides.",
      },
      {
        question: "Should I download PNG or SVG for printed materials?",
        answer:
          "Always choose SVG for print design, posters, and banners because vector paths scale to any resolution without blurry pixel edges. Use PNG for slide decks, emails, or messaging apps.",
      },
    ],
    content: `## How QR Codes Work Under the Hood

A **QR (Quick Response) code** is a two-dimensional matrix barcode standardized under **ISO/IEC 18004**. Unlike 1D barcodes that store a few digits horizontally, QR codes encode URLs, plain text, vCards, or Wi-Fi credentials across both axes—complete with three corner finder patterns so smartphone cameras orient and decode them in milliseconds.

## Static vs. Dynamic QR Codes Compared

| Feature | Static QR Code | Dynamic QR Code (SaaS Shortlink) |
| --- | --- | --- |
| **Expiration** | Never expires | Breaks if subscription lapses or vendor shuts down |
| **Privacy** | Zero third-party tracking redirects | Vendor logs every user scan & IP |
| **Editable Target** | Fixed once printed | Redirect target can be edited later |
| **Best Use Case** | Docs, product manuals, permanent URLs, Wi-Fi | Short-lived paid ad campaigns needing scan analytics |

Create permanent, zero-tracking static codes locally in your browser with the [DevToolBox QR Code Generator](/tools/qr-code-generator).

## Choosing the Right Reed–Solomon Error Correction Level

| Level | Max Damage Recovery | Matrix Density | Recommended Use |
| --- | --- | --- | --- |
| **L** | ~7% | Lowest (easiest to scan small) | Clean digital screens & slide decks |
| **M** | ~15% | Balanced (default) | Flyers, business cards, brochures |
| **Q** | ~25% | Medium-high | Packaging, product labels, event badges |
| **H** | ~30% | Highest | Outdoor signage, stickers, harsh environments |

## Useful QR Payload Formats You Can Paste Directly

\`\`\`text
# 1. Clean HTTPS Website URL (keep short for lower module density)
https://www.devtool.quest/tools

# 2. Wi-Fi Auto-Join Payload (works on iOS & Android cameras)
WIFI:T:WPA;S:OfficeGuest;P:StrongPass2026;;

# 3. Direct Email Composition
mailto:support@devtool.quest?subject=Feedback
\`\`\`

If your destination URL includes query parameters with spaces or symbols, verify percent-encoding first with our [URL Encoder & Decoder](/tools/url-encoder-decoder).

## Print & Contrast Checklist Before Mass Printing

- **Maintain high contrast:** Always use a dark foreground on a light background; inverted light-on-dark QR codes fail on older camera apps.
- **Preserve the quiet zone:** Keep an empty margin of at least 4 modules around all four sides so camera edge detection locks on cleanly.
- **Export SVG for print, PNG for slides:** If you need to inline a tiny generated QR icon inside HTML/CSS, convert it cleanly with our [Base64 Image Converter](/tools/base64-image-converter).
- **Test with two devices:** Always scan a printed proof on both iOS and Android before sending files to print.

## Authoritative References

- [ISO/IEC 18004 — QR Code Bar Code Symbology Specification](https://www.iso.org/standard/83389.html)
- [Denso Wave — QR Code Standardization & Error Correction](https://www.qrcode.com/en/about/error_correction.html)`,
  },
  {
    slug: "how-to-generate-secure-passwords",
    title: "How to Generate Secure Passwords: Entropy, Length, and Safe Storage",
    seoTitle: "How to Generate Secure Passwords: Entropy Guide",
    excerpt:
      "Understand why password length beats obscure character tricks, how Web Crypto cryptographic randomness works, and how developers hash passwords safely.",
    seoDescription:
      "Learn how password entropy is calculated, why 16+ random characters beat leetspeak, how Web Crypto avoids modulo bias, and how to hash passwords with Argon2id.",
    category: "Productivity & Security",
    categorySlug: "productivity-security",
    tags: ["Security", "Passwords", "Cryptography", "Privacy"],
    authorName: "Elena Novak",
    authorRole: "Security & Platform Architect",
    publishedAt: "2026-11-11",
    updatedAt: "2026-12-27",
    readingTimeMin: 8,
    featured: true,
    relatedToolSlugs: ["password-generator", "sha-hash-generator", "uuid-generator", "base64-encoder-decoder"],
    relatedArticleSlugs: [
      "base64-encoding-explained",
      "common-programming-mistakes",
      "how-to-create-a-qr-code",
    ],
    faqs: [
      {
        question: "Why is Math.random() unsafe for generating passwords or API tokens?",
        answer:
          "Math.random() is a non-cryptographic pseudorandom generator designed for speed, not unpredictability. Always use window.crypto.getRandomValues() in browsers or crypto.randomBytes() in Node.js.",
      },
      {
        question: "How long should a strong password be in 2026?",
        answer:
          "At least 16 random characters (over 100 bits of entropy across mixed character sets) for important accounts, stored uniquely in a password manager and paired with MFA.",
      },
      {
        question: "Should developers store user passwords using SHA-256?",
        answer:
          "No. Fast hashes like SHA-256 can be brute-forced at billions of guesses per second on GPUs. Always use a slow, memory-hard, salted password hashing algorithm such as Argon2id, scrypt, or bcrypt.",
      },
    ],
    content: `## Why Length and Unpredictability Beat Clever Substitutions

Humans are notoriously predictable at inventing "complex" passwords. Swapping \`a\` for \`@\` or capitalizing the first letter and adding \`2026!\` fools almost no modern password-cracking dictionary—attackers specifically encode common leetspeak rules into GPU cracking rigs.

What actually resists brute-force and dictionary attacks is **entropy**: choosing characters uniformly at random from a large pool over a generous length (\`Entropy = Length × log₂(PoolSize)\`).

## Password Strength & Entropy Reference Table

| Length (91-Char Pool) | Entropy (Bits) | Resistance to Offline GPU Cracking | Recommended Use |
| --- | --- | --- | --- |
| **8 characters** | ~52 bits | Weak (crackable if hash leaks) | Avoid |
| **12 characters** | ~78 bits | Moderate to Strong | Minimum for low-risk accounts |
| **16 characters** | ~104 bits | Very Strong (practically infeasible) | Banking, cloud, email, admin panels |
| **24+ characters** | ~156+ bits | Extreme | Master vault keys, database secrets |

Generate high-entropy credentials locally with our [Secure Password Generator](/tools/password-generator) (strictly ad-free and 100% browser-local).

## Generating Unbiased Random Passwords in JavaScript (Incorrect vs. Corrected)

\`\`\`javascript
// INCORRECT: Math.random() is NOT cryptographically secure
function insecureToken(len = 16) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

// CORRECT: Web Crypto with rejection sampling to eliminate modulo bias
function securePassword(length = 16, charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*") {
  const maxValid = Math.floor(256 / charset.length) * charset.length;
  const result = [];
  const buf = new Uint8Array(1);
  while (result.length < length) {
    crypto.getRandomValues(buf);
    if (buf[0] < maxValid) {
      result.push(charset[buf[0] % charset.length]);
    }
  }
  return result.join("");
}
\`\`\`

## Four Practical Rules for Everyday Security

1. **Never reuse passwords across sites:** Credential stuffing replays leaked email/password pairs from minor breaches against cloud and financial accounts.
2. **Use a dedicated password manager:** Memorize one strong master passphrase and let your manager generate and autofill unique 16–24 character passwords everywhere else.
3. **Enable Multi-Factor Authentication (MFA):** Passkeys, hardware security keys, or TOTP apps stop attackers even if a password leaks.
4. **Developers — hash with Argon2id or bcrypt, not bare SHA-256 or Base64:** Use our [SHA Hash Generator](/tools/sha-hash-generator) only for checksums and integrity verification, never bare password storage, and never treat [Base64 Encoding](/blog/base64-encoding-explained) as encryption.

## Authoritative References

- [NIST SP 800-63B — Digital Identity Guidelines (Memorized Secrets)](https://pages.nist.gov/800-63-3/sp800-63b.html)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [MDN Web Docs — Crypto.getRandomValues()](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues)`,
  },
  {
    slug: "introduction-to-git-and-github",
    title: "Introduction to Git and GitHub: Commits, Branches, and Pull Requests",
    seoTitle: "Git and GitHub for Beginners: Commits, Branches & PRs",
    excerpt:
      "Get comfortable with distributed version control—staging changes, writing clean commits, branching safely, resolving diffs, and collaborating with GitHub pull requests.",
    seoDescription:
      "Learn Git and GitHub fundamentals with practical CLI commands: init, status, commit, branching, pull requests, .gitignore security, and diff best practices.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Git", "GitHub", "Version Control", "Workflow"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-14",
    updatedAt: "2026-12-27",
    readingTimeMin: 8,
    featured: false,
    relatedToolSlugs: ["text-diff-checker", "markdown-previewer", "uuid-generator", "json-formatter"],
    relatedArticleSlugs: [
      "useful-developer-tools-for-beginners",
      "programming-productivity-tips",
      "common-programming-mistakes",
    ],
    faqs: [
      {
        question: "What is the difference between git pull and git fetch?",
        answer:
          "git fetch downloads new commits and branch metadata from the remote repository without modifying your local working files. git pull runs git fetch followed immediately by a merge (or rebase) into your current branch.",
      },
      {
        question: "What should never be committed to a Git repository?",
        answer:
          "Never commit .env files containing API keys or database passwords, private SSH keys, build output folders (.next, dist), or node_modules. Add them to .gitignore before your very first commit.",
      },
      {
        question: "How do I undo my last commit safely without losing my code changes?",
        answer:
          "Run git reset --soft HEAD~1 to move the branch pointer back one commit while keeping all your file edits staged in the index.",
      },
    ],
    content: `## Git vs. GitHub: Understanding the Difference

New developers often treat Git and GitHub as synonyms, but they play distinct roles in modern software engineering:

| Aspect | Git | GitHub |
| --- | --- | --- |
| **What It Is** | Distributed version control CLI running locally | Cloud platform hosting Git repositories |
| **Works Offline?** | Yes (commits, branches, diffs run locally) | Requires internet for push, pull requests, CI/CD |
| **Core Features** | Commits, branches, merges, tags, history | Pull requests, code review, Actions CI, Issues |

## Essential Everyday Git Commands

\`\`\`bash
# 1. Inspect working tree and staged changes
git status
git diff

# 2. Create and switch to a clean feature branch
git switch -c feat/markdown-preview

# 3. Stage specific files and record an atomic commit
git add src/components/MarkdownPreview.tsx
git commit -m "Add sanitized Markdown preview component"

# 4. Push branch to origin and open a Pull Request
git push -u origin feat/markdown-preview
\`\`\`

## Writing Commits and Pull Requests Teammates Appreciate

- **Keep commits atomic:** One logical change per commit makes \`git revert\` and \`git bisect\` effortless.
- **Write imperative subjects:** Prefer \`Fix UTC offset in age calculator\` over \`updates\` or \`fixed bug\`.
- **Inspect diffs before committing:** Compare config or JSON revisions quickly with our [Text Diff Checker](/tools/text-diff-checker) and keep JSON files consistently indented with the [JSON Formatter](/tools/json-formatter).
- **Guard secrets in \`.gitignore\`:** Exclude \`.env\`, \`.env.local\`, and \`node_modules/\` from commit zero.

## Documenting Repositories with Clean Markdown

Every strong repository begins with a clear \`README.md\` explaining setup commands, required environment variables, and architecture. Preview tables, code blocks, and headings locally before pushing using our [Markdown Previewer](/tools/markdown-previewer).

## Authoritative References

- [Pro Git Book (Official Free Reference)](https://git-scm.com/book/en/v2)
- [GitHub Docs — Pull Requests & Collaborative Workflow](https://docs.github.com/en/pull-requests)`,
  },
  {
    slug: "how-to-improve-website-performance",
    title: "How to Improve Website Performance: Core Web Vitals & CSS Minification",
    seoTitle: "Improve Website Speed: CSS Minification & CWV",
    excerpt:
      "Actionable engineering techniques to boost LCP, INP, and CLS—covering CSS minification, JavaScript compression, image sizing, server rendering, and caching.",
    seoDescription:
      "Boost Core Web Vitals (LCP, INP, CLS) with practical CSS minification examples, Gzip vs Brotli byte-savings benchmarks, font loading, and caching tips.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["Performance", "Minify CSS", "Core Web Vitals", "SEO", "Optimization"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-17",
    updatedAt: "2026-12-19",
    readingTimeMin: 9,
    featured: true,
    relatedToolSlugs: [
      "css-minifier",
      "javascript-minifier",
      "percentage-calculator",
      "base64-image-converter",
      "unit-converter",
    ],
    relatedArticleSlugs: [
      "html-vs-css-vs-javascript",
      "understanding-http-status-codes",
      "introduction-to-web-development",
      "frontend-vs-backend-development",
    ],
    faqs: [
      {
        question: "Does minifying CSS actually improve Core Web Vitals?",
        answer:
          "Yes. Because external stylesheets are render-blocking, shrinking CSS payload size by 15%–35% reduces download and CSSOM parse time, directly improving First Contentful Paint (FCP) and Largest Contentful Paint (LCP).",
      },
      {
        question: "Should I minify CSS if my host already enables Brotli or Gzip?",
        answer:
          "Yes. Minification strips comments, indentation, and redundant tokens before compression runs, producing a smaller compressed payload and reducing the work the browser CSS parser performs after decompression.",
      },
      {
        question: "How do I measure the exact percentage reduction after minifying CSS?",
        answer:
          "Our CSS Minifier automatically calculates original bytes, minified bytes, and percentage saved, or you can compare before-and-after bundle sizes with the DevToolBox Percentage Calculator.",
      },
      {
        question: "What causes Cumulative Layout Shift (CLS) on content sites with ads?",
        answer:
          "CLS usually happens when images lack explicit width/height attributes, web fonts swap without fallback metrics, or ad containers inject above content without a reserved min-height.",
      },
    ],
    content: `## Why Speed Directly Shapes User Retention and Search Quality

Fast websites feel effortless. Sluggish pages frustrate mobile visitors, increase bounce rates, and hurt Google's **Core Web Vitals**—the three field metrics used to evaluate real-world page experience:

| Core Web Vital | What It Measures | Good | Needs Improvement | Poor |
| --- | --- | --- | --- | --- |
| **LCP** (Largest Contentful Paint) | Time until main hero headline or image renders | ≤ 2.5 s | 2.5 s – 4.0 s | > 4.0 s |
| **INP** (Interaction to Next Paint) | Visual responsiveness after clicks, taps, or keystrokes | ≤ 200 ms | 200 ms – 500 ms | > 500 ms |
| **CLS** (Cumulative Layout Shift) | Unexpected layout jumps while loading | ≤ 0.1 | 0.1 – 0.25 | > 0.25 |

## How CSS Minification Speeds Up Initial Rendering

CSS is a **render-blocking resource**: browsers cannot paint styled pixels until they download and parse all referenced stylesheets into the CSSOM. When you **minify CSS**, you remove comments, line breaks, redundant whitespace, and trailing semicolons without changing how rules render.

### Before vs. After CSS Minification Example

Unminified stylesheet (246 bytes):

\`\`\`css
/* Hero card layout */
:root {
  --card-gap: 24px;
}

.hero-card {
  background-color: #ffffff;
  width: calc(100% - var(--card-gap));
  border: 1px solid #e2e8f0;
  padding: 16px 24px;
}
\`\`\`

Minified stylesheet (144 bytes — **41.5% smaller**):

\`\`\`css
:root{--card-gap:24px}.hero-card{background-color:#ffffff;width:calc(100% - var(--card-gap));border:1px solid #e2e8f0;padding:16px 24px}
\`\`\`

Notice that spaces around the \`-\` operator inside \`calc(100% - var(--card-gap))\` are preserved—removing them would invalidate the CSS expression. Test your own stylesheets immediately with our [CSS Minifier & Beautifier](/tools/css-minifier), and track bundle reduction percentages across releases with our [Percentage Calculator](/tools/percentage-calculator).

### Minification vs. Gzip vs. Brotli Compression

| Optimization Layer | Typical CSS Savings | Where It Runs | Why Use Both? |
| --- | --- | --- | --- |
| **CSS Minification** | 15% – 35% raw bytes | Build step or [CSS Minifier](/tools/css-minifier) | Shrinks source and speeds up CSSOM parsing |
| **Gzip Compression** | 65% – 75% transfer bytes | CDN / Web server | Universal HTTP compression over the wire |
| **Brotli (br)** | 72% – 82% transfer bytes | Modern HTTPS CDNs (Vercel, Cloudflare) | Best compression ratio on minified text assets |

## Five High-Impact Performance Wins Beyond Minification

### 1. Ship Less JavaScript with Server Components
Render content-heavy pages (articles, tool guides, documentation) on the server using Next.js Server Components so visitors download HTML immediately instead of waiting for massive client bundles to hydrate. For standalone embeds, trim whitespace with the [JavaScript Minifier](/tools/javascript-minifier).

### 2. Inline Tiny Icons Wisely—Not Large Photos
Converting tiny 1–2 KB SVG icons to Data URLs (using our [Base64 Image Converter](/tools/base64-image-converter)) can save an HTTP round-trip, but Base64 adds ~33% byte overhead—always serve real photos as external AVIF or WebP files with explicit \`width\` and \`height\`.

### 3. Reserve Explicit Space for Images and Ad Containers
Always specify \`width\` and \`height\` (or CSS \`aspect-ratio\`) on images and reserve \`min-height\` on asynchronous containers such as ad slots so text below never shifts mid-read.

### 4. Optimize Fonts with \`display: swap\`
Use \`next/font\` to self-host Google Fonts at build time with \`display: "swap"\`. Self-hosting eliminates extra DNS/TLS handshakes to external font CDNs and prevents invisible text flashes (FOIT).

### 5. Cache Static Assets Aggressively and Avoid Redirect Chains
Combine content-hashed filenames with \`Cache-Control: public, max-age=31536000, immutable\`, and eliminate multi-hop \`301\`/\`302\` redirect chains (see our [HTTP Status Codes Guide](/blog/understanding-http-status-codes)) so browsers and crawlers reach final \`200 OK\` assets in a single request.`,
  },
  {
    slug: "introduction-to-sql",
    title: "Introduction to SQL: Queries, Joins, Indexes, and Safe Parameterization",
    seoTitle: "Introduction to SQL: Queries, Joins & Indexes Guide",
    excerpt:
      "Learn relational database fundamentals—SELECT, WHERE, JOIN, GROUP BY, UUID vs integer primary keys, B-tree indexes, and preventing SQL injection.",
    seoDescription:
      "Learn SQL fundamentals with PostgreSQL examples: SELECT, INNER vs LEFT JOIN, GROUP BY, B-tree indexes, UUID primary keys, and parameterized queries.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["SQL", "PostgreSQL", "Databases", "Backend"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-27",
    readingTimeMin: 8,
    featured: false,
    relatedToolSlugs: ["uuid-generator", "csv-to-json", "json-to-csv", "case-converter"],
    relatedArticleSlugs: [
      "frontend-vs-backend-development",
      "common-programming-mistakes",
      "what-is-rest-api",
    ],
    faqs: [
      {
        question: "What is the difference between INNER JOIN and LEFT JOIN in SQL?",
        answer:
          "INNER JOIN returns only rows that have matching keys in both tables. LEFT JOIN returns every row from the left table, filling unmatched right-table columns with NULL.",
      },
      {
        question: "Why do parameterized queries prevent SQL injection?",
        answer:
          "Parameterized queries transmit the SQL statement template and user values separately to the database engine so user input is always treated as literal data, never executable SQL syntax.",
      },
      {
        question: "When should I add a database index?",
        answer:
          "Add indexes on columns frequently used in WHERE filters, JOIN keys, and ORDER BY clauses on large tables—avoid over-indexing rarely queried columns because every index adds write overhead.",
      },
    ],
    content: `## Why Relational Databases and SQL Endure

Decades after its creation, **SQL (Structured Query Language)** remains the backbone of PostgreSQL, MySQL, and SQLite. Relational databases organize data into strongly typed tables connected by foreign keys, guaranteeing **ACID** transactions so financial records, user accounts, and inventory counts stay consistent under concurrent writes.

## Core Queries You Will Write Every Week

\`\`\`sql
-- Fetch published articles ordered by newest first
SELECT slug, title, published_at
FROM articles
WHERE published = true
ORDER BY published_at DESC
LIMIT 10;

-- Aggregate article counts per category with LEFT JOIN
SELECT c.name, COUNT(a.id) AS article_count
FROM article_categories c
LEFT JOIN articles a ON a.category_id = c.id
GROUP BY c.id, c.name
ORDER BY article_count DESC;
\`\`\`

## SQL JOIN Types Compared

| JOIN Type | Rows Returned | Typical Use Case |
| --- | --- | --- |
| **INNER JOIN** | Only rows matching in both tables | Orders with valid customer records |
| **LEFT JOIN** | All rows from left table + matching right rows (\`NULL\` if none) | All categories including those with 0 articles |
| **RIGHT JOIN** | All rows from right table + matching left rows | Mirror of \`LEFT JOIN\` (usually rewritten as \`LEFT JOIN\`) |
| **FULL OUTER JOIN** | All rows from both tables, matched where possible | Reconciling two datasets for missing records |

## Primary Keys: Auto-Increment vs. UUIDs

Tables identify rows with sequential integers (\`BIGSERIAL\`) or globally unique 128-bit **UUIDs**. UUIDs prevent ID enumeration in public REST URLs and simplify merging records across distributed services—generate RFC 4122 test IDs locally with our [UUID Generator](/tools/uuid-generator), and convert SQL CSV exports cleanly with our [CSV to JSON Converter](/tools/csv-to-json) or [JSON to CSV Converter](/tools/json-to-csv).

## Indexes & Query Speed

Without an index, \`WHERE slug = 'what-is-rest-api'\` forces PostgreSQL to scan every row sequentially. Adding a B-tree index (\`CREATE INDEX idx_articles_slug ON articles (slug);\`) turns linear table scans into sub-millisecond lookups. Standardize \`snake_case\` column names with our [Case Converter](/tools/case-converter).

## Preventing SQL Injection (Incorrect vs. Corrected)

\`\`\`typescript
// INCORRECT: vulnerable to SQL injection via string concatenation
const unsafeQuery = \`SELECT * FROM users WHERE email = '\${userEmail}'\`;

// CORRECT: parameterized query binds user input safely as data
const safeResult = await db.query(
  "SELECT id, email FROM users WHERE email = $1",
  [userEmail]
);
\`\`\`

## Authoritative References

- [PostgreSQL Official Documentation — The SQL Language](https://www.postgresql.org/docs/current/sql.html)
- [OWASP SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)`,
  },
  {
    slug: "programming-productivity-tips",
    title: "Programming Productivity Tips: Focus, Tooling, and Sustainable Habits",
    seoTitle: "Programming Productivity Tips for Software Developers",
    excerpt:
      "Practical ways software engineers protect deep focus, automate repetitive text and cron chores, ship smaller pull requests, and avoid burnout.",
    seoDescription:
      "Actionable programming productivity tips for developers: protect deep-work blocks, automate text & diff chores, verify cron schedules, and ship smaller PRs.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Productivity", "Workflow", "Engineering", "Career"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-23",
    updatedAt: "2026-12-27",
    readingTimeMin: 7,
    featured: false,
    relatedToolSlugs: [
      "percentage-calculator",
      "date-difference-calculator",
      "cron-expression-generator",
      "duplicate-line-remover",
      "text-diff-checker",
    ],
    relatedArticleSlugs: [
      "useful-developer-tools-for-beginners",
      "common-programming-mistakes",
      "introduction-to-git-and-github",
    ],
    faqs: [
      {
        question: "What is the single biggest drain on developer productivity?",
        answer:
          "Frequent context switching from chat notifications, unplanned meetings, and oversized pull requests. Protecting uninterrupted 90-minute focus blocks typically yields larger output gains than working longer hours.",
      },
      {
        question: "How large should a pull request be for fast code reviews?",
        answer:
          "Aim for 100–250 lines of focused, cohesive changes per PR. Small pull requests receive thorough reviews in minutes rather than sitting unreviewed for days.",
      },
    ],
    content: `## Productivity Is About Clarity, Not Typing Speed

Writing reliable software is mostly reading existing code, clarifying edge cases, and verifying behavior. Typing faster rarely ships features sooner—reducing context switches and eliminating repetitive friction does.

## Everyday Friction vs. High-Leverage Engineering Habits

| Common Bottleneck | Better Engineering Habit | Helper Utility |
| --- | --- | --- |
| Manually cleaning duplicate log/CSV rows | One-click order-preserving deduplication | [Duplicate Line Remover](/tools/duplicate-line-remover) |
| Guessing UTC cron syntax before deploy | Preview next 5 UTC & local run times | [Cron Expression Generator](/tools/cron-expression-generator) |
| Eyeballing config or JSON changes | Line-by-line LCS diff check | [Text Diff Checker](/tools/text-diff-checker) |
| Rough sprint day estimates | Exact Mon–Fri business day calculation | [Date Difference Calculator](/tools/date-difference-calculator) |
| Checking latency or bundle reductions | Instant percentage change formulas | [Percentage Calculator](/tools/percentage-calculator) |

## 1. Batch Interruptions and Protect 90-Minute Deep-Work Blocks

Checking Slack or email every five minutes fragments working memory—it often takes 15–20 minutes to rebuild a mental model of a complex bug. Silence notifications during two 90-minute focus blocks per day and batch messages between blocks.

## 2. Ship Smaller, Easier-to-Review Pull Requests

A 150-line pull request gets thoughtful review in 10 minutes. A 2,000-line pull request sits untouched for days and hides subtle regressions. Separate mechanical refactors from behavioral feature changes (see our [Git and GitHub Guide](/blog/introduction-to-git-and-github)).

## 3. Automate Repetitive Cleanup & Verification

Whenever you catch yourself manually sorting imports, stripping duplicate lines, or checking a percentage reduction by hand, offload it to fast browser-local tools like our [Text Sorter](/tools/text-sorter), [Duplicate Line Remover](/tools/duplicate-line-remover), and [Percentage Calculator](/tools/percentage-calculator).

## 4. Leave Breadcrumbs Before Ending Your Day

Before closing your editor, write a two-line note or a single failing unit test describing the exact next step. You will resume in 30 seconds the next morning instead of spending half an hour reloading context.`,
  },
];
