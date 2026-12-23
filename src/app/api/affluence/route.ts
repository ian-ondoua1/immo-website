import { NextResponse, type NextRequest } from "next/server";
import { getAffluence, getSalle } from "@/lib/api";

export const dynamic = "force-dynamic";

/**
 * GET /api/affluence?salle=ngousso
 * → { salle, personnes, capacite, niveau: "calme" | "moyen" | "plein", majA, ouvert }
 */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("salle") ?? "ngousso";

  if (!(await getSalle(slug))) {
    return NextResponse.json({ error: "Salle inconnue" }, { status: 404 });
  }

  const data = await getAffluence(slug);
  if (!data) {
    return NextResponse.json({ error: "Affluence indisponible" }, { status: 503 });
  }

  return NextResponse.json(data, {
    headers: { "Cache-Control": "public, max-age=30, s-maxage=30, stale-while-revalidate=30" },
  });
}
