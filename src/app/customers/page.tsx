import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customers",
  description:
    "Host a StockPoint vending machine in Singapore — offices, industrial hubs, malls, schools, dorms, gyms, and more. Free trial and collaborative stocking.",
  alternates: { canonical: "/customers" },
};

const venues = [
  {
    title: "Offices & business parks",
    copy: "Late meetings, early starts, and floors without a canteen nearby. Keep healthier snacks and chilled drinks a short walk from desks.",
  },
  {
    title: "Industrial hubs & logistics",
    copy: "Shift patterns need reliable access. Cashless machines with cellular connectivity keep the break area useful without extra staffing.",
  },
  {
    title: "Malls & retail common areas",
    copy: "Where footfall is steady and convenience wins — a curated mix that complements nearby F&B without competing as a full kitchen.",
  },
  {
    title: "Schools & institutions",
    copy: "After CCA hours and between classes. Menus can be tailored — including nut-free and healthier options when the school asks for it.",
  },
  {
    title: "Dorms, hostels & co-living",
    copy: "Residents want 24/7 access without a supermarket run. A well-stocked combo machine becomes part of the housing amenity.",
  },
  {
    title: "Gyms, sports & leisure",
    copy: "Protein drinks, electrolytes, and recovery snacks that match the training rhythm — including concepts inspired by gym protein-dispense programmes abroad.",
  },
] as const;

export default function CustomersPage() {
  return (
    <>
      <section className="atmosphere">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:px-8 md:pb-20 md:pt-28">
          <p className="rise text-sm font-semibold uppercase tracking-[0.2em] text-ice/80">
            Customers
          </p>
          <h1 className="rise rise-delay-1 font-display mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Host a machine your people actually use
          </h1>
          <p className="rise rise-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-foam/80">
            You provide space and a 13A power point. We deliver, install, stock,
            restock, take cashless payments, and maintain — with a free trial
            when the site is a fit.
          </p>
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-ink">
              Sites we serve
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Singapore only. Selecting first host sites ahead of machine arrival
              in late January 2027.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {venues.map((venue) => (
              <article key={venue.title} className="border-t border-lagoon/15 pt-6">
                <h3 className="font-display text-xl font-bold text-ink md:text-2xl">
                  {venue.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/80 md:text-base">
                  {venue.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-lagoon/10 bg-mist/35">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:px-8 md:py-20">
          <div>
            <h2 className="font-display text-3xl font-bold text-ink">
              How the commercial model works
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Free trial programme for qualifying sites, with optional revenue
              share discussed openly from the first conversation. StockPoint
              covers install, stocking, payments, maintenance, and public
              liability insurance. Exact share depends on site and traffic —
              we’ll be transparent rather than burying terms.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Current offer: snacks and chilled drinks only. Warm food is a
              common ask and may come later — we do not promise it today.
            </p>
            <Link href="/contact?segment=location-host" className="btn btn-dark mt-8">
              Request a site conversation
            </Link>
          </div>
          <aside className="rounded-[1.5rem] bg-lagoon-deep px-6 py-8 text-foam md:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice/80">
              What you get
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-foam/85">
              <li>36 selections — snacks + chilled drinks</li>
              <li>Cashless: card, PayNow, Apple Pay where available</li>
              <li>Healthier / less-sugar and halal-certified options</li>
              <li>Range agreed with you, then tuned from feedback</li>
              <li>24–48 hr repair response target</li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
