import Link from "next/link";

const WORKFLOWS = [
  {
    href: "/reconcile",
    code: "UC-1",
    title: "PTA Normalization & Interchange Mapping",
    detail:
      "Aligns unstructured prior-to-admission text and retail fills against inpatient orders, RxNorm/NDC lookups, and cross-class interchanges.",
  },
  {
    href: "/audit-notes",
    code: "UC-2",
    title: "Narrative Note Rationale & Conditional Holds",
    detail:
      "Extracts cited consult/progress note rationales and conditional restart criteria prior to discharge order signing.",
  },
  {
    href: "/triage",
    code: "UC-3",
    title: "Patient Pill-Bottle & Symptom Triage",
    detail:
      "Flags overlapping therapies from patient pill-bottle descriptions and drafts structured SBAR escalations for outpatient follow-up.",
  },
  {
    href: "/patient-guide",
    code: "UC-4",
    title: "Plain-Language Discharge Med Schedule",
    detail:
      "Generates time-of-day schedules (Morning, Noon, Evening, Bedtime) and explicit stop-taking warnings after clinician approval.",
  },
  {
    href: "/audit-gate",
    code: "HITL",
    title: "Human-in-the-Loop Verification & Audit Gate",
    detail:
      "Enforces mandatory clinician approval and immutable audit tracking before downstream outputs are finalized.",
  },
];

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-slate-900">
          MedBridge AI App Shell
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Built for Inpatient Transitions-of-Care (TOC) Pharmacists, Hospitalist
          Attending Physicians, and Outpatient Care-Transition Nurses (RNs).
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {WORKFLOWS.map((wf) => (
          <Link
            key={wf.href}
            href={wf.href}
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-600"
          >
            <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
              {wf.code}
            </span>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">
              {wf.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{wf.detail}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}