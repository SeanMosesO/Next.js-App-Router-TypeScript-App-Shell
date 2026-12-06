import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/reconcile", label: "UC-1 Reconcile" },
  { href: "/audit-notes", label: "UC-2 Note Audit" },
  { href: "/triage", label: "UC-3 Pill Triage" },
  { href: "/patient-guide", label: "UC-4 Patient Guide" },
  { href: "/audit-gate", label: "HITL Audit Gate" },
];

export function ClinicalNav() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            MedBridge AI • Clinical Transition Reconciler
          </p>
          <p className="text-xs text-slate-500">
            HITL Verification Required • No Autonomous E-Prescribing or EHR Write-Back
          </p>
        </div>
        <nav aria-label="Primary Clinical Workflows" className="flex flex-wrap gap-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}