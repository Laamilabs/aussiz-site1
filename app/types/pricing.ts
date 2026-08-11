// lib/pricing.ts

/**
 * IELTS pricing — official British Council fee vs. Aussiz discounted rates.
 * Keep this as the single source of truth; the calendar reads from here
 * so the discount shown always matches the selected date's format.
 */
export const IELTS_PRICING = {
  official: 41580,
  iocPaper: 36380, // IELTS on Computer + Writing on Paper (hybrid)
  iocFull: 33500, // IELTS on Computer fully
} as const;

export function formatKES(amount: number) {
  return `KES ${amount.toLocaleString("en-KE")}`;
}