import { validateSignup } from "@/lib/validation";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const { ok, data, errors } = validateSignup(body);
  if (!ok) return Response.json({ ok: false, errors }, { status: 422 });

  // No database is connected yet: log the sign-up so it shows in Vercel's function logs.
  console.log("[signup]", JSON.stringify({ ...data, at: new Date().toISOString() }));

  return Response.json({ ok: true, firstName: data.firstName });
}
