import { validateContact } from "@/lib/validation";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const { ok, data, errors } = validateContact(body);
  if (!ok) return Response.json({ ok: false, errors }, { status: 422 });

  // No inbox is connected yet: log the message so it shows in Vercel's function logs.
  console.log("[contact]", JSON.stringify({ ...data, at: new Date().toISOString() }));

  return Response.json({ ok: true, name: data.name });
}
