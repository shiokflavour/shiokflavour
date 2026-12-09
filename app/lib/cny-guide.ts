/** Chinese New Year 2027 hawker guide data. CNY Day 1 is Saturday 6 February 2027 (MOM gazette). */

export type CnyPhase = {
  /** First and last day of the phase, YYYY-MM-DD, Singapore time. */
  from: string;
  to: string;
  when: string;
  title: string;
  body: string;
  /** Rough share of stalls open, 0 to 100, drawn as a bar. A guide, not a count. */
  open: number;
};

export const CNY_DAY_ONE = "2027-02-06";

export const CNY_PHASES: CnyPhase[] = [
  {
    from: "2026-12-01",
    to: "2027-01-28",
    when: "Now to 28 Jan",
    title: "Plan your last bowls",
    body: "Stalls start posting their closure dates on Facebook, Instagram and handwritten signs on the shutter, usually from mid-January. Order bak kwa and roast meats early. This is the calm before the queues.",
    open: 100,
  },
  {
    from: "2027-01-29",
    to: "2027-02-04",
    when: "29 Jan to 4 Feb",
    title: "The last-chance week",
    body: "The busiest hawker week of the year. Regulars do their farewell rounds, bak kwa queues stretch down New Bridge Road and festive surcharges appear on the menu boards. Go early, expect to wait.",
    open: 95,
  },
  {
    from: "2027-02-05",
    to: "2027-02-05",
    when: "Fri 5 Feb · CNY Eve",
    title: "Lunch, then the shutters come down",
    body: "Many Chinese stalls trade in the morning and close after lunch so the family can prepare reunion dinner. Roast meat stalls are at their busiest collecting pre-orders. Eat early.",
    open: 60,
  },
  {
    from: "2027-02-06",
    to: "2027-02-08",
    when: "Sat 6 to Mon 8 Feb · Days 1 to 3",
    title: "The quietest days of the hawker year",
    body: "Day 1, Day 2 and the Monday public holiday. Most Chinese stalls are closed. Malay, Indian and Muslim stalls are your safest bet, so head for Geylang Serai, Tekka or Adam Road.",
    open: 25,
  },
  {
    from: "2027-02-09",
    to: "2027-02-14",
    when: "9 to 14 Feb · Days 4 to 9",
    title: "The trickle back",
    body: "Stalls reopen in waves, often with a red notice wishing customers a prosperous year. Day 9 (14 Feb) is the Hokkien Jade Emperor's birthday, and some Hokkien stallholders stay closed until it has passed.",
    open: 60,
  },
  {
    from: "2027-02-15",
    to: "2027-02-20",
    when: "15 to 20 Feb · to Chap Goh Mei",
    title: "Back to normal",
    body: "By Chap Goh Mei, the fifteenth and final day on Saturday 20 February, almost every stall is back. A few famous names take a longer break, so check before you travel across the island.",
    open: 95,
  },
];

export type CnyFood = {
  name: string;
  cn: string;
  what: string;
  why: string;
  tip: string;
  href?: string;
};

export type CnyFoodGroup = { id: string; label: string; intro: string; items: CnyFood[] };

export const CNY_FOODS: CnyFoodGroup[] = [
  {
    id: "hawker",
    label: "At the hawker centre",
    intro: "What to eat out in the weeks around the New Year, before and after the stalls take their break.",
    items: [
      {
        name: "Yusheng and lo hei",
        cn: "鱼生 · 捞起",
        what: "A raw fish salad of shredded radish, carrot, pickled ginger, pomelo, crackers and plum sauce, tossed by everyone at the table.",
        why: "The higher you toss, the more your fortunes rise. The modern version was created in Singapore in 1964 by four chefs later called the Four Heavenly Kings.",
        tip: "Zi char stalls and Chinese restaurants sell it from mid-January. Every phrase shouted while tossing is a wish: say 'Lo hei!' and toss high.",
      },
      {
        name: "Roast meats",
        cn: "烧肉 · 叉烧 · 烧鸭",
        what: "Crackling roast pork, char siu and roast duck from the hawker roast meat stall.",
        why: "A whole roast pig or a box of siu yuk is a symbol of plenty on the reunion table, and of offerings to ancestors.",
        tip: "Popular stalls take pre-orders for CNY Eve and stop taking them early. Ask a week ahead, then collect in the morning.",
      },
      {
        name: "Fried nian gao",
        cn: "炸年糕",
        what: "Slices of sticky brown rice cake sandwiched between yam or sweet potato, battered and fried until the inside melts.",
        why: "Nian gao sounds like 'higher every year': a wish to rise in the year ahead.",
        tip: "Look for it at the goreng pisang and fritter stalls. It is sold all year, but it tastes like the season.",
      },
      {
        name: "Huat kueh",
        cn: "发粿",
        what: "A fluffy steamed rice cake, often pink or brown, that splits open on top as it cooks.",
        why: "'Huat' means to prosper in Hokkien. The wider the cake splits, the better the year is meant to be.",
        tip: "Traditional kueh stalls make extra before CNY for prayer offerings. Buy them in the last-chance week.",
      },
      {
        name: "Ngoh hiang",
        cn: "五香",
        what: "Five-spice pork and prawn rolls wrapped in beancurd skin and fried, served with a sweet dipping sauce.",
        why: "A Hokkien festive staple that turns up at almost every family gathering.",
        tip: "Ngoh hiang stalls sell out fast in the week before CNY. Many will pack whole uncut rolls to fry at home.",
        href: "/food-heritage/ngoh-hiang",
      },
      {
        name: "Kueh lapis",
        cn: "千层糕",
        what: "A layered Peranakan cake, either the steamed rainbow kind or the dense, spiced, buttery baked one.",
        why: "Layer upon layer is read as wealth stacking up, so it is a favourite gift to bring when visiting.",
        tip: "Order baked kueh lapis early; good bakers cap their CNY orders.",
        href: "/food-heritage/kueh-lapis",
      },
    ],
  },
  {
    id: "goodies",
    label: "Goodies to buy",
    intro: "The jars and tins that fill every living room. Bring some when you visit, and expect to be sent home with more.",
    items: [
      {
        name: "Bak kwa",
        cn: "肉干",
        what: "Sweet, smoky sheets of barbecued pork (also chicken and beef), grilled over charcoal.",
        why: "Red is the colour of luck, and bak kwa is the one goodie Singaporeans will queue hours for.",
        tip: "Lim Chee Guan on New Bridge Road in Chinatown has the most famous queue. Go early in January or order online to skip it.",
      },
      {
        name: "Pineapple tarts",
        cn: "黄梨挞",
        what: "Buttery pastry with sticky pineapple jam, either open-faced or rolled into little 'pillows'.",
        why: "Pineapple is 'ong lai' in Hokkien, which sounds like 'fortune arrives'.",
        tip: "The most-gifted CNY treat in Singapore. Taste before you buy a big tin: the pastry should crumble, not snap.",
      },
      {
        name: "Love letters",
        cn: "蛋卷 · kueh kapit",
        what: "Paper-thin coconut wafers pressed in hot moulds and folded or rolled.",
        why: "A Peranakan creation. Lovers once hid messages inside, and eating the letter destroyed the evidence.",
        tip: "Charcoal-pressed love letters are worth the price: thinner, crisper and more fragrant.",
      },
      {
        name: "Kueh bangkit",
        cn: "Peranakan",
        what: "Tapioca and coconut cookies, pressed into flower shapes, that dissolve on the tongue.",
        why: "'Bangkit' means to rise in Malay. The cookies swell as they bake, like your fortunes.",
        tip: "They should melt, not crunch. A good batch disappears in your mouth.",
      },
      {
        name: "Peanut cookies",
        cn: "花生饼",
        what: "Crumbly cookies made from ground roasted peanuts.",
        why: "Peanuts are a symbol of long life.",
        tip: "The humblest jar on the table and often the first to empty.",
      },
      {
        name: "Mandarin oranges",
        cn: "柑",
        what: "The pair of oranges you bring to every house you visit.",
        why: "'Gam' sounds like gold in Cantonese. Always give and receive them in pairs.",
        tip: "Buy by the box from wet markets near hawker centres in the last-chance week.",
      },
    ],
  },
  {
    id: "reunion",
    label: "On the reunion table",
    intro: "What Singapore families eat at reunion dinner on CNY Eve, and at the visits that follow.",
    items: [
      {
        name: "Steamboat",
        cn: "火锅",
        what: "A pot of simmering broth in the middle of the table, with plates of fish, prawns, fishballs and greens to cook yourself.",
        why: "Everyone eats from one pot, which is the whole point of a reunion.",
        tip: "Wet markets get packed on CNY Eve morning. Shop the day before.",
      },
      {
        name: "Steamed fish",
        cn: "鱼",
        what: "A whole fish, steamed with ginger, spring onion and soy.",
        why: "Fish sounds like 'surplus'. Leave a little uneaten so there is something left over in the year ahead.",
        tip: "Never flip the fish over to reach the other side: it means a boat capsizing.",
      },
      {
        name: "Pen cai",
        cn: "盆菜",
        what: "A 'treasure pot' layered with abalone, sea cucumber, prawns, scallops, roast pork and mushrooms in rich gravy.",
        why: "Everything good piled into one pot, for a year of abundance.",
        tip: "Restaurants and zi char stalls sell them ready to heat. Order early in January.",
      },
      {
        name: "Ayam buah keluak",
        cn: "Peranakan",
        what: "Chicken braised with the black buah keluak nut in a sour, spicy tamarind gravy.",
        why: "The centrepiece of a Peranakan CNY table, and days of work to prepare.",
        tip: "Peranakan restaurants in Katong offer it year round, if no Nonya relative is cooking for you.",
        href: "/food-heritage/ayam-buah-keluak",
      },
      {
        name: "Abalone",
        cn: "鲍鱼",
        what: "Braised or canned abalone, sliced and served whole.",
        why: "Bao yu sounds like 'guaranteed abundance'.",
        tip: "Canned abalone is the classic CNY hamper gift. Prices climb in January, so stock up in December.",
      },
      {
        name: "Waxed meat rice",
        cn: "腊味饭",
        what: "Claypot rice with Chinese sausage, waxed duck and waxed pork belly.",
        why: "Lap mei is cured in winter and eaten at New Year, a taste carried over from southern China.",
        tip: "Claypot rice stalls add it to the menu for the season. Go before the stalls close.",
      },
    ],
  },
];

export const CNY_FAQS: { q: string; a: string }[] = [
  {
    q: "Are hawker centres open during Chinese New Year 2027?",
    a: "Yes. Hawker centres do not close for Chinese New Year, but many individual Chinese stalls do. Expect the quietest days on Saturday 6, Sunday 7 and Monday 8 February 2027. Malay, Indian and Muslim stalls usually keep trading.",
  },
  {
    q: "When is Chinese New Year 2027 in Singapore?",
    a: "Chinese New Year falls on Saturday 6 and Sunday 7 February 2027. Because Day 2 is a Sunday, Monday 8 February is a public holiday. It is the Year of the Goat.",
  },
  {
    q: "When do hawker stalls reopen after Chinese New Year?",
    a: "Most Chinese stalls reopen between Day 4 and Day 8 (9 to 13 February 2027). Some wait until after Day 9, the Jade Emperor's birthday, and a few famous stalls take one to two weeks off. Almost everyone is back by Chap Goh Mei on 20 February.",
  },
  {
    q: "Which hawker centres are best on the first day of Chinese New Year?",
    a: "Centres with many Malay and Indian stalls give you the best odds: Geylang Serai Market, Tekka Centre and Adam Road Food Centre. Busy tourist centres like Lau Pa Sat and Newton also tend to keep more stalls running.",
  },
  {
    q: "Why do hawker food prices go up during Chinese New Year?",
    a: "Some stalls add a small festive surcharge, often about S$1 a plate or 10% of the bill, to cover pricier ingredients and to pay staff who work through the holiday. It is common, usually signposted, and over when the season ends.",
  },
  {
    q: "What food should I eat during Chinese New Year in Singapore?",
    a: "At the hawker centre: yusheng (lo hei), roast meats, fried nian gao, huat kueh and ngoh hiang. Goodies: bak kwa, pineapple tarts, love letters and kueh bangkit. At reunion dinner: steamboat, steamed fish and pen cai.",
  },
];
