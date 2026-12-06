import type { ReconciliationRow } from "@/types/medbridge";

const INITIAL_ROWS: ReconciliationRow[] = [
  {
    id: "rec-1",
    ptaInput: "Lasix 40 half tab mornings",
    normalizedDrug: "Furosemide 20 mg oral tablet",
    rxNormCode: "310429",
    inpatientOrder: "Furosemide 40 mg PO daily",
    status: "Continue",
    confidence: 0.94,
    approvedByClinician: false,
  },
  {
    id: "rec-2",
    ptaInput: "Home pantoprazole / hospital stomach pill",
    normalizedDrug: "Famotidine 20 mg oral tablet",
    rxNormCode: "329876",
    inpatientOrder: "Famotidine 20 mg PO q12h (Formulary Interchange)",
    status: "Interchange",
    confidence: 0.91,
    approvedByClinician: false,
  },
];

export default function ReconcilePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-bold">UC-1: Reconciliation Matrix</h1>
      <p className="text-sm text-slate-600">
        Side-by-side mapping of prior-to-admission (PTA) entries, RxNorm/NDC
        normalization, and inpatient orders pending clinician verification.
      </p>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">PTA Entry</th>
              <th className="px-4 py-3">Normalized & RxNorm</th>
              <th className="px-4 py-3">Inpatient Order</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Confidence</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {INITIAL_ROWS.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-medium">{row.ptaInput}</td>
                <td className="px-4 py-3">
                  {row.normalizedDrug}{" "}
                  <span className="text-xs text-slate-500">
                    (RxNorm: {row.rxNormCode})
                  </span>
                </td>
                <td className="px-4 py-3">{row.inpatientOrder}</td>
                <td className="px-4 py-3 font-semibold text-blue-700">
                  {row.status}
                </td>
                <td className="px-4 py-3">
                  {Math.round(row.confidence * 100)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}