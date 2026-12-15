export const site = {
  name: "StockPoint",
  legalName: "Stockpoint Pte. Ltd.",
  tagline: "Smart Vending · Singapore",
  description:
    "Singapore snack and chilled-drinks vending for offices, schools, gyms, and industrial sites. Free trial, cashless payments, curated healthier and halal options.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://stockpoint.sg",
  email: "stockpointsg@gmail.com",
  whatsapp: "+6597961116",
  whatsappDisplay: "+65 9796 1116",
  contactName: "Branson Lee",
  address: "68 Circular Road, #02-01, Singapore 049422",
  uen: "202650508C",
  launchNote: "First machine arriving late January 2027",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/partners", label: "Partners" },
  { href: "/customers", label: "Customers" },
  { href: "/suppliers", label: "Suppliers" },
  { href: "/contact", label: "Contact" },
] as const;

export const segments = [
  {
    href: "/partners",
    title: "Partners",
    blurb:
      "Vending concepts, machine suppliers, and location partners — including gym and protein-drink concepts.",
  },
  {
    href: "/customers",
    title: "Customers",
    blurb:
      "Offices, industrial hubs, malls, schools, and sites that need a machine that hosts actually want.",
  },
  {
    href: "/suppliers",
    title: "Suppliers",
    blurb:
      "Drinks, snacks, and distributable products for a curated Singapore mix.",
  },
] as const;
