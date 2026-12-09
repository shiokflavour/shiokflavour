import type { Metadata } from "next";
import { AiBadge } from "@/app/components/ai-badge";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ClosureBadge from "@/app/components/closure-badge";
import OpenNowPanel from "@/app/components/open-now-panel";
import { HAWKER_HOURS, coreSummary } from "@/app/lib/hawker-hours";
import { WhenToGo } from "@/app/components/when-to-go";
import { HawkerCentreCard } from "../../components/hawker-centre-card";
import {
  fetchHawkerByIdFromApi,
  type HawkerCentre,
} from "../../lib/hawker-api";
import { findDishSlugForName } from "../../lib/food-heritage";
import { buildHawkerFaqs } from "../../lib/faqs";
import { FaqSection } from "../../components/faq-section";
import {
  FEATURED_HAWKERS,
  getFeaturedHawkerById,
  getFeaturedHawkerBySlug,
  type FeaturedHawker,
} from "../../lib/featured-hawkers";

type Props = { params: Promise<{ slug: string }> };

/** Hawker centres that guided food tours pass through, with a line for the "Prefer a guide?" box. */
const TOUR_AREAS: Record<string, string> = {
  "maxwell-food-centre": "Several Chinatown food tours stop at or near Maxwell.",
  "chinatown-complex-food-centre": "Chinatown is the most toured food neighbourhood in Singapore.",
  "lau-pa-sat": "The most popular night food tour ends right here, on Satay Street.",
  "tekka-centre": "A guided Little India food tour spends three hours in this neighbourhood.",
  "amoy-street-food-centre": "Chinatown and Telok Ayer food tours pass close by.",
  "hong-lim-market-food-centre": "Chinatown food tours pass close by.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let featured = getFeaturedHawkerBySlug(slug);
  if (!featured) featured = getFeaturedHawkerById(slug) ?? null;
  if (featured) {
    const station = featured.nearestMRT.split(" (")[0].trim();
    const title =
      featured.seoTitle ??
      `${featured.name}: Best Stalls & What to Eat | ShiokFlavour`;
    const hrs = HAWKER_HOURS[featured.slug];
    const hoursLead = hrs
      ? `${featured.name} opening hours: most stalls ${coreSummary(hrs)}${hrs.allDay ? ", hall open 24 hours" : ""}. Live open-now check, rest days, cleaning dates`
      : null;
    const picks = featured.mustTry.slice(0, 2).map((x) => x.split(" (")[0].split(" — ")[0]);
    const options = hoursLead
      ? [`${hoursLead}, plus ${picks.join(" and ")}.`, `${hoursLead}, plus ${picks[0]}.`, `${hoursLead}.`]
      : [];
    const description =
      featured.metaDescription ??
      options.find((d) => d.length <= 160) ??
      featured.seoDescription ??
      `What to eat at ${featured.name}: ${featured.mustTry
        .slice(0, 3)
        .join(", ")}. Around ${featured.budgetPerPax} a person, near ${station} MRT, with local tips.`;
    return {
      title,
      description,
      alternates: { canonical: `/hawker/${featured.slug}` },
      openGraph: {
        title,
        description,
        url: `https://www.shiokflavour.com/hawker/${encodeURIComponent(featured.slug)}`,
        images: [{ url: featured.imageUrl, alt: featured.name }],
      },
    };
  }
  const hawker = await fetchHawkerByIdFromApi(slug);
  if (!hawker) return { title: "Not found | ShiokFlavour" };
  return {
    alternates: { canonical: `/hawker/${encodeURIComponent(slug)}` },
    title: `${hawker.name}: Location & Food Guide | ShiokFlavour`,
    description: `${hawker.name} at ${hawker.address}. Find it on the map and explore Singapore hawker food guides, dishes and stalls on ShiokFlavour.`,
    openGraph: {
      title: `${hawker.name}: Location & Food Guide | ShiokFlavour`,
      description: `${hawker.name} at ${hawker.address}.`,
      url: `https://www.shiokflavour.com/hawker/${encodeURIComponent(slug)}`,
    },
  };
}

function HawkerStructuredData({ hawker }: { hawker: FeaturedHawker }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: hawker.name,
    description: hawker.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: hawker.address,
      addressCountry: "SG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hawker.lat,
      longitude: hawker.lng,
    },
    url: `https://www.shiokflavour.com/hawker/${hawker.slug}`,
    servesCuisine: "Singaporean",
    priceRange: hawker.budgetPerPax,
    openingHours: hawker.hours,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function mapsDirectionsUrl(name: string, address: string): string {
  const q = `${name} ${address}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

function getRelatedHawkers(excludeId: number): FeaturedHawker[] {
  const pool = FEATURED_HAWKERS.filter((h) => h.id !== excludeId);
  if (pool.length === 0) return [];
  const n = pool.length;
  const start = excludeId % n;
  return [0, 1, 2].map((i) => pool[(start + i) % n]!);
}

function IconClock({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function IconWallet({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
  );
}

function IconMapPin({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconTrain({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 3v2" />
      <path d="M16 3v2" />
      <rect width="16" height="16" x="4" y="5" rx="2" />
      <path d="M4 15h16" />
      <path d="M8 19v2" />
      <path d="M16 19v2" />
    </svg>
  );
}

function IconStar({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function FeaturedHawkerPage({ h }: { h: FeaturedHawker }) {
  const showMichelin = h.michelinNote.trim().length > 0;
  const related = getRelatedHawkers(h.id);
  const directionsHref = mapsDirectionsUrl(h.name, h.address);

  return (
    <div className="flex min-h-full flex-1 flex-col bg-sf-bg">
      <HawkerStructuredData hawker={h} />

      {/* New Hero — split layout, no blurry background image */}
      <section className="border-b border-white/10 bg-gradient-to-br from-sf-surface to-black/40">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Left — all key info, 3 columns wide */}
            <div className="space-y-5 lg:col-span-3">
              <Link
                href="/hawker-centres"
                className="inline-flex items-center gap-1 text-sm text-sf-muted transition hover:text-sf-cream"
              >
                ← Back to Hawker Centres
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-sf-primary/40 bg-sf-primary/20 px-3 py-1 text-[15px] font-semibold uppercase tracking-wider text-sf-primary">
                  {h.region}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[15px] font-medium text-sf-cream">
                  {h.tag}
                </span>
                {h.halal && (
                  <span className="rounded-full border border-emerald-600/30 bg-emerald-700/20 px-3 py-1 text-[15px] font-semibold text-emerald-400">
                    Halal Friendly
                  </span>
                )}
                {h.openLate && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[15px] text-sf-muted">
                    🌙 Open Late
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-sf-cream sm:text-5xl lg:text-6xl">
                {h.name}
              </h1>
              {HAWKER_HOURS[h.slug] ? (
                <OpenNowPanel slug={h.slug} name={h.name} restDays={h.whenToGo?.restDays} />
              ) : (
                <ClosureBadge hawkerName={h.name} />
              )}
              <p className="text-base text-sf-muted">{h.address}</p>
              <p className="max-w-2xl text-[15px] leading-relaxed text-sf-cream/90 sm:text-base">
                <strong className="text-sf-primary">In short:</strong> {inShort(h)}
              </p>

              {/* Quick stats row */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-3 text-center">
                  <p className="mb-1 text-[15px] text-sf-muted">Budget</p>
                  <p className="text-sm font-semibold text-sf-cream">
                    {h.budgetPerPax}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-3 text-center">
                  <p className="mb-1 text-[15px] text-sf-muted">{HAWKER_HOURS[h.slug] ? "Most stalls" : "Hours"}</p>
                  <p className="text-sm font-semibold leading-tight text-sf-cream">
                    {HAWKER_HOURS[h.slug] ? coreSummary(HAWKER_HOURS[h.slug]) : h.hours.split("(")[0].trim()}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-3 text-center">
                  <p className="mb-1 text-[15px] text-sf-muted">MRT</p>
                  <p className="text-sm font-semibold leading-tight text-sf-cream">
                    {h.nearestMRT.split("—")[0].trim()}
                  </p>
                </div>
              </div>

              {/* Must try pills */}
              <div>
                <p className="mb-2 text-[15px] font-semibold uppercase tracking-wider text-sf-muted">
                  Must Try
                </p>
                <div className="flex flex-wrap gap-2">
                  {h.mustTry.slice(0, 3).map((dish) => {
                    const dishSlug = findDishSlugForName(dish);
                    const cls =
                      "rounded-full border border-sf-primary/25 bg-sf-primary/10 px-3 py-1 text-sm text-sf-cream";
                    return dishSlug ? (
                      <Link
                        key={dish}
                        href={`/food-heritage/${dishSlug}`}
                        className={`${cls} transition hover:border-sf-primary/60`}
                      >
                        🍜 {dish}
                      </Link>
                    ) : (
                      <span key={dish} className={cls}>
                        🍜 {dish}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Get directions button */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${h.name} ${h.address} Singapore`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sf-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                📍 Get Directions
              </a>
            </div>

            {/* Right — contained image card, 2 columns wide */}
            <div className="lg:col-span-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
                <Image
                  src={h.imageUrl}
                  alt={h.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <AiBadge src={h.imageUrl} className="right-3 top-3" />
                {showMichelin && (
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-full border border-yellow-500/40 bg-black/70 px-3 py-1 text-[15px] font-semibold text-yellow-400 backdrop-blur-sm">
                      ⭐ Michelin Recognised
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {/* Left column — 2/3 */}
            <div className="space-y-10 lg:col-span-2">
              <section aria-labelledby="about-heading">
                <h2
                  id="about-heading"
                  className="sr-only"
                >
                  About
                </h2>
                <p className="text-lg leading-relaxed text-sf-cream/95 sm:text-xl">
                  {h.description}
                </p>
              </section>

              <section
                className="rounded-2xl border-2 border-sf-primary/40 bg-sf-primary/[0.06] p-6 sm:p-8"
                aria-labelledby="famous-heading"
              >
                <h2
                  id="famous-heading"
                  className="text-[15px] font-bold uppercase tracking-[0.2em] text-sf-primary"
                >
                  Famous For
                </h2>
                <p className="mt-3 text-base leading-relaxed text-sf-cream sm:text-lg">
                  {h.famousFor}
                </p>
              </section>

              <WhenToGo h={h} />

              <section aria-labelledby="story-heading">
                <h2
                  id="story-heading"
                  className="text-xl font-semibold text-sf-primary"
                >
                  📖 The Story
                </h2>
                {h.story ? (
                  <p className="mt-4 text-base leading-relaxed text-sf-muted">
                    {h.story}
                  </p>
                ) : null}
              </section>

              <section aria-label="Vibe check">
                {h.vibeCheck ? (
                  <blockquote className="border-l-4 border-sf-primary/70 pl-5">
                    <p className="text-base italic text-sf-primary">
                      ✨ Vibe: {h.vibeCheck}
                    </p>
                  </blockquote>
                ) : null}
              </section>

              <section aria-labelledby="local-quote-heading">
                <h2 id="local-quote-heading" className="sr-only">
                  Local Quote
                </h2>
                {h.localQuote ? (
                  <aside className="rounded-2xl border border-white/[0.08] bg-sf-surface p-6 sm:p-8">
                    <div className="relative">
                      <span
                        className="font-serif text-5xl leading-none text-sf-primary sm:text-6xl"
                        aria-hidden
                      >
                        &ldquo;
                      </span>
                      <p className="-mt-2 pl-1 text-lg italic leading-relaxed text-white sm:pl-2 sm:text-xl">
                        {h.localQuote}
                      </p>
                      <span
                        className="-mt-2 block text-right font-serif text-5xl leading-none text-sf-primary sm:text-6xl"
                        aria-hidden
                      >
                        &rdquo;
                      </span>
                    </div>
                  </aside>
                ) : null}
              </section>

              <section aria-labelledby="timeline-heading">
                <h2
                  id="timeline-heading"
                  className="text-xl font-semibold text-sf-primary"
                >
                  Heritage Timeline
                </h2>
                {h.timeline && h.timeline.length > 0 ? (
                  <div className="mt-6 border-l-2 border-sf-primary/30 pl-6">
                    <div className="space-y-6">
                      {h.timeline.map((item, idx) => (
                        <div
                          key={`${item.year}-${idx}`}
                          className="relative pl-6"
                        >
                          <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-sf-primary border-2 border-sf-bg" />
                          <p className="text-lg font-bold text-sf-primary">
                            {item.year}
                          </p>
                          <p className="mt-1 text-sm text-sf-muted">
                            {item.event}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </section>

              <section aria-labelledby="legendary-stalls-heading">
                <h2
                  id="legendary-stalls-heading"
                  className="text-xl font-semibold text-sf-primary"
                >
                  Legendary Stalls
                </h2>
                {h.legendaryStalls && h.legendaryStalls.length > 0 ? (
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                    {h.legendaryStalls.map((stall) => (
                      <li
                        key={stall.name}
                        className="rounded-2xl border border-white/[0.08] bg-sf-surface p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="font-semibold text-sf-cream">
                            {stall.name}
                          </p>
                          {(() => {
                            const dishSlug = findDishSlugForName(stall.dish);
                            const cls =
                              "shrink-0 rounded-full bg-sf-primary/15 px-2.5 py-1 text-[15px] font-semibold text-sf-primary ring-1 ring-sf-primary/30";
                            return dishSlug ? (
                              <Link
                                href={`/food-heritage/${dishSlug}`}
                                className={`${cls} transition hover:bg-sf-primary/30`}
                              >
                                {stall.dish}
                              </Link>
                            ) : (
                              <span className={cls}>{stall.dish}</span>
                            );
                          })()}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-sf-muted">
                          {stall.story}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>

              <section aria-labelledby="must-try-heading">
                <h2
                  id="must-try-heading"
                  className="text-2xl font-bold tracking-tight text-sf-cream"
                >
                  Must Try Dishes
                </h2>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {h.mustTry.map((dish) => {
                    const dishSlug = findDishSlugForName(dish);
                    const cls =
                      "inline-flex rounded-full border-2 border-sf-primary bg-black/30 px-4 py-2 text-sm font-semibold text-sf-primary";
                    return (
                      <li key={dish}>
                        {dishSlug ? (
                          <Link
                            href={`/food-heritage/${dishSlug}`}
                            className={`${cls} transition hover:bg-sf-primary hover:text-white`}
                          >
                            {dish} →
                          </Link>
                        ) : (
                          <span className={cls}>{dish}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section
                className="rounded-2xl border border-white/10 bg-[#141416] p-6 sm:p-8"
                aria-labelledby="tip-heading"
              >
                <h2
                  id="tip-heading"
                  className="text-[15px] font-bold uppercase tracking-[0.2em] text-sf-primary"
                >
                  Local Tip
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white sm:text-lg">
                  {h.tipForVisitors}
                </p>
              </section>

              <section
                className="rounded-2xl border border-sf-primary/30 bg-sf-primary/5 p-6 sm:p-8"
                aria-labelledby="first-time-heading"
              >
                <h2
                  id="first-time-heading"
                  className="text-lg font-semibold text-sf-cream"
                >
                  First time at a hawker centre?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-sf-muted">
                  How to chope a seat, order at the stall and pay, plus the
                  unwritten rules locals expect you to know.
                </p>
                <div className="mt-4 flex flex-col gap-2 text-sm font-semibold sm:flex-row sm:gap-6">
                  <Link
                    href="/blog/singapore-hawker-food-guide-first-timers"
                    className="text-sf-primary hover:underline"
                  >
                    Read the first-timer&apos;s guide →
                  </Link>
                  <Link
                    href="/hawker-guide"
                    className="text-sf-primary hover:underline"
                  >
                    Order like a local: the hawker guide →
                  </Link>
                </div>
              </section>

              <section aria-labelledby="vibes-heading">
                <h2
                  id="vibes-heading"
                  className="text-xl font-semibold tracking-tight text-sf-cream"
                >
                  This Place Is Perfect For
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {h.vibes.map((v) => (
                    <li key={v}>
                      <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[15px] font-medium text-sf-muted">
                        {v}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {showMichelin ? (
                <section
                  className="rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-500/15 to-amber-900/20 p-6 sm:p-8"
                  aria-labelledby="michelin-heading"
                >
                  <div className="flex items-start gap-3">
                    <IconStar className="mt-0.5 h-6 w-6 shrink-0 text-amber-300" />
                    <div>
                      <h2
                        id="michelin-heading"
                        className="text-sm font-bold uppercase tracking-[0.15em] text-amber-200"
                      >
                        Michelin Recognised
                      </h2>
                      <p className="mt-2 text-base leading-relaxed text-amber-50/95">
                        {h.michelinNote}
                      </p>
                    </div>
                  </div>
                </section>
              ) : null}

              {h.cafeGuide ? (
                <section
                  aria-labelledby="lepak-heading"
                  className="rounded-2xl border border-sf-primary/30 bg-sf-primary/[0.06] p-6 sm:p-8"
                >
                  <h2
                    id="lepak-heading"
                    className="text-[15px] font-bold uppercase tracking-[0.2em] text-sf-primary"
                  >
                    Done eating? Go lepak
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-sf-cream/90">
                    {h.cafeGuide.areaName}&apos;s best cafes are a few minutes&apos; walk from {h.name}. Our cafe guide
                    covers {h.cafeGuide.count} of them, with what&apos;s open now, what to order and a map to find them.
                  </p>
                  <Link
                    href={h.cafeGuide.href}
                    className="mt-5 inline-block rounded-full bg-sf-primary px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    {h.cafeGuide.areaName} cafe guide →
                  </Link>
                </section>
              ) : null}

              {TOUR_AREAS[h.slug] ? (
                <section aria-labelledby="tours-heading" className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                  <h2 id="tours-heading" className="text-[15px] font-bold uppercase tracking-[0.2em] text-sf-primary">
                    Prefer a guide?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-sf-cream/90">
                    {TOUR_AREAS[h.slug]} Our comparison of Singapore food tours sets out price, tastings and timing side by
                    side, with free self-guided trails if you would rather go it alone.
                  </p>
                  <Link
                    href="/blog/best-singapore-food-tours"
                    className="mt-5 inline-block rounded-full border border-sf-primary px-5 py-2.5 text-sm font-semibold text-sf-primary hover:bg-sf-primary hover:text-white"
                  >
                    Compare Singapore food tours →
                  </Link>
                </section>
              ) : null}

              <FaqSection
                faqs={buildHawkerFaqs(h)}
                title={`${h.name}: questions people ask`}
              />
            </div>

            {/* Right column — sticky Visit Info */}
            <aside className="lg:col-span-1">
              <div className="space-y-6 lg:sticky lg:top-32 lg:self-start">
                <div className="rounded-2xl border border-white/10 bg-sf-surface/50 p-6 shadow-xl shadow-black/20">
                  <h2 className="text-lg font-bold text-sf-cream">Visit Info</h2>

                  <dl className="mt-6 space-y-5">
                    <div className="flex gap-3">
                      <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-sf-primary" />
                      <div>
                        <dt className="text-[15px] font-semibold uppercase tracking-wider text-sf-muted">
                          Opening Hours
                        </dt>
                        <dd className="mt-1 text-sm text-sf-cream/95">
                          {h.whenToGo ? (
                            <>
                              {HAWKER_HOURS[h.slug]
                                ? `Most stalls ${coreSummary(HAWKER_HOURS[h.slug])}; each stall sets its own hours. `
                                : "Stalls set their own hours. "}
                              <a href="#when-to-go" className="font-semibold text-sf-primary underline underline-offset-4">
                                See when to go
                              </a>
                            </>
                          ) : (
                            h.hours
                          )}
                        </dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <IconWallet className="mt-0.5 h-5 w-5 shrink-0 text-sf-primary" />
                      <div>
                        <dt className="text-[15px] font-semibold uppercase tracking-wider text-sf-muted">
                          Budget
                        </dt>
                        <dd className="mt-1 text-sm text-sf-cream/95">
                          {h.budgetPerPax}
                        </dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <IconMapPin className="mt-0.5 h-5 w-5 shrink-0 text-sf-primary" />
                      <div>
                        <dt className="text-[15px] font-semibold uppercase tracking-wider text-sf-muted">
                          Region
                        </dt>
                        <dd className="mt-1 text-sm text-sf-cream/95">
                          {h.region}
                        </dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <IconTrain className="mt-0.5 h-5 w-5 shrink-0 text-sf-primary" />
                      <div>
                        <dt className="text-[15px] font-semibold uppercase tracking-wider text-sf-muted">
                          Nearest MRT
                        </dt>
                        <dd className="mt-1 text-sm text-sf-cream/95">
                          {h.nearestMRT}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                    {h.halal ? (
                      <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-[15px] font-semibold text-emerald-200">
                        Halal
                      </span>
                    ) : null}
                    {h.openLate ? (
                      <span className="rounded-full border border-violet-400/40 bg-violet-500/10 px-2.5 py-1 text-[15px] font-semibold text-violet-100">
                        Open Late
                      </span>
                    ) : null}
                  </div>

                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex min-h-12 w-full items-center justify-center rounded-xl bg-sf-primary px-4 text-sm font-bold text-white shadow-lg shadow-sf-primary/25 transition hover:bg-sf-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sf-cream"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* You might also like */}
        {related.length > 0 ? (
          <section
            className="border-t border-white/10 bg-black/20 px-4 py-14 sm:px-6 lg:px-8"
            aria-labelledby="related-heading"
          >
            <div className="mx-auto max-w-6xl">
              <h2
                id="related-heading"
                className="text-2xl font-bold tracking-tight text-sf-cream sm:text-3xl"
              >
                You Might Also Like
              </h2>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r, index) => (
                  <HawkerCentreCard
                    key={r.slug}
                    index={index}
                    data={{
                      slug: r.slug,
                      name: r.name,
                      address: r.address,
                      region: r.region,
                      imageUrl: r.imageUrl,
                      primaryTag: r.tag,
                      hoursLabel: r.hours,
                      mustTry: r.mustTry,
                      michelinNote: r.michelinNote,
                      halal: r.halal,
                      openLate: r.openLate,
                      budgetPerPax: r.budgetPerPax,
                      nearestMRT: r.nearestMRT,
                    }}
                  />
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>

    </div>
  );
}

function ApiHawkerPage({ hawker }: { hawker: HawkerCentre }) {
  const stallsLabel =
    hawker.noOfStalls != null && hawker.noOfStalls > 0
      ? hawker.noOfStalls.toLocaleString("en-SG")
      : "Not listed";
  const directionsHref = mapsDirectionsUrl(hawker.name, hawker.address);

  return (
    <div className="flex min-h-full flex-1 flex-col bg-sf-bg">

      <div className="relative w-full aspect-[16/6] min-h-[180px] bg-gradient-to-br from-[#1c1c1e] via-sf-bg to-sf-primary/20">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-8 pt-12 sm:px-6 md:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sf-primary">
              {hawker.region}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              {hawker.name}
            </h1>
            <ClosureBadge hawkerName={hawker.name} />
          </div>
        </div>
      </div>

      <nav
        className="sticky top-14 z-40 border-b border-white/10 bg-sf-bg/95 backdrop-blur-md"
        aria-label="Hawker page navigation"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_minmax(0,1.5fr)_1fr] items-center gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/hawker-centres"
            className="justify-self-start text-sm font-semibold text-sf-primary hover:text-sf-primary/90"
          >
            ← Back to Hawker Centres
          </Link>
          <p className="truncate text-center text-sm font-semibold text-sf-cream sm:text-base">
            {hawker.name}
          </p>
          <span className="hidden sm:block" aria-hidden />
        </div>
      </nav>

      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-8">
          <p className="text-lg leading-relaxed text-sf-cream/90">
            {hawker.address}
          </p>
          <div className="rounded-2xl border border-white/10 bg-sf-surface/40 p-6">
            <p className="text-[15px] font-semibold uppercase tracking-wider text-sf-muted">
              Cooked food stalls (dataset)
            </p>
            <p className="mt-2 text-3xl font-bold tabular-nums text-sf-primary">
              {stallsLabel}
            </p>
          </div>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-sf-primary px-6 text-sm font-bold text-white hover:bg-sf-primary/90 sm:w-auto"
          >
            Get Directions
          </a>
        </div>
      </main>

    </div>
  );
}

/** One plain, quotable sentence summing up the centre for readers and AI answers. */
function inShort(h: { name: string; slug: string; hours: string; budgetPerPax: string; nearestMRT: string; mustTry: string[]; whenToGo?: { bestTime: string } }) {
  const hrs = HAWKER_HOURS[h.slug];
  const hours = hrs ? `most stalls trade ${coreSummary(hrs)}` : `it is open ${h.hours.split("(")[0].trim()}`;
  const [station, walk] = h.nearestMRT.split("—").map((x) => x.trim());
  const mrt = walk ? `${station}, ${walk.charAt(0).toLowerCase()}${walk.slice(1)}` : station;
  const picks = h.mustTry.slice(0, 3);
  const pickText = picks.length > 1 ? `${picks.slice(0, -1).join(", ")} and ${picks[picks.length - 1]}` : picks[0];
  return [
    `At ${h.name}, ${hours}.`,
    h.whenToGo?.bestTime,
    pickText ? `Famous for ${pickText}.` : "",
    `Expect to pay ${h.budgetPerPax.replace(/\$/g, "S$").replace("–", " to ")} a person; the nearest MRT is ${mrt}.`,
  ]
    .filter(Boolean)
    .join(" ");
}

export default async function HawkerDetailPage({ params }: Props) {
  const { slug } = await params;
  const featured = getFeaturedHawkerBySlug(slug);
  if (featured) {
    return <FeaturedHawkerPage h={featured} />;
  }

  const legacyFeatured = getFeaturedHawkerById(slug);
  if (legacyFeatured) {
    redirect(`/hawker/${legacyFeatured.slug}`);
  }

  const hawker = await fetchHawkerByIdFromApi(slug);
  if (!hawker) notFound();

  return <ApiHawkerPage hawker={hawker} />;
}
