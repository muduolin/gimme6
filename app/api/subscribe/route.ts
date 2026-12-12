import { NextResponse } from "next/server";
import { saveMailingListRecord, parseEmail } from "../../../db/supabase";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as {
    email?: unknown;
    consent?: unknown;
    website?: unknown;
  } | null;
  if (body?.website) return NextResponse.json({ ok: true });

  const email = parseEmail(body?.email);
  if (!email || body?.consent !== true) {
    return NextResponse.json({ error: "A valid email and consent are required." }, { status: 400 });
  }

  try {
    await saveMailingListRecord("website_mailing_list", {
      email,
      consented_at: new Date().toISOString(),
      source: "website",
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to save your signup." }, { status: 503 });
  }
}
