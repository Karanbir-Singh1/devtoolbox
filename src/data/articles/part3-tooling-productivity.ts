import type { Article } from "@/types/article";

export const PART3_TOOLING_PRODUCTIVITY_ARTICLES: Article[] = [
  {
    slug: "common-programming-mistakes",
    title: "10 Common Programming Mistakes and How to Avoid Them",
    excerpt:
      "Recognize and prevent everyday software bugs—off-by-one errors, unvalidated inputs, floating-point traps, hardcoded secrets, and silent failures.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Best Practices", "Debugging", "Code Quality", "Security"],
    authorName: "Elena Novak",
    authorRole: "Security & Platform Architect",
    publishedAt: "2026-11-02",
    updatedAt: "2026-12-01",
    readingTimeMin: 7,
    featured: false,
    relatedToolSlugs: ["json-validator", "case-converter", "password-generator"],
    relatedArticleSlugs: [
      "javascript-fundamentals",
      "programming-productivity-tips",
      "how-to-generate-secure-passwords",
    ],
    content: `## Bugs Repeat Because Humans Repeat Patterns

Most production outages are not caused by obscure compiler quirks—they come from predictable habits under deadline pressure. Spotting these patterns early turns hours of frantic debugging into routine code-review catches.

## 1. Trusting Unvalidated User or API Input

Assuming an incoming payload always contains expected fields leads straight to runtime \`TypeError: Cannot read properties of undefined\`. Validate boundaries with a schema validator like Zod and verify raw payloads with tools like our [JSON Validator](/tools/json-validator).

## 2. Swallowing Errors Silently

Writing empty \`catch (err) {}\` blocks hides real failures and leaves your UI stuck in a broken loading state. Always log context safely and surface clear, actionable error messages to users.

## 3. Hardcoding Secrets or Credentials in Frontend Code

Anything inside client-side React components or prefixed with \`NEXT_PUBLIC_\` ships directly to user browsers. Store database credentials, admin passwords, and private API keys strictly in server environment variables.

## 4. Off-by-One and Timezone Bugs in Dates

Using \`new Date("2026-03-01")\` across timezones can shift dates backward by one day in local midnight conversions, and forgetting whether an end date is inclusive causes off-by-one sprint counts. Normalize calendar calculations in UTC (as our [Date Difference Calculator](/tools/date-difference-calculator) demonstrates).

## 5. Mutating Shared State Directly

In React and concurrent JavaScript, mutating arrays or objects in place prevents change detection and introduces spooky side effects across components. Prefer immutable updates (\`map\`, \`filter\`, spread syntax).

## 6. Floating-Point Arithmetic for Currency

In IEEE-754 floating point, \`0.1 + 0.2 === 0.30000000000000004\`. Store money as integer cents rather than floats, and round explicitly at display boundaries.

## 7. Inconsistent Naming Conventions

Mixing \`user_id\`, \`userId\`, and \`UserID\` inside the same module slows down teammates. Standardize with a quick check in the [Case Converter](/tools/case-converter) and enforce lint rules.`,
  },
  {
    slug: "useful-developer-tools-for-beginners",
    title: "Useful Developer Tools for Beginners: Build Faster Without Bloat",
    excerpt:
      "A curated checklist of essential everyday utilities—code editors, browser DevTools, formatters, Markdown previewers, and Git—for new programmers.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Beginners", "Tools", "Productivity", "Web Development"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-05",
    updatedAt: "2026-12-01",
    readingTimeMin: 6,
    featured: false,
    relatedToolSlugs: ["json-formatter", "markdown-previewer", "word-counter"],
    relatedArticleSlugs: [
      "introduction-to-web-development",
      "introduction-to-git-and-github",
      "programming-productivity-tips",
    ],
    content: `## Great Tools Remove Friction So You Can Focus on Logic

When starting out in software development, you do not need dozens of paid subscriptions. A lean, reliable toolkit covers 95% of daily engineering tasks:

## 1. A Capable Code Editor & Terminal

Modern editors like VS Code provide syntax highlighting, TypeScript autocomplete, integrated terminal panes, and Git diff views out of the box. Learn basic keyboard shortcuts for file search and multi-cursor editing early—they pay dividends every day.

## 2. Browser Developer Tools

Pressing \`F12\` (or \`Cmd+Option+I\`) opens your browser's inspection suite:

- **Elements / Inspector:** Test CSS tweaks live and verify semantic HTML landmarks.
- **Console:** View runtime warnings and run quick JavaScript expressions.
- **Network Tab:** Inspect HTTP status codes, headers, and API response times.
- **Lighthouse:** Measure accessibility, SEO, and Core Web Vitals locally.

## 3. Fast Browser-Side Formatters and Encoders

Instead of opening a heavy IDE just to check an API response or clean up a list, keep lightweight single-purpose utilities bookmarked:

- [JSON Formatter](/tools/json-formatter) & [JSON Validator](/tools/json-validator) for API payloads.
- [Base64 Encoder & Decoder](/tools/base64-encoder-decoder) and [URL Encoder & Decoder](/tools/url-encoder-decoder) for tokens and query strings.
- [Markdown Previewer](/tools/markdown-previewer) for polishing GitHub READMEs before committing.
- [Word Counter](/tools/word-counter) and [Character Counter](/tools/character-counter) for documentation and SEO meta tags.

## 4. Version Control with Git

Even for solo weekend projects, Git lets you experiment fearlessly on branches and undo mistakes in seconds. Combine clean commits with clear READMEs to build a portfolio employers can immediately understand.`,
  },
  {
    slug: "how-to-create-a-qr-code",
    title: "How to Create a QR Code: Static vs Dynamic, Error Correction & Print Tips",
    excerpt:
      "Learn how QR codes store URLs and text, what error correction levels (L, M, Q, H) mean, and how to export crisp PNG and SVG codes that never expire.",
    category: "Productivity & Security",
    categorySlug: "productivity-security",
    tags: ["QR Code", "Productivity", "SVG", "Marketing"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-08",
    updatedAt: "2026-12-01",
    readingTimeMin: 6,
    featured: false,
    relatedToolSlugs: ["qr-code-generator", "url-encoder-decoder", "text-to-slug"],
    relatedArticleSlugs: [
      "how-url-encoding-works",
      "useful-developer-tools-for-beginners",
      "how-to-generate-secure-passwords",
    ],
    content: `## How QR Codes Work Under the Hood

A **QR (Quick Response) code** is a two-dimensional matrix barcode invented in 1994 by Denso Wave. Unlike traditional 1D barcodes that hold a handful of digits horizontally, QR codes encode text, URLs, contact cards, or Wi-Fi credentials across both horizontal and vertical modules—complete with three corner finder squares so phone cameras can detect orientation from any angle.

## Static vs. Dynamic QR Codes: Why Privacy Matters

Many commercial generators wrap your destination URL inside their own tracking shortlink (a "dynamic" QR code). While convenient for marketing analytics, those codes stop working if the vendor goes down or puts scans behind a paid subscription.

A **static QR code**, like those created by the [DevToolBox QR Code Generator](/tools/qr-code-generator), encodes your exact URL or text directly into the pattern. There is no intermediary redirect server, no tracking cookie, and **zero expiration date**.

## Choosing the Right Error Correction Level

QR codes use Reed-Solomon error correction so damaged or partially obscured labels still scan reliably:

- **Level L (~7% recovery):** Produces the simplest, least dense pattern—great for clean digital screens.
- **Level M (~15% recovery):** The best all-around default for flyers, slides, and business cards.
- **Level Q (~25% recovery):** Recommended for packaging or labels exposed to wear.
- **Level H (~30% recovery):** Best for outdoor signage or harsh environments.

## PNG vs. SVG Export

- Choose **PNG** when pasting into slide decks, documents, or chat messages.
- Choose **SVG** for print design, posters, or responsive websites—vector graphics scale to billboard dimensions with razor-sharp edges.

> Always maintain strong contrast between foreground and background colors (dark ink on a light background) and test your printed code with two different phone cameras before mass printing.`,
  },
  {
    slug: "how-to-generate-secure-passwords",
    title: "How to Generate Secure Passwords: Entropy, Length, and Safe Storage",
    excerpt:
      "Understand why password length beats obscure character tricks, how cryptographic randomness works, and practical rules for account security.",
    category: "Productivity & Security",
    categorySlug: "productivity-security",
    tags: ["Security", "Passwords", "Cryptography", "Privacy"],
    authorName: "Elena Novak",
    authorRole: "Security & Platform Architect",
    publishedAt: "2026-11-11",
    updatedAt: "2026-12-02",
    readingTimeMin: 6,
    featured: true,
    relatedToolSlugs: ["password-generator", "uuid-generator", "base64-encoder-decoder"],
    relatedArticleSlugs: [
      "base64-encoding-explained",
      "common-programming-mistakes",
      "how-to-create-a-qr-code",
    ],
    content: `## Why Length and Unpredictability Beat Clever Substitutions

Humans are notoriously predictable at inventing "complex" passwords. Swapping \`a\` for \`@\` or capitalizing the first letter and adding \`2026!\` at the end fools almost no modern password-cracking dictionary—attackers specifically encode common leetspeak rules into GPU cracking rigs.

What actually resists brute-force and dictionary attacks is **entropy**: choosing characters uniformly at random from a large character pool over a generous length.

## Measuring Password Strength in Bits of Entropy

Every additional random character multiplies the search space exponentially. With a 90-character pool (uppercase, lowercase, digits, symbols):

- **8 characters:** ~52 bits (weak against offline GPU cracking if a hash leaks)
- **12 characters:** ~78 bits (solid for standard accounts)
- **16+ characters:** ~104+ bits (practically infeasible to brute-force)

Generate high-entropy credentials locally in your browser using the [DevToolBox Password Generator](/tools/password-generator), which relies strictly on \`window.crypto.getRandomValues()\` with unbiased rejection sampling—never \`Math.random()\`.

## Four Practical Rules for Everyday Security

1. **Never reuse passwords across sites:** If one small forum suffers a data breach, attackers replay those exact email/password pairs against banks and cloud accounts (credential stuffing).
2. **Use a dedicated password manager:** You only need to memorize one strong master passphrase; let your password manager store unique 16–24 character passwords everywhere else.
3. **Enable Multi-Factor Authentication (MFA):** Hardware security keys or authenticator apps block attackers even if a password is leaked via phishing.
4. **Developers: hash passwords server-side with Argon2id or bcrypt:** Never store plaintext or Base64-encoded passwords in a database.`,
  },
  {
    slug: "introduction-to-git-and-github",
    title: "Introduction to Git and GitHub: Commits, Branches, and Pull Requests",
    excerpt:
      "Get comfortable with distributed version control—staging changes, writing clean commits, branching safely, and collaborating with GitHub pull requests.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Git", "GitHub", "Version Control", "Workflow"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-14",
    updatedAt: "2026-12-01",
    readingTimeMin: 7,
    featured: false,
    relatedToolSlugs: ["markdown-previewer", "uuid-generator", "json-formatter"],
    relatedArticleSlugs: [
      "useful-developer-tools-for-beginners",
      "programming-productivity-tips",
      "common-programming-mistakes",
    ],
    content: `## Git vs. GitHub: Knowing the Difference

New developers often treat Git and GitHub as synonyms, but they play distinct roles:

- **Git** is the distributed version control tool running locally on your computer that tracks file snapshots (commits) over time.
- **GitHub** (along with GitLab and Bitbucket) is a cloud hosting platform built around Git repositories that adds pull requests, code review, issue tracking, and automated CI/CD workflows.

## Essential Everyday Git Commands

\`\`\`bash
# Initialize a new repository or inspect current state
git init
git status

# Stage modified files and record a snapshot
git add src/
git commit -m "Add JSON validation diagnostics"

# Create and switch to a feature branch
git checkout -b feat/markdown-preview

# Push branch to remote origin
git push -u origin feat/markdown-preview
\`\`\`

## Writing Commits Future-You Will Thank You For

Keep each commit focused on one logical change, and write imperative commit subjects that explain *why* or *what* changed (e.g., \`Fix UTC offset in age calculator\` instead of \`updates\`). Never commit \`.env\` secrets, API keys, or \`node_modules/\`—list them in \`.gitignore\` from commit zero.

## Documenting Repositories with Clean Markdown

Every strong repository starts with an informative \`README.md\` explaining setup steps, environment variables, and architecture. Preview your README formatting cleanly before pushing with our [Markdown Previewer](/tools/markdown-previewer).`,
  },
  {
    slug: "how-to-improve-website-performance",
    title: "How to Improve Website Performance: Core Web Vitals & Asset Optimization",
    excerpt:
      "Actionable engineering techniques to boost LCP, INP, and CLS—covering asset minification, image sizing, server rendering, and caching.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["Performance", "Core Web Vitals", "SEO", "Optimization"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-17",
    updatedAt: "2026-12-03",
    readingTimeMin: 8,
    featured: true,
    relatedToolSlugs: ["css-minifier", "javascript-minifier", "character-counter"],
    relatedArticleSlugs: [
      "html-vs-css-vs-javascript",
      "understanding-http-status-codes",
      "introduction-to-web-development",
    ],
    content: `## Why Speed Directly Shapes User Retention and Search Quality

Fast websites feel effortless. Sluggish pages frustrate mobile visitors, increase bounce rates, and hurt Google's **Core Web Vitals**:

- **LCP (Largest Contentful Paint):** How quickly the main hero headline or image renders (target: under 2.5 seconds).
- **INP (Interaction to Next Paint):** How fast the page responds visually after a click or key press (target: under 200 ms).
- **CLS (Cumulative Layout Shift):** Whether elements jump unexpectedly while loading—such as unreserved ad containers or images without dimensions (target: under 0.1).

## Five High-Impact Performance Wins

### 1. Ship Less JavaScript to the Browser
Render content-heavy pages (articles, tool guides, documentation) on the server using Next.js Server Components so visitors download HTML immediately instead of waiting for massive client bundles to hydrate.

### 2. Minify and Compress Text Assets
Strip comments and redundant whitespace from standalone CSS and JS files using tools like our [CSS Minifier](/tools/css-minifier) and [JavaScript Minifier](/tools/javascript-minifier), and ensure your CDN serves Brotli or Gzip compression.

### 3. Reserve Explicit Space for Images and Embeds
Always specify \`width\` and \`height\` (or CSS \`aspect-ratio\`) on images and asynchronous containers like ad slots so content below never jumps mid-read.

### 4. Optimize Fonts and Modern Image Formats
Serve images in WebP or AVIF, lazy-load below-the-fold media, and use \`next/font\` with \`display: swap\` to eliminate invisible-text flashes.

### 5. Cache Static Assets Aggressively
Combine content-hashed filenames with long \`Cache-Control\` headers so repeat visitors load stylesheets and scripts straight from local disk.`,
  },
  {
    slug: "introduction-to-sql",
    title: "Introduction to SQL: Queries, Joins, Indexes, and Safe Parameterization",
    excerpt:
      "Learn relational database basics—SELECT, WHERE, JOIN, GROUP BY, primary keys, and why parameterized queries prevent SQL injection.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["SQL", "PostgreSQL", "Databases", "Backend"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-02",
    readingTimeMin: 7,
    featured: false,
    relatedToolSlugs: ["uuid-generator", "case-converter", "duplicate-line-remover"],
    relatedArticleSlugs: [
      "frontend-vs-backend-development",
      "common-programming-mistakes",
      "what-is-rest-api",
    ],
    content: `## Why Relational Databases and SQL Endure

Decades after its creation, **SQL (Structured Query Language)** remains the backbone of PostgreSQL, MySQL, and SQLite. Relational databases organize data into strongly typed tables connected by foreign keys, guaranteeing ACID transactions so financial records, user accounts, and inventory counts stay consistent under concurrent writes.

## Core Queries You Will Write Every Week

\`\`\`sql
-- Fetch published articles ordered by newest first
SELECT slug, title, published_at
FROM articles
WHERE published = true
ORDER BY published_at DESC
LIMIT 10;

-- Aggregate article counts per category with JOIN
SELECT c.name, COUNT(a.id) AS article_count
FROM article_categories c
LEFT JOIN articles a ON a.category_id = c.id
GROUP BY c.id, c.name;
\`\`\`

## Primary Keys: Auto-Increment vs. UUIDs

Tables can identify rows with sequential integers (\`BIGSERIAL\`) or globally unique 128-bit identifiers (**UUIDs**). UUIDs prevent ID enumeration in public URLs and simplify merging records across distributed services (generate test IDs anytime with our [UUID Generator](/tools/uuid-generator)).

## Indexes and Query Speed

Without an index, \`WHERE slug = '...'\` forces PostgreSQL to scan every row in the table. Adding an index on frequently filtered columns turns linear scans into millisecond B-tree lookups.

## Preventing SQL Injection Forever

> Never concatenate user input into raw SQL strings. Always use parameterized queries or a type-safe ORM like Prisma, which binds parameters separately from SQL syntax.`,
  },
  {
    slug: "programming-productivity-tips",
    title: "Programming Productivity Tips: Focus, Tooling, and Sustainable Habits",
    excerpt:
      "Practical ways software engineers protect deep focus, automate repetitive text chores, write clearer specs, and avoid burnout.",
    category: "Developer Craft & Productivity",
    categorySlug: "developer-craft-productivity",
    tags: ["Productivity", "Workflow", "Engineering", "Career"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-23",
    updatedAt: "2026-12-03",
    readingTimeMin: 6,
    featured: false,
    relatedToolSlugs: ["date-difference-calculator", "duplicate-line-remover", "text-sorter"],
    relatedArticleSlugs: [
      "useful-developer-tools-for-beginners",
      "common-programming-mistakes",
      "introduction-to-git-and-github",
    ],
    content: `## Productivity Is About Clarity, Not Typing Speed

Writing great software is mostly reading code, clarifying requirements, and testing edge cases. Typing faster rarely ships features sooner—reducing context switches and eliminating friction does.

## 1. Batch Interruptions and Protect Deep-Work Blocks

Checking Slack or email every five minutes fragments working memory. Reserve dedicated 90-minute blocks with notifications silenced for complex architecture or debugging tasks, and batch communication windows afterward.

## 2. Automate Repetitive Cleanup Tasks

Whenever you find yourself manually alphabetizing imports, stripping duplicate log lines, or reformatting JSON snippets by hand, reach for fast single-purpose utilities:

- Clean up duplicated exports with the [Duplicate Line Remover](/tools/duplicate-line-remover).
- Organize config lists with the [Text Sorter](/tools/text-sorter).
- Plan realistic sprint timelines with the [Date Difference Calculator](/tools/date-difference-calculator).

## 3. Write Smaller Pull Requests

A 150-line pull request gets thoughtful review in 10 minutes. A 2,000-line pull request sits untouched for days and hides subtle bugs. Split refactors from feature additions whenever possible.

## 4. Leave Breadcrumbs Before Stopping for the Day

End each work session by writing a two-line note or a failing unit test describing the very next step. You will resume in seconds the next morning instead of spending half an hour reloading context.`,
  },
];
