"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  getSiteTypeLabel,
  site,
  siteTypes,
  type SiteTypeValue,
  whatsappHref,
} from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

type FieldName =
  | "name"
  | "email"
  | "organisation"
  | "siteType"
  | "location"
  | "message";

type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const SELECT_SITE_TYPE_EVENT = "stockpoint:select-site-type";

type ContactFormProps = {
  defaultSiteType?: string;
  defaultSegment?: string;
  defaultMessage?: string;
};

export function ContactForm({
  defaultSiteType = "",
  defaultSegment = "",
  defaultMessage = "",
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [selectedSiteType, setSelectedSiteType] = useState<string>(
    defaultSiteType,
  );
  const [fallbackWhatsApp, setFallbackWhatsApp] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    function handleSelectSiteType(event: Event) {
      const custom = event as CustomEvent<SiteTypeValue>;
      if (custom.detail) {
        setSelectedSiteType(custom.detail);
        setErrors((prev) => {
          if (!prev.siteType) return prev;
          const next = { ...prev };
          delete next.siteType;
          return next;
        });
      }
    }

    window.addEventListener(SELECT_SITE_TYPE_EVENT, handleSelectSiteType);
    return () =>
      window.removeEventListener(SELECT_SITE_TYPE_EVENT, handleSelectSiteType);
  }, []);

  function clearFieldError(field: FieldName) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validate(values: Record<FieldName, string>): FieldErrors {
    const next: FieldErrors = {};
    if (!values.name) next.name = "Please enter your name.";
    if (!values.email) {
      next.email = "Please enter your work email.";
    } else if (!EMAIL_REGEX.test(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.organisation) {
      next.organisation = "Please enter your organisation or venue name.";
    }
    if (!values.siteType) {
      next.siteType = "Please choose the closest site type.";
    }
    if (!values.location) {
      next.location = "Please share your area or building in Singapore.";
    }
    if (!values.message) {
      next.message = "Tell us briefly about your site or menu needs.";
    }
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const values: Record<FieldName, string> = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      organisation: String(data.get("organisation") ?? "").trim(),
      siteType: String(data.get("siteType") ?? "").trim(),
      location: String(data.get("location") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      setStatusMessage("");
      const firstInvalid = Object.keys(nextErrors)[0] as FieldName;
      const el = form.elements.namedItem(firstInvalid) as HTMLElement | null;
      el?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");
    setStatusMessage("");
    setFallbackWhatsApp(null);

    const siteLabel = getSiteTypeLabel(values.siteType) ?? values.siteType;
    const prefilledWhatsApp = whatsappHref(
      `Hi StockPoint — I’d like to request a free trial.\nName: ${values.name}\nOrganisation: ${values.organisation}\nSite type: ${siteLabel}\nLocation: ${values.location}\nDetails: ${values.message}`,
    );

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          source: "contact",
          segment: defaultSegment || undefined,
          website: String(data.get("website") ?? ""),
        }),
      });

      let payload: { ok?: boolean; error?: string; code?: string } = {};
      try {
        payload = (await res.json()) as {
          ok?: boolean;
          error?: string;
          code?: string;
        };
      } catch {
        // Non-JSON response
      }

      if (!res.ok || !payload.ok) {
        setFallbackWhatsApp(prefilledWhatsApp);
        if (payload.code === "UNCONFIGURED") {
          setStatus("unconfigured");
          setStatusMessage(
            `Form delivery isn’t configured yet. Send your details via WhatsApp (${site.whatsappShort}) or email ${site.email}.`,
          );
          return;
        }
        setStatus("error");
        setStatusMessage(
          payload.error ??
            `Something went wrong. WhatsApp ${site.whatsappShort} or email ${site.email}.`,
        );
        return;
      }

      setStatus("success");
      setStatusMessage(
        `Thanks, ${values.name} — we’ve received your request and will reply from ${site.email} shortly. Day 0 nurture: grab the overview & menu below while you wait.`,
      );
      form.reset();
      setSelectedSiteType(defaultSiteType);
    } catch {
      setFallbackWhatsApp(prefilledWhatsApp);
      setStatus("error");
      setStatusMessage(
        `Network error. Send your details via WhatsApp (${site.whatsappShort}) or email ${site.email}.`,
      );
    }
  }

  return (
    <form
      ref={formRef}
      id="contact-form"
      onSubmit={onSubmit}
      className="grid gap-4"
      noValidate
    >
      {/* Honeypot field for basic spam filtering */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={120}
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={() => clearFieldError("name")}
          />
          {errors.name ? (
            <p id="name-error" className="field-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="email">Work email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearFieldError("email")}
          />
          {errors.email ? (
            <p id="email-error" className="field-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="organisation">Organisation</label>
        <input
          id="organisation"
          name="organisation"
          autoComplete="organization"
          maxLength={160}
          placeholder="e.g. Acme Fitness / St. Andrew’s Campus"
          required
          aria-invalid={Boolean(errors.organisation)}
          aria-describedby={
            errors.organisation ? "organisation-error" : undefined
          }
          onChange={() => clearFieldError("organisation")}
        />
        {errors.organisation ? (
          <p id="organisation-error" className="field-error">
            {errors.organisation}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="siteType">Site type</label>
          <select
            id="siteType"
            name="siteType"
            required
            value={selectedSiteType}
            aria-invalid={Boolean(errors.siteType)}
            aria-describedby={errors.siteType ? "siteType-error" : undefined}
            onChange={(e) => {
              setSelectedSiteType(e.target.value);
              clearFieldError("siteType");
            }}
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
          {errors.siteType ? (
            <p id="siteType-error" className="field-error">
              {errors.siteType}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="location">Site location</label>
          <input
            id="location"
            name="location"
            maxLength={160}
            placeholder="e.g. Jurong West / CBD"
            required
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "location-error" : undefined}
            onChange={() => clearFieldError("location")}
          />
          {errors.location ? (
            <p id="location-error" className="field-error">
              {errors.location}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          maxLength={3000}
          required
          placeholder="Foot traffic, preferred placement, menu needs (e.g. nut-free)…"
          defaultValue={defaultMessage}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={() => clearFieldError("message")}
        />
        {errors.message ? (
          <p id="message-error" className="field-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="btn btn-dark"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Request a free trial"}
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

      {statusMessage ? (
        <div
          role={status === "success" ? "status" : "alert"}
          aria-live="polite"
          className={`rounded-2xl px-4 py-3.5 text-sm ${
            status === "success"
              ? "border border-teal/30 bg-teal-soft/75 text-royal-ink"
              : status === "unconfigured"
                ? "border border-orange/30 bg-orange/12 text-ink"
                : "border border-red-200 bg-red-50 text-red-900"
          }`}
        >
          <p>{statusMessage}</p>
          {status === "success" ? (
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={site.docs.overview.href}
                className="btn btn-dark btn-sm"
                download={site.docs.overview.filename}
              >
                Overview PDF
              </a>
              <a
                href={site.docs.menu.href}
                className="btn btn-outline btn-sm"
                download={site.docs.menu.filename}
              >
                Menu PDF
              </a>
            </div>
          ) : null}
          {fallbackWhatsApp ? (
            <a
              href={fallbackWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex font-semibold text-royal underline underline-offset-4 hover:text-royal-deep"
            >
              Send your filled details via WhatsApp →
            </a>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
