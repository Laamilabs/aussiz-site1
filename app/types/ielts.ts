// types/ielts.ts

/**
 * "ioc_paper"  -> Hybrid: IELTS on Computer + Writing on Paper  (flyer label: IOC/P)
 * "ioc_full"   -> IELTS fully on Computer                        (flyer label: IOC)
 */
export type IeltsFormatType = "ioc_paper" | "ioc_full";

export interface IeltsTestDate {
  _id: string;
  /** ISO date string, e.g. "2026-08-05" */
  date: string;
  format: IeltsFormatType;
  available: boolean;
  /** Optional — shown to create urgency / help students plan */
  spotsRemaining?: number;
  /** Optional — ISO date string for the registration cutoff */
  registrationDeadline?: string;
  /** Optional — any extra note from Sanity, e.g. "Morning session only" */
  note?: string;
}

export interface IeltsBookingRequest {
  name: string;
  email: string;
  phone: string;
  message?: string;
  testDate: string; // formatted, human-readable
  format: string; // human-readable label
  price: number;
}