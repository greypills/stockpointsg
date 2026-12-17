"use client";

import { useEffect, useState } from "react";
import { SiteFitQuiz } from "@/components/SiteFitQuiz";
import { SiteWalkBooking } from "@/components/SiteWalkBooking";

type Tab = "quiz" | "booking";

export function HostTools() {
  const [tab, setTab] = useState<Tab>("quiz");

  useEffect(() => {
    function syncFromHash() {
      if (window.location.hash === "#book-walk") {
        setTab("booking");
      } else if (window.location.hash === "#site-fit") {
        setTab("quiz");
      }
    }
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  function selectTab(next: Tab) {
    setTab(next);
    const hash = next === "booking" ? "#book-walk" : "#site-fit";
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  }

  return (
    <div>
      <div
        className="inline-flex flex-wrap gap-2 rounded-full border border-royal/15 bg-white/60 p-1"
        role="tablist"
        aria-label="Host tools"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "quiz"}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            tab === "quiz"
              ? "bg-royal text-white"
              : "text-ink-soft hover:text-ink"
          }`}
          onClick={() => selectTab("quiz")}
        >
          1 · Site-fit quiz
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "booking"}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            tab === "booking"
              ? "bg-royal text-white"
              : "text-ink-soft hover:text-ink"
          }`}
          onClick={() => selectTab("booking")}
        >
          2 · Book a site walk
        </button>
      </div>

      <div
        className="mt-8 rounded-[1.75rem] border border-royal/10 bg-white/80 p-6 shadow-[0_20px_50px_rgba(11,22,51,0.06)] md:p-8"
        role="tabpanel"
      >
        {tab === "quiz" ? <SiteFitQuiz /> : <SiteWalkBooking />}
      </div>
    </div>
  );
}
