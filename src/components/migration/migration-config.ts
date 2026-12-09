export const V2_HOME_PORTAL_URL = "https://home.clinicez.net";
export const V2_PATIENT_PORTAL_URL = "https://my.clinicez.net";
export const V2_CLINIC_PORTAL_URL = "https://clinic.clinicez.net";

export const V1_SHUTDOWN_DATE_DISPLAY = "January 1, 2027";
export const V1_SHUTDOWN_DATE_SHORT = "Jan 1, 2027";

export const MIGRATION_ANNOUNCEMENT_VERSION = "v2-migration-eol-2027-01-01";
export const MIGRATION_MODAL_STORAGE_KEY = "clinicez-v2-migration-modal-dismissed";

export interface MigrationAccessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export const PATIENT_ACCESS_STEPS: readonly MigrationAccessStep[] = [
  {
    stepNumber: 1,
    title: "Open the new Clinic EZ in your browser",
    description:
      "Visit home.clinicez.net to explore, or go straight to my.clinicez.net (patients) or clinic.clinicez.net (clinics).",
  },
  {
    stepNumber: 2,
    title: "Sign in with your existing account",
    description:
      "Use your same Clinic EZ email address and password — no password reset is needed.",
  },
  {
    stepNumber: 3,
    title: "Pick up right where you left off",
    description:
      "Your health records and clinic data are already waiting for you on the new Clinic EZ.",
  },
];

const BANNER_EXCLUDED_PREFIXES = ["/maintenance", "/api"];

const MODAL_AUTO_EXCLUDED_PREFIXES = [
  "/maintenance",
  "/onboarding",
  "/sign-in",
  "/sign-up",
  "/unauthorized",
  "/user-sync-error",
  "/api",
];

/**
 * Returns true for routes where the migration banner should never render
 * (for example, print views, API endpoints, and maintenance mode).
 */
export function isBannerExcludedPath(pathname: string | null | undefined): boolean {
  if (!pathname) {
    return false;
  }

  if (pathname.includes("/phr/print")) {
    return true;
  }

  return BANNER_EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

/**
 * Returns true for routes where the migration announcement modal should not
 * auto-open on initial visit (auth, onboarding, maintenance, and print views).
 */
export function isAutoModalExcludedPath(pathname: string | null | undefined): boolean {
  if (!pathname) {
    return true;
  }

  if (pathname.includes("/phr/print")) {
    return true;
  }

  return MODAL_AUTO_EXCLUDED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );
}
