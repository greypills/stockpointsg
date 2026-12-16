export const site = {
  name: "StockPoint",
  legalName: "Stockpoint Pte. Ltd.",
  tagline: "Smart Vending · Singapore",
  description:
    "Free trial vending machine placement in Singapore — modern cashless snacks and chilled drinks for offices, schools, gyms, dorms, and industrial sites. Fully managed by a local team.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://stockpoint.sg",
  email: "stockpointsg@gmail.com",
  whatsapp: "6597961116",
  whatsappDisplay: "9796 1116",
  uen: "202650508C",
  launchNote: "First machine arriving late January 2027",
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

export const nav = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#benefits", label: "Benefits" },
  { href: "#who-we-serve", label: "Who we serve" },
  { href: "#menu", label: "Menu" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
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

export const segments = [
  {
    title: "Sports, leisure & gyms",
    copy: "Studios, bouldering halls, and training venues that want recovery snacks and chilled drinks on site.",
  },
  {
    title: "Hotels & co-living",
    copy: "Serviced residences and hospitality floors where guests need convenient, cashless options around the clock.",
  },
  {
    title: "Schools & campuses",
    copy: "International schools, JCs, ITEs, polys, unis, and private education — including nut-free menus when required.",
  },
  {
    title: "Dorms & hostels",
    copy: "Resident amenities that stay stocked without adding work for your operations team.",
  },
  {
    title: "Offices & business parks",
    copy: "CBD floors and campus workplaces where late meetings and early starts still need something nearby.",
  },
  {
    title: "Industrial & logistics",
    copy: "Warehouses, hubs, and new developments with shift patterns that need reliable break-area access.",
  },
] as const;

export const menuCategories = {
  snacks: [
    "Healthier bites & less-sugar options",
    "Local favourites",
    "Protein & energy bars",
    "Everyday classics",
  ],
  drinks: [
    "Chilled soft drinks & waters",
    "Less-sugar & functional drinks",
    "Coffee & ready-to-drink options",
    "Electrolytes & recovery",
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
