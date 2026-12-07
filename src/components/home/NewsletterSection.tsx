"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe right now.");
      } else {
        setStatus("success");
        setMessage(data.message || "Subscribed successfully.");
        setEmail("");
      }
    } catch {
      setStatus("error");
      setMessage("Network error while subscribing. Please try again.");
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 id="newsletter-heading" className="mt-3 text-2xl font-bold text-foreground">
          Developer Digest Newsletter
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Get occasional updates when we publish new tutorials or release browser utilities. No spam.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
          >
            {status === "submitting" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        {status === "success" && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {message}
          </p>
        )}
        {status === "error" && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-destructive">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
