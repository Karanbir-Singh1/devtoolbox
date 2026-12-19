"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, Search, Terminal, Wrench } from "lucide-react";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type AuthMode = "none" | "bearer" | "apikey" | "basic";
type CodeLang = "fetch" | "curl" | "python";

const METHOD_STYLES: Record<HttpMethod, string> = {
  GET: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  POST: "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  PUT: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  PATCH: "border-violet-500/40 bg-violet-500/10 text-violet-600 dark:text-violet-400",
  DELETE: "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

const DEFAULT_ENDPOINTS: Record<HttpMethod, string> = {
  GET: "/v1/articles?category=apis&limit=5",
  POST: "/v1/articles",
  PUT: "/v1/articles/42",
  PATCH: "/v1/articles/42",
  DELETE: "/v1/articles/42",
};

const DEFAULT_BODY = JSON.stringify(
  {
    title: "REST API Best Practices",
    published: true,
    tags: ["rest", "http"],
  },
  null,
  2
);

export function RestApiRequestBuilder() {
  const [method, setMethod] = useState<HttpMethod>("GET");
  const [endpoint, setEndpoint] = useState<string>(DEFAULT_ENDPOINTS.GET);
  const [authMode, setAuthMode] = useState<AuthMode>("bearer");
  const [lang, setLang] = useState<CodeLang>("fetch");
  const [body, setBody] = useState<string>(DEFAULT_BODY);
  const [copied, setCopied] = useState(false);

  const hasBody = method === "POST" || method === "PUT" || method === "PATCH";
  const baseUrl = "https://api.example.com";
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const fullUrl = `${baseUrl}${cleanEndpoint}`;

  const bodyValid = useMemo(() => {
    if (!hasBody) return true;
    try {
      JSON.parse(body);
      return true;
    } catch {
      return false;
    }
  }, [body, hasBody]);

  const codeSnippet = useMemo(() => {
    const authHeaderLine =
      authMode === "bearer"
        ? { key: "Authorization", val: "Bearer YOUR_ACCESS_TOKEN" }
        : authMode === "apikey"
        ? { key: "X-API-Key", val: "YOUR_API_KEY" }
        : authMode === "basic"
        ? { key: "Authorization", val: "Basic dXNlcjpwYXNz" }
        : null;

    if (lang === "fetch") {
      const headers: Record<string, string> = { Accept: "application/json" };
      if (hasBody) headers["Content-Type"] = "application/json";
      if (authHeaderLine) headers[authHeaderLine.key] = authHeaderLine.val;

      const headerBlock = Object.entries(headers)
        .map(([k, v]) => `    "${k}": "${v}",`)
        .join("\n");

      const bodyLine = hasBody
        ? `\n  body: JSON.stringify(${body.trim().replace(/\n/g, "\n  ")}),`
        : "";

      return `const response = await fetch("${fullUrl}", {
  method: "${method}",
  headers: {
${headerBlock}
  },${bodyLine}
});

if (!response.ok) {
  throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
}

${method === "DELETE" ? "console.log('Deleted:', response.status);" : "const data = await response.json();\nconsole.log(data);"}`;
    }

    if (lang === "curl") {
      const lines = [`curl -X ${method} "${fullUrl}" \\`, `  -H "Accept: application/json"`];
      if (hasBody) {
        lines[lines.length - 1] += " \\";
        lines.push(`  -H "Content-Type: application/json"`);
      }
      if (authHeaderLine) {
        lines[lines.length - 1] += " \\";
        lines.push(`  -H "${authHeaderLine.key}: ${authHeaderLine.val}"`);
      }
      if (hasBody) {
        let compactBody = body.trim();
        try {
          compactBody = JSON.stringify(JSON.parse(body));
        } catch {
          // Keep user text if invalid JSON
        }
        lines[lines.length - 1] += " \\";
        lines.push(`  -d '${compactBody}'`);
      }
      return lines.join("\n");
    }

    // Python requests
    const pyHeaders: string[] = [`"Accept": "application/json"`];
    if (hasBody) pyHeaders.push(`"Content-Type": "application/json"`);
    if (authHeaderLine) pyHeaders.push(`"${authHeaderLine.key}": "${authHeaderLine.val}"`);

    const pyBody = hasBody ? `\npayload = ${body.trim().replace(/\btrue\b/g, "True").replace(/\bfalse\b/g, "False").replace(/\bnull\b/g, "None")}\n` : "";
    const callArg = hasBody ? ", json=payload" : "";
    return `import requests

headers = {
    ${pyHeaders.join(",\n    ")}
}${pyBody}
response = requests.${method.toLowerCase()}(
    "${fullUrl}",
    headers=headers${callArg},
    timeout=10,
)
response.raise_for_status()
${method === "DELETE" ? "print('Status:', response.status_code)" : "print(response.json())"}`;
  }, [authMode, body, fullUrl, hasBody, lang, method]);

  const simulatedResponse = useMemo(() => {
    if (!bodyValid) {
      return {
        status: "400 Bad Request",
        badgeClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
        payload: JSON.stringify(
          {
            error: {
              code: "INVALID_JSON",
              message: "Request body is not valid RFC 8259 JSON.",
            },
          },
          null,
          2
        ),
      };
    }

    switch (method) {
      case "GET":
        return {
          status: "200 OK",
          badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
          payload: JSON.stringify(
            {
              data: [
                { id: 42, title: "How to Use a REST API", published: true },
                { id: 43, title: "HTTP Status Codes Explained", published: true },
              ],
              meta: { total: 2, limit: 5 },
            },
            null,
            2
          ),
        };
      case "POST":
        return {
          status: "201 Created",
          badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
          payload: JSON.stringify(
            {
              id: 44,
              location: "/v1/articles/44",
              createdAt: "2026-12-19T10:00:00Z",
            },
            null,
            2
          ),
        };
      case "PUT":
      case "PATCH":
        return {
          status: "200 OK",
          badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
          payload: JSON.stringify(
            {
              id: 42,
              updated: true,
              updatedAt: "2026-12-19T10:05:00Z",
            },
            null,
            2
          ),
        };
      case "DELETE":
        return {
          status: "204 No Content",
          badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
          payload: "(Empty response body — resource 42 removed)",
        };
    }
  }, [bodyValid, method]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      aria-labelledby="rest-api-builder-heading"
      className="my-8 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="rest-api-builder-heading"
              className="font-display text-base font-bold text-foreground sm:text-lg"
            >
              Interactive REST API Request Builder
            </h2>
            <p className="text-xs text-muted-foreground">
              Choose an HTTP method, auth header, and JSON body to generate ready-to-run code.
            </p>
          </div>
        </div>
        <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
          Runs Locally
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["GET", "POST", "PUT", "PATCH", "DELETE"] as HttpMethod[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMethod(m);
                setEndpoint(DEFAULT_ENDPOINTS[m]);
              }}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                method === m
                  ? METHOD_STYLES[m]
                  : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="sm:col-span-2 block text-xs">
            <span className="mb-1 block font-medium text-muted-foreground">Endpoint Path</span>
            <input
              type="text"
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              className="w-full rounded-lg border border-border bg-secondary/40 px-3 py-2 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </label>
          <label className="block text-xs">
            <span className="mb-1 block font-medium text-muted-foreground">Authentication</span>
            <select
              value={authMode}
              onChange={(e) => setAuthMode(e.target.value as AuthMode)}
              className="w-full rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
            >
              <option value="bearer">Bearer Token (OAuth 2.0)</option>
              <option value="apikey">X-API-Key Header</option>
              <option value="basic">HTTP Basic (Base64)</option>
              <option value="none">None (Public Endpoint)</option>
            </select>
          </label>
        </div>

        {hasBody && (
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">JSON Request Body</span>
              <span
                className={`font-mono text-[11px] ${
                  bodyValid ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                {bodyValid ? "✓ Valid JSON" : "✗ Invalid JSON (triggers 400)"}
              </span>
            </div>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              spellCheck={false}
              className="w-full rounded-lg border border-border bg-secondary/40 p-3 font-mono text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3 overflow-hidden rounded-xl border border-border bg-secondary/30">
            <div className="flex items-center justify-between border-b border-border bg-secondary/70 px-3 py-2">
              <div className="flex gap-1.5">
                {(
                  [
                    { id: "fetch", label: "JS fetch()" },
                    { id: "curl", label: "cURL" },
                    { id: "python", label: "Python" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLang(tab.id)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      lang === tab.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[11px] font-medium text-foreground hover:border-primary/40"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-foreground">
              <code>{codeSnippet}</code>
            </pre>
          </div>

          <div className="lg:col-span-2 overflow-hidden rounded-xl border border-border bg-secondary/30">
            <div className="flex items-center justify-between border-b border-border bg-secondary/70 px-3 py-2 text-xs">
              <span className="font-semibold text-foreground">Expected Response</span>
              <span
                className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${simulatedResponse.badgeClass}`}
              >
                {simulatedResponse.status}
              </span>
            </div>
            <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-foreground">
              <code>{simulatedResponse.payload}</code>
            </pre>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
          <Wrench className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>Pair with:</span>
          <Link href="/tools/json-validator" className="text-primary underline underline-offset-4">
            JSON Validator
          </Link>
          <span>·</span>
          <Link href="/tools/json-formatter" className="text-primary underline underline-offset-4">
            JSON Formatter
          </Link>
          <span>·</span>
          <Link href="/tools/url-encoder-decoder" className="text-primary underline underline-offset-4">
            URL Encoder
          </Link>
          <span>·</span>
          <Link href="/tools/base64-encoder-decoder" className="text-primary underline underline-offset-4">
            Base64 Tool
          </Link>
        </div>
      </div>
    </section>
  );
}

interface StatusCodeEntry {
  code: number;
  name: string;
  group: "1xx" | "2xx" | "3xx" | "4xx" | "5xx";
  summary: string;
  seoOrApiNote: string;
  sampleHeader: string;
}

const STATUS_CODES: StatusCodeEntry[] = [
  {
    code: 100,
    name: "Continue",
    group: "1xx",
    summary: "Server received request headers and invites the client to send the request body.",
    seoOrApiNote: "Used for large file uploads with Expect: 100-continue.",
    sampleHeader: "HTTP/1.1 100 Continue",
  },
  {
    code: 103,
    name: "Early Hints",
    group: "1xx",
    summary: "Preloads critical CSS or fonts before the final HTML response is ready.",
    seoOrApiNote: "Improves LCP by starting stylesheet/font fetches early.",
    sampleHeader: "HTTP/1.1 103 Early Hints\nLink: </app.css>; rel=preload; as=style",
  },
  {
    code: 200,
    name: "OK",
    group: "2xx",
    summary: "Standard success response for GET, PUT, PATCH, or POST returning a body.",
    seoOrApiNote: "Indexable by search engines; standard healthy REST API response.",
    sampleHeader: "HTTP/1.1 200 OK\nContent-Type: application/json",
  },
  {
    code: 201,
    name: "Created",
    group: "2xx",
    summary: "A POST request succeeded and created a new resource on the server.",
    seoOrApiNote: "Include a Location header pointing to the newly created resource URI.",
    sampleHeader: "HTTP/1.1 201 Created\nLocation: /v1/orders/ord_912",
  },
  {
    code: 202,
    name: "Accepted",
    group: "2xx",
    summary: "Request accepted for asynchronous background processing (not finished yet).",
    seoOrApiNote: "Return a job ID or status polling URL for long-running tasks.",
    sampleHeader: "HTTP/1.1 202 Accepted\nContent-Type: application/json",
  },
  {
    code: 204,
    name: "No Content",
    group: "2xx",
    summary: "Request succeeded with an intentionally empty response body.",
    seoOrApiNote: "Standard for DELETE or PUT updates; do not call response.json() on 204.",
    sampleHeader: "HTTP/1.1 204 No Content",
  },
  {
    code: 206,
    name: "Partial Content",
    group: "2xx",
    summary: "Server returned the requested byte range of a larger file.",
    seoOrApiNote: "Powers resumable downloads and HTML5 video seeking.",
    sampleHeader: "HTTP/1.1 206 Partial Content\nContent-Range: bytes 0-1023/4096",
  },
  {
    code: 301,
    name: "Moved Permanently",
    group: "3xx",
    summary: "Resource permanently moved to a new URL; browsers and crawlers update bookmarks.",
    seoOrApiNote: "Not an error. Transfers SEO ranking signals to the destination URL.",
    sampleHeader: "HTTP/1.1 301 Moved Permanently\nLocation: https://www.devtool.quest/tools/json-validator",
  },
  {
    code: 302,
    name: "Found (Temporary Redirect)",
    group: "3xx",
    summary: "Resource temporarily lives at another URL; original URL stays canonical.",
    seoOrApiNote: "Use for short-term promos or geo-routing, not permanent migrations.",
    sampleHeader: "HTTP/1.1 302 Found\nLocation: https://www.devtool.quest/tools",
  },
  {
    code: 304,
    name: "Not Modified",
    group: "3xx",
    summary: "Cached version matches the server ETag/Last-Modified; no body sent.",
    seoOrApiNote: "Saves bandwidth and speeds up repeat page loads and crawl budget.",
    sampleHeader: "HTTP/1.1 304 Not Modified\nETag: \"v2-94a8f\"",
  },
  {
    code: 307,
    name: "Temporary Redirect",
    group: "3xx",
    summary: "Temporary redirect that strictly preserves the original HTTP method and body.",
    seoOrApiNote: "Safer than 302 for POST/PATCH API endpoints.",
    sampleHeader: "HTTP/1.1 307 Temporary Redirect\nLocation: https://api.example.com/v2/items",
  },
  {
    code: 308,
    name: "Permanent Redirect",
    group: "3xx",
    summary: "Permanent redirect that strictly preserves the HTTP method and request body.",
    seoOrApiNote: "Used by Next.js/Vercel for canonical HTTPS and www redirects.",
    sampleHeader: "HTTP/1.1 308 Permanent Redirect\nLocation: https://www.devtool.quest/",
  },
  {
    code: 400,
    name: "Bad Request",
    group: "4xx",
    summary: "Malformed JSON syntax, invalid query parameters, or missing required fields.",
    seoOrApiNote: "Validate payloads with a JSON Validator before retrying.",
    sampleHeader: "HTTP/1.1 400 Bad Request\nContent-Type: application/json",
  },
  {
    code: 401,
    name: "Unauthorized",
    group: "4xx",
    summary: "Missing, invalid, or expired authentication credentials.",
    seoOrApiNote: "Supply a valid Authorization header or refresh your access token.",
    sampleHeader: "HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer realm=\"api\"",
  },
  {
    code: 403,
    name: "Forbidden",
    group: "4xx",
    summary: "Client is identified, but lacks permission to access the requested resource.",
    seoOrApiNote: "Re-logging in with the same role will not resolve 403.",
    sampleHeader: "HTTP/1.1 403 Forbidden",
  },
  {
    code: 404,
    name: "Not Found",
    group: "4xx",
    summary: "No page or API resource exists at the requested URL.",
    seoOrApiNote: "Return a true 404 for removed pages to avoid Google soft-404 issues.",
    sampleHeader: "HTTP/1.1 404 Not Found",
  },
  {
    code: 422,
    name: "Unprocessable Entity",
    group: "4xx",
    summary: "JSON syntax is valid, but field values fail business/schema validation.",
    seoOrApiNote: "Return field-level error messages so clients can fix input.",
    sampleHeader: "HTTP/1.1 422 Unprocessable Entity",
  },
  {
    code: 429,
    name: "Too Many Requests",
    group: "4xx",
    summary: "Client exceeded the API rate limit.",
    seoOrApiNote: "Respect the Retry-After header and use exponential backoff.",
    sampleHeader: "HTTP/1.1 429 Too Many Requests\nRetry-After: 60",
  },
  {
    code: 500,
    name: "Internal Server Error",
    group: "5xx",
    summary: "Unhandled server-side exception or configuration error.",
    seoOrApiNote: "Check server logs; persistent 5xx errors cause Google to slow crawling.",
    sampleHeader: "HTTP/1.1 500 Internal Server Error",
  },
  {
    code: 502,
    name: "Bad Gateway",
    group: "5xx",
    summary: "Proxy or CDN received an invalid response from the upstream origin server.",
    seoOrApiNote: "Often caused by crashed backend workers or misconfigured upstreams.",
    sampleHeader: "HTTP/1.1 502 Bad Gateway",
  },
  {
    code: 503,
    name: "Service Unavailable",
    group: "5xx",
    summary: "Server is temporarily overloaded or undergoing planned maintenance.",
    seoOrApiNote: "Include Retry-After so search crawlers return later without de-indexing.",
    sampleHeader: "HTTP/1.1 503 Service Unavailable\nRetry-After: 300",
  },
  {
    code: 504,
    name: "Gateway Timeout",
    group: "5xx",
    summary: "Upstream server or database took too long to reply to the proxy.",
    seoOrApiNote: "Optimize slow queries or move heavy work to async queues (202 Accepted).",
    sampleHeader: "HTTP/1.1 504 Gateway Timeout",
  },
];

const GROUP_BADGE: Record<StatusCodeEntry["group"], string> = {
  "1xx": "bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30",
  "2xx": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  "3xx": "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  "4xx": "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  "5xx": "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
};

export function HttpStatusLookup() {
  const [group, setGroup] = useState<"all" | StatusCodeEntry["group"]>("all");
  const [query, setQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState<number>(301);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STATUS_CODES.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (
        String(item.code).includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.seoOrApiNote.toLowerCase().includes(q)
      );
    });
  }, [group, query]);

  const active =
    filtered.find((item) => item.code === selectedCode) || filtered[0] || STATUS_CODES[0];

  return (
    <section
      aria-labelledby="http-status-lookup-heading"
      className="my-8 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h2
            id="http-status-lookup-heading"
            className="font-display text-base font-bold text-foreground sm:text-lg"
          >
            Interactive HTTP Status Code Lookup (1xx–5xx)
          </h2>
          <p className="text-xs text-muted-foreground">
            Filter by status class or search a code (e.g. 201, 301, 308, 429) to inspect SEO and API behavior.
          </p>
        </div>
        <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
          {filtered.length} codes
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "1xx", "2xx", "3xx", "4xx", "5xx"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                group === g
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {g === "all" ? "All" : g}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 200, 301, redirect..."
            aria-label="Filter HTTP status codes"
            className="w-full rounded-lg border border-border bg-secondary/40 py-1.5 pl-8 pr-3 text-xs text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3 max-h-64 overflow-y-auto rounded-xl border border-border divide-y divide-border">
          {filtered.length === 0 ? (
            <p className="p-4 text-xs text-muted-foreground">
              No matching status codes found. Try searching &quot;200&quot;, &quot;301&quot;, or &quot;redirect&quot;.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setSelectedCode(item.code)}
                className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                  active.code === item.code ? "bg-primary/10" : "hover:bg-secondary/50"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`shrink-0 rounded border px-2 py-0.5 font-mono text-xs font-bold ${GROUP_BADGE[item.group]}`}
                  >
                    {item.code}
                  </span>
                  <span className="truncate text-xs font-semibold text-foreground">{item.name}</span>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] text-muted-foreground">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-2 flex flex-col justify-between rounded-xl border border-border bg-secondary/30 p-4 space-y-3">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded border px-2 py-0.5 font-mono text-xs font-bold ${GROUP_BADGE[active.group]}`}
              >
                {active.code}
              </span>
              <h3 className="font-display text-sm font-bold text-foreground">{active.name}</h3>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-foreground/90">{active.summary}</p>
            <p className="mt-2 rounded-lg border border-border bg-card/70 px-3 py-2 text-xs text-muted-foreground">
              <strong className="text-foreground">API &amp; SEO Note: </strong>
              {active.seoOrApiNote}
            </p>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-border bg-card p-3 font-mono text-[11px] leading-relaxed text-foreground">
            <code>{active.sampleHeader}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
