"use client";

import React from "react";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Globe,
  HeartPulse,
  Info,
  RefreshCw,
} from "lucide-react";
import { Button } from "@components/ui/button";
import { Badge } from "@components/ui/badge";
import {
  V1_SHUTDOWN_DATE_DISPLAY,
  V2_CLINIC_PORTAL_URL,
  V2_HOME_PORTAL_URL,
  V2_PATIENT_PORTAL_URL,
} from "./migration-config";
import { useV2MigrationModal } from "./V2MigrationContext";

export function V2MigrationSummaryCard() {
  const { openModal } = useV2MigrationModal();

  return (
    <section
      aria-label="New Clinic EZ announcement"
      className="print:hidden relative overflow-hidden rounded-2xl bg-teal-50/60 dark:bg-slate-900 p-5 shadow-sm border border-teal-200/70 dark:border-slate-800 space-y-4"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="rounded-full bg-teal-100 text-teal-800 border-teal-200/80 hover:bg-teal-100 dark:bg-teal-900/60 dark:text-teal-200 dark:border-teal-700 px-2.5 py-0.5">
          Meet the New Clinic EZ
        </Badge>
        <Badge
          variant="outline"
          className="rounded-full border-amber-300/80 bg-amber-50/90 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200 gap-1.5"
        >
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Current Version Open Until {V1_SHUTDOWN_DATE_DISPLAY}</span>
        </Badge>
      </div>

      <div className="space-y-2.5">
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          Explore the{" "}
          <strong className="font-semibold text-slate-900 dark:text-white">
            new Clinic EZ
          </strong>{" "}
          homepage, patient portal, and clinic portal — sign in directly with your existing Clinic EZ email and password (no password reset is needed).
        </p>

        <div className="flex items-start gap-2 rounded-r-xl border-l-4 border-amber-400/80 bg-amber-50/70 dark:bg-amber-950/30 px-3 py-2 text-xs text-slate-700 dark:text-slate-200">
          <RefreshCw className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
          <span>
            Continue using this current version until{" "}
            <strong className="font-semibold">{V1_SHUTDOWN_DATE_DISPLAY}</strong>.{" "}
            <strong className="font-semibold">
              Records added here automatically sync to the new Clinic EZ
            </strong>
            , while{" "}
            <strong className="font-semibold">
              changes made on the new site will not sync back here
            </strong>
            .
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          asChild
          size="sm"
          className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-xs transition-colors"
        >
          <a
            href={V2_PATIENT_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5"
          >
            <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Patient Portal</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Button>

        <Button
          asChild
          size="sm"
          variant="secondary"
          className="rounded-xl bg-white dark:bg-slate-800 text-teal-800 dark:text-teal-200 hover:bg-teal-50 dark:hover:bg-slate-700 shadow-xs transition-colors"
        >
          <a
            href={V2_CLINIC_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5"
          >
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Clinic Portal</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Button>

        <Button
          asChild
          size="sm"
          variant="secondary"
          className="rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-xs transition-colors"
        >
          <a
            href={V2_HOME_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Visit New Homepage</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Button>

        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={openModal}
          className="rounded-xl text-teal-700 hover:text-teal-800 hover:bg-teal-100/60 dark:text-teal-300 dark:hover:bg-teal-950/50 gap-1.5"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Migration &amp; Sync Details</span>
        </Button>
      </div>
    </section>
  );
}
