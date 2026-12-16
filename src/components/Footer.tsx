import Image from "next/image";
import { nav, site, whatsappHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-royal-ink text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.3fr_0.9fr_1fr] md:px-8">
        <div className="flex items-start gap-3.5">
          <Image
            src="/brand/stockpoint-mascot.jpg"
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-1 ring-white/15"
          />
          <div>
            <p className="font-display text-xl font-extrabold tracking-tight">
              {site.legalName}
            </p>
            <p className="mt-1.5 text-sm text-foam/65">{site.tagline}</p>
            <p className="mt-1 text-xs text-foam/50">UEN {site.uen}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            Explore
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-foam/75">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-foam"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            Direct contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-foam/80">
            <li>
              <a
                href={whatsappHref()}
                className="underline-offset-4 transition-colors hover:text-foam hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="underline-offset-4 transition-colors hover:text-foam hover:underline"
              >
                {site.email}
              </a>
            </li>
            <li className="pt-1 text-xs text-foam/50">
              <a
                href={site.docs.overview.href}
                download={site.docs.overview.filename}
                className="underline-offset-4 transition-colors hover:text-foam/80 hover:underline"
              >
                One-page overview (PDF)
              </a>
              {" · "}
              <a
                href={site.docs.menu.href}
                download={site.docs.menu.filename}
                className="underline-offset-4 transition-colors hover:text-foam/80 hover:underline"
              >
                Sample menu (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-foam/45 md:px-8">
        © {new Date().getFullYear()} {site.legalName} · Singapore
      </div>
    </footer>
  );
}
