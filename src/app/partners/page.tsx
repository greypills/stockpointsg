import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Partner with StockPoint in Singapore — vending concepts, machine suppliers, location partners, and gym / protein-drink collaboration ideas.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return (
    <>
      <section className="atmosphere">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:px-8 md:pb-20 md:pt-28">
          <p className="rise text-sm font-semibold uppercase tracking-[0.2em] text-ice/80">
            Partners
          </p>
          <h1 className="rise rise-delay-1 font-display mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Build the network around smart vending
          </h1>
          <p className="rise rise-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-foam/80">
            StockPoint is looking for collaborative partners — not one-off
            vendors. If you place machines, shape concepts, or open doors to the
            right sites, let’s talk.
          </p>
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:px-8 md:py-24">
          <article className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Vending concepts
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Co-design formats that feel native to the venue: healthier office
              mixes, school-safe ranges, sports recovery, or niche chilled
              drinks. We agree the range with the host and adjust coils from
              real feedback.
            </p>
          </article>

          <article className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Machine suppliers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Reliable 6×6 combo hardware, cellular connectivity, and cashless
              stacks that work in Singapore. If you supply or support machines
              that fit that brief, we want a clear commercial conversation.
            </p>
          </article>

          <article className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Location partners
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Facility managers, landlords, campus operators, and site
              aggregators who can introduce qualified host locations. StockPoint
              installs, stocks, and maintains — hosts provide space and power.
            </p>
          </article>

          <article className="max-w-3xl border-t border-lagoon/15 pt-14">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              Gym &amp; protein-drink angle
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Gyms are a natural fit for chilled protein, electrolytes, and
              recovery snacks after training. StockPoint does not yet have a
              named gym partnership in Singapore — but the format is proven
              elsewhere.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Public example: in the UK, sports nutrition brand{" "}
              <a
                href="https://sustainhealth.fit/lifestyle/bio-synergy-protein-shake-vending-machines/"
                className="font-semibold text-lagoon underline underline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bio-Synergy launched protein-shake vending machines across
                Anytime Fitness clubs
              </a>
              , with contactless payment and gym-exclusive shake SKUs. Australian
              operators have similarly published managed vending programmes for
              Anytime Fitness networks. We are open to analogous collaborations
              with Singapore gyms, studios, and protein brands — without claiming
              any of those overseas deals as our own.
            </p>
          </article>

          <div>
            <Link href="/contact?segment=partner-concept" className="btn btn-dark">
              Propose a partnership
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
