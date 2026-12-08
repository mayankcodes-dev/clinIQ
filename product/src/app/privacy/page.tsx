import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — ClinIQ AI Health Kiosk",
  description:
    "DPDP Act 2023 compliant privacy policy for ClinIQ multilingual clinical history-taking app.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              ClinIQ — AI Health Kiosk
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Privacy Policy
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Last updated: December 2026 · Digital Personal Data Protection (DPDP) Act 2023 Aligned
            </p>
          </div>
          <Link
            href="/patient"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700"
          >
            Back to App
          </Link>
        </div>

        <div className="space-y-6 text-sm leading-6 text-slate-700">
          <section>
            <h2 className="text-base font-semibold text-slate-900">
              1. Purpose &amp; Explicit Consent
            </h2>
            <p className="mt-2">
              ClinIQ collects pre-consultation symptoms, clinical history, and
              optional uploaded prescriptions or lab reports solely to prepare a
              structured pre-consultation summary for your treating doctor.
              Before any medical information is collected, explicit consent is
              captured on the consent screen in accordance with India&apos;s
              DPDP Act 2023.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">
              2. Device Permissions Used
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong>
                  Microphone (
                  <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                    RECORD_AUDIO
                  </code>
                  ):
                </strong>{" "}
                Used only when you tap the microphone during voice intake to
                transcribe spoken symptoms into text. Audio is not sold or used
                for advertising.
              </li>
              <li>
                <strong>Camera / Media Selection:</strong> Used only when you
                choose to photograph or upload a prescription, lab report, or
                discharge summary for automated text extraction.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">
              3. Data Minimization &amp; Storage
            </h2>
            <p className="mt-2">
              ClinIQ does <strong>not</strong> collect or store raw Aadhaar
              numbers. Active session data on shared waiting-room kiosks is kept
              in temporary browser <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">sessionStorage</code>{" "}
              and cleared automatically once you receive your clinic queue token.
              Submitted consultation summaries and queue records are transmitted
              over HTTPS/TLS to secure clinic infrastructure for physician review.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">
              4. Clinical Disclaimer
            </h2>
            <p className="mt-2">
              ClinIQ is a clinical intake and documentation assistant. It does
              not provide autonomous medical diagnoses or prescriptions; every
              structured report, red-flag highlight, and ICD-10 suggestion is
              reviewed directly by a licensed doctor.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">
              5. Data Requests &amp; Contact
            </h2>
            <p className="mt-2">
              For privacy questions, consent withdrawal, or data deletion
              requests, contact{" "}
              <a
                href="mailto:admin@mayankcodes.dev"
                className="font-medium text-teal-700 underline hover:text-teal-800"
              >
                admin@mayankcodes.dev
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
