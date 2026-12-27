/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const isAdsterraEnabled = process.env.NEXT_PUBLIC_ADSTERRA_ENABLED === "true";

function extractHttpsOrigins(urls) {
  const origins = new Set();
  for (const raw of urls) {
    const val = (raw || "").trim();
    if (!val) continue;
    try {
      const parsed = new URL(val);
      if (parsed.protocol === "https:" && parsed.origin) {
        origins.add(parsed.origin);
      }
    } catch {
      // Ignore malformed env URLs
    }
  }
  return Array.from(origins);
}

const adsterraOrigins = isAdsterraEnabled
  ? extractHttpsOrigins([
      process.env.NEXT_PUBLIC_ADSTERRA_LEADERBOARD_SCRIPT_URL,
      process.env.NEXT_PUBLIC_ADSTERRA_MOBILE_SCRIPT_URL,
      process.env.NEXT_PUBLIC_ADSTERRA_RECTANGLE_SCRIPT_URL,
      process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SCRIPT_URL,
    ])
  : [];

const cspDirectives = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    ...(isProd ? [] : ["'unsafe-eval'"]),
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://pagead2.googlesyndication.com",
    "https://partner.googleadservices.com",
    "https://tpc.googlesyndication.com",
    "https://ep1.adtrafficquality.google",
    "https://ep2.adtrafficquality.google",
    "https://fundingchoicesmessages.google.com",
    "https://*.google.com",
    "https://*.gstatic.com",
    ...adsterraOrigins,
  ].join(" "),
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  [
    "img-src 'self' data: blob:",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://pagead2.googlesyndication.com",
    "https://*.googlesyndication.com",
    "https://googleads.g.doubleclick.net",
    "https://*.doubleclick.net",
    "https://*.google.com",
    "https://*.gstatic.com",
    "https://ep1.adtrafficquality.google",
    "https://ep2.adtrafficquality.google",
    ...(isAdsterraEnabled ? ["https:"] : []),
  ].join(" "),
  [
    "connect-src 'self'",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://pagead2.googlesyndication.com",
    "https://*.googlesyndication.com",
    "https://googleads.g.doubleclick.net",
    "https://*.doubleclick.net",
    "https://ep1.adtrafficquality.google",
    "https://ep2.adtrafficquality.google",
    "https://fundingchoicesmessages.google.com",
    "https://csi.gstatic.com",
    ...adsterraOrigins,
  ].join(" "),
  [
    "frame-src 'self'",
    "https://www.googletagmanager.com",
    "https://googleads.g.doubleclick.net",
    "https://*.doubleclick.net",
    "https://tpc.googlesyndication.com",
    "https://pagead2.googlesyndication.com",
    "https://*.googlesyndication.com",
    "https://ep2.adtrafficquality.google",
    "https://fundingchoicesmessages.google.com",
    "https://www.google.com",
    ...adsterraOrigins,
  ].join(" "),
  "worker-src 'self' blob:",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: cspDirectives,
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/((?!ads\\.txt$).*)",
        headers: securityHeaders,
      },
      {
        source: "/ads.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=3600",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
