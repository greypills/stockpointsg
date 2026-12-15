import Image from "next/image";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-royal-ink text-foam">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="flex items-start gap-3">
          <Image
            src="/brand/stockpoint-mascot.jpg"
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 rounded-2xl object-cover ring-1 ring-white/15"
          />
          <div>
            <p className="font-display text-xl font-extrabold tracking-tight">
              {site.legalName}
            </p>
            <p className="mt-2 text-sm text-foam/60">UEN {site.uen}</p>
            <p className="mt-1 text-sm text-foam/55">{site.tagline}</p>
          </div>
        </div>
        <ul className="space-y-2 text-sm text-foam/80">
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
          <li>
            <a
              href={`mailto:${site.email}`}
              className="underline-offset-2 hover:underline"
            >
              {site.email}
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-foam/40 md:px-8">
        © {new Date().getFullYear()} {site.legalName}. Singapore.
      </div>
    </footer>
  );
}
