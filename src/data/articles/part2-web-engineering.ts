import type { Article } from "@/types/article";

export const PART2_WEB_ENGINEERING_ARTICLES: Article[] = [
  {
    slug: "html-vs-css-vs-javascript",
    title: "HTML vs CSS vs JavaScript: How the Web Stack Works Together",
    excerpt:
      "A clear, practical breakdown of the three core web technologies—HTML structure, CSS presentation, and JavaScript behavior—with examples.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["HTML", "CSS", "JavaScript", "Web Fundamentals"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-10-28",
    updatedAt: "2026-12-01",
    readingTimeMin: 7,
    featured: true,
    relatedToolSlugs: ["html-formatter", "css-minifier", "javascript-minifier"],
    relatedArticleSlugs: [
      "introduction-to-web-development",
      "javascript-fundamentals",
      "how-to-improve-website-performance",
    ],
    content: `## The Three Pillars of Every Web Page

Every website you open—from a simple personal blog to a full-featured browser workspace—relies on three foundational browser technologies working in harmony: **HTML**, **CSS**, and **JavaScript**. Understanding the responsibility of each layer makes it dramatically easier to debug layout bugs, improve accessibility, and keep codebases maintainable.

## 1. HTML: Structure and Meaning

**HTML (HyperText Markup Language)** defines *what* content exists on the page and *what role* each piece plays. Semantic HTML tags tell browsers, screen readers, and search engines whether a block is a heading (\`<h1>\`), navigation bar (\`<nav>\`), article body (\`<article>\`), button (\`<button>\`), or data table (\`<table>\`).

\`\`\`html
<article class="tip-card">
  <h2>Clean Markup First</h2>
  <p>Semantic HTML improves accessibility and SEO before any CSS loads.</p>
  <button id="save-btn" type="button">Save Tip</button>
</article>
\`\`\`

Keep your markup clean and consistently indented using the [DevToolBox HTML Formatter](/tools/html-formatter).

## 2. CSS: Layout, Typography, and Visual Design

**CSS (Cascading Style Sheets)** controls *how* HTML elements look across screen sizes and themes: colors, fonts, spacing, Flexbox and Grid layouts, responsive breakpoints, and dark mode variables.

\`\`\`css
.tip-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
}
\`\`\`

Because stylesheets block initial page rendering until downloaded, optimizing them matters. For production builds or inline critical styles, you can trim file size with our [CSS Minifier](/tools/css-minifier).

## 3. JavaScript: Interactivity and Dynamic State

**JavaScript** adds *behavior*—responding to clicks, validating forms, updating DOM state, fetching API data, or running browser-side calculations like JSON formatting and password generation without reloading the page.

\`\`\`javascript
document.getElementById("save-btn")?.addEventListener("click", () => {
  console.log("Tip saved locally!");
});
\`\`\`

When shipping standalone scripts, trimming comments and extra whitespace with the [JavaScript Minifier](/tools/javascript-minifier) helps keep payloads lean.

## How to Decide Which Layer Handles a Task

- **Need structure, headings, or links?** Use **HTML**.
- **Need hover states, responsive columns, or spacing?** Prefer **CSS** instead of JavaScript layout math.
- **Need form validation, clipboard copy, or dynamic calculations?** Use **JavaScript**.`,
  },
  {
    slug: "javascript-fundamentals",
    title: "JavaScript Fundamentals: Variables, Functions, Scope, and Async Code",
    excerpt:
      "Master core JavaScript concepts—const vs let, closures, array methods, and async/await—with concise, real-world code examples.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["JavaScript", "TypeScript", "Programming", "Fundamentals"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-01",
    updatedAt: "2026-12-02",
    readingTimeMin: 8,
    featured: false,
    relatedToolSlugs: ["javascript-minifier", "json-formatter", "case-converter"],
    relatedArticleSlugs: [
      "html-vs-css-vs-javascript",
      "common-programming-mistakes",
      "how-apis-work",
    ],
    content: `## Variables and Block Scope: const, let, and Why var Retired

Modern JavaScript (ES6+) relies on \`const\` and \`let\`, both of which are **block-scoped** (confined to the nearest \`{ ... }\` block). Default to \`const\` for every binding you do not intend to reassign, and use \`let\` only when reassignment is required (such as loop counters or accumulators).

Note that \`const\` prevents reassigning the *variable reference*, not mutating properties inside an object or array—for immutable updates, copy with spread syntax (\`{ ...obj }\` or \`[...arr]\`).

## Pure Functions and Arrow Syntax

Functions are first-class values in JavaScript: they can be stored in variables, passed as callbacks, and returned from other functions. Writing small pure functions—functions whose output depends only on their arguments and produce no hidden side effects—makes testing effortless:

\`\`\`javascript
const formatPrice = (amount, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
\`\`\`

## Transforming Data with map, filter, and reduce

Instead of mutating arrays inside manual \`for\` loops, declarative array methods communicate intent clearly:

\`\`\`javascript
const tools = [
  { name: "JSON Formatter", category: "developer", popular: true },
  { name: "Word Counter", category: "text", popular: true },
  { name: "CSS Minifier", category: "developer", popular: false },
];

const popularDevNames = tools
  .filter((t) => t.category === "developer" && t.popular)
  .map((t) => t.name);
\`\`\`

## Understanding Closures

A **closure** occurs when an inner function remembers variables from its outer lexical scope even after the outer function has returned. Closures power React hooks, event handlers, debouncers, and private module state.

## Asynchronous JavaScript: Promises and async/await

Network requests and timers cannot block the browser's single main thread. JavaScript handles concurrency via an **event loop** and **Promises**. \`async/await\` lets you write asynchronous flows that read top-to-bottom while still remaining non-blocking:

\`\`\`javascript
async function fetchUserProfile(userId) {
  const response = await fetch(\`/api/users/\${encodeURIComponent(userId)}\`);
  if (!response.ok) {
    throw new Error(\`Request failed with status \${response.status}\`);
  }
  return response.json();
}
\`\`\`

Always wrap \`await\` calls in \`try/catch\` blocks and inspect returned payloads cleanly with tools like the [JSON Formatter](/tools/json-formatter) or [URL Encoder & Decoder](/tools/url-encoder-decoder).`,
  },
  {
    slug: "introduction-to-web-development",
    title: "Introduction to Web Development: A Practical Roadmap for Beginners",
    excerpt:
      "Learn how browsers, servers, DNS, HTML/CSS/JS, frameworks, and deployment fit together when building modern websites.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["Web Development", "Beginners", "Roadmap", "Full-Stack"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-04",
    updatedAt: "2026-12-01",
    readingTimeMin: 8,
    featured: true,
    relatedToolSlugs: ["html-formatter", "markdown-previewer", "text-to-slug"],
    relatedArticleSlugs: [
      "html-vs-css-vs-javascript",
      "frontend-vs-backend-development",
      "useful-developer-tools-for-beginners",
    ],
    content: `## What Happens When You Visit a Website?

Understanding web development starts with tracing a single page load. When you type a domain name into your browser:

1. **DNS Lookup:** The browser asks a Domain Name System resolver for the server's IP address.
2. **TLS & HTTP Request:** Your browser opens an encrypted HTTPS connection and sends an HTTP \`GET\` request for the page path.
3. **Server Response:** The web server (or CDN edge node) returns HTML, along with references to CSS, JavaScript, fonts, and images.
4. **Browser Rendering:** The browser parses HTML into the DOM, parses CSS into the CSSOM, computes layout, paints pixels, and executes JavaScript.

## Core Skills to Learn in Sequence

Resist the urge to jump straight into ten frameworks during week one. Build momentum in four focused layers:

- **Phase 1 — Semantic HTML & Modern CSS:** Learn landmarks, forms, Flexbox, CSS Grid, and responsive design.
- **Phase 2 — Core JavaScript & DOM Manipulation:** Understand events, \`fetch\`, JSON, and browser APIs like \`localStorage\` and Web Crypto.
- **Phase 3 — Version Control & Developer Tooling:** Practice Git commits, branching, and clean README documentation using tools like our [Markdown Previewer](/tools/markdown-previewer).
- **Phase 4 — Component Frameworks & Backends:** Pick up React and Next.js for full-stack routing, SEO metadata, server rendering, and PostgreSQL persistence.

## Static Sites vs. Full-Stack Web Applications

Not every site needs a heavy database. Documentation portals and browser-side utilities work brilliantly as fast static or hybrid Next.js pages, adding a backend database only where persistent state—like user accounts, contact submissions, or CMS content—is genuinely needed.

## Accessibility and SEO from Day One

Great web developers think about keyboard navigation, color contrast, descriptive headings, and clean URL slugs right from the start rather than bolting them on before launch. You can check headline slug formatting with the [Text to Slug Converter](/tools/text-to-slug) and verify markup readability with the [HTML Formatter](/tools/html-formatter).`,
  },
  {
    slug: "frontend-vs-backend-development",
    title: "Frontend vs Backend Development: Responsibilities, Tools, and How They Connect",
    excerpt:
      "Compare frontend and backend engineering—languages, security boundaries, performance concerns, and how full-stack frameworks bridge both.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["Frontend", "Backend", "Architecture", "Full-Stack"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-07",
    updatedAt: "2026-12-01",
    readingTimeMin: 7,
    featured: false,
    relatedToolSlugs: ["json-formatter", "css-minifier", "password-generator"],
    relatedArticleSlugs: [
      "introduction-to-web-development",
      "how-apis-work",
      "introduction-to-sql",
    ],
    content: `## Two Halves of One Application

Modern web applications split work cleanly between the **frontend** (code running inside the user's browser) and the **backend** (code running on controlled servers). Each side has distinct priorities, constraints, and failure modes.

## What Frontend Engineers Focus On

The frontend owns everything the user sees and interacts with:

- **User Interface & Responsiveness:** Rendering accessible layouts across phones, tablets, and wide monitors.
- **Client State & Interactivity:** Handling forms, search filters, theme toggles, and browser-side tools.
- **Web Performance:** Minimizing JavaScript bundle weight, optimizing images, and keeping Core Web Vitals healthy.
- **Tech Stack:** HTML, CSS, Tailwind CSS, TypeScript, React, Next.js.

## What Backend Engineers Focus On

The backend owns data integrity, authorization, and system integration:

- **Business Logic & Validation:** Enforcing rules that cannot be trusted to client browsers (since users can inspect and modify browser code).
- **Databases & Persistence:** Designing relational schemas in PostgreSQL, indexing queries, and running migrations with ORMs like Prisma.
- **Authentication & Secrets:** Managing API keys, password hashes, rate limits, and session tokens safely away from client bundles.
- **Tech Stack:** Node.js, Python, Go, Java, PostgreSQL, Redis, REST/GraphQL APIs.

## Where the Security Boundary Lies

> Never rely solely on frontend validation or hidden UI buttons for security. Any secret or check shipped to the browser is visible to anyone opening DevTools.

Always enforce authentication, rate limiting, and schema validation (e.g., via Zod) inside server routes, while keeping browser-side utilities free of unnecessary server uploads.`,
  },
  {
    slug: "how-apis-work",
    title: "How APIs Work: Requests, Responses, Headers, and Authentication",
    excerpt:
      "Demystify Application Programming Interfaces (APIs) with concrete HTTP request/response walkthroughs, headers, payloads, and auth patterns.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["APIs", "HTTP", "JSON", "Backend"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-10",
    updatedAt: "2026-12-02",
    readingTimeMin: 7,
    featured: true,
    relatedToolSlugs: ["json-formatter", "url-encoder-decoder", "base64-encoder-decoder"],
    relatedArticleSlugs: [
      "what-is-rest-api",
      "understanding-http-status-codes",
      "what-is-json-and-how-does-it-work",
    ],
    content: `## What Is an API in Plain Terms?

An **API (Application Programming Interface)** is a structured contract that lets two pieces of software talk to each other without needing to know how the other is implemented internally. In web development, "API" usually refers to a **web API** exposed over HTTP/HTTPS.

Think of a restaurant kitchen: the menu is the API specification, your waiter carries your structured order (the **request**), and brings back your plated meal or informs you an item is sold out (the **response**).

## Anatomy of an HTTP API Request

Every web API call contains four core ingredients:

1. **Endpoint URL:** Where the resource lives, such as \`https://api.example.com/v1/tools?category=text\`. Query parameters must be properly escaped (test with our [URL Encoder & Decoder](/tools/url-encoder-decoder)).
2. **HTTP Method:** The action intent—\`GET\` (read), \`POST\` (create), \`PUT\`/\`PATCH\` (update), or \`DELETE\` (remove).
3. **Headers:** Metadata describing the payload and credentials, e.g., \`Content-Type: application/json\` and \`Authorization: Bearer <token>\`.
4. **Body (Optional):** Data sent with \`POST\`, \`PUT\`, or \`PATCH\` requests, typically formatted as JSON.

## Anatomy of an API Response

The server replies with:

- **Status Code:** A 3-digit signal such as \`200 OK\`, \`201 Created\`, \`400 Bad Request\`, or \`429 Too Many Requests\`.
- **Response Headers:** Caching rules, content types, and rate-limit counters.
- **Response Body:** Usually a JSON object containing requested data or structured error details.

## Common API Authentication Patterns

- **API Keys:** Simple tokens passed in a header (\`X-API-Key\`) for server-to-server integrations.
- **HTTP Basic Auth:** Base64-encoded \`username:password\` credentials (only ever safe over HTTPS; see [Base64 Encoding Explained](/blog/base64-encoding-explained)).
- **Bearer Tokens / OAuth 2.0:** Short-lived signed tokens (often JWTs) scoping user permissions cleanly.

Inspecting real API payloads becomes much faster when you pair browser DevTools with our [JSON Formatter](/tools/json-formatter) and [JSON Validator](/tools/json-validator).`,
  },
  {
    slug: "what-is-rest-api",
    title: "What Is a REST API? Principles, Endpoints, and Best Practices",
    excerpt:
      "Explore Representational State Transfer (REST), resource-oriented URL design, HTTP methods, idempotency, pagination, and error formatting.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["REST", "APIs", "Architecture", "HTTP"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-02",
    readingTimeMin: 7,
    featured: false,
    relatedToolSlugs: ["json-validator", "json-formatter", "uuid-generator"],
    relatedArticleSlugs: [
      "how-apis-work",
      "understanding-http-status-codes",
      "what-is-json-and-how-does-it-work",
    ],
    content: `## Understanding REST Beyond Buzzwords

**REST (Representational State Transfer)** is an architectural style introduced by Roy Fielding in 2000 for designing scalable networked systems. In everyday engineering, a **RESTful API** organizes endpoints around **nouns (resources)** rather than verbs, and relies on standard HTTP methods to express operations.

## Designing Clean Resource URLs

Prefer plural resource nouns and hierarchical paths:

- \`GET /api/articles\` — List articles (with pagination and filters)
- \`POST /api/articles\` — Create a new article
- \`GET /api/articles/what-is-json\` — Fetch a single article
- \`PATCH /api/articles/what-is-json\` — Partially update an article
- \`DELETE /api/articles/what-is-json\` — Remove an article

Avoid RPC-style endpoints like \`/api/getAllArticles\` or \`/api/deleteArticleById\` when standard HTTP verbs already communicate the action.

## Statelessness and Idempotency

Two REST properties are essential for reliability:

- **Stateless Requests:** Every request carries all authentication and context needed to process it; the server does not rely on hidden in-memory session state between calls.
- **Idempotency:** Repeating a \`GET\`, \`PUT\`, or \`DELETE\` request yields the same server state as executing it once—making retries safe after network timeouts. \`POST\` is generally not idempotent unless an explicit \`Idempotency-Key\` header (often a UUID from a [UUID Generator](/tools/uuid-generator)) is supplied.

## Consistent JSON Error Envelopes

Predictable error responses save hours of client debugging:

\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The 'email' field must be a valid email address."
  }
}
\`\`\`

Validate outgoing and incoming contracts regularly with the [JSON Validator](/tools/json-validator).`,
  },
  {
    slug: "understanding-http-status-codes",
    title: "Understanding HTTP Status Codes: 2xx, 3xx, 4xx, and 5xx Guide",
    excerpt:
      "A practical reference to the most important HTTP status codes—200, 201, 301, 304, 400, 401, 403, 404, 429, and 500—for developers and SEO.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["HTTP", "APIs", "SEO", "Debugging"],
    authorName: "Elena Novak",
    authorRole: "Security & Platform Architect",
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-03",
    readingTimeMin: 6,
    featured: false,
    relatedToolSlugs: ["url-encoder-decoder", "json-formatter", "json-validator"],
    relatedArticleSlugs: [
      "how-apis-work",
      "what-is-rest-api",
      "how-to-improve-website-performance",
    ],
    content: `## Reading the Five Status Code Classes

Every HTTP response starts with a three-digit status code grouped into five categories by its first digit:

- **1xx (Informational):** Request received, continuing process.
- **2xx (Success):** The action was received, understood, and accepted.
- **3xx (Redirection):** Further action or a new URL is required to complete the request.
- **4xx (Client Error):** The request contains invalid syntax, missing auth, or points to a missing resource.
- **5xx (Server Error):** The server failed to fulfill an apparently valid request.

## Essential Codes Every Web Developer Uses

### Success (2xx)
- **200 OK:** Standard success for \`GET\`, \`PUT\`, or \`PATCH\`.
- **201 Created:** A new resource was created (typically returned by \`POST\`).
- **204 No Content:** Request succeeded with no response body (common for \`DELETE\`).

### Redirection & Caching (3xx)
- **301 Moved Permanently:** Permanently redirects users and passes search engine canonical signals to the new URL.
- **302 Found / 307 Temporary Redirect:** Temporary redirect without replacing the original indexed URL.
- **304 Not Modified:** Tells the browser its cached copy is still fresh, saving bandwidth.

### Client Errors (4xx)
- **400 Bad Request:** Malformed JSON or failed input validation.
- **401 Unauthorized:** Missing or invalid authentication credentials.
- **403 Forbidden:** Authenticated user lacks permission for this resource.
- **404 Not Found:** URL or resource does not exist (critical for SEO so broken URLs aren't treated as soft 404s).
- **429 Too Many Requests:** Rate limit exceeded; inspect \`Retry-After\` header.

### Server Errors (5xx)
- **500 Internal Server Error:** Unhandled exception on the server.
- **502 Bad Gateway / 503 Service Unavailable:** Upstream service down or overloaded during maintenance.`,
  },
];
