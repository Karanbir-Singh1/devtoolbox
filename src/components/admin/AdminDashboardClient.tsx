"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Lock, LogOut, ShieldCheck } from "lucide-react";
import { TOOLS } from "@/data/tools";

interface IntegrationStatus {
  databaseConnected: boolean;
  ga4Configured: boolean;
  gscConfigured: boolean;
  adsenseReady: boolean;
  newsletterConfigured: boolean;
}

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  adminConfigured: boolean;
  integrations: IntegrationStatus;
}

interface DbCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
}

interface DbArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  published: boolean;
  category: DbCategory;
}

interface DbAnnouncement {
  id: string;
  message: string;
  linkLabel: string | null;
  linkHref: string | null;
  active: boolean;
}

export function AdminDashboardClient({
  initialAuthenticated,
  adminConfigured,
  integrations,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [categories, setCategories] = useState<DbCategory[]>([]);
  const [articles, setArticles] = useState<DbArticle[]>([]);
  const [announcements, setAnnouncements] = useState<DbAnnouncement[]>([]);

  // Forms
  const [catSlug, setCatSlug] = useState("");
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");

  const [artSlug, setArtSlug] = useState("");
  const [artTitle, setArtTitle] = useState("");
  const [artExcerpt, setArtExcerpt] = useState("");
  const [artContent, setArtContent] = useState("");
  const [artCategoryId, setArtCategoryId] = useState("");
  const [artTags, setArtTags] = useState("");

  const [toolSlug, setToolSlug] = useState(TOOLS[0].slug);
  const [toolDesc, setToolDesc] = useState(TOOLS[0].description);
  const [toolPopular, setToolPopular] = useState(Boolean(TOOLS[0].popular));

  const [annMsg, setAnnMsg] = useState("");
  const [annLabel, setAnnLabel] = useState("");
  const [annHref, setAnnHref] = useState("");

  const loadAdminData = async () => {
    if (!integrations.databaseConnected) return;
    try {
      const [catRes, artRes, annRes] = await Promise.all([
        fetch("/api/admin/categories"),
        fetch("/api/admin/articles"),
        fetch("/api/admin/announcements"),
      ]);
      if (catRes.ok) {
        const d = (await catRes.json()) as { categories: DbCategory[] };
        setCategories(d.categories);
        if (d.categories[0] && !artCategoryId) {
          setArtCategoryId(d.categories[0].id);
        }
      }
      if (artRes.ok) {
        const d = (await artRes.json()) as { articles: DbArticle[] };
        setArticles(d.articles);
      }
      if (annRes.ok) {
        const d = (await annRes.json()) as { announcements: DbAnnouncement[] };
        setAnnouncements(d.announcements);
      }
    } catch {
      // Ignore load failure
    }
  };

  useEffect(() => {
    if (authenticated) {
      loadAdminData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok) {
      setAuthError(data.error || "Authentication failed.");
      return;
    }
    setAuthenticated(true);
    setPassword("");
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  if (!adminConfigured) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-6 shadow-card space-y-3">
        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-semibold">
          <Lock className="h-5 w-5" aria-hidden="true" />
          <h1>Admin Dashboard Not Configured</h1>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          To protect administrative routes, DevToolBox never enables default passwords. Set{" "}
          <code>ADMIN_USERNAME</code>, <code>ADMIN_PASSWORD</code> (minimum 8 characters), and{" "}
          <code>ADMIN_SESSION_SECRET</code> (minimum 16 characters) in your server environment
          variables to enable login.
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <form
        onSubmit={handleLogin}
        className="mx-auto max-w-md rounded-2xl border border-border bg-card p-6 shadow-card space-y-4"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
          <h1 className="text-xl font-bold text-foreground">DevToolBox Admin Sign In</h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Protected CMS &amp; site configuration panel.
        </p>

        {authError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{authError}</span>
          </div>
        )}

        <div>
          <label htmlFor="admin-user" className="mb-1 block text-xs font-semibold text-foreground">
            Username
          </label>
          <input
            id="admin-user"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="admin-pass" className="mb-1 block text-xs font-semibold text-foreground">
            Password
          </label>
          <input
            id="admin-pass"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Sign In
        </button>
      </form>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-xs text-muted-foreground">
            Manage CMS articles, categories, tool descriptions, announcements, and review integration readiness.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </button>
      </div>

      {statusMessage && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Integration Readiness Status (No fabricated metrics) */}
      <section className="rounded-xl border border-border bg-card p-5 shadow-card">
        <h2 className="text-base font-semibold text-foreground mb-3">
          Platform &amp; Monetization Configuration Status
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 text-xs">
          {[
            { label: "PostgreSQL (DATABASE_URL)", ok: integrations.databaseConnected },
            { label: "Google Analytics 4", ok: integrations.ga4Configured },
            { label: "Search Console Tag", ok: integrations.gscConfigured },
            { label: "Google AdSense", ok: integrations.adsenseReady },
            { label: "Newsletter (Resend)", ok: integrations.newsletterConfigured },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-muted-foreground">{item.label}</p>
              <p
                className={`mt-1 font-semibold ${
                  item.ok ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                }`}
              >
                {item.ok ? "Configured" : "Not Configured"}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Live traffic, impressions, and earnings are viewed directly in your official Google
          Analytics 4, Google Search Console, and Google AdSense consoles.
        </p>
      </section>

      {!integrations.databaseConnected ? (
        <div className="rounded-xl border border-dashed border-border bg-secondary/40 p-6 text-sm text-muted-foreground">
          Configure <code>DATABASE_URL</code> (PostgreSQL) and run <code>npm run prisma:push</code>{" "}
          to enable persistent CRUD for blog articles, categories, tool overrides, and announcements.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Categories */}
          <section className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
            <h2 className="text-base font-semibold text-foreground">Create / Update Article Category</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setStatusMessage(null);
                setErrorMessage(null);
                const res = await fetch("/api/admin/categories", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ slug: catSlug, name: catName, description: catDesc }),
                });
                const d = (await res.json()) as { error?: string };
                if (!res.ok) setErrorMessage(d.error || "Failed to save category.");
                else {
                  setStatusMessage("Category saved.");
                  setCatSlug("");
                  setCatName("");
                  setCatDesc("");
                  loadAdminData();
                }
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                placeholder="Slug (e.g. cloud-devops)"
                value={catSlug}
                onChange={(e) => setCatSlug(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Category Name"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Description"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
              >
                Save Category
              </button>
            </form>
          </section>

          {/* Tool Overrides */}
          <section className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
            <h2 className="text-base font-semibold text-foreground">Update Tool Description &amp; Featured</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setStatusMessage(null);
                setErrorMessage(null);
                const res = await fetch("/api/admin/tools", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    slug: toolSlug,
                    description: toolDesc,
                    popular: toolPopular,
                    featured: toolPopular,
                  }),
                });
                const d = (await res.json()) as { error?: string };
                if (!res.ok) setErrorMessage(d.error || "Failed to update tool.");
                else setStatusMessage(`Updated tool override for ${toolSlug}.`);
              }}
              className="space-y-3"
            >
              <select
                value={toolSlug}
                onChange={(e) => {
                  const found = TOOLS.find((t) => t.slug === e.target.value);
                  setToolSlug(e.target.value);
                  if (found) {
                    setToolDesc(found.description);
                    setToolPopular(Boolean(found.popular));
                  }
                }}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              >
                {TOOLS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                required
                value={toolDesc}
                onChange={(e) => setToolDesc(e.target.value)}
                className="w-full rounded-lg border border-border bg-background p-2.5 text-xs"
              />
              <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={toolPopular}
                  onChange={(e) => setToolPopular(e.target.checked)}
                />
                Mark as Popular / Featured
              </label>
              <div>
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                >
                  Save Tool Override
                </button>
              </div>
            </form>
          </section>

          {/* Articles */}
          <section className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4 lg:col-span-2">
            <h2 className="text-base font-semibold text-foreground">Create / Update Blog Article</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setStatusMessage(null);
                setErrorMessage(null);
                const res = await fetch("/api/admin/articles", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    slug: artSlug,
                    title: artTitle,
                    excerpt: artExcerpt,
                    content: artContent,
                    categoryId: artCategoryId,
                    tags: artTags
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean),
                    published: true,
                  }),
                });
                const d = (await res.json()) as { error?: string };
                if (!res.ok) setErrorMessage(d.error || "Failed to publish article.");
                else {
                  setStatusMessage("Article saved to PostgreSQL.");
                  setArtSlug("");
                  setArtTitle("");
                  setArtExcerpt("");
                  setArtContent("");
                  setArtTags("");
                  loadAdminData();
                }
              }}
              className="grid grid-cols-1 gap-3 md:grid-cols-2"
            >
              <input
                type="text"
                required
                placeholder="Slug (e.g. understanding-cors)"
                value={artSlug}
                onChange={(e) => setArtSlug(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Article Title"
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <select
                value={artCategoryId}
                onChange={(e) => setArtCategoryId(e.target.value)}
                required
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Tags (comma-separated)"
                value={artTags}
                onChange={(e) => setArtTags(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                placeholder="Excerpt (20+ chars)"
                value={artExcerpt}
                onChange={(e) => setArtExcerpt(e.target.value)}
                className="md:col-span-2 rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <textarea
                rows={6}
                required
                placeholder="Markdown article content (100+ chars, ## headings)..."
                value={artContent}
                onChange={(e) => setArtContent(e.target.value)}
                className="md:col-span-2 rounded-lg border border-border bg-background p-3 font-mono text-xs"
              />
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                >
                  Save Article
                </button>
              </div>
            </form>

            {articles.length > 0 && (
              <div className="border-t border-border pt-4">
                <p className="text-xs font-semibold text-foreground mb-2">
                  Database Articles ({articles.length})
                </p>
                <ul className="space-y-2 text-xs">
                  {articles.map((a) => (
                    <li
                      key={a.id}
                      className="flex items-center justify-between rounded-lg border border-border bg-secondary/40 px-3 py-2"
                    >
                      <span>
                        <strong>{a.title}</strong> ({a.category.name})
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/admin/articles?slug=${encodeURIComponent(a.slug)}`, {
                            method: "DELETE",
                          });
                          loadAdminData();
                        }}
                        className="text-destructive hover:underline"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Announcements */}
          <section className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4 lg:col-span-2">
            <h2 className="text-base font-semibold text-foreground">Site-Wide Announcements</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setStatusMessage(null);
                setErrorMessage(null);
                const res = await fetch("/api/admin/announcements", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    message: annMsg,
                    linkLabel: annLabel || undefined,
                    linkHref: annHref || undefined,
                    active: true,
                  }),
                });
                const d = (await res.json()) as { error?: string };
                if (!res.ok) setErrorMessage(d.error || "Failed to publish announcement.");
                else {
                  setStatusMessage("Announcement created.");
                  setAnnMsg("");
                  setAnnLabel("");
                  setAnnHref("");
                  loadAdminData();
                }
              }}
              className="grid grid-cols-1 gap-3 md:grid-cols-3"
            >
              <input
                type="text"
                required
                placeholder="Announcement banner message..."
                value={annMsg}
                onChange={(e) => setAnnMsg(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Link Label (optional)"
                value={annLabel}
                onChange={(e) => setAnnLabel(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Link Path (e.g. /tools/qr-code-generator)"
                value={annHref}
                onChange={(e) => setAnnHref(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                >
                  Publish Announcement
                </button>
              </div>
            </form>

            {announcements.length > 0 && (
              <ul className="space-y-2 text-xs">
                {announcements.map((ann) => (
                  <li
                    key={ann.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-secondary/40 px-3 py-2"
                  >
                    <span>
                      {ann.message}{" "}
                      <em className="text-muted-foreground">
                        ({ann.active ? "Active" : "Inactive"})
                      </em>
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch("/api/admin/announcements", {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ id: ann.id, active: !ann.active }),
                        });
                        loadAdminData();
                      }}
                      className="text-primary hover:underline"
                    >
                      {ann.active ? "Deactivate" : "Activate"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
