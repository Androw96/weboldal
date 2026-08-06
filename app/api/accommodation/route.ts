import { getDb } from "@/db";
import { accommodationRequests } from "@/db/schema";

const validAnswers = new Set(["igen", "nem"]);
const noStoreHeaders = { "Cache-Control": "no-store" };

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
    const payload = (await request.json().catch(() => null)) as {
      name?: string;
      email?: string;
      accommodationNeeded?: string;
      guests?: number;
      notes?: string;
    } | null;

    if (!payload) {
      return Response.json(
        { error: "Érvénytelen kérés." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    const name = payload.name?.trim() ?? "";
    const email = payload.email?.trim() ?? "";
    const accommodationNeeded = payload.accommodationNeeded ?? "";
    const guests =
      accommodationNeeded === "igen" ? Number(payload.guests ?? 1) : 0;
    const notes = payload.notes?.trim() || null;

    if (name.length < 2) {
      return Response.json(
        { error: "Kérlek, add meg a neved." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (name.length > 120 || email.length > 254 || (notes?.length ?? 0) > 2000) {
      return Response.json(
        { error: "A megadott szöveg túl hosszú." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (email && !email.includes("@")) {
      return Response.json(
        { error: "Kérlek, adj meg egy érvényes email címet." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (!validAnswers.has(accommodationNeeded)) {
      return Response.json(
        { error: "Kérlek, válassz szállásigény-választ." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (
      accommodationNeeded === "igen" &&
      (!Number.isFinite(guests) || guests < 1 || guests > 8)
    ) {
      return Response.json(
        { error: "A létszám 1 és 8 között lehet." },
        { status: 400, headers: noStoreHeaders }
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

    return Response.json(
      {
        ok: true,
        message: "Köszönjük, megkaptuk a visszajelzést.",
      },
      { headers: noStoreHeaders }
    );
  } catch (error) {
    const hostname = new URL(request.url).hostname;
    const isLocalPreview = hostname === "localhost" || hostname === "127.0.0.1";

    if (isLocalPreview && isPreviewStorageError(error)) {
      return Response.json(
        {
          ok: true,
          stored: false,
          message:
            "A válasz elkészült. Az éles oldal adatbázisra kapcsolása után automatikusan mentjük majd.",
        },
        { status: 202, headers: noStoreHeaders }
      );
    }

    return Response.json(
      { error: "Most nem sikerült menteni a választ. Kérlek, próbáld újra." },
      {
        status: isPreviewStorageError(error) ? 503 : 500,
        headers: noStoreHeaders,
      }
    );
  }
}
