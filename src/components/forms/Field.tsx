import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const inputClass =
  "block min-h-12 w-full border border-line-strong bg-ink px-4 py-3 text-[17px] text-white placeholder:text-muted transition-colors hover:border-muted focus:border-white aria-[invalid=true]:border-brand-red-light";

/** aria-describedby d'un champ selon la présence d'une aide et d'une erreur. */
export function describedBy(id: string, { hint, error }: { hint?: unknown; error?: unknown }) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="text-brand-red-light mt-2 text-[15px] font-semibold">
      {error}
    </p>
  );
}

export function Field({
  id,
  label,
  hint,
  error,
  required,
  requiredLabel,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
        {required && (
          <span className="text-brand-red-light">
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> ({requiredLabel})</span>
          </span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-muted mb-2 text-[15px]">
          {hint}
        </p>
      )}
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

export function FormAlert({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className={cn("border-brand-red bg-ink-2 border-l-4 p-4 font-semibold")}>
      {children}
    </div>
  );
}

/** Champ piège anti-spam : invisible pour les humains, rempli par les robots. */
export function Honeypot({ label }: { label: string }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label htmlFor="website">{label}</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
