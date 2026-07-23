import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email(),
  grade: z.string().max(50).optional(),
  interests: z.array(z.string()).min(1),
  message: z.string().max(2000).optional(),
});

// NOTE: accepts and validates submissions; wire to a real notification
// channel (email/CRM) before relying on this for real recruitment.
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
