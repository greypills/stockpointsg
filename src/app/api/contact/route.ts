import { NextResponse } from "next/server";
import { getSiteTypeLabel, site } from "@/lib/site";

type ContactBody = {
  name?: unknown;
  email?: unknown;
  organisation?: unknown;
  siteType?: unknown;
  location?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field — should remain empty
};

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  organisation: 160,
  location: 160,
  message: 3000,
} as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

function asTrimmed(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request body." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse({ ok: false, error: "Invalid request body." }, 400);
  }

  // Silently accept honeypot submissions so automated bots don't retry
  if (asTrimmed(body.website).length > 0) {
    return jsonResponse({ ok: true });
  }

  const name = asTrimmed(body.name);
  const email = asTrimmed(body.email);
  const organisation = asTrimmed(body.organisation);
  const siteType = asTrimmed(body.siteType);
  const location = asTrimmed(body.location);
  const message = asTrimmed(body.message);

  if (!name || !email || !organisation || !siteType || !location || !message) {
    return jsonResponse(
      { ok: false, error: "Please complete all required fields." },
      400,
    );
  }

  if (
    name.length > MAX_LENGTHS.name ||
    email.length > MAX_LENGTHS.email ||
    organisation.length > MAX_LENGTHS.organisation ||
    location.length > MAX_LENGTHS.location ||
    message.length > MAX_LENGTHS.message
  ) {
    return jsonResponse(
      { ok: false, error: "One or more fields exceed the allowed length." },
      400,
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return jsonResponse(
      { ok: false, error: "Please enter a valid work email." },
      400,
    );
  }

  const siteTypeLabel = getSiteTypeLabel(siteType);
  if (!siteTypeLabel) {
    return jsonResponse(
      { ok: false, error: "Please choose a valid site type." },
      400,
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return jsonResponse(
      {
        ok: false,
        code: "UNCONFIGURED",
        error: `Contact delivery is not configured. Set WEB3FORMS_ACCESS_KEY for ${site.email}.`,
      },
      503,
    );
  }

  const payload = {
    access_key: accessKey,
    subject: `[StockPoint free trial] ${siteTypeLabel} — ${organisation}`,
    from_name: "StockPoint website",
    name,
    email,
    organisation,
    site_type: siteTypeLabel,
    location,
    message,
    replyto: email,
    to: site.email,
  };

  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });

    let result: { success?: boolean; message?: string } = {};
    try {
      result = (await upstream.json()) as {
        success?: boolean;
        message?: string;
      };
    } catch {
      // Upstream returned a non-JSON error body
    }

    if (!upstream.ok || !result.success) {
      return jsonResponse(
        {
          ok: false,
          error:
            result.message ??
            `Could not deliver the message. Please email ${site.email}.`,
        },
        502,
      );
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "TimeoutError";
    return jsonResponse(
      {
        ok: false,
        error: isTimeout
          ? `The mail service timed out. Please email ${site.email} or WhatsApp ${site.whatsappShort}.`
          : `Could not reach the mail service. Please email ${site.email}.`,
      },
      isTimeout ? 504 : 502,
    );
  }
}
