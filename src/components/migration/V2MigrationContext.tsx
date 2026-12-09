"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import { isAutoModalExcludedPath } from "./migration-config";
import {
  dismissMigrationModal,
  getModalDismissedServerSnapshot,
  getModalDismissedSnapshot,
  subscribeMigrationStorage,
} from "./migration-storage";
import {
  type MigrationBannerAudience,
  V2MigrationBanner,
} from "./V2MigrationBanner";
import { V2MigrationModal } from "./V2MigrationModal";

export interface V2MigrationContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const DEFAULT_CONTEXT_VALUE: V2MigrationContextValue = {
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
};

const V2MigrationContext =
  createContext<V2MigrationContextValue>(DEFAULT_CONTEXT_VALUE);

function resolveBannerAudience(
  pathname: string | null | undefined,
): MigrationBannerAudience {
  if (!pathname) {
    return "all";
  }

  if (pathname.startsWith("/v2/patient") || pathname.startsWith("/user")) {
    return "patient";
  }

  if (
    pathname.startsWith("/v2/clinic") ||
    pathname.startsWith("/v2/org") ||
    pathname.startsWith("/clinics") ||
    pathname.startsWith("/organizations") ||
    pathname.startsWith("/tenant")
  ) {
    return "clinic";
  }

  return "all";
}

export function V2MigrationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [manualOpen, setManualOpen] = useState(false);

  const modalDismissed = useSyncExternalStore(
    subscribeMigrationStorage,
    getModalDismissedSnapshot,
    getModalDismissedServerSnapshot,
  );

  const shouldAutoOpen = !isAutoModalExcludedPath(pathname) && !modalDismissed;
  const isOpen = manualOpen || shouldAutoOpen;
  const bannerAudience = resolveBannerAudience(pathname);

  const openModal = useCallback(() => {
    setManualOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setManualOpen(false);
    dismissMigrationModal();
  }, []);

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (nextOpen) {
        setManualOpen(true);
      } else {
        closeModal();
      }
    },
    [closeModal],
  );

  const value = useMemo<V2MigrationContextValue>(
    () => ({
      isOpen,
      openModal,
      closeModal,
    }),
    [isOpen, openModal, closeModal],
  );

  return (
    <V2MigrationContext.Provider value={value}>
      <V2MigrationBanner variant="bar" audience={bannerAudience} />
      {children}
      <V2MigrationModal open={isOpen} onOpenChange={handleOpenChange} />
    </V2MigrationContext.Provider>
  );
}

export function useV2MigrationModal(): V2MigrationContextValue {
  return useContext(V2MigrationContext);
}
