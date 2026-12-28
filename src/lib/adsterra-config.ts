export type AdsterraBannerUnitId =
  | "sidebar160x300"
  | "sidebar160x600"
  | "rectangle300x250"
  | "mobile320x50"
  | "tablet468x60"
  | "leaderboard728x90";

export interface AdsterraBannerUnit {
  id: AdsterraBannerUnitId;
  label: string;
  key: string;
  width: number;
  height: number;
  scriptUrl: string;
}

export const ADSTERRA_BANNER_UNITS: Record<AdsterraBannerUnitId, AdsterraBannerUnit> = {
  sidebar160x300: {
    id: "sidebar160x300",
    label: "Desktop Sidebar 160×300",
    key: "424e004f85f3e7a3233ec4fbb225a45b",
    width: 160,
    height: 300,
    scriptUrl: "https://bauval.org/22/424e004f85f3e7a3233ec4fbb225a45b",
  },
  sidebar160x600: {
    id: "sidebar160x600",
    label: "Desktop Sidebar 160×600",
    key: "5fce6535f766eb30a6a523cb27a5b834",
    width: 160,
    height: 600,
    scriptUrl: "https://bauval.org/22/5fce6535f766eb30a6a523cb27a5b834",
  },
  rectangle300x250: {
    id: "rectangle300x250",
    label: "Rectangle Banner 300×250",
    key: "e867b7cec8ebb91351532a4036fc287f",
    width: 300,
    height: 250,
    scriptUrl: "https://bauval.org/22/e867b7cec8ebb91351532a4036fc287f",
  },
  mobile320x50: {
    id: "mobile320x50",
    label: "Mobile Banner 320×50",
    key: "362ffe3f7ab2c5894be01bb631a251c6",
    width: 320,
    height: 50,
    scriptUrl: "https://bauval.org/22/362ffe3f7ab2c5894be01bb631a251c6",
  },
  tablet468x60: {
    id: "tablet468x60",
    label: "Tablet Banner 468×60",
    key: "eb2ccc55654eeca6f3f4e1875e2f6c49",
    width: 468,
    height: 60,
    scriptUrl: "https://bauval.org/22/eb2ccc55654eeca6f3f4e1875e2f6c49",
  },
  leaderboard728x90: {
    id: "leaderboard728x90",
    label: "Desktop Leaderboard 728×90",
    key: "247b07d67515cb669e34aed5c11035c0",
    width: 728,
    height: 90,
    scriptUrl: "https://bauval.org/22/247b07d67515cb669e34aed5c11035c0",
  },
};

export const ADSTERRA_NATIVE_UNIT = {
  label: "Native Banner",
  containerId: "container-2eda902b19fcfc172cd3f5da482b40f6",
  scriptUrl: "https://bauval.org/21/2eda902b19fcfc172cd3f5da482b40f6",
  minHeight: 250,
} as const;

export const ADSTERRA_SMARTLINK_UNIT = {
  label: "Sponsored Resource",
  href: "https://araplhn.org/4/4b4f4969d0c7365b0401f005aa66e2c7",
} as const;

export const ADSTERRA_POPUNDER_UNIT = {
  label: "Popunder",
  scriptId: "adsterra-popunder-script",
  scriptUrl: "https://abscloud.org/1/7ffc9b55b07bd51d45a842ef66460853",
} as const;

export const ADSTERRA_SOCIAL_BAR_UNIT = {
  label: "Social Bar",
  scriptId: "adsterra-social-bar-script",
  scriptUrl: "https://bauval.org/14/80771dc794cceb14cb063e0a5fd91613",
} as const;

/**
 * Allowlist of non-sensitive routes eligible for third-party advertising.
 *
 * Security & Quality Rationale:
 * - Enabled on editorial content pages, directories, and pure math/date calculators.
 * - Strictly disabled on all sensitive developer/code/text/security tools (JSON, Base64,
 *   Password, SHA, UUID, URL, Regex, Diff, XML, HTML/CSS/JS, Markdown, etc.) and on all
 *   legal, contact, about, sitemap, admin, and error/404 pages.
 */
export const AD_ELIGIBLE_EXACT_PATHS = new Set<string>([
  "/",
  "/blog",
  "/tutorials",
  "/tools",
  "/tools/developer",
  "/tools/text",
  "/tools/productivity",
  "/tools/percentage-calculator",
  "/tools/age-calculator",
  "/tools/date-difference-calculator",
  "/tools/unit-converter",
]);

export function isAdEligiblePathname(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const normalized = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (AD_ELIGIBLE_EXACT_PATHS.has(normalized)) return true;
  if (normalized.startsWith("/blog/") || normalized.startsWith("/tutorials/")) {
    return true;
  }
  return false;
}

/**
 * Controlled experiment formats (Popunder & Social Bar) are ONLY permitted on
 * editorial blog and tutorial pages — never on homepage, tools, or legal pages.
 */
export function isEditorialExperimentPathname(pathname: string | null | undefined): boolean {
  if (!pathname || !isAdEligiblePathname(pathname)) return false;
  const normalized = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  return (
    normalized === "/blog" ||
    normalized.startsWith("/blog/") ||
    normalized === "/tutorials" ||
    normalized.startsWith("/tutorials/")
  );
}
