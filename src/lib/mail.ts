/**
 * Envoi des e-mails des formulaires via l'API Resend (simple fetch, aucune dépendance).
 * Variables : RESEND_API_KEY, CONTACT_EMAIL (destinataire), MAIL_FROM (expéditeur vérifié).
 *
 * Sans configuration : en développement, le message est affiché dans la console ;
 * en production, l'envoi échoue volontairement pour ne pas perdre de demandes en silence
 * (le visiteur est alors invité à écrire sur WhatsApp).
 */
export async function sendMail({
  subject,
  text,
}: {
  subject: string;
  text: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("[mail] RESEND_API_KEY ou CONTACT_EMAIL manquant : e-mail non envoyé.");
    }
    console.info(`[mail] (dev, non envoyé)\nSujet : ${subject}\n${text}`);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Complexe Immofitness Club <onboarding@resend.dev>",
      to: [to],
      subject,
      text,
    }),
  });

  if (!res.ok) {
    throw new Error(`[mail] Resend a répondu ${res.status} : ${await res.text()}`);
  }
}
