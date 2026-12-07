import { Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the DevToolBox team for tool feedback, bug reports, editorial questions, or privacy inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbItems)),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 text-base text-muted-foreground leading-relaxed">
          Have feedback on a utility, spotted an issue, or want to suggest a new tutorial? Send us
          a message using the form below.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <ContactForm />

        <aside className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-3">
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
              <h2>Direct Email</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              For privacy inquiries, copyright notices, or technical support, email:
            </p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="block text-sm font-medium text-primary underline underline-offset-4 break-all"
            >
              {siteConfig.contactEmail}
            </a>
          </div>

          <div className="rounded-xl border border-border bg-secondary/50 p-5 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-foreground text-sm">
              <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
              <h2>Privacy Reminder</h2>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Please do not include sensitive passwords, private API keys, or confidential data in
              contact form messages.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
