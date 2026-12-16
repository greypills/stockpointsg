"use client";

import type { SiteTypeValue } from "@/lib/site";
import { SELECT_SITE_TYPE_EVENT } from "@/components/ContactForm";

type SiteTypeLinkProps = {
  siteType: SiteTypeValue;
  label?: string;
};

export function SiteTypeLink({
  siteType,
  label = "Request for this site",
}: SiteTypeLinkProps) {
  function handleClick() {
    window.dispatchEvent(
      new CustomEvent<SiteTypeValue>(SELECT_SITE_TYPE_EVENT, {
        detail: siteType,
      }),
    );
  }

  return (
    <a
      href="#contact"
      onClick={handleClick}
      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors hover:text-orange"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </a>
  );
}
