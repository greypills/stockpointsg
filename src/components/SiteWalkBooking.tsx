"use client";

import { FormEvent, useState } from "react";
import { bookingSlots } from "@/lib/features";
import { site, siteTypes, whatsappHref } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

type Props = {
  defaultSiteType?: string;
  defaultSegment?: string;
};

export function SiteWalkBooking({
  defaultSiteType = "",
  defaultSegment = "",
}: Props) {
  const [slot, setSlot] = useState<string>(bookingSlots[2].value);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const slotLabel =
      bookingSlots.find((item) => item.value === slot)?.label ?? slot;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "booking",
          name: data.get("name"),
          email: data.get("email"),
          organisation: data.get("organisation"),
          siteType: data.get("siteType"),
          location: data.get("location"),
          phone: data.get("phone"),
          bookingSlot: slotLabel,
          segment: defaultSegment || undefined,
          website: data.get("website"),
          message:
            String(data.get("message") || "").trim() ||
            `Site walk request for ${slotLabel} (Asia/Singapore). Checklist: power, clearance, foot-traffic path, photo of spot.`,
        }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        code?: string;
      };

      if (!res.ok || !payload.ok) {
        if (payload.code === "UNCONFIGURED") {
          setStatus("unconfigured");
          setMessage(
            `Booking isn’t configured yet. WhatsApp ${site.whatsappShort} to schedule.`,
          );
          return;
        }
        setStatus("error");
        setMessage(
          payload.error ??
            `Something went wrong. WhatsApp ${site.whatsappShort}.`,
        );
        return;
      }

      setStatus("success");
      setMessage(
        `Request sent for ${slotLabel}. We’ll confirm by email and add the walk checklist to your nurture track.`,
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`Network error. WhatsApp ${site.whatsappShort}.`);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-teal/30 bg-teal-soft/75 px-4 py-5 text-sm text-royal-ink">
        <p className="font-display text-lg font-bold">Walk requested</p>
        <p className="mt-2">{message}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-ink-soft/80">
          <li>We’ll reply from {site.email} to confirm the slot</li>
          <li>Bring: power point, clearance, preferred spot photo</li>
          <li>No-show → Day 3 nurture template on our side</li>
        </ul>
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-royal underline-offset-2 hover:underline"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
        >
          Book another slot
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="walk-website">Website</label>
        <input
          id="walk-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-ink">
          Preferred slot (Asia/Singapore)
        </p>
        <p className="mt-1 text-sm text-ink-soft/70">
          Tue–Thu afternoons work best for site walks.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {bookingSlots.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                slot === item.value
                  ? "bg-royal text-white"
                  : "border border-royal/20 bg-white/70 text-ink hover:border-royal/40"
              }`}
              onClick={() => setSlot(item.value)}
              aria-pressed={slot === item.value}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="walk-name">Name</label>
          <input id="walk-name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="walk-email">Work email</label>
          <input
            id="walk-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="walk-org">Organisation</label>
          <input
            id="walk-org"
            name="organisation"
            autoComplete="organization"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="walk-phone">WhatsApp / phone</label>
          <input
            id="walk-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Optional"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="walk-type">Site type</label>
          <select
            id="walk-type"
            name="siteType"
            required
            defaultValue={defaultSiteType}
          >
            <option value="" disabled>
              Select one
            </option>
            {siteTypes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="walk-location">Site / building</label>
          <input
            id="walk-location"
            name="location"
            placeholder="Building name or area"
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="walk-message">Notes for the walk</label>
        <textarea
          id="walk-message"
          name="message"
          placeholder="Access instructions, proposed spot, decision-maker joining…"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="btn btn-dark"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Request site walk"}
        </button>
        <a
          href={whatsappHref()}
          className="btn btn-outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp {site.whatsappShort}
        </a>
      </div>

      {message ? (
        <p
          role="status"
          className={`rounded-2xl px-4 py-3 text-sm ${
            status === "unconfigured"
              ? "border border-orange/30 bg-orange/12 text-ink"
              : "border border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
