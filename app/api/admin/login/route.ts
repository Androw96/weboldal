import { createAdminSessionCookie } from "../auth";

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as {
    password?: string;
  } | null;

  const sessionCookie = await createAdminSessionCookie(
    request,
    payload?.password ?? ""
  );

  if (!sessionCookie) {
    return Response.json(
      { error: "Hibás admin jelszó." },
      { status: 401 }
    );
  }

  return Response.json(
    { ok: true },
    {
      headers: {
        "Set-Cookie": sessionCookie,
        "Cache-Control": "no-store",
      },
    }
  );
}
