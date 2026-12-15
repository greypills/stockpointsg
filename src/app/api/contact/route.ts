import { NextResponse } from "next/server";
import { site } from "@/lib/site";

type ContactBody = {
  name?: string;
  email?: string;
  organisation?: string;
  siteType?: string;
  location?: string;
  message?: string;
};

function asTrimmed(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = asTrimmed(body.name);
  const email = asTrimmed(body.email);
  const organisation = asTrimmed(body.organisation);
  const siteType = asTrimmed(body.siteType);
  const location = asTrimmed(body.location);
  const message = asTrimmed(body.message);

  if (!name || !email || !organisation || !siteType || !location || !message) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid work email." },
      { status: 400 },
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "UNCONFIGURED",
        error: `Contact delivery is not configured. Set WEB3FORMS_ACCESS_KEY for ${site.email}.`,
      },
      { status: 503 },
    );
  }

  const payload = {
    access_key: accessKey,
    subject: `[StockPoint free trial] ${siteType} — ${organisation}`,
    from_name: "StockPoint website",
    name,
    email,
    organisation,
    site_type: siteType,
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
    });

    const result = (await upstream.json()) as {
      success?: boolean;
      message?: string;
    };

    if (!upstream.ok || !result.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            result.message ??
            `Could not deliver the message. Please email ${site.email}.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Could not reach the mail service. Please email ${site.email}.`,
      },
      { status: 502 },
    );
  }
}
