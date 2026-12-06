import type { TriageCase } from "@/types/medbridge";

const TRIAGE_CASES: TriageCase[] = [
  {
    id: "trg-1",
    patientStatement:
      "Taking two of my old heart pills plus the new hospital beta-blocker bottle.",
    overlapRisk: "High",
    summary:
      "Potential duplicate beta-blocker exposure across home supply and post-discharge regimen.",
    sbarDraft:
      "S: Post-discharge patient reports taking prior home heart tablets alongside new discharge regimen. B: Transitioned inpatient meds at discharge. A: Potential duplicate beta-blocker / class overlap risk. R: Clinic RN & PCP phone review before next dose.",
  },
];

export default function TriagePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-bold">
        UC-3: Patient Pill-Bottle & Symptom Triage
      </h1>
      {TRIAGE_CASES.map((c) => (
        <div
          key={c.id}
          className="space-y-3 rounded-xl border border-amber-300 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <span className="rounded bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
              Overlap Risk: {c.overlapRisk}
            </span>
            <span className="text-xs text-slate-500">48–72h Follow-Up</span>
          </div>
          <p className="text-sm font-medium text-slate-900">
            Patient Input: “{c.patientStatement}”
          </p>
          <p className="text-sm text-slate-600">{c.summary}</p>
          <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
            <p className="font-semibold text-slate-900">PCP SBAR Escalation Draft</p>
            <p className="mt-1">{c.sbarDraft}</p>
          </div>
        </div>
      ))}
    </section>
  );
}