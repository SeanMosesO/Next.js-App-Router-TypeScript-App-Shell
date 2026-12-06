export type ReconciliationStatus =
  | "Continue"
  | "Interchange"
  | "Held"
  | "Unaccounted";

export interface ReconciliationRow {
  id: string;
  ptaInput: string;
  normalizedDrug: string;
  rxNormCode: string;
  inpatientOrder: string;
  status: ReconciliationStatus;
  confidence: number;
  approvedByClinician: boolean;
}

export interface NoteCitation {
  id: string;
  medication: string;
  excerpt: string;
  author: string;
  timestamp: string;
  restartCondition: string;
}

export interface TriageCase {
  id: string;
  patientStatement: string;
  overlapRisk: "High" | "Moderate" | "Low";
  summary: string;
  sbarDraft: string;
}

export interface ScheduleSlot {
  timeOfDay: "Morning" | "Noon" | "Evening" | "Bedtime";
  plainInstruction: string;
  stopWarning?: string;
}