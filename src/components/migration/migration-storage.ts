import {
  MIGRATION_ANNOUNCEMENT_VERSION,
  MIGRATION_MODAL_STORAGE_KEY,
} from "./migration-config";

const listeners = new Set<() => void>();

let inMemoryModalDismissed = false;

function emitChange(): void {
  listeners.forEach((listener) => {
    listener();
  });
}

export function subscribeMigrationStorage(listener: () => void): () => void {
  listeners.add(listener);

  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === MIGRATION_MODAL_STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function getModalDismissedSnapshot(): boolean {
  if (inMemoryModalDismissed) {
    return true;
  }

  if (typeof window === "undefined") {
    return true;
  }

  try {
    return (
      window.localStorage.getItem(MIGRATION_MODAL_STORAGE_KEY) ===
      MIGRATION_ANNOUNCEMENT_VERSION
    );
  } catch {
    return false;
  }
}

export function getModalDismissedServerSnapshot(): boolean {
  return true;
}

export function dismissMigrationModal(): void {
  inMemoryModalDismissed = true;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        MIGRATION_MODAL_STORAGE_KEY,
        MIGRATION_ANNOUNCEMENT_VERSION,
      );
    } catch {
      // Fall back to in-memory flag when browser storage is restricted.
    }
  }

  emitChange();
}

export function resetMigrationStorageForTests(): void {
  inMemoryModalDismissed = false;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(MIGRATION_MODAL_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }

  emitChange();
}
