"use client";

import { useEffect, useState } from "react";
import { CNY_DAY_ONE, CNY_FAQS, CNY_FOODS, CNY_PHASES } from "@/app/lib/cny-guide";

/** Today's date in Singapore as YYYY-MM-DD. */
function sgToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Singapore" }).format(new Date());
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}

/** The CNY closure calendar, with the current phase highlighted. */
export function CnyCalendar() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(sgToday()), []);

  const current = today ? CNY_PHASES.findIndex((p) => today >= p.from && today <= p.to) : -1;
  const toGo = today ? daysBetween(today, CNY_DAY_ONE) : null;

  let banner: string | null = null;
  if (toGo !== null && toGo > 0) banner = `${toGo} ${toGo === 1 ? "day" : "days"} to Chinese New Year`;
  else if (toGo !== null && toGo <= 0 && toGo > -15) banner = `Day ${1 - toGo} of Chinese New Year`;

  return (
    <div className="my-8 rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-sf-primary" aria-hidden />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">The CNY 2027 hawker calendar</p>
        </div>
        {banner ? (
          <span className="rounded-full bg-sf-primary/15 px-3 py-1 text-xs font-bold text-sf-primary">{banner}</span>
        ) : null}
      </div>
      <ol className="relative mt-6 space-y-6 border-l border-white/15 pl-6">
        {CNY_PHASES.map((p, i) => {
          const now = i === current;
          return (
            <li key={p.from} className="relative">
              <span
                className={`absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-sf-primary ${
                  now ? "bg-sf-primary ring-4 ring-sf-primary/25" : "bg-[#1a1a1a]"
                }`}
                aria-hidden
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-sm font-bold text-sf-primary">{p.when}</span>
                {now ? (
                  <span className="rounded bg-sf-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
                    You are here
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-base font-bold text-white">{p.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-sf-muted">{p.body}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="relative h-1.5 w-32 overflow-hidden rounded-full bg-white/10" aria-hidden>
                  <span className="absolute inset-y-0 left-0 rounded-full bg-sf-primary/70" style={{ width: `${p.open}%` }} />
                </span>
                <span className="text-[11px] text-sf-muted">
                  {p.open >= 95 ? "Almost all stalls open" : p.open >= 60 ? "Many stalls open" : "Few Chinese stalls open"}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-sf-cream/90">
        The bars are a guide to how busy a typical centre is, based on past years, not a live count. Every stall sets its own dates.
      </p>
    </div>
  );
}

/** The festive food guide, in three tabs, with a personal shortlist. */
export function CnyFoods() {
  const [tab, setTab] = useState(CNY_FOODS[0].id);
  const [picked, setPicked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("sf-cny-list");
      if (raw) setPicked(JSON.parse(raw));
    } catch {}
  }, []);

  const toggle = (name: string) => {
    setPicked((prev) => {
      const next = prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name];
      try {
        window.localStorage.setItem("sf-cny-list", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const group = CNY_FOODS.find((g) => g.id === tab) ?? CNY_FOODS[0];

  return (
    <div className="my-8 rounded-2xl border border-white/10 bg-[#1a1a1a] p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-sf-primary" aria-hidden />
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">What to eat this CNY</p>
      </div>
      <div role="tablist" aria-label="Festive food" className="mt-4 flex flex-wrap gap-2">
        {CNY_FOODS.map((g) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={g.id === tab}
            onClick={() => setTab(g.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              g.id === tab
                ? "border-sf-primary bg-sf-primary text-black"
                : "border-white/15 text-sf-cream/90 hover:border-sf-primary hover:text-sf-primary"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-sf-muted">{group.intro}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {group.items.map((f) => {
          const on = picked.includes(f.name);
          return (
            <li key={f.name} className={`rounded-xl border p-4 ${on ? "border-sf-primary/60 bg-sf-primary/5" : "border-white/10"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-base font-bold text-white">
                    {f.href ? (
                      <a href={f.href} className="underline decoration-sf-primary/50 underline-offset-4 hover:text-sf-primary">
                        {f.name}
                      </a>
                    ) : (
                      f.name
                    )}
                  </p>
                  <p className="text-xs text-sf-primary">{f.cn}</p>
                </div>
                <button
                  onClick={() => toggle(f.name)}
                  aria-pressed={on}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    on ? "border-sf-primary bg-sf-primary text-black" : "border-white/20 text-sf-muted hover:border-sf-primary hover:text-sf-primary"
                  }`}
                >
                  {on ? "On my list" : "+ My list"}
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sf-cream/90">{f.what}</p>
              <p className="mt-2 text-sm leading-relaxed text-sf-muted">
                <span className="font-semibold text-sf-cream">Why we eat it: </span>
                {f.why}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-sf-muted">
                <span className="font-semibold text-sf-cream">Tip: </span>
                {f.tip}
              </p>
            </li>
          );
        })}
      </ul>
      {picked.length ? (
        <div className="mt-5 rounded-xl border border-white/10 bg-black/30 p-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sf-muted">My CNY makan list · {picked.length}</p>
          <p className="mt-2 text-sm leading-relaxed text-sf-cream/90">{picked.join(" · ")}</p>
        </div>
      ) : null}
    </div>
  );
}

export function CnyFaq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CNY_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="my-6 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a]">
      {CNY_FAQS.map((f) => (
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
