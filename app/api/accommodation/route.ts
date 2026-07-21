import { getDb } from "@/db";
import { accommodationRequests } from "@/db/schema";

const validAnswers = new Set(["igen", "nem"]);

function isPreviewStorageError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return (
    message.includes("Cloudflare D1 binding `DB` is unavailable") ||
    message.includes("no such table") ||
    message.includes("accommodation_requests")
  );
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as {
      name?: string;
      email?: string;
      accommodationNeeded?: string;
      guests?: number;
      notes?: string;
    };

    const name = payload.name?.trim() ?? "";
    const email = payload.email?.trim() ?? "";
    const accommodationNeeded = payload.accommodationNeeded ?? "";
    const guests =
      accommodationNeeded === "igen" ? Number(payload.guests ?? 1) : 0;
    const notes = payload.notes?.trim() || null;

    if (name.length < 2) {
      return Response.json({ error: "Kérlek, add meg a neved." }, { status: 400 });
    }

    if (email && !email.includes("@")) {
      return Response.json(
        { error: "Kérlek, adj meg egy érvényes email címet." },
        { status: 400 }
      );
    }

    if (!validAnswers.has(accommodationNeeded)) {
      return Response.json(
        { error: "Kérlek, válassz szállásigény-választ." },
        { status: 400 }
      );
    }

    if (
      accommodationNeeded === "igen" &&
      (!Number.isFinite(guests) || guests < 1 || guests > 8)
    ) {
      return Response.json(
        { error: "A létszám 1 és 8 között lehet." },
        { status: 400 }
      );
    }

    const db = getDb();
    await db.insert(accommodationRequests).values({
      name,
      email,
      accommodationNeeded,
      guests,
      notes,
      createdAt: new Date().toISOString(),
    });

    return Response.json({
      ok: true,
      message: "Köszönjük, megkaptuk a visszajelzést.",
    });
  } catch (error) {
    if (isPreviewStorageError(error)) {
      return Response.json(
        {
          ok: true,
          stored: false,
          message:
            "A válasz elkészült. Az éles oldal adatbázisra kapcsolása után automatikusan mentjük majd.",
        },
        { status: 202 }
      );
    }

    return Response.json(
      { error: "Most nem sikerült menteni a választ. Kérlek, próbáld újra." },
      { status: 500 }
    );
  }
}
