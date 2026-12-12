import { NextResponse } from "next/server";
import { saveMailingListRecord, parseEmail } from "../../../db/supabase";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as { email?: unknown } | null;
  const email = parseEmail(body?.email);
  if (!email) {
    return NextResponse.json({ error: "A valid email is required." }, { status: 400 });
  }

  try {
    await saveMailingListRecord("website_deletion_requests", {
      email,
      requested_at: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ error: "Unable to record the request." }, { status: 503 });
  }
}
