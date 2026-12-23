import type { FieldErrors } from "./validation";

export type FormError = "rateLimited" | "sendFailed";

export type TrialState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors?: FieldErrors;
      formError?: FormError;
      values: Record<string, string>;
    }
  | {
      status: "success";
      summary: { nom: string; salle: string; jour: string; creneau: "matin" | "midi" | "soir" };
    };

export type ContactState =
  | { status: "idle" }
  | {
      status: "error";
      fieldErrors?: FieldErrors;
      formError?: FormError;
      values: Record<string, string>;
    }
  | { status: "success" };

/** Valeurs texte d'un FormData (pour réafficher le formulaire après une erreur). */
export function formValues(formData: FormData, fields: string[]): Record<string, string> {
  return Object.fromEntries(
    fields.map((f) => {
      const v = formData.get(f);
      return [f, typeof v === "string" ? v : ""];
    }),
  );
}
