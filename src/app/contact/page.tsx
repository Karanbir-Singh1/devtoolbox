import { Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the DevTool.quest team for tool feedback, bug reports, editorial questions, or privacy inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Contact Us", href: "/contact" },
  ];

  const hasConfiguredEmail =
    Boolean(siteConfig.contactEmail) && !siteConfig.contactEmail.includes("example.com");

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <div className="relative border-b border-border bg-secondary/40 hero-mesh">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dev-grid opacity-35 [mask-image:linear-gradient(to_bottom,#000_40%,transparent_100%)]"
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />

          <header className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Support &amp; Feedback
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Contact Us
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Have feedback on a utility, spotted an issue, or want to suggest a new tutorial? Send
              us a message using the form below.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          <ContactForm />

          <aside className="space-y-4">
            {hasConfiguredEmail ? (
              <div className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-3">
                <div className="flex items-center gap-2 font-display font-bold text-foreground">
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h2>Direct Email</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  For privacy inquiries, copyright notices, or technical support, email:
                </p>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="block break-all font-mono text-xs font-medium text-primary underline underline-offset-4"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-3">
                <div className="flex items-center gap-2 font-display font-bold text-foreground">
                  <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h2>How to Reach Us</h2>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Use the interactive contact form on this page to send bug reports, tool requests,
                  content corrections, or privacy inquiries directly to our team.
                </p>
              </div>
            )}

            <div className="rounded-2xl border border-border bg-secondary/60 p-6 space-y-2">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
                <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
                <h2>Privacy Reminder</h2>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Please do not include sensitive passwords, private API keys, or confidential data in
                contact form messages.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
