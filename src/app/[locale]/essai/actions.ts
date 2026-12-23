"use server";

import { getSalle } from "@/lib/api";
import { formValues, type TrialState } from "@/lib/form-state";
import { sendMail } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { firstErrors, trialSchema } from "@/lib/validation";

const FIELDS = ["nom", "telephone", "salle", "jour", "creneau", "objectif", "consentement"];

const CRENEAUX = { matin: "Matin", midi: "Midi", soir: "Soir" } as const;
const OBJECTIFS = {
  poids: "Perdre du poids",
  muscle: "Prendre du muscle",
  detente: "Se détendre et prendre soin de soi",
  autre: "Autre",
} as const;

export async function submitTrial(_prev: TrialState, formData: FormData): Promise<TrialState> {
  const values = formValues(formData, FIELDS);

  // Champ piège rempli = robot : on fait semblant que tout s'est bien passé.
  if (formData.get("website")) {
    return {
      status: "success",
      summary: { nom: values.nom ?? "", salle: "", jour: "", creneau: "matin" },
    };
  }

  if (!rateLimit(`essai:${await clientIp()}`, 5, 10 * 60_000)) {
    return { status: "error", formError: "rateLimited", values };
  }

  const parsed = trialSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "error", fieldErrors: firstErrors(parsed.error), values };
  }

  const data = parsed.data;
  const salle = await getSalle(data.salle);
  if (!salle) {
    return { status: "error", fieldErrors: { salle: "salleRequired" }, values };
  }

  try {
    await sendMail({
      subject: `Séance d'essai : ${data.nom} (${salle.nom}, ${data.jour})`,
      text: [
        "Nouvelle demande de séance d'essai depuis le site.",
        "",
        `Nom : ${data.nom}`,
        `Téléphone : ${data.telephone}`,
        `Salle : ${salle.nom}`,
        `Jour souhaité : ${data.jour}`,
        `Créneau : ${CRENEAUX[data.creneau]}`,
        `Objectif : ${OBJECTIFS[data.objectif]}`,
        `Langue du site : ${formData.get("locale") === "en" ? "anglais" : "français"}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error(error);
    return { status: "error", formError: "sendFailed", values };
  }

  return {
    status: "success",
    summary: { nom: data.nom, salle: salle.nom, jour: data.jour, creneau: data.creneau },
  };
}
