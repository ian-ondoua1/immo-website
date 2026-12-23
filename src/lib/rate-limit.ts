import { headers } from "next/headers";

/**
 * Limite de débit en mémoire (fenêtre glissante). Suffisant pour un seul serveur (VPS / Docker).
 * Sur plusieurs instances ou en serverless, utiliser un stockage partagé (Redis…).
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);

  // Nettoyage occasionnel pour ne pas faire grossir la mémoire.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return true;
}

/** IP du visiteur (derrière Nginx : penser à transmettre X-Forwarded-For / X-Real-IP). */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "inconnue";
}
