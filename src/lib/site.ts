const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://stockpoint.sg"
).replace(/\/+$/, "");

export const site = {
  name: "StockPoint",
  legalName: "Stockpoint Pte. Ltd.",
  tagline: "Snack & drink vending · Singapore",
  description:
    "Cashless snack and drink machines for qualifying sites in Singapore. We install, restock and look after them. The free trial covers utilities.",
  url: rawSiteUrl,
  email: "stockpointsg@gmail.com",
  whatsapp: "6597961116",
  whatsappDisplay: "+65 9796 1116",
  whatsappShort: "9796 1116",
  defaultWhatsAppMessage:
    "Hi StockPoint, I’d like to ask about a free trial for our site.",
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
  { value: "$0", label: "Setup for qualifying sites" },
  { value: "Shelves", label: "Snacks and cold drinks" },
  { value: "13A", label: "Always-on power point" },
  { value: "100%", label: "Cashless: cards, PayNow, wallets" },
] as const;

export const siteTypes = [
  { value: "sports-leisure-gym", label: "Sports / leisure / gym / studio" },
  { value: "hotel-coliving", label: "Condo / hotel / co-living" },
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
    copy: "Cold drinks and snacks for gyms, studios, courts and sports halls, close to where members already walk.",
  },
  {
    slug: "hotels-coliving",
    siteType: "hotel-coliving",
    title: "Hotels, condominiums & co-living",
    copy: "A snack or cold drink for condominiums, hotels and co-living, without running a staffed shop.",
  },
  {
    slug: "schools",
    siteType: "school",
    title: "Schools & campuses",
    copy: "Snacks and chilled drinks for schools and campuses, including after CCA.",
  },
  {
    slug: "dorms",
    siteType: "dorm-hostel",
    title: "Dorms & hostels",
    copy: "Something to eat for hostels and dorms, after the canteen has shut.",
  },
  {
    slug: "offices",
    siteType: "office-business-park",
    title: "Offices & business parks",
    copy: "A pantry backup for CBD offices and business parks, from early starts to late meetings.",
  },
  {
    slug: "industrial",
    siteType: "industrial-logistics",
    title: "Industrial & logistics",
    copy: "Break-area snacks and drinks for warehouses, factories and logistics sites on shift work.",
  },
];

export const menuCategories = {
  snacks: [
    {
      name: "Less-sugar picks",
      detail: "Baked chips, nuts and seeds. Nut-free swaps if your site asks.",
    },
    {
      name: "Local favourites",
      detail: "Familiar Singapore snacks people already know.",
    },
    {
      name: "Protein & energy bars",
      detail: "Handy after a workout or a mid-afternoon break.",
    },
    {
      name: "Everyday classics",
      detail: "Crisps, biscuits and savoury bites for between meetings.",
    },
  ],
  drinks: [
    {
      name: "Chilled soft drinks & water",
      detail: "Still, sparkling and classic cans, kept cold.",
    },
    {
      name: "Less-sugar drinks",
      detail: "Teas, botanical drinks and low-sugar refreshers.",
    },
    {
      name: "Ready-to-drink coffee & tea",
      detail: "Cold cans and bottles for early starts and late shifts.",
    },
    {
      name: "Isotonic drinks",
      detail: "A cold drink after the gym, studio or sports hall.",
    },
  ],
} as const;

export const faqs = [
  {
    q: "What does it cost us?",
    a: "For qualifying sites, nothing to set up. The free trial covers delivery, installation, stocking, restocking, maintenance and utilities. If it works well, revenue share is open for discussion.",
  },
  {
    q: "Who can have a machine?",
    a: "Qualifying sites in Singapore, such as offices, schools, condominiums, sports venues, hostels or dorms, and industrial sites. You need a small indoor or sheltered space, out of rain and direct sun, a standard always-on 13A power point, and access for restocking and maintenance during operating hours. There is no fixed minimum headcount or footfall.",
  },
  {
    q: "How much space and power do we need?",
    a: "A small indoor or sheltered spot, out of rain and direct sun, plus a standard always-on 13A power point nearby. We confirm the spot on a short site visit.",
  },
  {
    q: "How long is the free trial?",
    a: "Usually 1 to 6 months. We agree the length with you for your site.",
  },
  {
    q: "What can people pay with?",
    a: "Cards, PayNow and mobile wallets. The machine is cashless, so there is no coin box to empty.",
  },
  {
    q: "What does the machine sell?",
    a: "Packaged snacks and chilled drinks. We agree the starting mix with you, then change it as we see what sells.",
  },
  {
    q: "How often do you restock?",
    a: "We restock around sales and stock levels. There is no fixed cadence. If something needs a repair, we aim to respond within 24–48 hours.",
  },
  {
    q: "How do we end the trial?",
    a: "Either party can end the trial with 1 month’s notice. There are no fees or penalties. StockPoint removes the machine at its own cost.",
  },
  {
    q: "Can we change the menu?",
    a: "Yes. We set the menu for your site and change it as we learn what people buy. If you need a nut-free mix, we can talk that through with you.",
  },
] as const;

export const steps = [
  {
    title: "Chat",
    copy: "Tell us about your site, who uses it, and anything the menu should leave out.",
  },
  {
    title: "Site visit",
    copy: "We check the spot, the always-on 13A power point, and how people move through the space.",
  },
  {
    title: "Install",
    copy: "We deliver, install and fill the shelves with a mix picked for your site.",
  },
  {
    title: "We run it",
    copy: "Restocking, payments, repairs and menu changes stay with our Singapore team.",
  },
] as const;

export const benefits = [
  {
    title: "Free trial, zero setup cost",
    copy: "For qualifying sites, we install and run the machine so you can judge it on real use. The trial covers utilities.",
  },
  {
    title: "Fully managed",
    copy: "Stocking, restocking, cleaning and repairs stay with us. Your team does not look after the machine.",
  },
  {
    title: "Cashless checkout",
    copy: "Cards, PayNow and mobile wallets. Nobody needs to hunt for coins.",
  },
  {
    title: "A menu that fits your site",
    copy: "We agree the range with you, then adjust it from what sells. If you need a nut-free mix, we can talk that through.",
  },
  {
    title: "There when the pantry isn’t",
    copy: "Snacks and cold drinks for early starts, late shifts and weekends, whenever your space is open.",
  },
  {
    title: "A Singapore team you can WhatsApp",
    copy: "You deal with our Singapore team on WhatsApp, including restocking and repair questions.",
  },
] as const;
