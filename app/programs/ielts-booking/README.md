# IELTS Booking Calendar — wiring notes

## Files
- `types/ielts.ts` — shared types
- `lib/pricing.ts` — the discount numbers (official / IOC+P / IOC) in one place
- `lib/sanity/ielts-dates.ts` — GROQ fetch for upcoming test dates
- `sanity/schemas/ieltsTestDate.ts` — reference schema; add to your schema index if you don't have an equivalent yet
- `lib/emailjs/sendIeltsBooking.ts` — sends the booking request via EmailJS
- `components/ielts/IeltsBookingCalendar.tsx` — the calendar + date details + form (client component)
- `app-page/page.tsx` — drop-in replacement for your existing `page.tsx` (rename/move it to wherever your IELTS booking route lives)

## To wire it up
1. `npm install @emailjs/browser`
2. In `lib/sanity/ielts-dates.ts`, point the `client` import at your existing Sanity client (delete the placeholder import if you already have one elsewhere).
3. Add the `ieltsTestDate` schema to Sanity if you don't already have a similar document type, then populate August's dates (see the flyer: 5, 8, 12, 15, 26 & 29 as IOC/P, 17 & 27 as IOC-only).
4. In EmailJS, create a template for this form (suggested fields: `from_name`, `from_email`, `phone`, `message`, `test_date`, `test_format`, `price`) and add to `.env.local`:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
   NEXT_PUBLIC_EMAILJS_IELTS_TEMPLATE_ID=...
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
   ```
5. Replace the old `page.tsx` with `app-page/page.tsx` (the old `BookingForm` import is no longer needed on this page — the calendar component replaces it).

## Behavior
- The calendar colors each available day by format (orange = Computer + Paper, navy = Computer only), matching the flyer's legend.
- Selecting a date reveals its price with the official cost struck through and the discount highlighted, plus registration deadline / spots remaining if you supply them in Sanity.
- "Book This Date" reveals the contact form. Submitting sends the student's details + selected date/format/price to your inbox via EmailJS — it does **not** book the seat automatically, so the copy is explicit that your team will follow up and complete the booking on the British Council portal.