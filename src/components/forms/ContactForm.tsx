"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { submitContact } from "@/app/[locale]/contact/actions";
import { buttonClasses } from "@/components/ui/Button";
import type { ContactState } from "@/lib/form-state";
import type { ErrorCode } from "@/lib/validation";
import { Field, FormAlert, Honeypot, describedBy, inputClass } from "./Field";

export function ContactForm() {
  const t = useTranslations("Forms");
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, {
    status: "idle",
  });
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error") {
      const form = formRef.current;
      (
        form?.querySelector<HTMLElement>("[aria-invalid='true']") ??
        form?.querySelector<HTMLElement>("[role='alert']")
      )?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="border-line-strong bg-ink-2 border p-8 outline-none"
      >
        <CircleCheck aria-hidden="true" className="text-whatsapp size-10" />
        <h3 className="h3 mt-5">{t("contactSuccessTitle")}</h3>
        <p className="text-muted-2 mt-3">{t("contactSuccessText")}</p>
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
    <form ref={formRef} action={action} noValidate className="relative space-y-6">
      {hasErrors && (
        <div tabIndex={-1} className="outline-none" role="alert">
          <FormAlert>
            {state.status === "error" && state.formError ? t(state.formError) : t("errorSummary")}
          </FormAlert>
        </div>
      )}
      <Honeypot label={t("honeypot")} />

      <Field id="c-nom" label={t("name")} error={err("nom")} required requiredLabel={t("required")}>
        <input
          id="c-nom"
          name="nom"
          type="text"
          autoComplete="name"
          required
          defaultValue={values.nom}
          aria-invalid={!!err("nom")}
          aria-describedby={describedBy("c-nom", { error: err("nom") })}
          className={inputClass}
        />
      </Field>

      <Field
        id="c-telephone"
        label={t("phone")}
        hint={t("phoneHint")}
        error={err("telephone")}
        required
        requiredLabel={t("required")}
      >
        <input
          id="c-telephone"
          name="telephone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          defaultValue={values.telephone}
          aria-invalid={!!err("telephone")}
          aria-describedby={describedBy("c-telephone", { hint: true, error: err("telephone") })}
          className={inputClass}
        />
      </Field>

      <Field
        id="c-message"
        label={t("message")}
        error={err("message")}
        required
        requiredLabel={t("required")}
      >
        <textarea
          id="c-message"
          name="message"
          rows={5}
          required
          maxLength={1000}
          defaultValue={values.message}
          aria-invalid={!!err("message")}
          aria-describedby={describedBy("c-message", { error: err("message") })}
          className={inputClass}
        />
      </Field>

      <button
        type="submit"
        disabled={pending}
        className={buttonClasses("primary", "md", "w-full disabled:opacity-60 md:w-auto")}
      >
        {pending ? t("sending") : t("submitContact")}
      </button>
    </form>
  );
}
