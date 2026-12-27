import { isAdminConfigured, isAuthenticatedAdmin } from "@/lib/admin-auth";
import { isAdSenseReady, siteConfig } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Admin Dashboard",
  description: "Administrative content and platform configuration dashboard.",
  path: "/admin",
  noIndex: true,
  noFollow: true,
});

export default async function AdminPage() {
  const authenticated = await isAuthenticatedAdmin();
  const adminConfigured = isAdminConfigured();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminDashboardClient
        initialAuthenticated={authenticated}
        adminConfigured={adminConfigured}
        integrations={{
          databaseConnected: Boolean(process.env.DATABASE_URL?.trim()),
          ga4Configured: Boolean(siteConfig.gaMeasurementId.trim()),
          gscConfigured: Boolean(siteConfig.gscVerification.trim()),
          adsenseReady: isAdSenseReady(),
          newsletterConfigured: siteConfig.newsletterConfigured,
        }}
      />
    </div>
  );
}
