import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

/**
 * Image Open Graph (aperçu des liens partagés sur WhatsApp, Facebook…).
 * [À COMPLÉTER] : remplacer par une vraie photo du club quand elle sera disponible.
 */
export async function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get("locale") === "en" ? "en" : "fr";
  const tagline = (locale === "en" ? en : fr).Metadata.ogTagline;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "radial-gradient(circle at 85% 50%, rgba(225,6,0,.45), #0B0B0B 60%)",
        color: "#fff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ width: 72, height: 72, background: "#E10600" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 10, color: "#BBBBBB" }}>
            COMPLEXE
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, letterSpacing: 1 }}>
            IMMO<span style={{ color: "#FF4A3D" }}>FITNESS</span>&nbsp;CLUB
          </div>
        </div>
      </div>
      <div style={{ marginTop: 36, fontSize: 38, color: "#BBBBBB" }}>{tagline}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
