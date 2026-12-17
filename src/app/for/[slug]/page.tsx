import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { SiteWalkBooking } from "@/components/SiteWalkBooking";
import {
  getSegmentLanding,
  segmentLandings,
} from "@/lib/features";
import { site, whatsappHref } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return segmentLandings.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const segment = getSegmentLanding(slug);
  if (!segment) return {};

  return {
    title: `${segment.title} vending Singapore`,
    description: segment.blurb,
    alternates: { canonical: `/for/${segment.slug}` },
    openGraph: {
      title: `${segment.headline} · StockPoint`,
      description: segment.blurb,
      url: `${site.url}/for/${segment.slug}`,
    },
  };
}

export default async function SegmentLandingPage({ params }: Props) {
  const { slug } = await params;
  const segment = getSegmentLanding(slug);
  if (!segment) notFound();

  return (
    <div>
      <section className="atmosphere relative">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-soft/90 sm:text-sm">
              {site.name} · {segment.navLabel}
            </p>
            <h1 className="font-display mt-4 text-[clamp(1.85rem,4.2vw,3.15rem)] font-extrabold leading-[1.08] tracking-tight">
              {segment.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-foam/85 md:text-lg">
              {segment.blurb}
            </p>
            <p className="mt-3 text-sm text-foam/65">{segment.proof}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#segment-contact" className="btn btn-primary">
                {segment.cta}
              </a>
              <a href="#segment-walk" className="btn btn-ghost">
                Book a site walk
              </a>
              <Link href="/#site-fit" className="btn btn-ghost">
                Take site-fit quiz
              </Link>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <figure className="mascot-float w-full max-w-[300px] overflow-hidden rounded-3xl bg-white/10 p-2.5 shadow-[0_28px_64px_rgba(6,16,46,0.42)] ring-1 ring-white/20">
              <Image
                src="/brand/stockpoint-mascot.jpg"
                alt="StockPoint mascot"
                width={1024}
                height={1024}
                priority
                className="aspect-square w-full rounded-[1.25rem] object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="section-pad bg-foam">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Why hosts in this segment choose StockPoint
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {segment.bullets.map((item) => (
              <li key={item} className="surface-card p-6">
                <p className="text-base leading-relaxed text-ink-soft/80">
                  {item}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={site.docs.overview.href}
              className="btn btn-dark"
              download={site.docs.overview.filename}
            >
              Download overview
            </a>
            <a
              href={site.docs.menu.href}
              className="btn btn-outline"
              download={site.docs.menu.filename}
            >
              Download menu
            </a>
          </div>
        </div>
      </section>

      <section id="segment-walk" className="section-pad scroll-mt-24 bg-mist/55">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.85fr_1.15fr] md:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Book a 20-minute site walk
            </h2>
            <p className="mt-4 text-base text-ink-soft/80">
              We’ll confirm power, clearance, and foot traffic for{" "}
              {segment.title.toLowerCase()} placements.
            </p>
            <a
              href={whatsappHref()}
              className="btn btn-primary mt-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {site.whatsappShort}
            </a>
          </div>
          <div className="rounded-2xl border border-royal/12 bg-white/95 p-6 md:p-8">
            <SiteWalkBooking
              defaultSiteType={segment.siteTypeValue}
              defaultSegment={segment.slug}
            />
          </div>
        </div>
      </section>

      <section id="segment-contact" className="section-pad scroll-mt-24 bg-foam">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.85fr_1.15fr] md:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Request a free trial
            </h2>
            <p className="mt-4 text-base text-ink-soft/80">
              Prefills your segment so our CRM and nurture sequence start on the
              right track.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {segmentLandings.map((item) => (
                <Link
                  key={item.slug}
                  href={`/for/${item.slug}`}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                    item.slug === segment.slug
                      ? "bg-royal text-white"
                      : "border border-royal/15 text-ink-soft hover:border-royal/35"
                  }`}
                >
                  {item.navLabel}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-royal/12 bg-white/95 p-6 md:p-8">
            <ContactForm
              defaultSiteType={segment.siteTypeValue}
              defaultSegment={segment.slug}
              defaultMessage={`Interested in StockPoint for our ${segment.title.toLowerCase()} site.`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
