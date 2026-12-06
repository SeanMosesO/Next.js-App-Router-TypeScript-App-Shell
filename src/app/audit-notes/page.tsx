import type { NoteCitation } from "@/types/medbridge";

const CITATIONS: NoteCitation[] = [
  {
    id: "cit-1",
    medication: "Lisinopril",
    excerpt: "Hold lisinopril until Cr < 1.8 mg/dL, then resume at 10 mg daily.",
    author: "Nephrology Consult",
    timestamp: "Day 2 • 14:20",
    restartCondition: "Serum creatinine < 1.8 mg/dL confirmed prior to restart",
  },
];

export default function AuditNotesPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-bold">
        UC-2: Narrative Note Rationale & Conditional Holds
      </h1>
      <p className="text-sm text-slate-600">
        Cited progress and consult note spans supporting holds, dose adjustments,
        and conditional restarts prior to discharge signing.
      </p>
      <div className="space-y-3">
        {CITATIONS.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">{item.medication}</h2>
              <span className="text-xs text-slate-500">
                {item.author} • {item.timestamp}
              </span>
            </div>
            <blockquote className="mt-2 border-l-2 border-blue-600 pl-3 text-sm italic text-slate-700">
              “{item.excerpt}”
            </blockquote>
            <p className="mt-3 text-xs font-medium text-amber-800">
              Restart Condition: {item.restartCondition}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}