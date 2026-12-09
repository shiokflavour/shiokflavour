"use client";

import { useEffect, useState } from "react";
import { HAWKER_HOLIDAYS, PH_FAQS, type HolidayImpact } from "@/app/lib/public-holidays";

function sgToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Singapore" }).format(new Date());
}

const IMPACT: Record<HolidayImpact, { label: string; cls: string }> = {
  low: { label: "Mostly open", cls: "border-emerald-400/40 text-emerald-300" },
  medium: { label: "Some stalls close", cls: "border-amber-400/40 text-amber-300" },
  high: { label: "Many stalls close", cls: "border-red-400/50 text-red-300" },
};

/** Every public holiday with what it means for hawker stalls, and the next one highlighted. */
export function HolidayHawkerCalendar() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(sgToday()), []);

  const nextIdx = today ? HAWKER_HOLIDAYS.findIndex((h) => h.dates[h.dates.length - 1] >= today) : -1;
  const next = nextIdx >= 0 ? HAWKER_HOLIDAYS[nextIdx] : null;
  const isToday = next && today ? next.dates.includes(today) : false;
  const daysTo = next && today && !isToday ? Math.round((Date.parse(next.dates[0]) - Date.parse(today)) / 86400000) : null;

  return (
    <div className="my-8 rounded-2xl border border-white/10 bg-[#1a1a1a] p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-sf-primary" aria-hidden />
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">Public holidays and hawker stalls</p>
      </div>

      {next ? (
        <div className="mt-4 rounded-xl border border-sf-primary/50 bg-sf-primary/5 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-sf-primary">
            {isToday ? "Today" : `Next holiday · in ${daysTo} ${daysTo === 1 ? "day" : "days"}`}
          </p>
          <p className="mt-1 text-xl font-bold text-white">{next.name}</p>
          <p className="text-sm text-sf-muted">{next.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-sf-cream/90">
            <span className="font-semibold">{IMPACT[next.impact].label}.</span> {next.tip}
          </p>
        </div>
      ) : null}

      <ul className="mt-5 divide-y divide-white/10">
        {HAWKER_HOLIDAYS.map((h, i) => {
          const past = today ? h.dates[h.dates.length - 1] < today : false;
          const imp = IMPACT[h.impact];
          return (
            <li key={h.label} className={`py-4 ${past ? "opacity-50" : ""} ${i === nextIdx ? "scroll-mt-24" : ""}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-white">
                    {h.href ? (
                      <a href={h.href} className="underline decoration-sf-primary/50 underline-offset-4 hover:text-sf-primary">
                        {h.name}
                      </a>
                    ) : (
                      h.name
                    )}
                    {past ? <span className="ml-2 text-xs font-normal text-sf-muted">(passed)</span> : null}
                  </p>
                  <p className="text-sm text-sf-primary">{h.label}</p>
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${imp.cls}`}>{imp.label}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sf-cream/90">{h.who}</p>
              <p className="mt-1 text-sm leading-relaxed text-sf-muted">
                <span className="font-semibold text-sf-cream">Tip: </span>
                {h.tip}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-sf-muted">
        Dates from the Ministry of Manpower&apos;s 2027 public holiday list. Hari Raya dates can shift by a day once the moon is
        sighted. Every stall sets its own hours, so check a specific stall before a long trip.
      </p>
    </div>
  );
}

export function HolidayFaq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PH_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="my-6 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a]">
      {PH_FAQS.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-semibold text-white hover:text-sf-primary [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="text-xl leading-none text-sf-primary transition-transform group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-sf-muted sm:text-base">{f.a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
