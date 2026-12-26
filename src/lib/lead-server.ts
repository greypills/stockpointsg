import { formatNurturePlaybook } from "@/lib/features";
import { getSiteTypeLabel, site } from "@/lib/site";

export type LeadSource = "contact" | "quiz" | "booking";

export type LeadPayload = {
  source: LeadSource;
  name: string;
  email: string;
  organisation: string;
  siteType: string;
  location: string;
  message: string;
  phone?: string;
  bookingSlot?: string;
  quizAnswers?: Record<string, string>;
  quizFit?: string;
  segment?: string;
  website?: string;
};

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  organisation: 160,
  location: 160,
  message: 3000,
  phone: 40,
  bookingSlot: 80,
  segment: 80,
  quizFit: 160,
} as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asTrimmed(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function parseLeadBody(
  raw: unknown,
):
  | { ok: true; lead: LeadPayload; honeypot: boolean }
  | { ok: false; error: string; status: number } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request body.", status: 400 };
  }

  const body = raw as Record<string, unknown>;
  const website = asTrimmed(body.website);
  if (website.length > 0) {
    return {
      ok: true,
      honeypot: true,
      lead: {
        source: "contact",
        name: "honeypot",
        email: "honeypot@example.com",
        organisation: "honeypot",
        siteType: "other",
        location: "honeypot",
        message: "honeypot",
      },
    };
  }

  const sourceRaw = asTrimmed(body.source) || "contact";
  const source = (
    sourceRaw === "quiz" || sourceRaw === "booking" || sourceRaw === "contact"
      ? sourceRaw
      : "contact"
  ) as LeadSource;

  const name = asTrimmed(body.name);
  const email = asTrimmed(body.email);
  const organisation = asTrimmed(body.organisation);
  const siteType = asTrimmed(body.siteType);
  const location = asTrimmed(body.location);
  const message = asTrimmed(body.message);
  const phone = asTrimmed(body.phone);
  const bookingSlot = asTrimmed(body.bookingSlot);
  const quizFit = asTrimmed(body.quizFit);
  const segment = asTrimmed(body.segment);

  if (!name || !email || !organisation || !siteType || !location || !message) {
    return {
      ok: false,
      error: "Please complete all required fields.",
      status: 400,
    };
  }

  if (
    name.length > MAX_LENGTHS.name ||
    email.length > MAX_LENGTHS.email ||
    organisation.length > MAX_LENGTHS.organisation ||
    location.length > MAX_LENGTHS.location ||
    message.length > MAX_LENGTHS.message ||
    phone.length > MAX_LENGTHS.phone ||
    bookingSlot.length > MAX_LENGTHS.bookingSlot ||
    segment.length > MAX_LENGTHS.segment ||
    quizFit.length > MAX_LENGTHS.quizFit
  ) {
    return {
      ok: false,
      error: "One or more fields exceed the allowed length.",
      status: 400,
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      error: "Please enter a valid work email.",
      status: 400,
    };
  }

  if (!getSiteTypeLabel(siteType)) {
    return {
      ok: false,
      error: "Please choose a valid site type.",
      status: 400,
    };
  }

  if (source === "booking" && !bookingSlot) {
    return {
      ok: false,
      error: "Please choose a preferred visit slot.",
      status: 400,
    };
  }

  let quizAnswers: Record<string, string> | undefined;
  if (body.quizAnswers && typeof body.quizAnswers === "object") {
    quizAnswers = {};
    for (const [key, value] of Object.entries(
      body.quizAnswers as Record<string, unknown>,
    )) {
      const trimmed = asTrimmed(value);
      if (trimmed) quizAnswers[key] = trimmed.slice(0, 120);
    }
  }

  return {
    ok: true,
    honeypot: false,
    lead: {
      source,
      name,
      email,
      organisation,
      siteType,
      location,
      message,
      phone: phone || undefined,
      bookingSlot: bookingSlot || undefined,
      quizAnswers,
      quizFit: quizFit || undefined,
      segment: segment || undefined,
    },
  };
}

function sourceLabel(source: LeadSource) {
  switch (source) {
    case "quiz":
      return "Site-fit quiz";
    case "booking":
      return "Site-visit booking";
    default:
      return "Contact form";
  }
}

export async function deliverLead(
  lead: LeadPayload,
): Promise<
  | { ok: true }
  | { ok: false; code?: string; error: string; status: number }
> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return {
      ok: false,
      code: "UNCONFIGURED",
      error: `Contact delivery is not configured. Set WEB3FORMS_ACCESS_KEY for ${site.email}.`,
      status: 503,
    };
  }

  const siteTypeLabel = getSiteTypeLabel(lead.siteType) ?? lead.siteType;
  const quizLines = lead.quizAnswers
    ? Object.entries(lead.quizAnswers)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n")
    : "";

  const nurture = formatNurturePlaybook(lead.name, lead.organisation);

  const messageBlock = [
    lead.message,
    "",
    `Source: ${sourceLabel(lead.source)}`,
    lead.segment ? `Segment: ${lead.segment}` : "",
    lead.quizFit ? `Quiz fit: ${lead.quizFit}` : "",
    lead.bookingSlot ? `Preferred visit slot: ${lead.bookingSlot} (SGT)` : "",
    lead.phone ? `Phone / WhatsApp: ${lead.phone}` : "",
    quizLines ? `\nQuiz answers:\n${quizLines}` : "",
    "",
    nurture,
  ]
    .filter(Boolean)
    .join("\n");

  const subjectPrefix =
    lead.source === "booking"
      ? "[StockPoint site visit]"
      : lead.source === "quiz"
        ? "[StockPoint quiz lead]"
        : "[StockPoint free trial]";

  const web3Payload = {
    access_key: accessKey,
    subject: `${subjectPrefix} ${siteTypeLabel} — ${lead.organisation}`,
    from_name: "StockPoint website",
    name: lead.name,
    email: lead.email,
    organisation: lead.organisation,
    site_type: siteTypeLabel,
    location: lead.location,
    phone: lead.phone ?? "",
    source: sourceLabel(lead.source),
    segment: lead.segment ?? "",
    booking_slot: lead.bookingSlot ?? "",
    quiz_fit: lead.quizFit ?? "",
    message: messageBlock,
    replyto: lead.email,
    to: site.email,
  };

  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(web3Payload),
      signal: AbortSignal.timeout(10_000),
    });

    let result: { success?: boolean; message?: string } = {};
    try {
      result = (await upstream.json()) as {
        success?: boolean;
        message?: string;
      };
    } catch {
      // non-JSON upstream
    }

    if (!upstream.ok || !result.success) {
      return {
        ok: false,
        error:
          result.message ??
          `Could not deliver the message. Please email ${site.email}.`,
        status: 502,
      };
    }
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "TimeoutError";
    return {
      ok: false,
      error: isTimeout
        ? `The mail service timed out. Please email ${site.email} or WhatsApp ${site.whatsappShort}.`
        : `Could not reach the mail service. Please email ${site.email}.`,
      status: isTimeout ? 504 : 502,
    };
  }

  await syncCrm(lead);
  return { ok: true };
}

async function syncCrm(lead: LeadPayload) {
  const webhook = process.env.CRM_WEBHOOK_URL?.trim();
  if (!webhook) return;

  const row = {
    submittedAt: new Date().toISOString(),
    timezone: "Asia/Singapore",
    source: lead.source,
    name: lead.name,
    email: lead.email,
    organisation: lead.organisation,
    siteType: lead.siteType,
    location: lead.location,
    phone: lead.phone ?? "",
    segment: lead.segment ?? "",
    bookingSlot: lead.bookingSlot ?? "",
    quizFit: lead.quizFit ?? "",
    quizAnswers: lead.quizAnswers ?? {},
    message: lead.message,
    status:
      lead.source === "booking"
        ? "Walk requested"
        : lead.quizFit
          ? "Quiz qualified"
          : "New",
    nurtureDay0: "Queued — send overview + menu",
  };

  try {
    await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(8_000),
    });
  } catch {
    // Email already delivered — CRM sync is best-effort.
  }
}
