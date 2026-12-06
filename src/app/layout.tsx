import type { Metadata } from "next";
import { ClinicalNav } from "@/components/ClinicalNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedBridge AI — Clinical Transition Medication Reconciler",
  description:
    "App shell for reconciling prior-to-admission medications, consult note holds, outpatient pill-bottle triage, and plain-language discharge schedules with HITL sign-off.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <ClinicalNav />
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}