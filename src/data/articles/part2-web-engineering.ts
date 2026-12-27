import type { Article } from "@/types/article";

export const PART2_WEB_ENGINEERING_ARTICLES: Article[] = [
  {
    slug: "html-vs-css-vs-javascript",
    title: "HTML vs CSS vs JavaScript: How the Web Stack Works Together",
    seoTitle: "HTML vs CSS vs JavaScript: Complete Web Stack Guide",
    excerpt:
      "A clear, practical comparison of HTML, CSS, and JavaScript—how structure, layout, and interactivity combine in modern browsers with working code examples.",
    seoDescription:
      "Compare HTML, CSS, and JavaScript side by side with a full comparison table, working code examples, accessibility best practices, and free browser tools.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["HTML", "CSS", "JavaScript", "HTML CSS JavaScript", "Web Fundamentals"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-10-28",
    updatedAt: "2026-12-27",
    readingTimeMin: 8,
    featured: true,
    relatedToolSlugs: ["html-formatter", "css-minifier", "javascript-minifier", "html-entity-encoder-decoder"],
    relatedArticleSlugs: [
      "introduction-to-web-development",
      "javascript-fundamentals",
      "how-to-improve-website-performance",
      "common-programming-mistakes",
    ],
    faqs: [
      {
        question: "Can you build a website with only HTML and CSS without JavaScript?",
        answer:
          "Yes. Static informational pages, portfolios, and documentation sites work cleanly with semantic HTML and modern CSS (Flexbox, Grid, media queries, and :hover/:focus states). JavaScript is only required when you need dynamic client-side state, API fetching, or interactive utilities.",
      },
      {
        question: "In what order should beginners learn HTML, CSS, and JavaScript?",
        answer:
          "Learn semantic HTML first (structure and accessibility), then CSS (box model, Flexbox, Grid, and responsive layouts), and then JavaScript (DOM events, fetch API, and asynchronous logic).",
      },
      {
        question: "Why does CSS block rendering while JavaScript can be deferred?",
        answer:
          "Browsers wait for stylesheets to build the CSSOM so users do not see an unstyled flash of content. External scripts using the defer attribute download in parallel and execute after HTML parsing completes.",
      },
    ],
    content: `## The Three Pillars of Every Web Page

Every website you open—from a simple personal blog to a full-featured browser workspace—relies on three foundational browser technologies working in harmony: **HTML**, **CSS**, and **JavaScript**. Understanding the exact responsibility of each layer makes it dramatically easier to debug layout issues, improve accessibility, and keep Core Web Vitals fast.

| Layer | Full Name | Core Responsibility | Browser Tree / Engine | DevToolBox Utility |
| --- | --- | --- | --- | --- |
| **HTML** | HyperText Markup Language | Document structure, landmarks, headings, links, forms | Parses into the **DOM** | [HTML Formatter](/tools/html-formatter) |
| **CSS** | Cascading Style Sheets | Colors, typography, Flexbox/Grid layouts, responsive themes | Parses into the **CSSOM** | [CSS Minifier](/tools/css-minifier) |
| **JavaScript** | ECMAScript (JS) | Interactivity, DOM events, validation, \`fetch()\` API calls | Runs on the **JS Engine** (V8/SpiderMonkey) | [JavaScript Minifier](/tools/javascript-minifier) |

## 1. HTML: Semantic Structure and Meaning

**HTML** defines *what* content exists on the page and *what role* each element plays. Semantic tags (\`<header>\`, \`<main>\`, \`<article>\`, \`<nav>\`, \`<button>\`, \`<table>\`) give browsers, screen readers, and Google's crawler unambiguous structure before any styling loads.

\`\`\`html
<article class="tip-card">
  <h2>Clean Markup First</h2>
  <p>Semantic HTML improves accessibility and SEO before any CSS loads.</p>
  <button id="save-btn" type="button">Save Tip</button>
</article>
\`\`\`

Clean up nested or minified templates locally using our [Free Online HTML Formatter](/tools/html-formatter).

## 2. CSS: Layout, Typography, and Visual Design

**CSS** controls *how* HTML elements look across desktop, tablet, and mobile viewports: colors, dark/light custom properties (\`--var\`), Flexbox and CSS Grid layouts, spacing, and transitions.

\`\`\`css
.tip-card {
  background: #141419;
  color: #f5f5f7;
  border: 1px solid #27272f;
  border-radius: 12px;
  padding: 20px;
}

.tip-card button:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 2px;
}
\`\`\`

Because stylesheets are render-blocking, shrinking production CSS with our [CSS Minifier](/tools/css-minifier) directly improves First Contentful Paint (see our [Website Performance Guide](/blog/how-to-improve-website-performance)).

## 3. JavaScript: Interactivity and Dynamic Behavior

**JavaScript** brings pages to life—responding to clicks, validating forms, running client-side tools (like JSON validation or percentage math), and calling REST APIs with \`fetch()\`.

\`\`\`javascript
const saveButton = document.getElementById("save-btn");

saveButton?.addEventListener("click", () => {
  saveButton.textContent = "Saved!";
  saveButton.setAttribute("aria-pressed", "true");
});
\`\`\`

For standalone scripts or embeds, compress comments and whitespace safely with our [JavaScript Minifier](/tools/javascript-minifier).

## Common Layer Mistakes (Incorrect vs. Corrected)

\`\`\`html
<!-- INCORRECT: clickable div breaks keyboard Tab/Enter and screen readers -->
<div class="btn" onclick="submitForm()">Submit</div>

<!-- CORRECT: native button works with keyboard, focus rings, and ARIA out of the box -->
<button type="submit" class="btn">Submit</button>
\`\`\`

- **Need structure, headings, or links?** Use **HTML**.
- **Need hover states, responsive columns, or dark mode?** Prefer **CSS** over JavaScript layout math.
- **Need form validation, clipboard copy, or API requests?** Use **JavaScript**.

## Authoritative References

- [MDN Web Docs — HTML: HyperText Markup Language](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN Web Docs — CSS: Cascading Style Sheets](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [MDN Web Docs — JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)`,
  },
  {
    slug: "javascript-fundamentals",
    title: "JavaScript Fundamentals: Variables, Functions, Scope, and Async Code",
    seoTitle: "JavaScript Fundamentals: Scope, Arrays & Async",
    excerpt:
      "Master core JavaScript concepts—const vs let, closures, array methods, and async/await—with concise, real-world code examples.",
    seoDescription:
      "Master JavaScript fundamentals—const vs let, closures, map/filter/reduce, and async/await fetch calls—with concise real-world code examples.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["JavaScript", "TypeScript", "Programming", "Fundamentals"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-01",
    updatedAt: "2026-12-19",
    readingTimeMin: 8,
    featured: false,
    relatedToolSlugs: ["javascript-minifier", "regex-tester", "json-formatter", "unix-timestamp-converter"],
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
    seoTitle: "Web Development Roadmap: Beginner's Step Guide",
    excerpt:
      "Learn how browsers, servers, DNS, HTML/CSS/JS, frameworks, and deployment fit together when building modern websites.",
    seoDescription:
      "Follow a practical beginner roadmap to web development: DNS, HTTP, semantic HTML, CSS, JavaScript, Git, and deploying fast full-stack Next.js sites.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["Web Development", "Beginners", "Roadmap", "Full-Stack"],
    authorName: "Clara Osei",
    authorRole: "Principal Frontend Engineer",
    publishedAt: "2026-11-04",
    updatedAt: "2026-12-19",
    readingTimeMin: 8,
    featured: true,
    relatedToolSlugs: ["html-formatter", "css-minifier", "lorem-ipsum-generator", "markdown-previewer", "text-to-slug"],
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
    seoTitle: "Frontend vs Backend Development: Roles & Stack Guide",
    excerpt:
      "Compare frontend and backend engineering—languages, security boundaries, performance concerns, APIs, and how full-stack frameworks bridge both layers.",
    seoDescription:
      "Compare frontend vs backend development with a complete comparison table, real API request-response examples, security boundaries, and full-stack career tips.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["Frontend", "Backend", "Architecture", "Full-Stack", "Web Development"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-07",
    updatedAt: "2026-12-27",
    readingTimeMin: 8,
    featured: false,
    relatedToolSlugs: ["json-formatter", "css-minifier", "sha-hash-generator", "password-generator"],
    relatedArticleSlugs: [
      "introduction-to-web-development",
      "how-apis-work",
      "what-is-rest-api",
      "introduction-to-sql",
    ],
    faqs: [
      {
        question: "Which is easier to learn first: frontend or backend development?",
        answer:
          "Many beginners start with frontend (HTML, CSS, JavaScript) because changes appear immediately in the browser. Developers who enjoy databases, APIs, and system logic often prefer starting with backend (Node.js, Python, or SQL). Learning HTTP and JSON bridges both.",
      },
      {
        question: "Why can't frontend validation replace backend validation?",
        answer:
          "Browser code runs on the user's device, where anyone can open DevTools or send a direct cURL request bypassing UI checks. Frontend validation improves UX; backend validation enforces security and data integrity.",
      },
      {
        question: "How do frontend and backend applications communicate?",
        answer:
          "They exchange structured data—most commonly JSON—over HTTP/HTTPS using REST APIs, GraphQL, or Server Actions.",
      },
    ],
    content: `## Two Halves of One Modern Web Application

Every interactive web application splits responsibilities cleanly between the **frontend** (code running inside the user's browser) and the **backend** (code running on controlled servers or serverless functions). Understanding how both halves interact prevents security leaks, slow page loads, and fragile integrations.

| Dimension | Frontend Development | Backend Development |
| --- | --- | --- |
| **Execution Environment** | User's browser (Chrome, Safari, Firefox, mobile) | Controlled servers, containers, or serverless functions |
| **Core Languages** | HTML, CSS, JavaScript, TypeScript | TypeScript/Node.js, Python, Go, Java, C#, Rust, SQL |
| **Primary Concerns** | Accessibility, responsive layout, Core Web Vitals, UX | Auth, authorization, database integrity, rate limiting, scaling |
| **Data Storage** | \`localStorage\`, IndexedDB, cookies (untrusted) | PostgreSQL, MySQL, Redis, object storage (trusted) |
| **Optimization Tools** | [HTML Formatter](/tools/html-formatter), [CSS Minifier](/tools/css-minifier) | [JSON Validator](/tools/json-validator), [SHA Hash Generator](/tools/sha-hash-generator) |

## What Frontend Engineers Own

The frontend owns everything the visitor sees, reads, and interacts with:

- **Semantic Markup & Accessibility:** Landmarks, keyboard navigation, contrast ratios, and screen-reader labels.
- **Responsive Design & Client State:** Mobile-first CSS Grid/Flexbox layouts, interactive forms, and local browser utilities.
- **Loading Performance:** Keeping JavaScript bundles lean, reserving space to prevent layout shifts (CLS), and minifying stylesheets (see our [Website Performance Guide](/blog/how-to-improve-website-performance)).

## What Backend Engineers Own

The backend owns data durability, identity, and system-to-system reliability:

- **Schema Validation & Business Rules:** Validating every incoming JSON body before touching the database.
- **Databases & Persistence:** Modeling relational tables, B-tree indexes, and ACID transactions (see [Introduction to SQL](/blog/introduction-to-sql)).
- **Authentication & Secret Management:** Hashing passwords with Argon2id/bcrypt, signing session tokens, and keeping API keys strictly server-side.

## How Frontend and Backend Connect Over HTTP

Here is a complete round-trip between a React frontend and a Next.js API route:

\`\`\`typescript
// Frontend: sends validated form data to backend API
const res = await fetch("/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Maya", email: "maya@example.com", message: "Hello!" }),
});
if (!res.ok) throw new Error(\`Request failed: HTTP \${res.status}\`);
const result = await res.json();
\`\`\`

\`\`\`typescript
// Backend (Next.js Route Handler): validates input & never trusts raw client data
import { NextResponse } from "next/server";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
});

export async function POST(request: Request) {
  const parsed = ContactSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
\`\`\`

## The Critical Security Boundary

> **Rule of thumb:** Never rely solely on frontend validation or hidden UI buttons for security. Anything sent to the browser—including \`NEXT_PUBLIC_\` environment variables—is visible to anyone opening DevTools.

Inspect API payloads locally with our [JSON Formatter](/tools/json-formatter) and continue with our [How to Use a REST API Guide](/blog/what-is-rest-api) and [HTTP Status Codes Guide](/blog/understanding-http-status-codes).

## Authoritative References

- [MDN Web Docs — Client-Server Overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)
- [OWASP Cheat Sheet Series — Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)`,
  },
  {
    slug: "how-apis-work",
    title: "How APIs Work: Requests, Responses, Headers, and Authentication",
    seoTitle: "How APIs Work: HTTP Requests, Headers & Auth",
    excerpt:
      "Demystify Application Programming Interfaces (APIs) with concrete HTTP request/response walkthroughs, headers, payloads, and auth patterns.",
    seoDescription:
      "Learn how web APIs work under the hood: HTTP request and response anatomy, headers, JSON payloads, status codes, and API authentication compared.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["APIs", "REST API", "HTTP", "JSON", "Backend"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-10",
    updatedAt: "2026-12-19",
    readingTimeMin: 7,
    featured: true,
    relatedToolSlugs: [
      "json-formatter",
      "json-validator",
      "url-encoder-decoder",
      "base64-encoder-decoder",
      "sha-hash-generator",
    ],
    relatedArticleSlugs: [
      "what-is-rest-api",
      "understanding-http-status-codes",
      "how-to-validate-json-data",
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

Here is what an actual HTTP/1.1 request looks like on the wire:

\`\`\`http
POST /v1/articles HTTP/1.1
Host: api.example.com
Content-Type: application/json
Accept: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{"title":"How APIs Work","published":true}
\`\`\`

## Anatomy of an API Response

The server replies with a status line, headers, and a response body:

\`\`\`http
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8
Location: /v1/articles/1042
X-RateLimit-Remaining: 59

{"id":"1042","title":"How APIs Work","published":true}
\`\`\`

- **Status Code:** A 3-digit signal such as \`200 OK\`, \`201 Created\`, \`400 Bad Request\`, or \`429 Too Many Requests\` (see our complete [HTTP Status Codes Guide](/blog/understanding-http-status-codes)).
- **Response Headers:** Caching directives (\`Cache-Control\`), content types, and rate-limit counters.
- **Response Body:** Usually a JSON object containing requested data or structured error details.

## API Authentication Patterns Compared

| Auth Pattern | Where Credentials Go | Best Use Case | Key Security Note |
| --- | --- | --- | --- |
| **API Key** | \`X-API-Key\` header | Server-to-server integrations | Never expose private keys in client-side JS |
| **HTTP Basic Auth** | \`Authorization: Basic <base64>\` | Simple internal tools over HTTPS | Base64 is reversible, not encryption—require TLS |
| **Bearer Token / OAuth 2.0** | \`Authorization: Bearer <jwt>\` | User-scoped web & mobile apps | Use short expiry times and refresh tokens |
| **HMAC Signature** | \`X-Signature-256\` header | Inbound webhooks (Stripe, GitHub) | Verify SHA-256 digest with constant-time compare |

For hands-on authentication testing, inspect Base64 headers with our [Base64 Encoder & Decoder](/tools/base64-encoder-decoder) and verify SHA-256 digests with the [SHA Hash Generator](/tools/sha-hash-generator).

## Next Step: Calling a REST API in Code

Ready to send real \`GET\`, \`POST\`, \`PATCH\`, and \`DELETE\` requests with JavaScript \`fetch()\`, \`cURL\`, and Python? Continue to our [How to Use a REST API Guide](/blog/what-is-rest-api) and validate payloads locally with our [JSON Formatter](/tools/json-formatter) and [JSON Validator](/tools/json-validator).`,
  },
  {
    slug: "what-is-rest-api",
    title: "How to Use a REST API: Beginner's Guide with Examples",
    seoTitle: "How to Use REST APIs: Step-by-Step Guide with Examples",
    excerpt:
      "Learn what a REST API is and how to call one step by step using GET, POST, PUT, PATCH, and DELETE with JavaScript fetch, cURL, Python, headers, JSON payloads, and status codes.",
    seoDescription:
      "Step-by-step REST API tutorial with an interactive request builder, JavaScript fetch, cURL & Python examples, HTTP methods, auth headers, and JSON payloads.",
    category: "Data Formats & APIs",
    categorySlug: "data-formats-apis",
    tags: ["REST API", "How to Use REST API", "REST API Tutorial", "APIs", "HTTP", "JavaScript", "cURL"],
    authorName: "Arjun Mehta",
    authorRole: "Staff Backend Engineer",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-27",
    readingTimeMin: 11,
    featured: true,
    relatedToolSlugs: [
      "json-formatter",
      "json-validator",
      "json-schema-validator",
      "url-encoder-decoder",
      "base64-encoder-decoder",
      "uuid-generator",
    ],
    relatedArticleSlugs: [
      "understanding-http-status-codes",
      "how-apis-work",
      "how-to-validate-json-data",
      "what-is-json-and-how-does-it-work",
    ],
    faqs: [
      {
        question: "What is the difference between an API and a REST API?",
        answer:
          "An API is any interface that allows software components to communicate. A REST API is a specific web API architectural style built on HTTP methods (GET, POST, PUT, PATCH, DELETE), resource-based URLs, stateless requests, and standard HTTP status codes.",
      },
      {
        question: "How do I use a REST API for the first time?",
        answer:
          "Start by reading the API documentation for the base URL and authentication method, test a GET endpoint using cURL or our Interactive REST API Request Builder above, check that the response returns a 2xx status code, and inspect the JSON body with a JSON Formatter.",
      },
      {
        question: "Should I use PUT or PATCH to update a REST resource?",
        answer:
          "Use PUT when replacing the entire resource representation, and PATCH when updating only one or two fields (such as toggling a single boolean or changing an email address).",
      },
      {
        question: "Why does JavaScript fetch() not throw an error on 404 or 500 responses?",
        answer:
          "By design, fetch() only rejects its Promise on network failures or aborted requests. Always check if (!response.ok) before calling response.json() so HTTP 4xx and 5xx errors are handled explicitly.",
      },
    ],
    content: `## What Is a REST API?

A **REST API (Representational State Transfer Application Programming Interface)** is a standardized way for two applications—such as a browser frontend, a mobile app, or a backend service—to exchange data over HTTP/HTTPS. Instead of calling arbitrary function names, a REST API exposes **resources** (like \`/users\`, \`/orders\`, or \`/articles\`) at predictable URLs and uses standard HTTP methods to read, create, update, or delete them.

## How a REST API Works

Every REST interaction follows a stateless **request–response cycle**:

1. **Client sends an HTTP request** containing a method (\`GET\`, \`POST\`, etc.), an endpoint URL, optional headers (such as \`Authorization\` and \`Content-Type\`), and an optional JSON body.
2. **Server authenticates and validates** the request, performs the requested operation (for example, querying a database), and prepares a representation of the resource.
3. **Server returns an HTTP response** with a 3-digit status code (like \`200 OK\` or \`201 Created\`), response headers, and a response body (most commonly JSON).

Because REST is **stateless**, each request must include all information needed to understand it—such as an API token and query filters—without relying on hidden server-side session memory.

## How to Use a REST API Step by Step

1. **Read the API documentation:** Find the base URL (e.g., \`https://api.example.com/v1\`), endpoint paths, required headers, and rate limits.
2. **Obtain credentials (if required):** Generate an API key or OAuth Bearer token and store it in a server environment variable—never hardcode private keys in client-side code.
3. **Build the request URL safely:** Percent-encode query parameter values containing spaces or symbols using our [URL Encoder & Decoder](/tools/url-encoder-decoder).
4. **Choose the right HTTP method and headers:** Set \`Accept: application/json\` and, when sending a body, \`Content-Type: application/json\`.
5. **Validate and format the JSON payload:** Verify your request or response body with our [JSON Validator](/tools/json-validator) and inspect nested fields cleanly using the [JSON Formatter](/tools/json-formatter).
6. **Inspect the HTTP status code and handle errors:** Always check \`response.ok\` (2xx status codes) before parsing data.

## HTTP Methods: GET, POST, PUT, PATCH, and DELETE

| Method | Purpose | Request Body | Idempotent? | Typical Success Code |
| --- | --- | --- | --- | --- |
| \`GET\` | Retrieve a resource or list | No | Yes | \`200 OK\` |
| \`POST\` | Create a new resource | Yes | No (unless \`Idempotency-Key\` is used) | \`201 Created\` |
| \`PUT\` | Replace an entire resource | Yes | Yes | \`200 OK\` or \`204 No Content\` |
| \`PATCH\` | Partially update specific fields | Yes | Usually | \`200 OK\` |
| \`DELETE\` | Remove a resource | Optional | Yes | \`200 OK\` or \`204 No Content\` |

Prefer plural resource nouns (\`GET /api/articles\`, \`PATCH /api/articles/42\`) rather than RPC-style URLs like \`/api/getAllArticles\`. When retrying \`POST\` calls for payments or order creation, attach an \`Idempotency-Key\` header generated with our [UUID Generator](/tools/uuid-generator).

## Calling a REST API with JavaScript Fetch

Here is a practical example that fetches a list of posts and creates a new record using the native browser and Node.js \`fetch\` API:

\`\`\`javascript
// 1. GET request with query parameters
async function listArticles(category) {
  const url = \`https://api.example.com/v1/articles?category=\${encodeURIComponent(category)}\`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(\`Request failed with HTTP \${response.status}\`);
  }

  return response.json();
}

// 2. POST request with JSON body and Bearer authentication
async function createArticle(token, payload) {
  const response = await fetch("https://api.example.com/v1/articles", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: \`Bearer \${token}\`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.error?.message || \`HTTP \${response.status}\`);
  }

  return response.json();
}
\`\`\`

## Calling a REST API with cURL

\`curl\` lets you test endpoints directly from any terminal before writing application code:

\`\`\`bash
# GET request
curl -X GET "https://api.example.com/v1/articles?limit=5" \\
  -H "Accept: application/json"

# POST request with JSON payload
curl -X POST "https://api.example.com/v1/articles" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -d '{"title":"REST API Guide","published":true}'

# PATCH request to update one field
curl -X PATCH "https://api.example.com/v1/articles/42" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -d '{"published":false}'
\`\`\`

## Request Headers and Authentication

- **\`Content-Type: application/json\`:** Tells the server how to parse the request body. Omitting it often triggers \`415 Unsupported Media Type\` or \`400 Bad Request\`.
- **\`Authorization: Bearer <token>\`:** Standard OAuth 2.0 / JWT header for authenticated user or service requests.
- **\`Authorization: Basic <base64>\`:** Encodes \`username:password\` with Base64 (always require HTTPS; inspect or build credentials with our [Base64 Encoder & Decoder](/tools/base64-encoder-decoder)).
- **\`X-API-Key: <key>\`:** Common header for server-to-server developer APIs.

## JSON Request, Response, and Error Envelopes

A well-designed REST endpoint returns consistent JSON shapes for both success and error responses:

\`\`\`json
{
  "id": "art_1042",
  "title": "REST API Guide",
  "published": true,
  "createdAt": "2026-12-16T10:30:00Z"
}
\`\`\`

\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The 'title' field must be at least 5 characters."
  }
}
\`\`\`

## Understanding HTTP Response Codes

Always branch on the HTTP status code rather than assuming every response contains valid data:

- **\`200 OK\` / \`201 Created\` / \`204 No Content\`:** Request succeeded.
- **\`400 Bad Request\` / \`422 Unprocessable Entity\`:** Your JSON syntax or field values failed validation.
- **\`401 Unauthorized\` / \`403 Forbidden\`:** Missing/expired credentials or insufficient permissions.
- **\`404 Not Found\`:** Endpoint URL or resource ID does not exist.
- **\`429 Too Many Requests\`:** Rate limit hit—back off using the \`Retry-After\` header.
- **\`500\`–\`504\`:** Server-side error; safe to retry idempotent requests with exponential backoff.

For a full breakdown of every class—including why \`3xx\` codes are redirects rather than errors—read our [HTTP Status Codes Explained Guide](/blog/understanding-http-status-codes).

## Common Mistakes and Troubleshooting

- **Forgetting \`response.ok\` in \`fetch()\`:** JavaScript's \`fetch()\` only rejects on network failures; \`404\` and \`500\` responses still resolve the Promise.
- **Sending unescaped query parameters:** Symbols like \`&\`, \`+\`, or spaces in query values break URL parsing unless encoded with \`encodeURIComponent()\` or our [URL Encoder & Decoder](/tools/url-encoder-decoder).
- **Malformed JSON bodies:** Trailing commas or single quotes cause \`400 Bad Request\`. Check payloads first with the [JSON Validator](/tools/json-validator) or follow our [How to Validate JSON Guide](/blog/how-to-validate-json-data).
- **CORS errors in browser calls:** If a third-party API blocks browser origins, call it from a backend API route instead of exposing requests or secrets in frontend code.

## Calling a REST API with Python (\`requests\`)

In backend scripts, data pipelines, and automation tasks, Python's \`requests\` library makes REST calls concise:

\`\`\`python
import requests

response = requests.post(
    "https://api.example.com/v1/articles",
    headers={
        "Accept": "application/json",
        "Authorization": "Bearer YOUR_ACCESS_TOKEN",
    },
    json={"title": "REST API Guide", "published": True},
    timeout=10,
)
response.raise_for_status()
created = response.json()
print("Created ID:", created["id"])
\`\`\`

## REST vs. GraphQL vs. RPC: When to Choose REST

| Criteria | REST API | GraphQL | gRPC / RPC |
| --- | --- | --- | --- |
| **Transport & Format** | HTTP + JSON | HTTP POST + JSON | HTTP/2 + Protobuf |
| **HTTP Caching** | Native CDN & browser \`ETag\` / \`304\` | Requires custom persisted queries | Manual caching |
| **Best Fit** | Public APIs, CRUD apps, webhooks | Complex nested UI graphs | High-throughput microservices |
| **Learning Curve** | Low—works with \`curl\` and any browser | Moderate (schemas & resolvers) | Moderate (code generation) |

## Pagination, Filtering, and Rate Limits

Production REST APIs rarely return 100,000 rows in one response. Expect query parameters such as \`?limit=25&cursor=eyJpZCI6NDJ9\` (cursor pagination) or \`?page=2&per_page=25\` (offset pagination). Always inspect \`X-RateLimit-Remaining\` and \`Retry-After\` headers on \`429 Too Many Requests\` responses and retry with exponential backoff.`,
  },
  {
    slug: "understanding-http-status-codes",
    title: "HTTP Status Codes Explained: 2xx, 3xx, 4xx & 5xx Guide",
    seoTitle: "HTTP Status Codes Explained: Complete Developer Guide",
    excerpt:
      "Complete reference to HTTP status codes—1xx informational, 2xx success, 3xx redirection (not always errors), 4xx client errors, and 5xx server errors—with an interactive lookup, tables, and SEO impact.",
    seoDescription:
      "Complete developer guide to 1xx, 2xx, 3xx, 4xx, and 5xx HTTP status codes. Compare 200 vs 201 vs 204, 301 vs 302 vs 308 redirects, and fix API & SEO issues.",
    category: "Web Engineering",
    categorySlug: "web-engineering",
    tags: ["HTTP Status Codes", "2xx Status Code", "3xx Status Code", "4xx", "5xx", "SEO", "REST API"],
    authorName: "Elena Novak",
    authorRole: "Security & Platform Architect",
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-27",
    readingTimeMin: 12,
    featured: true,
    relatedToolSlugs: ["url-encoder-decoder", "json-formatter", "json-validator", "json-schema-validator"],
    relatedArticleSlugs: [
      "what-is-rest-api",
      "how-apis-work",
      "how-to-validate-json-data",
      "how-to-improve-website-performance",
    ],
    faqs: [
      {
        question: "What does a 2xx status code mean?",
        answer:
          "A 2xx status code means the server received, understood, and successfully processed the HTTP request. Common examples include 200 OK (standard success), 201 Created (new resource created via POST), 202 Accepted (queued async job), and 204 No Content (success with an empty body).",
      },
      {
        question: "Is a 3xx status code an error?",
        answer:
          "No. A 3xx status code indicates redirection or cache validation, not an error. For example, 301 and 308 permanently redirect a URL (passing SEO signals to the new canonical URL), 302 and 307 redirect temporarily, and 304 Not Modified tells the browser its cached copy is still fresh.",
      },
      {
        question: "What is the difference between 301 and 308 redirects?",
        answer:
          "Both 301 (Moved Permanently) and 308 (Permanent Redirect) tell browsers and search engines that a URL moved permanently. The key difference is that 308 strictly preserves the original HTTP method (such as POST) and request body, whereas older clients may convert a 301 POST into a GET.",
      },
      {
        question: "How do 3xx redirects affect Google SEO and crawl budget?",
        answer:
          "Single-hop 301 or 308 redirects preserve ranking signals when migrating URLs. However, multi-hop redirect chains (A → B → C), redirect loops, or listing 301 URLs inside sitemap.xml waste crawl budget and slow down page loads.",
      },
    ],
    content: `## How HTTP Status Codes Work

Every time a browser, search crawler, or API client makes an HTTP request, the server replies with a **status line** containing a 3-digit status code and reason phrase:

\`\`\`http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: public, max-age=300
\`\`\`

The first digit groups every code into one of five standardized classes defined by RFC 9110:

| Class | Category | Meaning |
| --- | --- | --- |
| **1xx** | Informational | Request received; server is continuing processing |
| **2xx** | Success | Request was received, understood, and accepted |
| **3xx** | Redirection | Client must follow a new URL or use a cached copy |
| **4xx** | Client Error | Problem with the request syntax, auth, or target URL |
| **5xx** | Server Error | Server failed to fulfill a valid request |

## 1xx Informational Responses

1xx responses are interim signals sent before the final HTTP response completes. Most browsers and HTTP libraries handle them automatically.

| Code | Name | Common Use |
| --- | --- | --- |
| **100** | Continue | Server approves sending a large request body after \`Expect: 100-continue\` |
| **101** | Switching Protocols | Upgrading an HTTP connection to WebSockets (\`Upgrade: websocket\`) |
| **103** | Early Hints | Lets browsers preload critical CSS or fonts before the final HTML arrives |

## 2xx Successful Responses (2xx Status Codes)

A **2xx status code** confirms the request succeeded. In REST APIs, picking the right 2xx response communicates whether a resource was read, created, queued, or deleted cleanly.

| Code | Name | Meaning & Practical Example |
| --- | --- | --- |
| **200** | OK | Standard success for \`GET\`, \`PUT\`, or \`PATCH\` returning a response body |
| **201** | Created | A \`POST\` request created a new record; often includes a \`Location\` header |
| **202** | Accepted | Request accepted for asynchronous background processing (e.g., video transcoding or report export) |
| **204** | No Content | Request succeeded with an intentionally empty body (standard for \`DELETE\`) |
| **206** | Partial Content | Server returned a byte range (used for video streaming and resumable file downloads) |

\`\`\`http
HTTP/1.1 201 Created
Location: /api/v1/articles/1042
Content-Type: application/json

{"id":"1042","status":"published"}
\`\`\`

## 3xx Redirection Responses (3xx Meaning & Redirects)

> **Important:** A **3xx status code is generally NOT an error.** 3xx responses tell browsers, API clients, and search engines that the resource has moved to another URL or that an existing cached copy is still fresh.

| Code | Name | Permanent or Temporary? | Preserves HTTP Method? | Typical Use |
| --- | --- | --- | --- | --- |
| **301** | Moved Permanently | Permanent | May change \`POST\` to \`GET\` | Domain or URL migrations for SEO |
| **302** | Found | Temporary | May change \`POST\` to \`GET\` | Short-term promotions or A/B redirects |
| **303** | See Other | Temporary | Always switches to \`GET\` | Post/Redirect/Get after form submission |
| **304** | Not Modified | Cache validation | N/A | Tells browser its cached file matches \`ETag\` |
| **307** | Temporary Redirect | Temporary | Strictly preserves method & body | Temporary API endpoint redirects |
| **308** | Permanent Redirect | Permanent | Strictly preserves method & body | Permanent API or HTTPS/www canonical redirects |

\`\`\`http
HTTP/1.1 301 Moved Permanently
Location: https://www.devtool.quest/tools/json-formatter
\`\`\`

### 301 vs. 302 vs. 307 vs. 308 Explained

- **301 vs. 302:** Use **301** when a page moved forever so search engines transfer ranking signals to the new canonical URL. Use **302** only for temporary redirects when the original URL will return.
- **301 vs. 308 (and 302 vs. 307):** Older HTTP clients sometimes converted a \`POST\` request into a \`GET\` request when following \`301\` or \`302\`. **308** (permanent) and **307** (temporary) guarantee the HTTP method and request body stay unchanged—making them safer for APIs.

### Common Redirect Problems & SEO Implications

- **Redirect chains (\`A → B → C\`):** Every extra hop adds latency and dilutes crawl efficiency. Always point old URLs directly to the final canonical HTTPS URL.
- **Redirect loops (\`A → B → A\`):** Often caused by conflicting HTTP→HTTPS or \`www\` vs. non-\`www\` rules between a CDN and origin server.
- **Mixed canonicals:** Make sure your XML sitemap only lists final \`200 OK\` canonical URLs, not \`301\` redirecting URLs.

## 4xx Client Errors (4xx Status Codes)

A **4xx status code** means the client sent a request the server cannot or will not fulfill. Fixing 4xx responses usually requires updating the client URL, headers, credentials, or payload.

| Code | Name | Meaning & Troubleshooting |
| --- | --- | --- |
| **400** | Bad Request | Malformed JSON syntax, missing required fields, or invalid query encoding |
| **401** | Unauthorized | Missing, expired, or invalid authentication token/credentials |
| **403** | Forbidden | Client is authenticated (or blocked by policy), but lacks permission |
| **404** | Not Found | No resource exists at the requested URL |
| **405** | Method Not Allowed | Valid URL, wrong HTTP verb (e.g., sending \`POST\` to a \`GET\`-only route) |
| **409** | Conflict | State conflict such as duplicate email or concurrent edit version mismatch |
| **422** | Unprocessable Entity | Valid JSON syntax, but semantic validation failed (e.g., negative price) |
| **429** | Too Many Requests | Rate limit exceeded; wait according to the \`Retry-After\` header |

### 400 vs. 401 vs. 403 vs. 404 at a Glance

- **400 Bad Request:** Your payload or query parameters are malformed. Check your JSON with our [JSON Validator](/tools/json-validator) or escape symbols with the [URL Encoder & Decoder](/tools/url-encoder-decoder).
- **401 Unauthorized:** *"Who are you?"* — Supply a valid \`Authorization\` header or sign in again.
- **403 Forbidden:** *"I know who you are, and you aren't allowed here."* — Re-authenticating with the same account will not fix a \`403\`; permissions must change.
- **404 Not Found:** The path or ID does not exist. For public websites, returning a real \`404\` (instead of a \`200\` error page) prevents Search Console soft-404 warnings.

## 5xx Server Errors

A **5xx status code** indicates the server encountered an internal failure while processing an apparently valid request.

| Code | Name | Meaning & Likely Cause |
| --- | --- | --- |
| **500** | Internal Server Error | Unhandled application exception or misconfiguration on the server |
| **502** | Bad Gateway | Reverse proxy or CDN received an invalid response from an upstream server |
| **503** | Service Unavailable | Server is overloaded, restarting, or temporarily in maintenance mode |
| **504** | Gateway Timeout | Upstream backend or database took too long to respond to the proxy |

## Troubleshooting HTTP Status Codes in Practice

1. **Inspect raw headers with \`curl -iL\` or DevTools Network Tab:** Check the exact status code, \`Location\` header (for 3xx redirect chains), and JSON error body (for 4xx/5xx).
2. **Handle \`204 No Content\` safely in JavaScript:** Calling \`response.json()\` on a \`204\` throws \`SyntaxError: Unexpected end of JSON input\`. Guard with \`if (response.status === 204) return null;\`.
3. **Configure clean 301/308 redirects in Next.js or Nginx:** Always redirect directly to the final canonical HTTPS URL in a single hop:

\`\`\`javascript
// next.config.mjs — single-hop permanent redirect (308)
async redirects() {
  return [
    {
      source: "/old-slug",
      destination: "/new-slug",
      permanent: true,
    },
  ];
}
\`\`\`

4. **Validate request payloads locally:** Format and syntax-check JSON bodies with our [JSON Formatter](/tools/json-formatter) and [JSON Validator](/tools/json-validator) to eliminate \`400 Bad Request\` failures.
5. **Review REST API design patterns:** Learn how status codes pair with \`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, and \`DELETE\` in our [How to Use a REST API Guide](/blog/what-is-rest-api).`,
  },
];
