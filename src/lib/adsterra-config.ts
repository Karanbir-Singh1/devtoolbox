export type AdsterraBannerUnitId =
  | "sidebar160x600"
  | "rectangle300x250"
  | "mobile320x50"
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
 * Routes where ALL advertising is strictly disabled:
 * - Legal, trust, contact, and admin pages
 * - Security-sensitive developer tools handling passwords, hashes, tokens, or credentials
 */
export const AD_EXCLUDED_PATH_PREFIXES = [
  "/privacy-policy",
  "/cookie-policy",
  "/terms",
  "/disclaimer",
  "/contact",
  "/about",
  "/sitemap",
  "/admin",
  "/tools/password-generator",
  "/tools/sha-hash-generator",
  "/tools/base64-encoder-decoder",
  "/tools/uuid-generator",
] as const;

export function isAdEligiblePathname(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const normalized = pathname.toLowerCase();
  return !AD_EXCLUDED_PATH_PREFIXES.some(
    (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
  );
}

/**
 * Controlled experiment formats (Popunder & Social Bar) are ONLY permitted on
 * editorial blog and tutorial pages — never on homepage, tools, or legal pages.
 */
export function isEditorialExperimentPathname(pathname: string | null | undefined): boolean {
  if (!pathname || !isAdEligiblePathname(pathname)) return false;
  const normalized = pathname.toLowerCase();
  return (
    normalized === "/blog" ||
    normalized.startsWith("/blog/") ||
    normalized === "/tutorials" ||
    normalized.startsWith("/tutorials/")
  );
}
