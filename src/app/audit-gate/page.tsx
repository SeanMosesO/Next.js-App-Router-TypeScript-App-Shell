export default function AuditGatePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-bold">
        Human-in-the-Loop (HITL) Verification & Audit Gate
      </h1>
      <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700 space-y-2">
        <p>
          Every AI-proposed reconciliation, hold rationale, triage escalation, and
          patient schedule requires explicit clinician sign-off before finalization.
        </p>
        <p className="text-xs text-slate-500">
          Boundary Guarantee: Autonomous e-prescribing, direct EHR write-back, and
          unsupervised patient advice remain out of scope.
        </p>
      </div>
    </section>
  );
}