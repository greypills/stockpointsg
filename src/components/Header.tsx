"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const ids = nav.map((item) => item.href.replace(/^\/?#/, ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -65% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));

    function onScroll() {
      if (window.scrollY < 160) {
        setActiveId("");
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1f5c]/90 text-foam backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link
            href="/#top"
            className="flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/brand/stockpoint-mascot.jpg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl object-cover shadow-sm ring-1 ring-white/20"
              priority
            />
            <span className="font-display hidden text-lg font-extrabold tracking-tight min-[400px]:inline md:text-xl">
              {site.name}
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {nav.map((item) => {
              const id = item.href.replace(/^\/?#/, "");
              const isActive = activeId === id;
              const href = item.href.startsWith("#")
                ? `/${item.href}`
                : item.href;
              return (
                <Link
                  key={item.href}
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/12 text-foam"
                      : "text-foam/75 hover:bg-white/6 hover:text-foam"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/#contact" className="btn btn-primary btn-sm">
              Free trial
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                aria-hidden
                className="relative flex h-3.5 w-4 flex-col justify-between"
              >
                <span
                  className={`block h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 rounded-full bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 rounded-full bg-current transition-transform duration-200 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {open ? (
          <nav
            id="mobile-nav"
            className="border-t border-white/10 bg-[#0b1f5c] px-5 py-4 lg:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-1">
              {nav.map((item) => {
                const id = item.href.replace(/^\/?#/, "");
                const isActive = activeId === id;
                const href = item.href.startsWith("#")
                  ? `/${item.href}`
                  : item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={href}
                      aria-current={isActive ? "location" : undefined}
                      className={`block rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-white/12 text-foam"
                          : "text-foam/80 hover:bg-white/6 hover:text-foam"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
