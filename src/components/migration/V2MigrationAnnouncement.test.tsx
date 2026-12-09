import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
  isAutoModalExcludedPath,
  isBannerExcludedPath,
  MIGRATION_ANNOUNCEMENT_VERSION,
  MIGRATION_MODAL_STORAGE_KEY,
  V2_CLINIC_PORTAL_URL,
  V2_HOME_PORTAL_URL,
  V2_PATIENT_PORTAL_URL,
} from "./migration-config";
import { resetMigrationStorageForTests } from "./migration-storage";
import { V2MigrationBanner } from "./V2MigrationBanner";
import { V2MigrationProvider } from "./V2MigrationContext";
import { V2MigrationSummaryCard } from "./V2MigrationSummaryCard";

const mockUsePathname = jest.fn<string | null, []>();

jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

describe("V2MigrationAnnouncement", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    mockUsePathname.mockReturnValue("/v2/patient");
    resetMigrationStorageForTests();
  });

  describe("Route exclusion helpers", () => {
    it("excludes maintenance, api, and phr print routes from banner", () => {
      expect(isBannerExcludedPath("/v2/patient")).toBe(false);
      expect(isBannerExcludedPath("/v2")).toBe(false);
      expect(isBannerExcludedPath(null)).toBe(false);
      expect(isBannerExcludedPath("/maintenance")).toBe(true);
      expect(isBannerExcludedPath("/api/health")).toBe(true);
      expect(isBannerExcludedPath("/v2/patient/phr/print")).toBe(true);
      expect(
        isBannerExcludedPath("/v2/clinic/c1/patients/p1/phr/print"),
      ).toBe(true);
    });

    it("excludes auth, onboarding, maintenance, api, and phr print routes from auto modal", () => {
      expect(isAutoModalExcludedPath("/v2/patient")).toBe(false);
      expect(isAutoModalExcludedPath("/v2/clinic/c1")).toBe(false);
      expect(isAutoModalExcludedPath("/")).toBe(false);
      expect(isAutoModalExcludedPath(null)).toBe(true);
      expect(isAutoModalExcludedPath("/sign-in")).toBe(true);
      expect(isAutoModalExcludedPath("/sign-in/factor-one")).toBe(true);
      expect(isAutoModalExcludedPath("/sign-up")).toBe(true);
      expect(isAutoModalExcludedPath("/onboarding")).toBe(true);
      expect(isAutoModalExcludedPath("/maintenance")).toBe(true);
      expect(isAutoModalExcludedPath("/unauthorized")).toBe(true);
      expect(isAutoModalExcludedPath("/user-sync-error")).toBe(true);
      expect(isAutoModalExcludedPath("/api/auth")).toBe(true);
      expect(isAutoModalExcludedPath("/v2/patient/phr/print")).toBe(true);
      expect(
        isAutoModalExcludedPath("/v2/clinic/c1/patients/p1/phr/print"),
      ).toBe(true);
    });
  });

  describe("V2MigrationBanner", () => {
    it("renders sticky top non-dismissible hook without badge pill, without icon, and with Explore Now CTA", () => {
      render(<V2MigrationBanner audience="all" />);

      const region = screen.getByRole("region", {
        name: /clinic ez v2 migration announcement/i,
      });
      expect(region).toBeInTheDocument();
      expect(region).toHaveClass("sticky", "top-0", "print:hidden");
      expect(screen.queryByText(/^Clinic EZ V2$/i)).not.toBeInTheDocument();
      expect(region.querySelector(".lucide-sparkles")).toBeNull();
      expect(
        screen.getByText(
          /^A fresher, faster, cleaner version of Clinic EZ is live\.$/i,
        ),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /explore now/i }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /dismiss migration announcement/i }),
      ).not.toBeInTheDocument();
      expect(region.textContent).not.toMatch(/ClinicEZ/);
      expect(region.textContent).not.toMatch(/\bV2\b/i);
    });

    it("adapts short copy, direct portal CTAs, and Details button for patient and clinic audiences", () => {
      const { rerender } = render(<V2MigrationBanner audience="patient" />);
      const patientLink = screen.getByRole("link", {
        name: /open patient portal/i,
      });
      expect(patientLink).toHaveAttribute("href", V2_PATIENT_PORTAL_URL);
      expect(patientLink).toHaveAttribute("target", "_blank");
      expect(patientLink).toHaveAttribute("rel", "noopener noreferrer");
      expect(
        screen.getByRole("button", { name: /^details$/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          /^Your health records are waiting on the new Clinic EZ\.$/i,
        ),
      ).toBeInTheDocument();

      rerender(<V2MigrationBanner audience="clinic" />);
      const openClinicLink = screen.getByRole("link", {
        name: /open clinic portal/i,
      });
      expect(openClinicLink).toHaveAttribute("href", V2_CLINIC_PORTAL_URL);
      expect(openClinicLink).toHaveAttribute("target", "_blank");
      expect(openClinicLink).toHaveAttribute("rel", "noopener noreferrer");
      expect(
        screen.getByRole("button", { name: /^details$/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          /^Your clinic workspace is ready on the new Clinic EZ\.$/i,
        ),
      ).toBeInTheDocument();
    });

    it("hides on excluded routes such as phr print and maintenance", () => {
      mockUsePathname.mockReturnValue("/v2/patient/phr/print");
      const { rerender } = render(<V2MigrationBanner />);
      expect(
        screen.queryByRole("region", {
          name: /clinic ez v2 migration announcement/i,
        }),
      ).not.toBeInTheDocument();

      mockUsePathname.mockReturnValue("/maintenance");
      rerender(<V2MigrationBanner />);
      expect(
        screen.queryByRole("region", {
          name: /clinic ez v2 migration announcement/i,
        }),
      ).not.toBeInTheDocument();
    });

    it("renders globally inside V2MigrationProvider and opens modal on click", () => {
      mockUsePathname.mockReturnValue("/v2");
      window.localStorage.setItem(
        MIGRATION_MODAL_STORAGE_KEY,
        MIGRATION_ANNOUNCEMENT_VERSION,
      );

      render(
        <V2MigrationProvider>
          <div>Page body</div>
        </V2MigrationProvider>,
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(
        screen.getByRole("region", {
          name: /clinic ez v2 migration announcement/i,
        }),
      ).toHaveClass("sticky", "top-0");

      fireEvent.click(screen.getByRole("button", { name: /explore now/i }));

      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: /Say Hello to the New Clinic EZ/i }),
      ).toBeInTheDocument();
    });
  });

  describe("V2MigrationProvider and V2MigrationModal", () => {
    it("auto-opens without header pill, without V2/v1 jargon, and without noisy step icons", () => {
      render(
        <V2MigrationProvider>
          <div>App content</div>
        </V2MigrationProvider>,
      );

      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
      expect(dialog).toHaveClass("print:hidden", "overflow-hidden");

      const modalBody = screen.getByTestId("migration-modal-body");
      expect(modalBody).toHaveClass("no-scrollbar", "overflow-y-auto");
      expect(dialog.textContent).not.toMatch(/ClinicEZ/);
      expect(dialog.textContent).not.toMatch(/\bV1\b|\bV2\b/i);

      expect(
        screen.queryByText(/Welcome to V2/i),
      ).not.toBeInTheDocument();
      expect(
        screen.getByText(/New Clinic EZ Homepage/i),
      ).toBeInTheDocument();

      const stepsHeading = screen.getByRole("heading", {
        name: /Getting Started Takes Seconds/i,
      });
      const stepsSection = stepsHeading.closest("section");
      expect(stepsSection).not.toBeNull();
      expect(stepsSection?.querySelectorAll("svg")).toHaveLength(0);

      expect(
        screen.getByText(/Clinic EZ email address and password/i),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/no password reset is needed/i),
      ).toBeInTheDocument();
      expect(screen.queryByText(/\bOTP\b/i)).not.toBeInTheDocument();
      expect(
        screen.queryByText(/set your new password/i),
      ).not.toBeInTheDocument();
      expect(
        screen.getByText(/continue using this current version until/i),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/changes made on the new site stay there/i),
      ).toBeInTheDocument();

      const homeCta = screen.getByRole("link", { name: /^Visit New Homepage$/i });
      expect(homeCta).toHaveAttribute("href", V2_HOME_PORTAL_URL);
      expect(homeCta).toHaveAttribute("target", "_blank");
      expect(homeCta).toHaveAttribute("rel", "noopener noreferrer");

      const patientCta = screen.getByRole("link", {
        name: /^Open Patient Portal$/i,
      });
      expect(patientCta).toHaveAttribute("href", V2_PATIENT_PORTAL_URL);
      expect(patientCta).toHaveAttribute("target", "_blank");
      expect(patientCta).toHaveAttribute("rel", "noopener noreferrer");

      const clinicCta = screen.getByRole("link", {
        name: /^Open Clinic Portal$/i,
      });
      expect(clinicCta).toHaveAttribute("href", V2_CLINIC_PORTAL_URL);
      expect(clinicCta).toHaveAttribute("target", "_blank");
      expect(clinicCta).toHaveAttribute("rel", "noopener noreferrer");

      const footerCta = screen.getByRole("link", {
        name: /Try the New Clinic EZ/i,
      });
      expect(footerCta).toHaveAttribute("href", V2_HOME_PORTAL_URL);
      expect(footerCta.querySelector(".lucide-sparkles")).toBeNull();
      expect(screen.queryByText(/^Patients$/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/^Clinics$/i)).not.toBeInTheDocument();
    });

    it.each([
      "/sign-in",
      "/sign-up",
      "/onboarding",
      "/maintenance",
      "/v2/patient/phr/print",
    ])("does not auto-open modal on %s", (path) => {
      mockUsePathname.mockReturnValue(path);

      render(
        <V2MigrationProvider>
          <div>App content</div>
        </V2MigrationProvider>,
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("persists modal dismissal in localStorage and stays closed on remount", () => {
      const { unmount } = render(
        <V2MigrationProvider>
          <div>App content</div>
        </V2MigrationProvider>,
      );

      expect(screen.getByRole("dialog")).toBeInTheDocument();

      fireEvent.click(
        screen.getByRole("button", { name: /stay on current version/i }),
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(window.localStorage.getItem(MIGRATION_MODAL_STORAGE_KEY)).toBe(
        MIGRATION_ANNOUNCEMENT_VERSION,
      );

      unmount();

      render(
        <V2MigrationProvider>
          <div>App content</div>
        </V2MigrationProvider>,
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("falls back gracefully when localStorage throws SecurityError", () => {
      const securityError = new DOMException("Blocked", "SecurityError");
      jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
        throw securityError;
      });
      jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw securityError;
      });

      render(
        <V2MigrationProvider>
          <div>App content</div>
        </V2MigrationProvider>,
      );

      expect(screen.getByRole("dialog")).toBeInTheDocument();

      fireEvent.click(
        screen.getByRole("button", { name: /stay on current version/i }),
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

      expect(
        screen.getByRole("region", {
          name: /clinic ez v2 migration announcement/i,
        }),
      ).toBeInTheDocument();
    });
  });

  describe("V2MigrationSummaryCard", () => {
    it("renders Clinic EZ branding without V2/v1 jargon, portal links, and opens modal", () => {
      window.localStorage.setItem(
        MIGRATION_MODAL_STORAGE_KEY,
        MIGRATION_ANNOUNCEMENT_VERSION,
      );

      render(
        <V2MigrationProvider>
          <V2MigrationSummaryCard />
        </V2MigrationProvider>,
      );

      const card = screen.getByRole("region", {
        name: /new clinic ez announcement/i,
      });
      expect(card).toBeInTheDocument();
      expect(card).toHaveClass("print:hidden");
      expect(card.textContent).not.toMatch(/ClinicEZ/);
      expect(card.textContent).not.toMatch(/\bV1\b|\bV2\b/i);

      expect(screen.getByText(/Meet the New Clinic EZ/i)).toBeInTheDocument();
      expect(
        screen.getByText(/Current Version Open Until January 1, 2027/i),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/no password reset is needed/i),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Records added here automatically sync to the new Clinic EZ/i),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/changes made on the new site will not sync back here/i),
      ).toBeInTheDocument();

      expect(
        within(card).getByRole("link", { name: /open patient portal/i }),
      ).toHaveAttribute("href", V2_PATIENT_PORTAL_URL);
      expect(
        within(card).getByRole("link", { name: /open clinic portal/i }),
      ).toHaveAttribute("href", V2_CLINIC_PORTAL_URL);
      expect(
        within(card).getByRole("link", { name: /visit new homepage/i }),
      ).toHaveAttribute("href", V2_HOME_PORTAL_URL);

      fireEvent.click(
        within(card).getByRole("button", { name: /migration & sync details/i }),
      );
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });
});
