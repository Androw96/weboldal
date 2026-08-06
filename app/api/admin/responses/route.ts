import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { accommodationRequests } from "@/db/schema";
import { isAdminAuthenticated } from "../auth";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated(request))) {
    return Response.json(
      { error: "Bejelentkezés szükséges." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const db = getDb();
    const responses = await db
      .select()
      .from(accommodationRequests)
      .orderBy(desc(accommodationRequests.createdAt));

    return Response.json(
      { responses },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return Response.json(
      {
        error:
          "Most nem sikerült betölteni a válaszokat. Ellenőrizni kell az éles adatbázis-kapcsolatot.",
      },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
