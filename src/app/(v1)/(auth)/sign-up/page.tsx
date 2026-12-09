import Link from "next/link";
import { ArrowRight, Building2, HeartPulse } from "lucide-react";
import { Button } from "@components/ui/button";
import {
  V2_CLINIC_PORTAL_URL,
  V2_PATIENT_PORTAL_URL,
} from "@/components/migration";

export default function SignUpPage() {
  return (
    <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200/80 text-center space-y-5">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">
          Join us on the New Clinic EZ
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          This current version of Clinic EZ is no longer accepting new registrations.
          New patients and clinics can create an account directly on our new platform.
        </p>
      </div>

      <div className="space-y-2.5">
        <Button
          asChild
          className="w-full rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold"
        >
          <a
            href={V2_PATIENT_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2"
          >
            <HeartPulse className="h-4 w-4" aria-hidden="true" />
            <span>Patient Sign Up · my.clinicez.net</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>

        <Button asChild variant="outline" className="w-full rounded-xl">
          <a
            href={V2_CLINIC_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2"
          >
            <Building2 className="h-4 w-4" aria-hidden="true" />
            <span>Clinic &amp; Tenant Portal · clinic.clinicez.net</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
      </div>

      <p className="text-xs text-slate-500 pt-1">
        Already have a Clinic EZ account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-teal-700 hover:underline"
        >
          Sign in here
        </Link>
      </p>
    </div>
  );
}
