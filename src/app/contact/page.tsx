import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact StockPoint in Singapore — Branson Lee, stockpointsg@gmail.com, WhatsApp +65 9796 1116. Free trial and partnership enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="atmosphere">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-20 md:px-8 md:pb-16 md:pt-28">
          <p className="rise text-sm font-semibold uppercase tracking-[0.2em] text-ice/80">
            Contact
          </p>
          <h1 className="rise rise-delay-1 font-display mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Tell us who you are
          </h1>
          <p className="rise rise-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-foam/80">
            Host sites, partners, and suppliers — one form. We reply from{" "}
            {site.email}.
          </p>
        </div>
      </section>

      <section className="bg-foam">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1fr_0.85fr] md:px-8 md:py-20">
          <div className="rounded-[1.75rem] border border-lagoon/10 bg-white/70 p-6 shadow-[0_20px_60px_rgba(7,21,18,0.06)] md:p-8">
            <Suspense fallback={<p className="text-sm text-ink-soft">Loading form…</p>}>
              <ContactForm />
            </Suspense>
          </div>

          <aside className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Direct lines
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft md:text-base">
                <li>
                  <span className="font-semibold text-ink">
                    {site.contactName}
                  </span>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-lagoon underline underline-offset-2"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    className="text-lagoon underline underline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp {site.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Company
              </h2>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft/80">
                <li>{site.legalName}</li>
                <li>UEN {site.uen}</li>
                <li>{site.address}</li>
                <li>{site.launchNote}</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
