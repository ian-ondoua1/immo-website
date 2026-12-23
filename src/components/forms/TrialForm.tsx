"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { submitTrial } from "@/app/[locale]/essai/actions";
import { buttonClasses } from "@/components/ui/Button";
import { IconWhatsApp } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import type { TrialState } from "@/lib/form-state";
import type { ErrorCode } from "@/lib/validation";
import { whatsappUrl } from "@/lib/whatsapp";
import { Field, FieldError, FormAlert, Honeypot, describedBy, inputClass } from "./Field";

const SLOTS = ["matin", "midi", "soir"] as const;
const GOALS = ["poids", "muscle", "detente", "autre"] as const;

export function TrialForm({
  salles,
  minDate,
}: {
  salles: { slug: string; nom: string }[];
  minDate: string;
}) {
  const t = useTranslations("Forms");
  const tw = useTranslations("WhatsApp");
  const format = useFormatter();
  const locale = useLocale();
  const [state, action, pending] = useActionState<TrialState, FormData>(submitTrial, {
    status: "idle",
  });
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Après envoi : focus sur le message de succès, ou sur le premier champ en erreur.
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error") {
      const form = formRef.current;
      (
        form?.querySelector<HTMLElement>("[aria-invalid='true'], [data-invalid='true']") ??
        form?.querySelector<HTMLElement>("[role='alert']")
      )?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    const { summary } = state;
    const jour = summary.jour
      ? format.dateTime(new Date(`${summary.jour}T12:00:00`), {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
      : "";
    const message = tw("trialMessage", {
      nom: summary.nom,
      salle: summary.salle,
      jour,
      creneau: t(`slots.${summary.creneau}`),
    });
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="border-line-strong bg-ink-2 border p-8 outline-none md:p-10"
      >
        <CircleCheck aria-hidden="true" className="text-whatsapp size-12" />
        <h2 className="h3 mt-6">{t("trialSuccessTitle", { nom: summary.nom })}</h2>
        <p className="text-muted-2 mt-4 text-lg">{t("trialSuccessText")}</p>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("primary", "md", "mt-8")}
        >
          <IconWhatsApp className="size-6" />
          {t("confirmWhatsapp")}
        </a>
      </div>
    );
  }

  const values = state.status === "error" ? state.values : {};
  const codes = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const err = (field: string) => {
    const code = codes[field];
    return code ? t(`errors.${code as ErrorCode}`) : undefined;
  };
  const hasErrors =
    state.status === "error" && (!!state.formError || Object.keys(codes).length > 0);

  return (
    <form ref={formRef} action={action} noValidate className="relative space-y-7">
      {hasErrors && (
        <div tabIndex={-1} className="outline-none" role="alert">
          <FormAlert>
            {state.status === "error" && state.formError ? t(state.formError) : t("errorSummary")}
          </FormAlert>
        </div>
      )}

      <input type="hidden" name="locale" value={locale} />
      <Honeypot label={t("honeypot")} />

      <Field id="nom" label={t("name")} error={err("nom")} required requiredLabel={t("required")}>
        <input
          id="nom"
          name="nom"
          type="text"
          autoComplete="name"
          required
          defaultValue={values.nom}
          aria-invalid={!!err("nom")}
          aria-describedby={describedBy("nom", { error: err("nom") })}
          className={inputClass}
        />
      </Field>

      <Field
        id="telephone"
        label={t("phone")}
        hint={t("phoneHint")}
        error={err("telephone")}
        required
        requiredLabel={t("required")}
      >
        <input
          id="telephone"
          name="telephone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          defaultValue={values.telephone}
          aria-invalid={!!err("telephone")}
          aria-describedby={describedBy("telephone", { hint: true, error: err("telephone") })}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-7 md:grid-cols-2">
        <Field
          id="salle"
          label={t("salle")}
          error={err("salle")}
          required
          requiredLabel={t("required")}
        >
          <select
            id="salle"
            name="salle"
            required
            defaultValue={values.salle ?? (salles.length === 1 ? salles[0]?.slug : "")}
            aria-invalid={!!err("salle")}
            aria-describedby={describedBy("salle", { error: err("salle") })}
            className={inputClass}
          >
            <option value="">{t("salleChoose")}</option>
            {salles.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.nom}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="jour"
          label={t("day")}
          error={err("jour")}
          required
          requiredLabel={t("required")}
        >
          <input
            id="jour"
            name="jour"
            type="date"
            min={minDate}
            required
            defaultValue={values.jour}
            aria-invalid={!!err("jour")}
            aria-describedby={describedBy("jour", { error: err("jour") })}
            className={cn(inputClass, "[color-scheme:dark]")}
          />
        </Field>
      </div>

      <fieldset aria-describedby={describedBy("creneau", { error: err("creneau") })}>
        <legend className="mb-2 font-semibold">
          {t("slot")}
          <span className="text-brand-red-light">
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> ({t("required")})</span>
          </span>
        </legend>
        <div className="grid grid-cols-3 gap-3">
          {SLOTS.map((slot, i) => (
            <label
              key={slot}
              className="border-line-strong hover:border-muted has-[:checked]:border-brand-red has-[:checked]:bg-brand-red has-[:focus-visible]:outline-brand-red flex min-h-12 cursor-pointer items-center justify-center border px-3 text-center font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3"
            >
              <input
                type="radio"
                name="creneau"
                value={slot}
                defaultChecked={values.creneau === slot}
                data-invalid={i === 0 && !!err("creneau") ? "true" : undefined}
                className="sr-only"
              />
              {t(`slots.${slot}`)}
            </label>
          ))}
        </div>
        <FieldError id="creneau" error={err("creneau")} />
      </fieldset>

      <Field
        id="objectif"
        label={t("goal")}
        error={err("objectif")}
        required
        requiredLabel={t("required")}
      >
        <select
          id="objectif"
          name="objectif"
          required
          defaultValue={values.objectif ?? ""}
          aria-invalid={!!err("objectif")}
          aria-describedby={describedBy("objectif", { error: err("objectif") })}
          className={inputClass}
        >
          <option value="">{t("goalChoose")}</option>
          {GOALS.map((g) => (
            <option key={g} value={g}>
              {t(`goals.${g}`)}
            </option>
          ))}
        </select>
      </Field>

      <div>
        <label className="flex cursor-pointer gap-3">
          <input
            type="checkbox"
            name="consentement"
            required
            defaultChecked={values.consentement === "on"}
            aria-invalid={!!err("consentement")}
            aria-describedby={describedBy("consentement", { error: err("consentement") })}
            className="accent-brand-red mt-1 size-5 shrink-0"
          />
          <span className="text-muted-2">{t("consent")}</span>
        </label>
        <FieldError id="consentement" error={err("consentement")} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className={buttonClasses("primary", "md", "w-full disabled:opacity-60 md:w-auto")}
      >
        {pending ? t("sending") : t("submitTrial")}
      </button>
    </form>
  );
}
