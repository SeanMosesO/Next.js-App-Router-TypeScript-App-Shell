import type { ScheduleSlot } from "@/types/medbridge";

const SLOTS: ScheduleSlot[] = [
  {
    timeOfDay: "Morning",
    plainInstruction: "Take 1 morning water pill (furosemide) as directed.",
    stopWarning: "STOP taking old unapproved home bottles from prior visits.",
  },
  {
    timeOfDay: "Noon",
    plainInstruction: "No routine noon medication scheduled.",
  },
  {
    timeOfDay: "Evening",
    plainInstruction: "Follow clinician-approved evening schedule.",
  },
  {
    timeOfDay: "Bedtime",
    plainInstruction: "Follow clinician-approved bedtime instruction.",
  },
];

export default function PatientGuidePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-bold">
        UC-4: Plain-Language Discharge Med Schedule
      </h1>
      <p className="text-sm text-slate-600">
        Generated after pharmacist/clinician approval using plain time-of-day
        slots and explicit stop warnings.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {SLOTS.map((slot) => (
          <div
            key={slot.timeOfDay}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <h2 className="font-semibold text-blue-800">{slot.timeOfDay}</h2>
            <p className="mt-1 text-sm text-slate-700">
              {slot.plainInstruction}
            </p>
            {slot.stopWarning ? (
              <p className="mt-2 rounded bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                {slot.stopWarning}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}