"use client";

import { useState, type FormEvent } from "react";
import { HiChevronDown } from "react-icons/hi";
import { Schibsted_Grotesk, Public_Sans } from "next/font/google";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-hero-display",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hero-body",
  display: "swap",
});

type Status = { type: "success" | "error"; text: string } | null;

export default function BookingForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setSending(true);
    setStatus(null);
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        text: "The online contact form is not configured yet. Please email info@aussizeducationandtraining.net.",
      });
      setSending(false);
      return;
    }
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            applicant_name: form.get("name"),
            applicant_email: form.get("email"),
            applicant_phone: form.get("phone"),
            requested_service: form.get("service"),
            message: form.get("message") || "No additional message",
          },
        }),
      });
      if (!response.ok) throw new Error("EmailJS request failed");
      formElement.reset();
      setStatus({ type: "success", text: "Your request has been sent. Our team will get back to you." });
    } catch {
      setStatus({
        type: "error",
        text: "We could not send your request. Please email info@aussizeducationandtraining.net.",
      });
    } finally {
      setSending(false);
    }
  }

  const label = "block text-sm font-semibold text-[#003347]";
  const input =
    "mt-1.5 w-full rounded-sm border border-[#003347]/25 bg-white px-4 py-2.5 text-base text-slate-800 placeholder:text-slate-400 focus:border-[#003347] focus:outline-none focus:ring-2 focus:ring-[#E97304]/50";

  return (
    <form
      onSubmit={submit}
      aria-busy={sending}
      className={`${display.variable} ${body.variable} w-full rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-6 font-[family-name:var(--font-hero-body)] sm:p-8`}
    >
      <h3 className="mb-6 font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347]">
        Send us a request
      </h3>

      <div className="space-y-5">
        <label className={label}>
          Full name
          <input name="name" autoComplete="name" required className={input} placeholder="Your full name" />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className={input}
              placeholder="you@example.com"
            />
          </label>
          <label className={label}>
            Phone number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              className={input}
              placeholder="Your phone number"
            />
          </label>
        </div>

        <label className={label}>
          Course or service
          <div className="relative">
            <select name="service" required defaultValue="" className={`${input} appearance-none pr-10`}>
              <option value="" disabled>
                Select a course
              </option>
              <option>IELTS Training</option>
              <option>Official IELTS Exam Booking</option>
              <option>PTE Academic Training</option>
              <option>German Language</option>
              <option>Computer Packages</option>
              <option>Other Inquiry</option>
            </select>
            <HiChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 mt-0.5 h-5 w-5 -translate-y-1/2 text-[#003347]"
            />
          </div>
        </label>

        <label className={label}>
          Message <span className="font-normal text-slate-500">(optional)</span>
          <textarea
            name="message"
            rows={4}
            className={`${input} resize-y`}
            placeholder="Tell us how we can help"
          />
        </label>

        <button
          disabled={sending}
          type="submit"
          className="w-full rounded-sm bg-[#E97304] px-6 py-3 text-base font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send request"}
        </button>

        {status && (
          <p
            role={status.type === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`rounded-sm border-l-4 p-3.5 text-sm leading-relaxed ${
              status.type === "success"
                ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                : "border-red-600 bg-red-50 text-red-900"
            }`}
          >
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}