/*
 * Data for the interactive parts of /blog/little-india-food-guide-singapore.
 * Opening hours, addresses and pins checked on Google Maps on 30 Nov 2026.
 * Walking times are from Little India MRT (NE7 / DT12).
 */
import type { WeekHours } from "./cafes";
import type { AreaGuide, GuideCentre } from "./area-guide-types";

const H = (h: number, m = 0) => h * 60 + m;
type Day = [number, number][] | null;
const every = (d: Day): WeekHours => Array(7).fill(d);
/** Every day except one rest day (0 = Sunday ... 6 = Saturday). */
const restOn = (rest: number, d: Day): WeekHours => Array.from({ length: 7 }, (_, i) => (i === rest ? null : d));

/** Exact text of the article's headings, used for jump links. */
export const LI_H = {
  biryani: "Biryani",
  prata: "Roti Prata and Murtabak",
  thosai: "Thosai, Appam and Idli",
  fishHead: "Fish Head Curry and Banana Leaf Meals",
  naan: "Naan, Tandoori and North Indian Plates",
  rojak: "Indian Rojak",
  sweets: "Indian Sweets",
};

const TEKKA = "Tekka Centre, 665 Buffalo Road";

const SPOTS: GuideCentre[] = [
  {
    slug: "li-ar-rahman",
    name: "Ar-Rahman Cafe and Royal Prata",
    short: "Ar-Rahman prata",
    href: "/food-heritage/roti-prata",
    heading: LI_H.prata,
    color: "#E8622A",
    lat: 1.306121,
    lng: 103.8506638,
    routes: { mrt: `${TEKKA}, #01-247 · 2 minutes from Little India MRT` },
    bestFor: "Prata, murtabak, teh tarik",
    closures: "Closed Mondays",
    window: restOn(1, [[H(7), H(22)]]),
    orders: [],
  },
  {
    slug: "li-allauddin",
    name: "Allauddin's Briyani",
    short: "Allauddin's",
    href: "/food-heritage/biryani",
    heading: LI_H.biryani,
    color: "#C9A227",
    lat: 1.3060097,
    lng: 103.8508476,
    routes: { mrt: `${TEKKA}, #01-229/232 · 2 minutes from Little India MRT` },
    bestFor: "Tekka biryani since the 1950s",
    closures: "Open daily, 8am to 8pm",
    window: every([[H(8), H(20)]]),
    orders: [],
  },
  {
    slug: "li-delhi-lahori",
    name: "Delhi Lahori",
    short: "Delhi Lahori",
    href: "/food-heritage/naan",
    heading: LI_H.naan,
    color: "#9B8CF0",
    lat: 1.3059339,
    lng: 103.8508043,
    routes: { mrt: `${TEKKA}, #01-266 · 2 minutes from Little India MRT` },
    bestFor: "Bib Gourmand naan and kebab",
    closures: "Open daily, 9am to 11pm. Cash only",
    window: every([[H(9), H(23)]]),
    orders: [],
  },
  {
    slug: "li-temasek-rojak",
    name: "Temasek Indian Rojak",
    short: "Temasek Rojak",
    href: "/food-heritage/rojak",
    heading: LI_H.rojak,
    color: "#3CB98A",
    lat: 1.3063839,
    lng: 103.8507014,
    routes: { mrt: `${TEKKA}, #01-254 · 2 minutes from Little India MRT` },
    bestFor: "Indian rojak",
    closures: "Closed Mondays. Sundays until 4pm",
    window: [[[H(9), H(16)]], null, [[H(9), H(18)]], [[H(9), H(18)]], [[H(9), H(18)]], [[H(9), H(18)]], [[H(9), H(18)]]],
    orders: [],
  },
  {
    slug: "li-ananda-bhavan",
    name: "Ananda Bhavan",
    short: "Ananda Bhavan",
    href: "/food-heritage/masala-thosai",
    heading: LI_H.thosai,
    color: "#5B8DEF",
    lat: 1.3060667,
    lng: 103.8516277,
    routes: { mrt: "58 Serangoon Road · 4 minutes from Little India MRT" },
    bestFor: "Vegetarian thosai since 1924",
    closures: "Open daily, 7am to 9.30pm",
    window: every([[H(7), H(21, 30)]]),
    orders: [],
  },
  {
    slug: "li-moghul-sweets",
    name: "Moghul Sweet Shop",
    short: "Moghul Sweets",
    href: "/blog/little-india-food-guide-singapore#indian-sweets",
    heading: LI_H.sweets,
    color: "#EC6F9E",
    lat: 1.3056841,
    lng: 103.851562,
    routes: { mrt: "Little India Arcade, 48 Serangoon Road, #01-16 · 4 minutes from Little India MRT" },
    bestFor: "Indian sweets by the piece",
    closures: "Open daily, 9.30am to 9pm",
    window: every([[H(9, 30), H(21)]]),
    orders: [],
  },
  {
    slug: "li-banana-leaf-apolo",
    name: "The Banana Leaf Apolo",
    short: "Banana Leaf Apolo",
    href: "/food-heritage/fish-head-curry",
    heading: LI_H.fishHead,
    color: "#3FA7C9",
    lat: 1.3083862,
    lng: 103.8510564,
    routes: { mrt: "54 Race Course Road · 5 minutes from Little India MRT" },
    bestFor: "Fish head curry, banana leaf",
    closures: "Open daily, 10.30am to 10.30pm",
    window: every([[H(10, 30), H(22, 30)]]),
    orders: [],
  },
  {
    slug: "li-muthus-curry",
    name: "Muthu's Curry",
    short: "Muthu's Curry",
    href: "/food-heritage/fish-head-curry",
    heading: LI_H.fishHead,
    color: "#E9A23B",
    lat: 1.3099202,
    lng: 103.8522443,
    routes: { mrt: "138 Race Course Road, #01-01 · 8 minutes from Little India MRT, or Farrer Park MRT" },
    bestFor: "Bib Gourmand fish head curry",
    closures: "Open daily, 10.30am to 10.30pm",
    window: every([[H(10, 30), H(22, 30)]]),
    orders: [],
  },
  {
    slug: "li-bismillah",
    name: "Bismillah Biryani",
    short: "Bismillah",
    href: "/food-heritage/biryani",
    heading: LI_H.biryani,
    color: "#D96BA0",
    lat: 1.3050455,
    lng: 103.853686,
    routes: { mrt: "50 Dunlop Street · 8 minutes from Little India MRT" },
    bestFor: "Bib Gourmand lamb biryani",
    closures: "Open daily, 11.30am to 8.30pm",
    window: every([[H(11, 30), H(20, 30)]]),
    orders: [],
  },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What are the best places to eat in Little India?",
    a: "Start at Tekka Centre, the hawker centre beside Little India MRT, for Allauddin's biryani, Ar-Rahman's prata and Delhi Lahori's naan. Then walk to Ananda Bhavan on Serangoon Road for vegetarian thosai, Muthu's Curry or The Banana Leaf Apolo on Race Course Road for fish head curry, and Bismillah Biryani on Dunlop Street.",
  },
  {
    q: "How much does food cost in Little India?",
    a: "Most hawker plates at Tekka Centre cost around S$4 to S$8. Restaurant meals on Race Course Road and Dunlop Street cost more, and a fish head curry is priced for sharing between three or four people.",
  },
  {
    q: "What time does Tekka Centre open?",
    a: "Most food stalls at Tekka Centre trade from about 7am to 3pm, and a few open from 6am or stay open into the evening. Ar-Rahman runs until 10pm (closed Mondays) and Delhi Lahori until 11pm. Each stall sets its own hours.",
  },
  {
    q: "Is the food in Little India halal?",
    a: "Many Indian Muslim stalls in Little India are Muslim-owned and several are halal-certified, but not all. Ananda Bhavan is fully vegetarian. If certification matters to you, look for the MUIS certificate displayed at the stall.",
  },
  {
    q: "Where can I eat vegetarian in Little India?",
    a: "Ananda Bhavan on Serangoon Road is fully vegetarian and open daily from 7am. South Indian vegetarian meals, thosai and banana leaf sets are easy to find, and Muthu's Curry labels its vegan dishes.",
  },
  {
    q: "What day should I avoid in Little India?",
    a: "Monday, if you want the Tekka favourites: Ar-Rahman and Temasek Indian Rojak are both closed. Little India is also very crowded on Sunday afternoons and evenings, so weekday mornings are the calmest.",
  },
];

const plan = (pick: string, why: string, where: string, tip: string, time: string, also?: { text: string; href: string }) => ({
  pick,
  why,
  steps: [
    { icon: "walk" as const, text: "Leave Little India MRT" },
    { icon: "pin" as const, text: where },
    { icon: "walk" as const, text: tip },
  ],
  time,
  ...(also ? { also } : {}),
});

export const LITTLE_INDIA_GUIDE: AreaGuide = {
  id: "littleindia",
  mapLabel: "Map of where to eat in Little India",
  statusMode: "hours",
  tableNote:
    "Hours checked on Google Maps on 30 November 2026. Stalls close early when they sell out and change hours around Deepavali, Hari Raya and other festivals, so check on the day.",
  emptyNote: "Nothing on this list is open right now. Ar-Rahman and Ananda Bhavan start serving from 7am.",
  from: [{ id: "mrt", label: "Where" }],
  centres: SPOTS,
  landmarks: [
    { name: "Little India MRT (NE7 / DT12)", kind: "mrt", lat: 1.30616, lng: 103.84952 },
  ],
  landmarkLegend: "Little India MRT",
  faqs: FAQS,
  nav: [
    ["Open now", "Open Right Now in Little India"],
    ["Biryani", LI_H.biryani],
    ["Prata", LI_H.prata],
    ["Thosai", LI_H.thosai],
    ["Fish head curry", LI_H.fishHead],
    ["Naan", LI_H.naan],
    ["Sweets", LI_H.sweets],
    ["A Little India morning", "A Little India Morning, Stop by Stop"],
    ["Quick answers", "Quick Answers"],
  ],
  picker: {
    kicker: "Hungry in Little India?",
    question: "What are you craving?",
    spots: [
      {
        id: "biryani",
        label: "Biryani",
        plans: [
          { from: H(8), to: H(11, 30), plan: plan("li-allauddin", "The biryani pots at Tekka are lifted open from 8am. A family recipe sold here since the 1950s.", `${TEKKA}, #01-229/232`, "Order the mutton biryani set. One plate feeds two", "About 2 minutes on foot", { text: "Bismillah on Dunlop Street opens at 11.30am.", href: "#biryani" }) },
          { from: H(11, 30), to: H(20, 30), plan: plan("li-bismillah", "Bib Gourmand biryani from a North Indian kitchen. The Michelin inspectors single out the lamb shank.", "Walk down Serangoon Road and turn into Dunlop Street. Bismillah is at No. 50", "Order the lamb shank biryani", "About 8 minutes on foot", { text: "Short on time? Allauddin's is right inside Tekka until 8pm.", href: "#biryani" }) },
          { from: H(20, 30), to: H(23), plan: plan("li-delhi-lahori", "The biryani shops have closed, but the tandoor at Delhi Lahori is still going until 11pm.", `${TEKKA}, #01-266`, "Naan and chicken tikka masala. Bring cash", "About 2 minutes on foot") },
          { plan: plan("li-allauddin", "Little India's biryani is a daytime affair. Allauddin's lifts the lid at 8am.", `${TEKKA}, #01-229/232`, "Come back from 8am", "About 2 minutes on foot", { text: "Hungry now? Our supper guide has places open till 4am.", href: "/blog/late-night-food-singapore-supper" }) },
        ],
      },
      {
        id: "prata",
        label: "Prata and teh tarik",
        plans: [
          { from: H(7), to: H(22), plan: plan("li-ar-rahman", "Crisp prata, thick murtabak and a teh tarik pulled to order, right inside Tekka.", `${TEKKA}, #01-247`, "Plain prata comes two to an order. Closed on Mondays", "About 2 minutes on foot", { text: "How to order prata like a regular.", href: "/blog/how-to-order-roti-prata-singapore" }) },
          { plan: plan("li-ar-rahman", "Ar-Rahman starts flipping prata at 7am, every day except Monday.", `${TEKKA}, #01-247`, "Come back from 7am", "About 2 minutes on foot", { text: "Hungry now? Our supper guide has 24-hour prata.", href: "/blog/late-night-food-singapore-supper" }) },
        ],
      },
      {
        id: "fish-head",
        label: "Fish head curry",
        plans: [
          { from: H(10, 30), to: H(22, 30), plan: plan("li-muthus-curry", "The Bib Gourmand fish head curry on Race Course Road, serving since 1982. Bring three or four people.", "Walk up Race Course Road to No. 138", "One fish head plus a few vegetable sides", "About 8 minutes on foot", { text: "The Banana Leaf Apolo, closer at No. 54, keeps the same hours.", href: "#fish-head-curry-and-banana-leaf-meals" }) },
          { plan: plan("li-muthus-curry", "Fish head curry is a lunch and dinner dish here. Muthu's opens at 10.30am.", "Walk up Race Course Road to No. 138", "Come back from 10.30am", "About 8 minutes on foot") },
        ],
      },
      {
        id: "veg",
        label: "Vegetarian",
        plans: [
          { from: H(7), to: H(21, 30), plan: plan("li-ananda-bhavan", "Fully vegetarian since 1924, so you can order anything on the menu. Thosai is a bestseller.", "Cross Serangoon Road to No. 58", "Masala thosai with sambar and chutney", "About 4 minutes on foot", { text: "Muthu's Curry labels its vegan dishes.", href: "#vegetarian-meals" }) },
          { plan: plan("li-ananda-bhavan", "Ananda Bhavan opens at 7am every day.", "Cross Serangoon Road to No. 58", "Come back from 7am", "About 4 minutes on foot") },
        ],
      },
      {
        id: "sweets",
        label: "Something sweet",
        plans: [
          { from: H(9, 30), to: H(21), plan: plan("li-moghul-sweets", "North Indian sweets sold by the piece, inside the 1920s Little India Arcade.", "Cross Serangoon Road to Little India Arcade, #01-16", "One gulab jamun now, a piece of burfi for later", "About 4 minutes on foot") },
          { plan: plan("li-moghul-sweets", "Moghul Sweet Shop opens at 9.30am.", "Cross Serangoon Road to Little India Arcade, #01-16", "Come back from 9.30am", "About 4 minutes on foot") },
        ],
      },
    ],
  },
  timeline: {
    kicker: "A Little India morning",
    steps: [
      { time: "8.00am", title: "Prata and teh tarik", body: "Start at Ar-Rahman inside Tekka Centre. Plain prata first, then decide whether you need egg.", mins: 0 },
      { time: "9.00am", title: "Tekka's wet market", body: "Walk off breakfast among the spice stalls and fishmongers next to the food centre.", mins: 1 },
      { time: "10.00am", title: "Moghul Sweet Shop", body: "Cross Serangoon Road to Little India Arcade and build a small box of sweets, priced by the piece.", mins: 4 },
      { time: "10.45am", title: "Ananda Bhavan", body: "A masala thosai at the vegetarian institution, a minute up Serangoon Road.", mins: 1 },
      { time: "12.00pm", title: "Fish head curry", body: "Lunch on Race Course Road at Muthu's Curry or The Banana Leaf Apolo. Share it.", mins: 7 },
    ],
    footer: "Avoid Mondays: Ar-Rahman and Temasek Indian Rojak are closed. Walking times are between stops.",
  },
};
