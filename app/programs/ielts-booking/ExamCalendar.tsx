"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { HiArrowDown, HiCheck, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import type { ExamDate } from "../../lib/sanity";

const EMAILJS_SERVICE_ID = "service_ntmapqe";
const EMAILJS_TEMPLATE_ID = "template_dvq5dsk";

const monthFormatter = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });
const monthName = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" });
const monthShort = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const weekdayShort = new Intl.DateTimeFormat("en", { weekday: "short", timeZone: "UTC" });
const dayFormatter = new Intl.DateTimeFormat("en-KE", {
  weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});
const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
const formatDay = (iso: string) => dayFormatter.format(toDate(iso));
const keyOf = (date: Date) => `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
const dateFromKey = (key: string) => {
  const [year, month] = key.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, 1));
};
const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const examFormatLabel = (format?: ExamDate["testFormat"]) => {
  if (format === "IOC") return "IOC — IELTS on Computer";
  if (format === "IOC/P") return "IOC/P — IELTS on Computer and Writing on Paper";
  return "Format not specified";
};

const todayInKenya = () => {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Nairobi", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
};

// The form sits beside the calendar from this width up (Tailwind `lg`)
const SIDE_BY_SIDE = "(min-width: 1024px)";

function scrollToElement(element: HTMLElement | null) {
  if (!element) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

function MonthNavButton({ direction, label, ariaLabel, title, disabled, onClick }: {
  direction: "prev" | "next";
  label: string;
  ariaLabel: string;
  title: string;
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "prev" ? HiChevronLeft : HiChevronRight;
  return <button type="button" onClick={onClick} disabled={disabled} aria-label={ariaLabel} title={title}
    className={`inline-flex h-11 min-w-[5.25rem] items-center justify-center gap-1 rounded-sm border px-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] ${direction === "next" ? "flex-row-reverse" : ""} ${disabled ? "cursor-not-allowed border-slate-200 text-slate-300" : "border-[#003347]/30 text-[#003347] hover:bg-[#003347] hover:text-white"}`}>
    <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
    <span>{label}</span>
  </button>;
}

export default function ExamCalendar({ dates }: { dates: ExamDate[] }) {
  const today = todayInKenya();
  const [view, setView] = useState(() => dateFromKey(today.slice(0, 7)));
  const [selected, setSelected] = useState<ExamDate | null>(null);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [day, setDay] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [testType, setTestType] = useState("");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // On narrow screens the form is below the calendar, so bring it into view when a date is picked.
  // On desktop it is already beside the calendar, so nothing moves.
  const selectedId = selected?._id;
  useEffect(() => {
    if (!selectedId) return;
    if (window.matchMedia(SIDE_BY_SIDE).matches) return;
    scrollToElement(formRef.current);
  }, [selectedId]);

  // Month browsing is limited to the current month and the last month that has a published date
  const minKey = today.slice(0, 7);
  const maxKey = useMemo(() => {
    const last = dates.reduce((latest, item) => (item.date > latest ? item.date : latest), "");
    return last.slice(0, 7) > minKey ? last.slice(0, 7) : minKey;
  }, [dates, minKey]);
  const viewKey = keyOf(view);
  const canPrev = viewKey > minKey;
  const canNext = viewKey < maxKey;
  const prevMonth = new Date(Date.UTC(view.getUTCFullYear(), view.getUTCMonth() - 1, 1));
  const nextMonth = new Date(Date.UTC(view.getUTCFullYear(), view.getUTCMonth() + 1, 1));

  const goTo = (key: string) => setView(dateFromKey(key));
  const shift = (delta: number) => {
    const key = keyOf(new Date(Date.UTC(view.getUTCFullYear(), view.getUTCMonth() + delta, 1)));
    if (key >= minKey && key <= maxKey) goTo(key);
  };

  const isBookable = (exam: ExamDate) => exam.status === "available" && exam.date >= today;
  const datesByDay = useMemo(() => new Map(dates.map((item) => [item.date, item])), [dates]);

  const months = useMemo(() => {
    const out: { key: string; date: Date; count: number }[] = [];
    let cursor = dateFromKey(minKey);
    const end = dateFromKey(maxKey);
    while (cursor <= end && out.length < 24) {
      const key = keyOf(cursor);
      out.push({
        key,
        date: cursor,
        count: dates.filter((d) => d.date.startsWith(key) && d.status === "available" && d.date >= today).length,
      });
      cursor = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 1));
    }
    return out;
  }, [dates, minKey, maxKey, today]);

  // Keep the active month tab in view as the person moves between months
  useEffect(() => {
    const wrap = chipsRef.current;
    const active = wrap?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!wrap || !active) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    wrap.scrollTo({
      left: active.offsetLeft - (wrap.clientWidth - active.clientWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [viewKey]);

  const monthExams = useMemo(
    () => dates.filter((d) => d.date.startsWith(viewKey)).sort((a, b) => a.date.localeCompare(b.date)),
    [dates, viewKey],
  );
  const availableInMonth = monthExams.filter(isBookable).length;
  const nextAvailable = useMemo(
    () => dates
      .filter((d) => d.status === "available" && d.date >= today && d.date.slice(0, 7) > viewKey)
      .sort((a, b) => a.date.localeCompare(b.date))[0],
    [dates, today, viewKey],
  );

  const monthDates = useMemo(() => {
    const year = view.getUTCFullYear();
    const month = view.getUTCMonth();
    const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
    const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return Array.from({ length: Math.ceil((firstWeekday + days) / 7) * 7 }, (_, index) => {
      const number = index - firstWeekday + 1;
      if (number < 1 || number > days) return null;
      return `${year}-${String(month + 1).padStart(2, "0")}-${String(number).padStart(2, "0")}`;
    });
  }, [view]);

  function selectExam(exam: ExamDate) {
    setSelected(exam);
    setTestType(exam.testTypes.length === 1 ? exam.testTypes[0] : "");
    setStatus("");
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    setSending(true);
    setStatus("");
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_IELTS_TEMPLATE_ID || EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus("Online requests are not configured yet. Please email info@aussizeducationandtraining.net with your preferred IELTS date.");
      setSending(false);
      return;
    }
    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            applicant_name: name,
            applicant_email: email,
            applicant_phone: phone,
            exam_date: selected.date,
            exam_format: selected.testFormat || "Format not specified",
            exam_type: testType,
            available_test_type: selected.testTypes.join(", "),
            preferred_session: day || "No preference",
            message: message || "No additional message",
          },
        }),
      });
      if (!response.ok) {
        const errorDetails = await response.text();
        console.error(`EmailJS rejected the IELTS request (${response.status}):`, errorDetails);
        throw new Error("EmailJS request failed");
      }
      setStatus("Your IELTS date request has been sent. Our team will contact you to complete the exam booking.");
      setName(""); setEmail(""); setPhone(""); setMessage(""); setDay(""); setTestType("");
    } catch {
      setStatus("We could not send your request. Please try again or email info@aussizeducationandtraining.net.");
    } finally {
      setSending(false);
    }
  }

  const controlClass = "mt-1 w-full rounded-sm border border-[#003347]/50 bg-white px-3 py-2.5 text-[#003347] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]";
  const labelClass = "text-sm font-semibold text-[#003347]";

  return <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
    <section aria-labelledby="calendar-heading" className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#003347] bg-white p-4 sm:p-7">
      <p className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-[#003347]">
        <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-sm bg-[#003347] text-xs text-white">1</span>
        Choose an exam date
      </p>

      {/* Month navigation: the buttons name the month they lead to */}
      <div className="flex items-center justify-between gap-3">
        <MonthNavButton direction="prev" label={monthShort.format(prevMonth)} ariaLabel={`Previous month, ${monthFormatter.format(prevMonth)}`}
          title={canPrev ? `Go to ${monthFormatter.format(prevMonth)}` : "There are no earlier exam dates to show"}
          disabled={!canPrev} onClick={() => shift(-1)} />
        <div aria-live="polite" aria-atomic="true" className="min-w-0 text-center">
          <h3 id="calendar-heading" className="font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347] sm:text-2xl">{monthFormatter.format(view)}</h3>
          <p className="mt-0.5 text-xs font-medium text-slate-600">
            {availableInMonth ? `${availableInMonth} available ${availableInMonth === 1 ? "date" : "dates"}` : "No available dates"}
          </p>
        </div>
        <MonthNavButton direction="next" label={monthShort.format(nextMonth)} ariaLabel={`Next month, ${monthFormatter.format(nextMonth)}`}
          title={canNext ? `Go to ${monthFormatter.format(nextMonth)}` : "No later exam dates have been published yet"}
          disabled={!canNext} onClick={() => shift(1)} />
      </div>

      {/* Month tabs with the number of available dates in each */}
      {months.length > 1 && <>
        <div ref={chipsRef} role="group" aria-label="Jump to a month" className="relative mt-4 flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {months.map((m, i) => {
            const active = m.key === viewKey;
            const showYear = i === 0 || m.date.getUTCMonth() === 0;
            return <button key={m.key} type="button" aria-current={active ? "true" : undefined}
              aria-label={`${monthFormatter.format(m.date)}, ${m.count} available ${m.count === 1 ? "date" : "dates"}`}
              onClick={() => goTo(m.key)}
              className={`inline-flex shrink-0 snap-start items-center gap-2 rounded-sm border px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304] ${active ? "border-[#003347] bg-[#003347] text-white" : "border-[#003347]/25 text-[#003347] hover:border-[#003347]"}`}>
              {monthShort.format(m.date)}{showYear ? ` ${m.date.getUTCFullYear()}` : ""}
              <span aria-hidden="true" className={`grid min-w-5 place-items-center rounded-sm px-1 text-xs ${m.count ? "bg-[#E97304] text-[#003347]" : active ? "bg-white/20 text-white" : "bg-slate-200 text-slate-500"}`}>{m.count}</span>
            </button>;
          })}
        </div>
        <p className="mt-2 text-xs text-slate-500">
          <span className="sm:hidden">Swipe the calendar or use the buttons to change month.</span>
          <span className="hidden sm:inline">Use the buttons or the month tabs to change month. The number is how many dates are available.</span>
        </p>
      </>}

      {availableInMonth === 0 && nextAvailable && <div className="mt-4 flex flex-col gap-3 border-l-4 border-[#E97304] bg-[#F3F6F9] p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#003347]">No dates are available in {monthName.format(view)}. The next available date is <strong>{formatDay(nextAvailable.date)}</strong>.</p>
        <button type="button" onClick={() => goTo(nextAvailable.date.slice(0, 7))} className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm bg-[#003347] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00455f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97304]">
          Go to {monthName.format(toDate(nextAvailable.date))} <HiChevronRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>}

      {/* Calendar grid: swipe left or right on a phone to change month */}
      <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-600 sm:gap-1.5"
        onTouchStart={(e) => { const t = e.touches[0]; touchStart.current = { x: t.clientX, y: t.clientY }; }}
        onTouchEnd={(e) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - start.x;
          const dy = t.clientY - start.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) shift(dx < 0 ? 1 : -1);
        }}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((weekday) => <div key={weekday} aria-label={weekday} className="py-2">{weekday}</div>)}
        {monthDates.map((date, index) => {
          if (!date) return <div key={`blank-${index}`} aria-hidden="true" />;
          const exam = datesByDay.get(date);
          const dayNumber = Number(date.slice(-2));
          if (!exam) {
            return <div key={date} className={`flex min-h-14 items-center justify-center rounded-sm text-sm sm:min-h-16 ${date === today ? "font-bold text-[#003347] ring-1 ring-inset ring-[#003347]/50" : date < today ? "text-slate-300" : "text-slate-500"}`}>{dayNumber}</div>;
          }
          const bookable = isBookable(exam);
          const isSelected = selected?._id === exam._id;
          return <button key={date} type="button" disabled={!bookable} aria-pressed={isSelected}
            aria-label={`${formatDay(date)}, ${exam.testTypes.join(" and ")}, ${examFormatLabel(exam.testFormat)}, ${bookable ? "available" : date < today ? "past" : exam.status}`}
            onClick={() => selectExam(exam)}
            className={`flex min-h-14 flex-col items-center justify-center rounded-sm border text-sm transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#003347] sm:min-h-16 ${isSelected ? "border-[#003347] bg-[#003347] font-bold text-white" : bookable ? "border-[#E97304]/60 bg-[#E97304]/15 font-semibold text-[#003347] hover:border-[#E97304] hover:bg-[#E97304]/25" : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"}`}>
            <span>{dayNumber}</span>
            <span className="mt-0.5 max-w-full truncate px-0.5 text-[10px] font-medium leading-none">{exam.testFormat || "—"}</span>
          </button>;
        })}
      </div>

      {/* Legend */}
      <ul className="mt-4 flex list-none flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
        <li className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm border border-[#E97304]/60 bg-[#E97304]/15" />Available</li>
        <li className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm bg-[#003347]" />Selected</li>
        <li className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm border border-slate-200 bg-slate-100" />Not available</li>
        <li className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm ring-1 ring-inset ring-[#003347]/50" />Today</li>
      </ul>

      {/* Every exam date in this month, as a list that is easy to tap */}
      <div className="mt-6 border-t border-[#003347]/15 pt-5">
        <h4 className="font-[family-name:var(--font-hero-display)] text-base font-bold tracking-tight text-[#003347]">
          Exam dates in {monthFormatter.format(view)}
        </h4>
        {monthExams.length === 0
          ? <p className="mt-3 text-sm text-slate-600">No exam dates are scheduled for {monthName.format(view)}.</p>
          : <ul className="mt-3 list-none space-y-2">
            {monthExams.map((exam) => {
              const bookable = isBookable(exam);
              const isSelected = selected?._id === exam._id;
              return <li key={exam._id}>
                <button type="button" disabled={!bookable} aria-pressed={isSelected} onClick={() => selectExam(exam)}
                  className={`flex w-full items-center gap-3 rounded-sm border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] ${isSelected ? "border-[#003347] bg-[#003347]/5" : bookable ? "border-[#003347]/20 bg-white hover:border-[#003347]" : "cursor-not-allowed border-slate-200 bg-slate-50 opacity-70"}`}>
                  <span aria-hidden="true" className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-sm bg-[#003347] text-white">
                    <span className="text-[11px] leading-none text-white/70">{weekdayShort.format(toDate(exam.date))}</span>
                    <span className="mt-0.5 text-lg font-bold leading-none">{Number(exam.date.slice(-2))}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[#003347]">{formatDay(exam.date)}</span>
                    <span className="block text-xs leading-snug text-slate-600">{exam.testTypes.join(", ")} · {examFormatLabel(exam.testFormat)}</span>
                  </span>
                  <span className={`inline-flex shrink-0 items-center gap-1 rounded-sm px-2.5 py-1 text-xs font-semibold ${isSelected ? "bg-[#003347] text-white" : bookable ? "bg-[#E97304] text-[#003347]" : "bg-slate-200 text-slate-600"}`}>
                    {isSelected ? <><HiCheck aria-hidden="true" className="h-3.5 w-3.5" />Selected</> : bookable ? "Select" : exam.date < today ? "Past" : capitalise(exam.status)}
                  </span>
                </button>
              </li>;
            })}
          </ul>}
      </div>

      {/* Selection summary: confirms the pick and, on narrow screens, points to the form */}
      {selected && <div role="status" className="mt-5 flex flex-col gap-3 rounded-sm border-l-4 border-[#E97304] bg-[#003347] p-4 text-white sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-snug">
          <span className="block text-xs text-white/70">Selected date</span>
          <strong className="font-semibold">{formatDay(selected.date)}</strong> · {selected.testFormat || "Format not specified"}
        </p>
        <button type="button" onClick={() => scrollToElement(formRef.current)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-[#E97304] px-4 py-2.5 text-sm font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden">
          Continue to request form <HiArrowDown aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>}

      {dates.length === 0 && <p role="status" className="mt-4 border-l-4 border-[#E97304] bg-[#F3F6F9] p-4 text-sm text-[#003347]">No exam dates are published yet. Please check again later or contact us at info@aussizeducationandtraining.net.</p>}
    </section>

    {selected ? <div ref={formRef} className="scroll-mt-20 lg:sticky lg:top-6">
      <form onSubmit={submitRequest} className="rounded-sm border border-[#003347]/15 border-t-4 border-t-[#E97304] bg-white p-5 sm:p-8">
        <h2 className="mb-2 flex items-center gap-3 font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347] sm:text-2xl">
          <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-sm bg-[#E97304] text-xs font-semibold text-[#003347]">2</span>
          Request this IELTS date
        </h2>
        <p className="mb-6 max-w-3xl text-sm leading-relaxed text-slate-600">Selected date: <strong className="text-[#003347]">{formatDay(selected.date)}</strong> · Format: <strong className="text-[#003347]">{examFormatLabel(selected.testFormat)}</strong> · Available tests: {selected.testTypes.join(", ")}. This request is not a confirmed exam booking; our team will contact you to complete registration.</p>
        {selected.bookingNote && <p className="mb-5 border-l-4 border-[#E97304] bg-[#F3F6F9] p-3 text-sm text-[#003347]">{selected.bookingNote}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>Full name<input required name="applicant_name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={controlClass} /></label>
          <label className={labelClass}>Email address<input required type="email" name="applicant_email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={controlClass} /></label>
          <label className={labelClass}>Phone number<input required type="tel" name="applicant_phone" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={controlClass} /></label>
          <label className={labelClass}>IELTS test type<select required value={testType} onChange={(e) => setTestType(e.target.value)} className={controlClass}><option value="">Select test type</option>{selected.testTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
          <label className={`${labelClass} sm:col-span-2`}>Preferred session (optional)<select value={day} onChange={(e) => setDay(e.target.value)} className={controlClass}><option value="">No preference</option><option>Morning</option><option>Afternoon</option></select></label>
          <label className={`${labelClass} sm:col-span-2`}>Message (optional)<textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className={controlClass} /></label>
        </div>
        <button disabled={sending} className="mt-6 inline-flex min-h-12 items-center justify-center rounded-sm bg-[#E97304] px-6 py-3 font-semibold text-[#003347] transition-colors hover:bg-[#F28A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003347] disabled:cursor-wait disabled:opacity-60">{sending ? "Sending request…" : "Send IELTS date request"}</button>
        {status && <p role="status" aria-live="polite" className={`mt-4 border-l-4 p-4 text-sm ${status.startsWith("Your IELTS") ? "border-emerald-700 bg-emerald-50 text-emerald-900" : "border-[#E97304] bg-[#F3F6F9] text-[#003347]"}`}>{status}</p>}
      </form>
    </div> : <div className="hidden rounded-sm border border-dashed border-[#003347]/30 bg-white/60 p-8 lg:block">
      <p className="flex items-center gap-3 font-[family-name:var(--font-hero-display)] text-xl font-bold tracking-tight text-[#003347]/50">
        <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-sm bg-[#003347]/20 text-xs font-semibold text-[#003347]/60">2</span>
        Request your date
      </p>
      <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-slate-600">Choose an available date on the calendar and the request form will open here.</p>
      <div aria-hidden="true" className="mt-6 space-y-3">
        <div className="h-11 rounded-sm bg-[#003347]/5" />
        <div className="h-11 rounded-sm bg-[#003347]/5" />
        <div className="h-11 rounded-sm bg-[#003347]/5" />
        <div className="h-11 w-40 rounded-sm bg-[#E97304]/20" />
      </div>
    </div>}
  </div>;
}
