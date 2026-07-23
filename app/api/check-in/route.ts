import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  mood: z.string().min(1),
  stressors: z.string().max(2000).optional(),
  support: z.string().min(1),
  followUp: z.enum(["yes", "no"]),
  contactName: z.string().max(200).optional(),
  contactInfo: z.string().max(200).optional(),
});

// NOTE: This route validates and accepts submissions but does not yet persist
// or forward them anywhere. Before relying on this for real student
// check-ins, wire it to a private data store and/or a monitored notification
// channel (e.g. an email service) for the wellness team.
export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
