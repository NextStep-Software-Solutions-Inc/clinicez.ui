"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import { Button } from "@components/ui/button";
import { cn } from "@lib/utils";
import {
  isBannerExcludedPath,
  V2_CLINIC_PORTAL_URL,
  V2_PATIENT_PORTAL_URL,
} from "./migration-config";
import { useV2MigrationModal } from "./V2MigrationContext";

export type MigrationBannerVariant = "bar" | "inline";
export type MigrationBannerAudience = "all" | "patient" | "clinic";

export interface V2MigrationBannerProps {
  variant?: MigrationBannerVariant;
  audience?: MigrationBannerAudience;
  className?: string;
}

const AUDIENCE_HOOK_COPY: Record<MigrationBannerAudience, string> = {
  all: "A fresher, faster, cleaner version of Clinic EZ is live.",
  patient: "Your health records are waiting on the new Clinic EZ.",
  clinic: "Your clinic workspace is ready on the new Clinic EZ.",
};

const BANNER_PARTICLES = [
  { id: 1, right: "24%", top: "28%", size: "h-1.5 w-1.5", delay: 0, duration: 2.6, travel: 96 },
  { id: 2, right: "20%", top: "64%", size: "h-1 w-1", delay: 0.7, duration: 2.4, travel: 84 },
  { id: 3, right: "16%", top: "38%", size: "h-1.5 w-1.5", delay: 1.3, duration: 2.8, travel: 76 },
  { id: 4, right: "29%", top: "52%", size: "h-1 w-1", delay: 1.8, duration: 2.5, travel: 108 },
  { id: 5, right: "12%", top: "26%", size: "h-1 w-1", delay: 0.4, duration: 2.2, travel: 64 },
  { id: 6, right: "14%", top: "70%", size: "h-1.5 w-1.5", delay: 2.1, duration: 2.6, travel: 70 },
] as const;

export function V2MigrationBanner({
  variant = "bar",
  audience = "all",
  className,
}: V2MigrationBannerProps) {
  const pathname = usePathname();
  const { openModal } = useV2MigrationModal();
  const bannerRef = useRef<HTMLDivElement>(null);

  const isVisible = !isBannerExcludedPath(pathname);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    if (!isVisible || variant !== "bar" || !bannerRef.current) {
      document.documentElement.style.removeProperty("--migration-banner-h");
      return;
    }

    const el = bannerRef.current;
    const syncHeight = () => {
      const height = Math.ceil(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty(
        "--migration-banner-h",
        `${height}px`,
      );
    };

    syncHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(syncHeight);
      observer.observe(el);
      return () => {
        observer.disconnect();
        document.documentElement.style.removeProperty("--migration-banner-h");
      };
    }

    return () => {
      document.documentElement.style.removeProperty("--migration-banner-h");
    };
  }, [isVisible, variant]);

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      ref={bannerRef}
      role="region"
      aria-label="Clinic EZ v2 migration announcement"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "print:hidden relative overflow-hidden bg-teal-50/95 text-slate-800 border-teal-200/80 backdrop-blur-md transition-colors duration-200 dark:bg-slate-900/95 dark:text-slate-100 dark:border-teal-800/70",
        variant === "inline"
          ? "rounded-2xl border shadow-sm px-4 py-2.5"
          : "sticky top-0 z-[55] border-b px-4 py-2 shadow-xs",
        className,
      )}
    >
      {/* Animated directional particles drifting toward the Explore CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {BANNER_PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            style={{ right: particle.right, top: particle.top }}
            initial={{ x: 0, opacity: 0, scale: 0.5 }}
            animate={{
              x: [0, particle.travel],
              opacity: [0, 0.85, 0],
              scale: [0.6, 1.15, 0.5],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              repeatDelay: 0.6,
              ease: "easeInOut",
            }}
            className={cn(
              "absolute rounded-full bg-teal-500/60 dark:bg-teal-300/60",
              particle.size,
            )}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center min-w-0 flex-1">
          <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 leading-snug min-w-0">
            {AUDIENCE_HOOK_COPY[audience]}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          {audience === "all" && (
            <motion.div
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 450, damping: 22 }}
            >
              <Button
                type="button"
                size="sm"
                onClick={openModal}
                className="group h-7 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-3.5 gap-1.5 shadow-sm transition-colors duration-200"
              >
                <span>Explore Now</span>
                <ArrowRight
                  className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            </motion.div>
          )}

          {audience === "patient" && (
            <>
              <motion.div
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 450, damping: 22 }}
              >
                <Button
                  asChild
                  size="sm"
                  className="group h-7 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-3.5 shadow-sm transition-colors duration-200"
                >
                  <a
                    href={V2_PATIENT_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    <span>Open Patient Portal</span>
                    <ExternalLink
                      className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Button>
              </motion.div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={openModal}
                className="h-7 rounded-full text-teal-800 hover:bg-teal-100/80 dark:text-teal-200 dark:hover:bg-teal-900/40 text-xs px-2.5 gap-1 transition-colors duration-200"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Details</span>
              </Button>
            </>
          )}

          {audience === "clinic" && (
            <>
              <motion.div
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 450, damping: 22 }}
              >
                <Button
                  asChild
                  size="sm"
                  className="group h-7 rounded-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-3.5 shadow-sm transition-colors duration-200"
                >
                  <a
                    href={V2_CLINIC_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    <span>Open Clinic Portal</span>
                    <ExternalLink
                      className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Button>
              </motion.div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={openModal}
                className="h-7 rounded-full text-teal-800 hover:bg-teal-100/80 dark:text-teal-200 dark:hover:bg-teal-900/40 text-xs px-2.5 gap-1 transition-colors duration-200"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Details</span>
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
