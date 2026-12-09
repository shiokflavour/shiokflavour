/** Singapore public holidays and what they mean for hawker stalls. Dates from the MOM gazette for 2027. */

export type HolidayImpact = "low" | "medium" | "high";

export type HawkerHoliday = {
  name: string;
  /** Holiday dates, YYYY-MM-DD, including any day in lieu. */
  dates: string[];
  label: string;
  impact: HolidayImpact;
  who: string;
  tip: string;
  href?: string;
};

export const HAWKER_HOLIDAYS: HawkerHoliday[] = [
  {
    name: "Christmas Day",
    dates: ["2026-12-25"],
    label: "Fri 25 Dec 2026",
    impact: "low",
    who: "Most neighbourhood stalls trade as normal. CBD centres that rely on office workers, like Amoy Street and Golden Shoe, are much quieter, and many of their stalls close.",
    tip: "A good day for the big heartland centres. Skip the CBD for lunch.",
  },
  {
    name: "New Year's Day",
    dates: ["2027-01-01"],
    label: "Fri 1 Jan 2027",
    impact: "low",
    who: "Breakfast stalls are thinner after a late New Year's Eve, and some stallholders take the long weekend off. By lunch, most centres are busy.",
    tip: "Go for a late brunch rather than an early breakfast.",
  },
  {
    name: "Chinese New Year",
    dates: ["2027-02-06", "2027-02-07", "2027-02-08"],
    label: "Sat 6 to Mon 8 Feb 2027",
    impact: "high",
    who: "The big one. Many Chinese stalls close from CNY Eve, some for one to two weeks. Malay, Indian and Muslim stalls usually keep trading.",
    tip: "Read our full Chinese New Year guide for the day-by-day picture.",
    href: "/blog/hawker-centres-open-chinese-new-year-2027",
  },
  {
    name: "Hari Raya Puasa",
    dates: ["2027-03-10"],
    label: "Wed 10 Mar 2027",
    impact: "medium",
    who: "Many Malay and Muslim stalls close for the first days of Syawal, and some take a week or more. Chinese and Indian stalls trade as normal.",
    tip: "Eat your favourite nasi padang and mee rebus before the holiday, or during Ramadan at the Geylang Serai bazaar.",
  },
  {
    name: "Good Friday",
    dates: ["2027-03-26"],
    label: "Fri 26 Mar 2027",
    impact: "low",
    who: "Business as usual in most neighbourhood centres. CBD centres are quieter, as on any long weekend.",
    tip: "Long weekend crowds: go early at popular centres.",
  },
  {
    name: "Labour Day",
    dates: ["2027-05-01"],
    label: "Sat 1 May 2027",
    impact: "low",
    who: "It falls on a Saturday, so expect a normal busy weekend. Stalls that rest on weekends stay closed.",
    tip: "Treat it like any Saturday.",
  },
  {
    name: "Hari Raya Haji",
    dates: ["2027-05-17"],
    label: "Mon 17 May 2027",
    impact: "medium",
    who: "Some Malay and Muslim stalls close for the day, usually for a shorter break than Hari Raya Puasa. Most other stalls are open.",
    tip: "Check before travelling to a specific Malay stall.",
  },
  {
    name: "Vesak Day",
    dates: ["2027-05-20"],
    label: "Thu 20 May 2027",
    impact: "low",
    who: "Most stalls are open. Vegetarian stalls get busier, as many Buddhists eat vegetarian on Vesak Day.",
    tip: "Expect queues at popular vegetarian stalls at lunch.",
  },
  {
    name: "National Day",
    dates: ["2027-08-09"],
    label: "Mon 9 Aug 2027",
    impact: "low",
    who: "Most stalls are open. Centres near Marina Bay and the parade area get very crowded in the evening.",
    tip: "Eat early if you are heading to the parade or fireworks.",
    href: "/blog/hawker-food-near-marina-bay-sands",
  },
  {
    name: "Deepavali",
    dates: ["2027-10-28"],
    label: "Thu 28 Oct 2027",
    impact: "medium",
    who: "Many Indian stalls close for the day, some for a few days. Little India is packed in the weeks before, during the festive light-up.",
    tip: "Visit Tekka and Little India in the run-up, not on the day itself.",
    href: "/blog/little-india-food-guide-singapore",
  },
  {
    name: "Christmas Day",
    dates: ["2027-12-25"],
    label: "Sat 25 Dec 2027",
    impact: "low",
    who: "It falls on a Saturday, so neighbourhood centres are as busy as any weekend. CBD centres are quiet.",
    tip: "Treat it like any Saturday.",
  },
];

export const PH_FAQS: { q: string; a: string }[] = [
  {
    q: "Are hawker centres open on public holidays in Singapore?",
    a: "Yes. Hawker centres do not close for public holidays. Each stall decides for itself, and most trade as normal. The exceptions are Chinese New Year, when many Chinese stalls close, Hari Raya Puasa and Hari Raya Haji, when many Malay and Muslim stalls close, and Deepavali, when many Indian stalls close.",
  },
  {
    q: "Are CBD hawker centres open on public holidays?",
    a: "Often only partly. Centres such as Amoy Street and Golden Shoe depend on office workers, so many stalls close on weekends and public holidays. Lau Pa Sat is the exception: the market is open 24 hours a day.",
  },
  {
    q: "Are hawker centres open on Christmas Day?",
    a: "Yes. Most neighbourhood stalls trade on Christmas Day, which is Friday 25 December 2026. CBD centres are quieter and some of their stalls close.",
  },
  {
    q: "Are hawker centres open on New Year's Day 2027?",
    a: "Yes. New Year's Day is Friday 1 January 2027. Breakfast is quieter after a late New Year's Eve, but most stalls are open by lunch.",
  },
  {
    q: "Do hawkers charge more on public holidays?",
    a: "Generally no. The common exception is Chinese New Year, when some stalls add a small festive surcharge, often around S$1 a plate or 10% of the bill.",
  },
  {
    q: "Do hawker centres close for NEA cleaning on public holidays?",
    a: "NEA schedules cleaning closures centre by centre, a few days each quarter, and they can land near a holiday. Our hawker centre pages show the next cleaning closure at the top.",
  },
];
