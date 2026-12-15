import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Suppliers",
  description:
    "Supply StockPoint with drinks, snacks, and distributable products for curated Singapore vending mixes — healthier, local favourites, and specialty ranges.",
  alternates: { canonical: "/suppliers" },
};

const lanes = [
  {
    title: "Drinks",
    copy: "Chilled ready-to-drink beverages that travel well in a combo machine — less-sugar options, electrolytes, coffee, and local favourites.",
  },
  {
    title: "Snacks",
    copy: "Packaged snacks with clear labelling, sensible coil fit, and formats hosts ask for: healthier, nut-free capable, and everyday classics.",
  },
  {
    title: "Distributable products",
    copy: "If you distribute brands that belong in modern Singapore vending — and can support small-operator MOQs as we scale from the first machine — we want to hear from you.",
  },
] as const;

export default function SuppliersPage() {
  return (
    <>
      <section className="atmosphere">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 md:px-8 md:pb-20 md:pt-28">
          <p className="rise text-sm font-semibold uppercase tracking-[0.2em] text-ice/80">
            Suppliers
          </p>
          <h1 className="rise rise-delay-1 font-display mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Stock the mix Singapore sites ask for
          </h1>
          <p className="rise rise-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-foam/80">
            StockPoint curates each machine with the host — healthier and
            less-sugar options, halal-certified choices, and dietary tailoring
            when needed. We are building supplier relationships ahead of first
            installs.
          </p>
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-12 md:grid-cols-3">
            {lanes.map((lane) => (
              <article key={lane.title} className="border-t border-lagoon/15 pt-6">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {lane.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft/80 md:text-base">
                  {lane.copy}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
              What helps a conversation move fast
            </h2>
            <ul className="mt-5 space-y-3 text-base leading-relaxed text-ink-soft/80">
              <li>SKU list with pack sizes, shelf life, and halal status</li>
              <li>Singapore delivery / warehousing terms</li>
              <li>Indicative pricing for small initial volumes</li>
              <li>Any school- or gym-friendly claims you can substantiate</li>
            </ul>
            <Link
              href="/contact?segment=product-supplier"
              className="btn btn-dark mt-8"
            >
              Introduce your range
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
