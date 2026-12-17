import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { HostTools } from "@/components/HostTools";
import {
  benefits,
  faqs,
  highlights,
  menuCategories,
  segments,
  site,
  steps,
  whatsappHref,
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
      <section className="atmosphere relative">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-10 pt-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-10 md:px-8 md:pb-12 md:pt-10">
          <div className="relative z-10 min-w-0">
            <p className="rise text-xs font-semibold uppercase tracking-[0.22em] text-teal-soft/90 sm:text-sm">
              {site.tagline}
            </p>
            <h1 className="rise rise-delay-1 font-display mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-foam">
              Smart vending.
              <br />
              Zero setup cost.
            </h1>
            <p className="rise rise-delay-2 mt-4 max-w-xl text-base leading-relaxed text-foam/85 md:text-lg">
              Free-trial cashless snacks &amp; chilled drinks for Singapore host
              sites — delivered, stocked, and managed end-to-end by our local
              team.
            </p>

            <div className="rise rise-delay-3 mt-6 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn btn-primary">
                Request a free trial
              </a>
              <a
                href={whatsappHref()}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {site.whatsappShort}
              </a>
            </div>

            <p className="rise rise-delay-3 mt-4 text-sm text-foam/70">
              {site.legalName} · Singapore
            </p>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <figure className="mascot-float w-full max-w-[360px] overflow-hidden rounded-3xl bg-white/10 p-2.5 shadow-[0_28px_64px_rgba(6,16,46,0.42)] ring-1 ring-white/20 backdrop-blur-sm">
              <div className="overflow-hidden rounded-[1.25rem]">
                <Image
                  src="/brand/stockpoint-mascot.jpg"
                  alt="StockPoint mascot — friendly cashless combo vending machine"
                  width={1024}
                  height={1024}
                  priority
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="block aspect-square w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-3 pb-1 pt-2.5 text-xs font-medium text-foam/85">
                <span>6-tray snack &amp; drink combo</span>
                <span className="text-teal-soft">13A plug · Cashless</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* At-a-glance specs strip */}
        <div className="border-t border-white/12 bg-[#081744]/55 backdrop-blur-sm">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-5 py-5 md:grid-cols-4 md:px-8">
            {highlights.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-xs font-medium text-foam/65">
                  {item.label}
                </dt>
                <dd className="font-display mt-1 text-2xl font-extrabold tracking-tight text-foam md:text-3xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. How it works */}
      <section
        id="how-it-works"
        className="section-pad scroll-mt-20 bg-foam"
      >
        <div className="reveal-on-scroll mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
            Simple rollout
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            How it works
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft/80 md:text-lg">
            Four steps from first chat to a machine your people actually use.
          </p>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="surface-card p-6">
                <div className="flex items-center gap-3">
                  <span className="font-display inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal-soft text-sm font-bold text-royal-ink">
                    {index + 1}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Benefits */}
      <section
        id="benefits"
        className="section-pad scroll-mt-20 bg-mist/55"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
            Why host with StockPoint
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Benefits for host sites
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft/80 md:text-lg">
            Collaborative placement — not a faceless vendor drop-off.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item, index) => (
              <article key={item.title} className="surface-card p-6">
                <p className="font-display text-xs font-bold tracking-[0.14em] text-teal-deep">
                  0{index + 1}
                </p>
                <h3 className="font-display mt-2.5 text-xl font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/80 md:text-[0.95rem]">
                  {item.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Who we serve */}
      <section
        id="who-we-serve"
        className="section-pad scroll-mt-20 bg-foam"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
            Across Singapore
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Who we serve
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft/80 md:text-lg">
            Built for facility, estate, leasing, and admin managers. Open a
            segment page for tailored copy, or jump to the site-fit quiz.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {segments.map((item) => (
              <article
                key={item.slug}
                className="surface-card group flex flex-col justify-between p-6"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">
                    {item.copy}
                  </p>
                </div>
                <Link
                  href={`/for/${item.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-orange"
                >
                  <span>Open segment page</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Site-fit quiz + walk booking */}
      <section
        id="site-fit"
        className="section-pad scroll-mt-24 bg-mist/55"
      >
        <div
          id="book-walk"
          className="mx-auto max-w-6xl scroll-mt-24 px-5 md:px-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
            Qualify &amp; schedule
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Check fit or book a walk
          </h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft/80 md:text-lg">
            Self-qualify in under a minute, or pick a Tue–Thu afternoon slot for
            a 20-minute site walk. Answers feed our CRM and 14-day nurture
            checklist.
          </p>
          <div className="mt-10">
            <HostTools />
          </div>
        </div>
      </section>

      {/* 5. Sample menu */}
      <section
        id="menu"
        className="section-pad scroll-mt-20 bg-royal-ink text-foam"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                Tailored to your foot traffic
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight md:text-4xl">
                Sample menu preview
              </h2>
              <p className="mt-3 max-w-2xl text-base text-foam/80 md:text-lg">
                Curated per site from snacks and chilled drinks — adjusted on
                sales and feedback. Special menus (e.g. nut-free for schools)
                available from day one.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={site.docs.menu.href}
                className="btn btn-ghost"
                download={site.docs.menu.filename}
              >
                {site.docs.menu.label} (PDF)
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 md:p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                Snacks
              </h3>
              <ul className="mt-5 divide-y divide-white/10">
                {menuCategories.snacks.map((item) => (
                  <li key={item.name} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-semibold text-foam">{item.name}</p>
                    <p className="mt-1 text-sm text-foam/70">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 md:p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                Chilled drinks
              </h3>
              <ul className="mt-5 divide-y divide-white/10">
                {menuCategories.drinks.map((item) => (
                  <li key={item.name} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-semibold text-foam">{item.name}</p>
                    <p className="mt-1 text-sm text-foam/70">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section
        id="assets"
        className="scroll-mt-20 border-y border-royal/10 bg-mist/50 py-12"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              Shareable PDFs for your team
            </h2>
            <p className="mt-2 text-sm text-ink-soft/80 md:text-base">
              Forward our one-page company overview and sample menu preview to
              your committee or management office.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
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

      {/* 6. FAQ */}
      <section id="faq" className="section-pad scroll-mt-20 bg-foam">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
            Common questions
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            FAQ
          </h2>
          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-royal/12 bg-white/85 px-6 py-4 transition-colors open:border-royal/25 open:bg-white"
              >
                <summary className="cursor-pointer list-none font-display text-lg font-bold text-ink marker:content-none">
                  <span className="flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist text-lg font-semibold text-royal transition-transform duration-200 group-open:rotate-45 group-open:bg-orange group-open:text-white"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 pr-8 text-sm leading-relaxed text-ink-soft/85 md:text-base">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact */}
      <section id="contact" className="section-pad scroll-mt-20 bg-mist/55">
        <div className="reveal-on-scroll mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.88fr_1.12fr] md:items-start md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
              Get started
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Request a free trial
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft/85">
              Tell us about your site and foot traffic. We’ll follow up from{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-royal underline-offset-4 hover:underline"
              >
                {site.email}
              </a>{" "}
              to arrange a quick site check — or message us directly on
              WhatsApp.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappHref()}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </div>

            <dl className="mt-8 space-y-3 border-t border-royal/12 pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft/70">Company</dt>
                <dd className="font-medium text-ink">{site.legalName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft/70">Location</dt>
                <dd className="font-medium text-ink">Singapore</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-royal/12 bg-white/95 p-6 shadow-[0_16px_44px_rgba(11,31,92,0.06)] md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
