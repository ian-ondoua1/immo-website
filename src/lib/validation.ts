import { z } from "zod";
import { localNow } from "./time";

/**
 * Les messages d'erreur sont des clés de traduction (Forms.errors.<clé>),
 * traduites côté client dans la langue de la page.
 */

/** Numéro camerounais : 9 chiffres commençant par 6 (mobile) ou 2 (fixe), avec ou sans +237 / 00237. */
export const CAMEROON_PHONE = /^(?:(?:\+|00)?237)?[26]\d{8}$/;

const nom = z.string().trim().min(2, "nameRequired").max(80, "nameTooLong");

const telephone = z
  .string()
  .trim()
  .min(1, "phoneRequired")
  .transform((v) => v.replace(/[\s.\-()]/g, ""))
  .pipe(z.string().regex(CAMEROON_PHONE, "phoneInvalid"));

export const trialSchema = z.object({
  nom,
  telephone,
  salle: z.string().min(1, "salleRequired"),
  jour: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "dateInvalid")
    .refine((d) => d >= localNow().dateKey, "datePast"),
  creneau: z.enum(["matin", "midi", "soir"], { error: "slotRequired" }),
  objectif: z.enum(["poids", "muscle", "detente", "autre"], { error: "goalRequired" }),
  consentement: z.literal("on", { error: "consentRequired" }),
});

export const contactSchema = z.object({
  nom,
  telephone,
  message: z.string().trim().min(10, "messageRequired").max(1000, "messageTooLong"),
});

export type TrialInput = z.infer<typeof trialSchema>;

export type ErrorCode =
  | "nameRequired"
  | "nameTooLong"
  | "phoneRequired"
  | "phoneInvalid"
  | "salleRequired"
  | "dateInvalid"
  | "datePast"
  | "slotRequired"
  | "goalRequired"
  | "consentRequired"
  | "messageRequired"
  | "messageTooLong";
export type FieldErrors = Partial<Record<string, string>>;

/** Première erreur de chaque champ. */
export function firstErrors(error: z.ZodError): FieldErrors {
  const { fieldErrors } = z.flattenError(error);
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([field, messages]) => [
      field,
      (messages as string[] | undefined)?.[0],
    ]),
  );
}
