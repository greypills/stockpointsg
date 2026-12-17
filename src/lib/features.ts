import { site, type SegmentSlug, type SiteTypeValue } from "@/lib/site";

export const quizSteps = [
  {
    id: "siteKind",
    question: "What kind of site is this?",
    options: [
      { value: "school", label: "School / campus", segment: "schools" as const },
      {
        value: "office",
        label: "Office / CBD / business park",
        segment: "offices" as const,
      },
      {
        value: "condo",
        label: "Condo / co-living / hotel",
        segment: "hotels-coliving" as const,
      },
      {
        value: "sports",
        label: "Gym / sports / leisure",
        segment: "sports" as const,
      },
      { value: "dorm", label: "Dorm / hostel", segment: "dorms" as const },
      {
        value: "industrial",
        label: "Industrial / logistics",
        segment: "industrial" as const,
      },
    ],
  },
  {
    id: "traffic",
    question: "Rough foot traffic per day near the spot?",
    options: [
      { value: "under-100", label: "Under 100" },
      { value: "100-300", label: "100–300" },
      { value: "300-800", label: "300–800" },
      { value: "800-plus", label: "800+" },
    ],
  },
  {
    id: "readiness",
    question: "Power + wall/floor space available?",
    options: [
      { value: "ready", label: "Yes, ready now" },
      { value: "minor-works", label: "Yes, minor works" },
      { value: "unsure", label: "Unsure — need a walk" },
      { value: "not-yet", label: "Not yet" },
    ],
  },
  {
    id: "commercial",
    question: "Preferred commercial model?",
    options: [
      { value: "revenue-share", label: "Revenue share" },
      { value: "fixed-rent", label: "Fixed rent to host" },
      { value: "either", label: "Either — advise us" },
      { value: "tender", label: "Tender / RFP only" },
    ],
  },
] as const;

export type QuizAnswerMap = Record<string, string>;

export function scoreQuizFit(answers: QuizAnswerMap): {
  label: string;
  tone: "strong" | "promising" | "borderline";
  nextStep: string;
} {
  const traffic = answers.traffic;
  const readiness = answers.readiness;

  if (traffic === "under-100" || readiness === "not-yet") {
    return {
      label: "Borderline — a site walk helps confirm fit",
      tone: "borderline",
      nextStep:
        "Book a short site walk or WhatsApp us with photos of the spot.",
    };
  }

  if (traffic === "800-plus" || traffic === "300-800") {
    if (readiness === "ready" || readiness === "minor-works") {
      return {
        label: "Strong fit",
        tone: "strong",
        nextStep:
          "Request a free trial — we’ll line up a site check and curated menu.",
      };
    }
  }

  return {
    label: "Promising — confirm on site",
    tone: "promising",
    nextStep:
      "Share contact details so we can schedule a walk and send overview + menu PDFs.",
  };
}

export function quizSiteTypeValue(answers: QuizAnswerMap): SiteTypeValue {
  const map: Record<string, SiteTypeValue> = {
    school: "school",
    office: "office-business-park",
    condo: "hotel-coliving",
    sports: "sports-leisure-gym",
    dorm: "dorm-hostel",
    industrial: "industrial-logistics",
  };
  return map[answers.siteKind] ?? "other";
}

export const bookingSlots = [
  { value: "tue-15:00", label: "Tue · 3:00 pm" },
  { value: "wed-14:30", label: "Wed · 2:30 pm" },
  { value: "thu-14:00", label: "Thu · 2:00 pm" },
  { value: "thu-16:00", label: "Thu · 4:00 pm" },
  { value: "flexible", label: "Flexible — suggest a time" },
] as const;

export const nurtureSequence = [
  {
    day: 0,
    title: "Thanks + overview",
    subject: "Thanks — StockPoint overview & sample menu",
    body: `Thanks for reaching out to StockPoint.\n\nHere’s our one-page overview and sample menu so your facilities team can review placement, cashless checkout, and the free-trial model.\n\nOverview: ${site.url}${site.docs.overview.href}\nMenu: ${site.url}${site.docs.menu.href}\n\nReply to this email or WhatsApp ${site.whatsappShort} if you’d like a 20-minute site walk.`,
  },
  {
    day: 3,
    title: "Segment story",
    subject: "Quick note on how StockPoint works on sites like yours",
    body: `Following up with a short note on how host sites use StockPoint — free trial install, cashless snacks & chilled drinks, fully managed restocking.\n\nHappy to do a 15-minute call or on-site walk this week.\n\nWhatsApp ${site.whatsappShort} · ${site.email}`,
  },
  {
    day: 8,
    title: "Commercial clarity",
    subject: "Free trial → optional revenue-share",
    body: `Sharing how the commercial side works: free trial covers install, stock, restock, and maintenance. After that, we can continue with a simple optional revenue-share if the site is a fit — no pressure before you’ve tried it.\n\nBook a walk: ${site.url}/#book-walk`,
  },
  {
    day: 14,
    title: "Last nudge",
    subject: "Still exploring vending for your site?",
    body: `Checking in once more — happy to answer any facilities or committee questions.\n\nOne thing that helps: do you have a preferred spot (with power), and who decides on amenities?\n\nWhatsApp ${site.whatsappShort} · ${site.email}`,
  },
] as const;

export type SegmentLanding = {
  slug: SegmentSlug;
  navLabel: string;
  title: string;
  headline: string;
  blurb: string;
  proof: string;
  bullets: string[];
  siteTypeValue: SiteTypeValue;
  cta: string;
};

export const segmentLandings: SegmentLanding[] = [
  {
    slug: "sports",
    navLabel: "Sports & gyms",
    title: "Sports, leisure & gyms",
    headline: "Fuel between sets and matches.",
    blurb:
      "Protein-leaning snacks and chilled drinks at gyms, courts, studios, and event venues — restocked around your schedule.",
    proof: "Typical fit: reception, corridor to courts, spectator area",
    bullets: [
      "Recovery snacks and cold drinks where members already pass",
      "Cashless checkout — no till, no staffed kiosk",
      "Free trial install so you can judge real usage",
    ],
    siteTypeValue: "sports-leisure-gym",
    cta: "Match a sports site",
  },
  {
    slug: "hotels-coliving",
    navLabel: "Hotels & co-living",
    title: "Hotels & co-living",
    headline: "24/7 convenience without a convenience store.",
    blurb:
      "Guests and residents get snacks and chilled drinks downstairs; ops gets a clean, managed amenity.",
    proof: "Typical fit: clubhouse, mail room, side lobby, lift lobby",
    bullets: [
      "Around-the-clock access without night-shift staffing",
      "Menus tuned for hospitality and co-living traffic",
      "We handle stock, restock, and machine care",
    ],
    siteTypeValue: "hotel-coliving",
    cta: "See hospitality model",
  },
  {
    slug: "schools",
    navLabel: "Schools",
    title: "Schools & campuses",
    headline: "After CCA hunger, sorted.",
    blurb:
      "Healthier snacks and chilled drinks where students already gather — including nut-free menus when required.",
    proof: "Typical fit: covered walkways, CCA blocks, boarding houses",
    bullets: [
      "Special menus (e.g. nut-free) from day one",
      "No canteen overtime or extra F&B staffing",
      "Free trial so estates teams can evaluate fit",
    ],
    siteTypeValue: "school",
    cta: "Check school site fit",
  },
  {
    slug: "dorms",
    navLabel: "Dorms",
    title: "Dorms & hostels",
    headline: "Resident amenities that stay stocked.",
    blurb:
      "Snacks and chilled drinks for resident floors — without adding work for your operations team.",
    proof: "Typical fit: common rooms, lift lobbies, pantry corridors",
    bullets: [
      "Shift-friendly restocking",
      "Cashless payments for international residents",
      "Collaborative local partner — WhatsApp-ready",
    ],
    siteTypeValue: "dorm-hostel",
    cta: "Talk dorm placement",
  },
  {
    slug: "offices",
    navLabel: "Offices",
    title: "Offices & business parks",
    headline: "Late meetings deserve better than an empty pantry.",
    blurb:
      "Smart snack + drink machines for towers and business parks — stocked, cleaned, and revenue-share ready after trial.",
    proof: "Typical fit: lift lobbies, pantries, 24/7 floors",
    bullets: [
      "Covers early starts and late finishes",
      "Modern cashless checkout",
      "Simple path from free trial to optional revenue-share",
    ],
    siteTypeValue: "office-business-park",
    cta: "Book an office walk",
  },
  {
    slug: "industrial",
    navLabel: "Industrial",
    title: "Industrial & logistics",
    headline: "Break-area access that matches shift patterns.",
    blurb:
      "Reliable snacks and chilled drinks for warehouses, hubs, and new developments — managed so your team doesn’t babysit the machine.",
    proof: "Typical fit: canteen annex, rest area, gatehouse corridor",
    bullets: [
      "Built for shift traffic",
      "We handle restock and maintenance",
      "Free trial before any longer arrangement",
    ],
    siteTypeValue: "industrial-logistics",
    cta: "Check industrial fit",
  },
];

export function getSegmentLanding(slug: string): SegmentLanding | undefined {
  return segmentLandings.find((item) => item.slug === slug);
}

export function formatNurturePlaybook(
  leadName: string,
  organisation: string,
): string {
  const lines = [
    "=== NURTURE PLAYBOOK (pause if they reply or book) ===",
    `Lead: ${leadName} · ${organisation}`,
    "",
  ];

  for (const step of nurtureSequence) {
    lines.push(`--- Day ${step.day}: ${step.title} ---`);
    lines.push(`Subject: ${step.subject}`);
    lines.push(step.body);
    lines.push("");
  }

  return lines.join("\n");
}
