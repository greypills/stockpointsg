import Link from "next/link";
import type { Metadata } from "next";
import { segments, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Smart Vending Singapore",
  description:
    "StockPoint brings curated snacks and chilled drinks to Singapore sites — free trial, cashless payments, collaborative stocking. First machine late January 2027.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="atmosphere relative min-h-[min(100svh,920px)]">
        <div className="mx-auto flex min-h-[min(100svh,920px)] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32">
          <p className="rise fade-in text-sm font-semibold uppercase tracking-[0.22em] text-ice/80">
            {site.tagline}
          </p>
          <h1 className="rise rise-delay-1 font-display mt-5 max-w-4xl text-[clamp(3rem,12vw,7.5rem)] font-extrabold leading-[0.9] tracking-tight text-foam">
            STOCKPOINT
          </h1>
          <p className="rise rise-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-foam/80 md:text-xl">
            Collaborative snack and chilled-drinks vending for Singapore hosts —
            curated for your people, cashless from day one.
          </p>
          <div className="rise rise-delay-3 mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Talk to us
            </Link>
            <Link href="/customers" className="btn btn-ghost">
              Host a machine
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Who we work with
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80 md:text-lg">
              One clear route into StockPoint — pick the lane that fits, then
              tell us what you need.
            </p>
          </div>

          <div className="mt-10 max-w-3xl">
            {segments.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="segment-link group"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-ink group-hover:text-inherit md:text-3xl">
                    {item.title}
                  </h3>
                  <span
                    aria-hidden
                    className="text-lagoon transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft/75 md:text-base">
                  {item.blurb}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-lagoon/10 bg-mist/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Built for Singapore sites
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Hosts provide space and a standard 13A power point. StockPoint
              handles delivery, install, curated stocking, cashless payments,
              maintenance, and insurance. Free trial when the site fits — with
              optional revenue share discussed from day one.
            </p>
          </div>
          <ul className="space-y-4 text-sm leading-relaxed text-ink-soft md:text-base">
            <li className="border-l-2 border-lagoon pl-4">
              36-selection combo: snacks + chilled drinks (no warm food yet)
            </li>
            <li className="border-l-2 border-lagoon pl-4">
              Cashless: card, PayNow, and Apple Pay where available
            </li>
            <li className="border-l-2 border-lagoon pl-4">
              Healthier / less-sugar, halal-certified, and dietary-tailored mixes
            </li>
            <li className="border-l-2 border-lagoon pl-4">
              {site.launchNote} — selecting first host sites now
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
