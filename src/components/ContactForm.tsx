"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const segments = [
  { value: "location-host", label: "Location host / customer site" },
  { value: "partner-concept", label: "Vending / concept partner" },
  { value: "machine-supplier", label: "Machine supplier" },
  { value: "product-supplier", label: "Product supplier" },
  { value: "gym-protein", label: "Gym / protein-drink concept" },
  { value: "other", label: "Other" },
] as const;

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSegment = useMemo(() => {
    const value = searchParams.get("segment") ?? "";
    return segments.some((item) => item.value === value) ? value : "";
  }, [searchParams]);

  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          organisation: data.get("organisation"),
          segment: data.get("segment"),
          message: data.get("message"),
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
            "The contact form is ready, but the delivery key is not set yet. Email stockpointsg@gmail.com or WhatsApp +65 9796 1116 directly.",
          );
          return;
        }
        setStatus("error");
        setMessage(
          payload.error ??
            "Something went wrong. Please email stockpointsg@gmail.com or try WhatsApp.",
        );
        return;
      }

      setStatus("success");
      setMessage(
        "Thanks — we received your note and will reply from stockpointsg@gmail.com.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "Network error. Please email stockpointsg@gmail.com or WhatsApp +65 9796 1116.",
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+65 …"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="organisation">Organisation</label>
          <input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="segment">Segment / role</label>
        <select
          id="segment"
          name="segment"
          required
          defaultValue={initialSegment}
          key={initialSegment || "empty"}
        >
          <option value="" disabled>
            Select one
          </option>
          {segments.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="Tell us about your site, partnership idea, or product range."
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="btn btn-dark"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-ink-soft/70">
          Submissions go to stockpointsg@gmail.com.
        </p>
      </div>

      {message ? (
        <p
          role="status"
          className={`rounded-2xl px-4 py-3 text-sm ${
            status === "success"
              ? "bg-lagoon/10 text-lagoon-deep"
              : status === "unconfigured"
                ? "bg-citrus/25 text-ink"
                : "bg-red-50 text-red-900"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
