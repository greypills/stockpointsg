import Image from "next/image";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import {
  benefits,
  faqs,
  menuCategories,
  segments,
  site,
  steps,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Free vending machine placement Singapore",
  description: site.description,
  keywords: [
    "vending machine Singapore",
    "free vending machine placement",
    "office vending Singapore",
    "school vending machine Singapore",
    "cashless vending Singapore",
    "StockPoint",
  ],
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div id="top">
      {/* 1. Hero */}
      <section className="atmosphere relative min-h-[min(100svh,920px)]">
        <div className="mx-auto flex min-h-[min(100svh,920px)] max-w-6xl flex-col justify-center gap-8 px-5 pb-12 pt-10 md:gap-10 md:px-8 md:pb-16 md:pt-8">
          <div>
            <p className="rise text-sm font-semibold uppercase tracking-[0.2em] text-teal-soft/90">
              {site.tagline}
            </p>
            <h1 className="rise rise-delay-1 font-display mt-3 whitespace-nowrap text-[clamp(1.85rem,7.2vw,6.25rem)] font-extrabold leading-[0.9] tracking-tight">
              STOCKPOINT
            </h1>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,auto)] md:gap-12">
            <div className="order-2 min-w-0 md:order-1">
              <p className="rise rise-delay-2 max-w-xl text-lg leading-relaxed text-foam/85 md:text-xl">
                Free-trial cashless snacks &amp; chilled drinks for Singapore
                host sites — installed, stocked, and managed by a local partner.
              </p>
              <div className="rise rise-delay-3 mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-primary">
                  Request a free trial
                </a>
                <a
                  href={site.docs.overview.href}
                  className="btn btn-ghost"
                  download={site.docs.overview.filename}
                >
                  Download overview
                </a>
                <a
                  href={site.docs.menu.href}
                  className="btn btn-ghost"
                  download={site.docs.menu.filename}
                >
                  Download menu
                </a>
              </div>
              <p className="rise rise-delay-3 mt-5 text-sm text-foam/65">
                {site.launchNote}
              </p>
            </div>

            <div className="order-1 flex justify-center md:order-2 md:justify-end">
              <div className="mascot-float relative aspect-square w-[min(82vw,380px)] shrink-0 md:w-[min(38vw,460px)]">
                <Image
                  src="/brand/stockpoint-mascot.jpg"
                  alt="StockPoint mascot — friendly cashless combo vending machine"
                  width={1024}
                  height={1024}
                  priority
                  sizes="(max-width: 768px) 82vw, 460px"
                  className="h-full w-full object-contain drop-shadow-[0_30px_60px_rgba(11,31,92,0.45)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How it works */}
      <section id="how-it-works" className="section-pad bg-foam">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            How it works
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft/80 md:text-lg">
            Four steps from first chat to a machine your people actually use.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-teal pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">
                  Step {index + 1}
                </p>
                <h3 className="font-display mt-2 text-xl font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Benefits */}
      <section id="benefits" className="section-pad bg-mist/50">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Benefits for host sites
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft/80 md:text-lg">
            Collaborative placement — not a faceless vendor drop-off.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <article key={item.title} className="border-t border-royal/15 pt-5">
                <h3 className="font-display text-xl font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/75 md:text-base">
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Who we serve */}
      <section id="who-we-serve" className="section-pad bg-foam">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Who we serve
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft/80 md:text-lg">
            Built for facility, estate, leasing, and admin managers across
            Singapore.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {segments.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.35rem] bg-gradient-to-br from-teal-soft/80 to-white px-5 py-6 ring-1 ring-royal/10"
              >
                <h3 className="font-display text-lg font-bold text-royal-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/75">
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sample menu */}
      <section id="menu" className="section-pad bg-royal-ink text-foam">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Sample menu preview
          </h2>
          <p className="mt-3 max-w-2xl text-base text-foam/75 md:text-lg">
            Curated per site from snacks and chilled drinks — adjusted on sales
            and feedback. Special menus (e.g. nut-free for schools) available.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
                Snacks
              </h3>
              <ul className="mt-4 space-y-3">
                {menuCategories.snacks.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-orange pl-4 text-foam/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
                Chilled drinks
              </h3>
              <ul className="mt-4 space-y-3">
                {menuCategories.drinks.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-orange pl-4 text-foam/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Machine */}
      <section id="machine" className="section-pad bg-foam">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:px-8">
          <div className="placeholder-box min-h-[280px] md:min-h-[340px]">
            <strong>Placeholder · machine photo</strong>
            <span>
              Real 6-tray combo unit photography coming soon. Until then, meet
              the brand mascot above.
            </span>
            <Image
              src="/brand/stockpoint-mascot.jpg"
              alt=""
              width={160}
              height={160}
              className="mt-2 h-28 w-28 rounded-2xl object-cover opacity-90"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              The machine
            </h2>
            <ul className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft/80">
              <li>
                <span className="font-semibold text-ink">6-tray combo</span> —
                snacks and chilled drinks in one footprint
              </li>
              <li>
                <span className="font-semibold text-ink">Cashless</span> — cards,
                mobile wallets, and QR
              </li>
              <li>
                <span className="font-semibold text-ink">Host needs</span> — space
                for the unit + a standard 13A power point
              </li>
              <li>
                <span className="font-semibold text-ink">We handle</span> —
                install, stock, restock, maintenance, and utilities for the
                machine on the free trial
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="assets" className="border-y border-royal/10 bg-mist/40 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              Overview &amp; sample menu
            </h2>
            <p className="mt-2 text-sm text-ink-soft/75 md:text-base">
              Shareable PDFs for facility managers — company overview and a
              sample menu preview.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.docs.overview.href}
              className="btn btn-dark"
              download={site.docs.overview.filename}
            >
              {site.docs.overview.label}
            </a>
            <a
              href={site.docs.menu.href}
              className="btn btn-outline"
              download={site.docs.menu.filename}
            >
              {site.docs.menu.label}
            </a>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="section-pad bg-foam">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            FAQ
          </h2>
          <div className="mt-8 divide-y divide-royal/10">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="cursor-pointer list-none font-display text-lg font-bold text-ink marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    {item.q}
                    <span className="text-orange transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/80 md:text-base">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact */}
      <section id="contact" className="section-pad bg-mist/45">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Request a free trial
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/80">
              Tell us about your site. We reply from {site.email} — or message
              us on WhatsApp {site.whatsappDisplay}.
            </p>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                "Hi StockPoint — I’d like to ask about a free trial for our site.",
              )}`}
              className="btn btn-primary mt-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {site.whatsappDisplay}
            </a>
          </div>
          <div className="rounded-[1.75rem] border border-royal/10 bg-white/80 p-6 shadow-[0_20px_50px_rgba(11,22,51,0.06)] md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
