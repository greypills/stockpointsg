const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://stockpoint.sg"
).replace(/\/+$/, "");

export const site = {
  name: "StockPoint",
  legalName: "Stockpoint Pte. Ltd.",
  tagline: "Smart Vending · Singapore",
  description:
    "Free trial vending machine placement in Singapore — modern cashless snacks and chilled drinks for offices, schools, gyms, dorms, and industrial sites. Fully managed by a local team.",
  url: rawSiteUrl,
  email: "stockpointsg@gmail.com",
  whatsapp: "6597961116",
  whatsappDisplay: "+65 9796 1116",
  whatsappShort: "9796 1116",
  defaultWhatsAppMessage:
    "Hi StockPoint — I’d like to ask about a free trial for our site.",
  docs: {
    overview: {
      href: "/docs/Stockpoint_One_Page_Overview.pdf",
      label: "Download one-page overview",
      filename: "Stockpoint_One_Page_Overview.pdf",
    },
    menu: {
      href: "/docs/Stockpoint_Menu_Preview.pdf",
      label: "Download sample menu",
      filename: "Stockpoint_Menu_Preview.pdf",
    },
  },
} as const;

export function whatsappHref(message: string = site.defaultWhatsAppMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#benefits", label: "Benefits" },
  { href: "#who-we-serve", label: "Who we serve" },
  { href: "#site-fit", label: "Site fit" },
  { href: "#menu", label: "Menu" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const highlights = [
  { value: "$0", label: "Setup & trial cost" },
  { value: "6-tray", label: "Snacks + chilled drinks" },
  { value: "13A", label: "Standard power point" },
  { value: "100%", label: "Cashless — cards, PayNow & wallets" },
] as const;

export const siteTypes = [
  { value: "sports-leisure-gym", label: "Sports / leisure / gym / studio" },
  { value: "hotel-coliving", label: "Hotel / serviced residence / co-living" },
  { value: "school", label: "School / campus" },
  { value: "dorm-hostel", label: "Dorm / hostel" },
  { value: "office-business-park", label: "CBD office / business park" },
  { value: "industrial-logistics", label: "Industrial / logistics" },
  { value: "other", label: "Other" },
] as const;

export type SiteTypeValue = (typeof siteTypes)[number]["value"];

export function getSiteTypeLabel(value: string): string | undefined {
  return siteTypes.find((item) => item.value === value)?.label;
}

export type SegmentSlug =
  | "sports"
  | "hotels-coliving"
  | "schools"
  | "dorms"
  | "offices"
  | "industrial";

export const segments: ReadonlyArray<{
  slug: SegmentSlug;
  siteType: SiteTypeValue;
  title: string;
  copy: string;
}> = [
  {
    slug: "sports",
    siteType: "sports-leisure-gym",
    title: "Sports, leisure & gyms",
    copy: "Studios, bouldering halls, and training venues that want recovery snacks and chilled drinks on site.",
  },
  {
    slug: "hotels-coliving",
    siteType: "hotel-coliving",
    title: "Hotels & co-living",
    copy: "Serviced residences and hospitality floors where guests need convenient, cashless options around the clock.",
  },
  {
    slug: "schools",
    siteType: "school",
    title: "Schools & campuses",
    copy: "International schools, JCs, ITEs, polys, unis, and private education — including nut-free menus when required.",
  },
  {
    slug: "dorms",
    siteType: "dorm-hostel",
    title: "Dorms & hostels",
    copy: "Resident amenities that stay stocked without adding work for your operations team.",
  },
  {
    slug: "offices",
    siteType: "office-business-park",
    title: "Offices & business parks",
    copy: "CBD floors and campus workplaces where late meetings and early starts still need something nearby.",
  },
  {
    slug: "industrial",
    siteType: "industrial-logistics",
    title: "Industrial & logistics",
    copy: "Warehouses, hubs, and new developments with shift patterns that need reliable break-area access.",
  },
];

export const menuCategories = {
  snacks: [
    {
      name: "Healthier bites & less-sugar options",
      detail: "Baked chips, nuts/seeds (or nut-free alternatives), and lighter picks",
    },
    {
      name: "Local favourites",
      detail: "Familiar Singapore snacks that move consistently all week",
    },
    {
      name: "Protein & energy bars",
      detail: "Post-workout and afternoon pick-me-ups for gyms and offices",
    },
    {
      name: "Everyday classics",
      detail: "Crisps, biscuits, and savoury bites people reach for between meetings",
    },
  ],
  drinks: [
    {
      name: "Chilled soft drinks & waters",
      detail: "Still, sparkling, and classic cans kept cold 24/7",
    },
    {
      name: "Less-sugar & functional drinks",
      detail: "Healthier-choice teas, botanical drinks, and low-sugar refreshers",
    },
    {
      name: "Coffee & ready-to-drink options",
      detail: "Chilled cans and bottles for early starts and late shifts",
    },
    {
      name: "Electrolytes & recovery",
      detail: "Isotonic and hydration drinks tailored for studios and sports sites",
    },
  ],
} as const;

export const faqs = [
  {
    q: "What does it cost my site?",
    a: "The free trial covers install, stocking, restocking, maintenance, and utilities for the machine — zero setup cost for qualifying hosts. After the trial, if the site is a fit, we can continue with a simple optional revenue-share arrangement so your organisation can share in sales. We’ll walk through that together.",
  },
  {
    q: "How much space and power do we need?",
    a: "A compact footprint for a 6-tray combo machine plus a standard 13A power point. We’ll confirm fit during a quick site check.",
  },
  {
    q: "How often do you restock?",
    a: "On a schedule matched to your traffic, then adjusted from sales data and your feedback so popular lines stay available.",
  },
  {
    q: "Is there a long contract?",
    a: "We start with a free trial so you can see how it works. Ongoing arrangements are discussed only after you’re happy with the fit — no pressure to lock in before you’ve tried it.",
  },
  {
    q: "Can we change the menu?",
    a: "Yes. Menus are curated for your site and adjusted from sales and feedback. Special needs — like nut-free for schools — are part of the conversation from day one.",
  },
] as const;

export const steps = [
  {
    title: "Chat",
    copy: "Tell us about your site, people, and any menu constraints.",
  },
  {
    title: "Site check",
    copy: "We confirm space, power, and placement so the machine actually works for you.",
  },
  {
    title: "Install",
    copy: "We deliver, install, and stock a curated mix for your location.",
  },
  {
    title: "We manage it",
    copy: "Restocking, cashless payments, maintenance, and menu tweaks — handled by our Singapore team.",
  },
] as const;

export const benefits = [
  {
    title: "Free trial, zero setup cost",
    copy: "We install and run the machine so you can evaluate it with real usage — not a pitch deck.",
  },
  {
    title: "Fully managed",
    copy: "Stocking, restocking, maintenance, and day-to-day operations stay with StockPoint.",
  },
  {
    title: "Modern cashless checkout",
    copy: "Cards, mobile wallets, and QR payments so your people don’t need coins.",
  },
  {
    title: "Curated menu that adapts",
    copy: "Range agreed with you, then tuned from sales and feedback — including special menus when needed.",
  },
  {
    title: "Optional revenue share",
    copy: "After a successful trial, your organisation can share in sales if you want — an optional partnership path we walk through together.",
  },
  {
    title: "Responsive local SG team",
    copy: "A Singapore partner you can WhatsApp — collaborative, not a faceless vendor.",
  },
] as const;
