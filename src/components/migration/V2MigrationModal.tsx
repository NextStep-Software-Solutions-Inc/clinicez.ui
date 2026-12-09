"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  HeartPulse,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@components/ui/dialog";
import { Button } from "@components/ui/button";
import {
  PATIENT_ACCESS_STEPS,
  V1_SHUTDOWN_DATE_DISPLAY,
  V2_CLINIC_PORTAL_URL,
  V2_HOME_PORTAL_URL,
  V2_PATIENT_PORTAL_URL,
} from "./migration-config";

export interface V2MigrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const HEADER_PARTICLES = [
  { id: 1, left: "12%", bottom: "18%", size: "h-1.5 w-1.5", delay: 0, duration: 3.8 },
  { id: 2, left: "28%", bottom: "10%", size: "h-1 w-1", delay: 1.1, duration: 4.2 },
  { id: 3, left: "48%", bottom: "14%", size: "h-1.5 w-1.5", delay: 0.5, duration: 3.5 },
  { id: 4, left: "66%", bottom: "12%", size: "h-1 w-1", delay: 1.7, duration: 4.0 },
  { id: 5, left: "82%", bottom: "20%", size: "h-1.5 w-1.5", delay: 0.9, duration: 3.6 },
  { id: 6, left: "91%", bottom: "10%", size: "h-1 w-1", delay: 2.2, duration: 4.1 },
] as const;

const FOOTER_PARTICLES = [
  { id: 1, left: "18%", top: "24%", delay: 0 },
  { id: 2, left: "52%", top: "18%", delay: 0.8 },
  { id: 3, left: "80%", top: "28%", delay: 1.5 },
] as const;

export function V2MigrationModal({ open, onOpenChange }: V2MigrationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="z-[60] flex max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 p-0 shadow-2xl sm:max-w-2xl print:hidden [&>button]:text-white [&>button]:opacity-90 [&>button]:hover:opacity-100 [&>button]:hover:bg-white/15 [&>button]:p-1.5 [&>button]:rounded-full [&>button]:transition-all [&>button]:active:scale-90">
        <DialogHeader className="relative shrink-0 overflow-hidden bg-teal-700 dark:bg-teal-900 px-6 py-6 text-white text-left">
          {/* Subtle animated floating particles & clean geometric ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {HEADER_PARTICLES.map((particle) => (
              <motion.span
                key={particle.id}
                style={{ left: particle.left, bottom: particle.bottom }}
                initial={{ y: 0, opacity: 0 }}
                animate={{
                  y: [-4, -44],
                  opacity: [0, 0.75, 0],
                  scale: [0.7, 1.15, 0.7],
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  repeatDelay: 0.4,
                  ease: "easeOut",
                }}
                className={`absolute rounded-full bg-white/55 ${particle.size}`}
              />
            ))}
            <motion.div
              animate={{ scale: [1, 1.06, 1], opacity: [0.16, 0.28, 0.16] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 -bottom-10 h-32 w-32 rounded-full border border-white/25"
            />
            <motion.div
              animate={{ rotate: [0, 12, -12, 0], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-16 top-5 text-teal-100/70"
            >
              <Sparkles className="h-4 w-4" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative pr-8"
          >
            <DialogTitle className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Say Hello to the New Clinic EZ
            </DialogTitle>
            <DialogDescription className="text-teal-50/95 text-sm mt-1.5 leading-relaxed max-w-xl">
              We&apos;ve safely brought your clinic data, account, and health records over to
              the new Clinic EZ — cleaner, faster, and ready whenever you are.
            </DialogDescription>
          </motion.div>
        </DialogHeader>

        <div
          data-testid="migration-modal-body"
          className="relative flex-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-6 py-6 space-y-6 bg-white dark:bg-slate-950"
        >
          {/* Section 1: New Clinic EZ Destinations */}
          <motion.section
            aria-label="New Clinic EZ portals"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06, ease: "easeOut" }}
            className="space-y-3.5"
          >
            {/* New Homepage tile */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              className="group rounded-2xl bg-slate-50 dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-colors duration-200 hover:bg-slate-100/80 dark:hover:bg-slate-900/90"
            >
              <div className="space-y-1 min-w-0">
                <p className="text-slate-900 dark:text-slate-100 font-semibold text-sm">
                  New Clinic EZ Homepage
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Explore our brand-new landing page and see what&apos;s new.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="shrink-0"
              >
                <Button
                  asChild
                  size="sm"
                  variant="secondary"
                  className="group/btn w-full sm:w-auto rounded-xl bg-white dark:bg-slate-800 text-teal-800 dark:text-teal-200 hover:bg-teal-50 dark:hover:bg-slate-700 font-semibold shadow-xs transition-colors"
                >
                  <a
                    href={V2_HOME_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Visit New Homepage</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className="group rounded-2xl bg-teal-50/75 dark:bg-teal-950/30 p-4 flex flex-col justify-between gap-4 transition-colors duration-200 hover:bg-teal-50 dark:hover:bg-teal-950/40"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-teal-900 dark:text-teal-100 font-semibold text-sm">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300 transition-transform duration-200 group-hover:scale-110">
                      <HeartPulse className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>Patient Health Portal</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    View your health records, prescriptions, and appointments in a refreshed patient experience.
                  </p>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    asChild
                    size="sm"
                    className="group/btn w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-sm transition-colors duration-200"
                  >
                    <a
                      href={V2_PATIENT_PORTAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5"
                    >
                      <span>Open Patient Portal</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className="group rounded-2xl bg-slate-50 dark:bg-slate-900 p-4 flex flex-col justify-between gap-4 transition-colors duration-200 hover:bg-slate-100/80 dark:hover:bg-slate-900/90"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-slate-200/80 text-teal-700 dark:bg-slate-800 dark:text-teal-300 transition-transform duration-200 group-hover:scale-110">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>Clinic Portal</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Your clinic records, schedules, and day-to-day workflows are live on the new clinic portal.
                  </p>
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    asChild
                    size="sm"
                    variant="secondary"
                    className="group/btn w-full rounded-xl bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-200 hover:bg-teal-50 dark:hover:bg-slate-700 font-semibold shadow-xs transition-colors duration-200"
                  >
                    <a
                      href={V2_CLINIC_PORTAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5"
                    >
                      <span>Open Clinic Portal</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>

          {/* Section 2: Getting Started (clean typography, minimal icons) */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.14, ease: "easeOut" }}
            className="border-t border-slate-200/70 dark:border-slate-800/70 pt-5 space-y-3"
          >
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Getting Started Takes Seconds
            </h3>
            <ol className="space-y-1.5">
              {PATIENT_ACCESS_STEPS.map((step, index) => (
                <motion.li
                  key={step.stepNumber}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.18 + index * 0.06,
                    ease: "easeOut",
                  }}
                  className="group flex items-start gap-3 rounded-xl px-2.5 py-2 -mx-2.5 transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-900/60"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200 text-xs font-bold transition-transform duration-200 group-hover:scale-110">
                    {step.stepNumber}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.section>

          {/* Section 3: Gentle Timeline & Sync Note */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.24, ease: "easeOut" }}
            className="border-t border-slate-200/70 dark:border-slate-800/70 pt-5"
          >
            <div className="rounded-r-2xl border-l-4 border-amber-400/80 bg-amber-50/60 dark:bg-amber-950/25 px-4 py-3.5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Good to Know Before You Switch
              </p>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CalendarClock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-slate-900 dark:text-white">
                      No rush until {V1_SHUTDOWN_DATE_DISPLAY}:
                    </strong>{" "}
                    You can continue using this current version until{" "}
                    <strong className="font-semibold">{V1_SHUTDOWN_DATE_DISPLAY}</strong>, when it will permanently shut down.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <RefreshCw className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-slate-900 dark:text-white">
                      Automatic one-way sync:
                    </strong>{" "}
                    Records added or updated on this current version automatically sync to the new Clinic EZ, while changes made on the new site stay there and will{" "}
                    <strong className="font-semibold">not</strong> sync back here.
                  </span>
                </li>
              </ul>
            </div>
          </motion.section>
        </div>

        <DialogFooter className="shrink-0 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-50/70 dark:bg-slate-900/60 px-6 py-4 flex-col-reverse sm:flex-row sm:justify-between gap-2">
          <Button
            type="button"
            variant="link"
            onClick={() => onOpenChange(false)}
            className="h-auto px-2 py-1 text-xs font-normal text-slate-400 hover:text-slate-600 hover:no-underline dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
          >
            Stay on current version
          </Button>
          <motion.div
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
            className="relative inline-flex w-full sm:w-auto overflow-hidden rounded-xl p-[2px] shadow-[0_0_18px_rgba(20,184,166,0.4)] hover:shadow-[0_0_24px_rgba(20,184,166,0.55)] transition-shadow duration-200"
          >
            <motion.span
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg 230deg, #5eead4 290deg, #fde68a 325deg, #2dd4bf 355deg, transparent 360deg)",
              }}
              className="pointer-events-none absolute -inset-[120%]"
            />
            <Button
              asChild
              className="group relative w-full sm:w-auto overflow-hidden rounded-[10px] bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 transition-colors duration-200"
            >
              <a
                href={V2_HOME_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5"
              >
                {FOOTER_PARTICLES.map((particle) => (
                  <motion.span
                    key={particle.id}
                    aria-hidden="true"
                    style={{ left: particle.left, top: particle.top }}
                    animate={{
                      y: [0, -10],
                      opacity: [0, 0.85, 0],
                      scale: [0.6, 1.2, 0.5],
                    }}
                    transition={{
                      duration: 2.2,
                      delay: particle.delay,
                      repeat: Infinity,
                      repeatDelay: 0.8,
                      ease: "easeOut",
                    }}
                    className="pointer-events-none absolute h-1 w-1 rounded-full bg-amber-200"
                  />
                ))}
                <span>Try the New Clinic EZ</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </Button>
          </motion.div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
