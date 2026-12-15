import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-lagoon/10 bg-ink text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-2xl font-extrabold tracking-tight">
            {site.name}
          </p>
          <p className="mt-2 text-sm text-ice/80">{site.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-foam/70">
            Collaborative snack and chilled-drinks vending for Singapore hosts —
            curated range, cashless checkout, and a free trial when the fit is
            right.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ice/70">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="opacity-80 hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ice/70">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-foam/80">
            <li>{site.contactName}</li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="underline-offset-2 hover:underline"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="underline-offset-2 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li className="pt-2 text-foam/55">{site.legalName}</li>
            <li className="text-foam/55">UEN {site.uen}</li>
            <li className="text-foam/55">{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-foam/45 md:px-8">
        © {new Date().getFullYear()} {site.legalName}. Singapore.
      </div>
    </footer>
  );
}
