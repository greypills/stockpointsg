import { NextResponse } from "next/server";
import { deliverLead, parseLeadBody } from "@/lib/lead-server";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export async function POST(request: Request) {
  let raw: unknown;

  try {
    raw = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request body." }, 400);
  }

  const parsed = parseLeadBody(raw);
  if (!parsed.ok) {
    return jsonResponse({ ok: false, error: parsed.error }, parsed.status);
  }

  // Silently accept honeypot submissions so automated bots don't retry
  if (parsed.honeypot) {
    return jsonResponse({ ok: true });
  }

  const result = await deliverLead(parsed.lead);
  if (!result.ok) {
    return jsonResponse(
      {
        ok: false,
        code: result.code,
        error: result.error,
      },
      result.status,
    );
  }

  return jsonResponse({
    ok: true,
    nurture: { day0: true, downloads: true },
  });
}
