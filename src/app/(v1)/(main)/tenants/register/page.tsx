import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { Button } from "@components/ui/button";
import { V2_CLINIC_PORTAL_URL } from "@/components/migration";

export default function TenantsRegistrationPage() {
  return (
    <div className="container mx-auto content my-12 flex items-center justify-center px-4">
      <div className="max-w-lg w-full rounded-2xl bg-white dark:bg-slate-900 p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 text-center space-y-5">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Register Your Clinic on the New Clinic EZ
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            This current version of Clinic EZ is no longer accepting new tenant
            registrations. New clinics and organizations should get started on our new platform.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
          <Button
            asChild
            className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold"
          >
            <a
              href={V2_CLINIC_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2"
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>Go to clinic.clinicez.net</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-xl">
            <Link href="/v2">Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
