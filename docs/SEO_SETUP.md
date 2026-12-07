# SEO, Search Console & Analytics Setup Guide

## 1. Canonical Domain & Metadata

Set `NEXT_PUBLIC_SITE_URL` to your exact canonical production origin (without a trailing slash), for example:

```env
NEXT_PUBLIC_SITE_URL="https://devtoolbox.example.com"
```

All canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD `@id` fields derive automatically from `NEXT_PUBLIC_SITE_URL`.

## 2. Google Search Console Verification

1. Open [Google Search Console](https://search.google.com/search-console) and add your domain or URL-prefix property.
2. Choose **HTML tag** verification and copy the `content` attribute value from `<meta name="google-site-verification" content="..." />`.
3. Set in your environment variables:

   ```env
   NEXT_PUBLIC_GSC_VERIFICATION="your-verification-token"
   ```

4. Redeploy and click **Verify** in Google Search Console.
5. Submit your XML sitemap URL:

   ```text
   https://yourdomain.com/sitemap.xml
   ```

## 3. Google Analytics 4 (GA4)

1. Create a GA4 property and Web Data Stream in Google Analytics.
2. Copy the Measurement ID (format `G-XXXXXXXXXX`).
3. Set:

   ```env
   NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"
   ```

GA4 loads via `next/script` (`afterInteractive`) **only** after the user grants Analytics consent in the DevToolBox Consent Manager, and configures `anonymize_ip: true`.

## 4. Built-In Technical SEO Coverage

- **XML Sitemap:** Generated dynamically at `/sitemap.xml` via `src/app/sitemap.ts`.
- **HTML Sitemap:** User-navigable directory at `/sitemap`.
- **Robots Rules:** Served at `/robots.txt` via `src/app/robots.ts` (`Disallow: /admin`, `/api/`).
- **Noindex Protection:** `/admin` sets both `robots: { index: false, follow: false }` and `X-Robots-Tag: noindex, nofollow` response headers in `next.config.mjs`.
- **Structured Data (JSON-LD):**
  - Homepage: `WebSite` (with `SearchAction`) and `FAQPage`
  - Tool pages: `WebApplication`, `BreadcrumbList`, and `FAQPage`
  - Blog articles: `Article` and `BreadcrumbList`
  - Category & informational pages: `BreadcrumbList`
