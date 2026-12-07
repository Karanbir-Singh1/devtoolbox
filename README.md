# DevToolBox — All-in-One Developer & Productivity Platform

DevToolBox is a full-stack Next.js (App Router) + TypeScript + Tailwind CSS web application providing **22 browser-side utilities** (Developer Tools, Text Utilities, and Productivity Calculators), **3 structured tutorial tracks**, **20 original engineering articles**, technical SEO metadata, consent management, and policy-compliant Google AdSense readiness.

## Key Architecture Highlights

- **Privacy-First Browser Processing:** All 22 tools run locally in the browser. User-entered JSON, passwords, code snippets, and text are never uploaded or stored on the backend.
- **Zero-DB Fallback + Optional PostgreSQL CMS:** Works immediately out of the box using typed content modules (`src/data/`). When `DATABASE_URL` is configured, Prisma + PostgreSQL power the optional `/admin` CMS, site-wide announcements, tool overrides, and Contact Us storage.
- **SEO & Structured Data:** Canonical URLs, Open Graph & Twitter metadata, dynamic XML sitemap (`/sitemap.xml`), HTML sitemap (`/sitemap`), `robots.txt`, JSON-LD (`WebSite`, `WebApplication`, `Article`, `BreadcrumbList`, `FAQPage`), and Google Search Console verification support.
- **AdSense & Consent Ready:** Reusable `<AdSlot />` component gated behind valid publisher/slot configuration and user consent. Never renders fake ads or deceptive placeholders in production.

## Project Structure

```text
devtoolbox/
├── prisma/
│   ├── schema.prisma          # PostgreSQL schema (Articles, Categories, Overrides, Announcements, Contact)
│   └── seed.ts                # Optional seed script for articles & categories
├── docs/
│   ├── ADSENSE_SETUP.md       # Step-by-step AdSense integration guide after approval
│   └── SEO_SETUP.md           # Search Console, GA4, sitemap & canonical setup
├── src/
│   ├── app/                   # Next.js App Router pages & API endpoints
│   │   ├── about/             # About Us
│   │   ├── admin/             # Protected Admin CMS dashboard (noindex)
│   │   ├── api/               # Contact, Newsletter, and Admin CRUD APIs
│   │   ├── blog/              # Blog index & [slug] article pages
│   │   ├── contact/           # Contact Us page & Zod-validated form
│   │   ├── cookie-policy/     # Cookie Policy
│   │   ├── disclaimer/        # Disclaimer
│   │   ├── privacy-policy/    # Privacy Policy
│   │   ├── sitemap/           # HTML Sitemap
│   │   ├── terms/             # Terms & Conditions
│   │   ├── tools/             # All Tools, Developer, Text, Productivity & [slug] pages
│   │   ├── tutorials/         # Structured Tutorial Tracks
│   │   ├── not-found.tsx      # Custom 404 page
│   │   ├── robots.ts          # /robots.txt
│   │   └── sitemap.ts         # /sitemap.xml
│   ├── components/            # Reusable UI, Ads, Analytics, Consent, Blog, and Tool Widgets
│   ├── data/                  # 22 tool definitions & 20 original educational articles
│   ├── lib/                   # Pure tool engines, SEO builders, rate limiter, auth, Prisma
│   └── types/                 # Shared TypeScript interfaces
├── .env.example
├── next.config.mjs
├── package.json
└── tailwind.config.ts
```

## Installation & Local Development

1. **Navigate to the project directory and install dependencies:**

   ```bash
   cd devtoolbox
   npm install
   ```

2. **Create `.env.local` from `.env.example`:**

   ```bash
   cp .env.example .env.local
   ```

   Update `NEXT_PUBLIC_SITE_URL` (e.g. `http://localhost:3000` locally, or your production domain) and `NEXT_PUBLIC_CONTACT_EMAIL`.

3. **Generate Prisma client (required if running `npm run build`):**

   ```bash
   npm run prisma:generate
   ```

   *(Optional)* If you have a PostgreSQL database and set `DATABASE_URL` in `.env.local`:

   ```bash
   npm run prisma:push
   npm run prisma:seed
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000`.

5. **Type-check and build:**

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

   *(If deploying without PostgreSQL, `npm run prisma:generate` still generates the Prisma client types cleanly so `next build` succeeds, or run `npm run build:no-db` after generating Prisma client once.)*

## Production Deployment (Vercel)

1. Push the `devtoolbox` directory (or set **Root Directory** to `devtoolbox` in Vercel Project Settings).
2. Configure environment variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL` (e.g., `https://yourdomain.com`)
   - `NEXT_PUBLIC_CONTACT_EMAIL`
   - `DATABASE_URL` (optional PostgreSQL connection string such as Neon, Supabase, or Vercel Postgres)
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` (optional GA4 ID `G-...`)
   - `NEXT_PUBLIC_GSC_VERIFICATION` (optional Google Search Console token)
   - `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (optional, server-only for `/admin`)
3. Build command: `npm run build` (which runs `prisma generate && next build`).
4. After deployment, follow [docs/SEO_SETUP.md](./docs/SEO_SETUP.md) and [docs/ADSENSE_SETUP.md](./docs/ADSENSE_SETUP.md).
