"use client";

import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { FormState } from "@/lib/forms";

type Action = (state: FormState, fd: FormData) => Promise<FormState>;

export const inputCls =
  "mt-1.5 w-full rounded-xl border border-brand/20 bg-white px-3.5 py-3 text-base text-ink sm:py-2.5 sm:text-[15px] placeholder:text-muted/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 disabled:bg-cream";

export function Status({ state }: { state: FormState }) {
  if (!state?.message && !state?.error) return null;
  const good = state.ok;
  return (
    <p
      role={good ? "status" : "alert"}
      className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
        good ? "bg-brand-light text-brand" : "bg-red-50 text-red-800"
      }`}
    >
      {good ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
      {good ? state.message : state.error}
    </p>
  );
}

export function Submit({ children, className = "", variant = "green" }: { children: ReactNode; className?: string; variant?: "green" | "accent" | "danger" | "ghost" }) {
  const { pending } = useFormStatus();
  const styles = {
    green: "bg-brand text-white hover:bg-brand-dark",
    accent: "bg-accent text-brand-dark hover:bg-[#dc962c]",
    danger: "bg-red-700 text-white hover:bg-red-800",
    ghost: "border border-brand/25 text-brand hover:bg-brand-light",
  }[variant];
  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-60 ${styles} ${className}`}
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

/** A form wired to a server action, showing success/error and optionally resetting on success */
export function ActionForm({
  action,
  children,
  className = "",
  resetOnSuccess = false,
  onSuccess,
}: {
  action: Action;
  children: ReactNode;
  className?: string;
  resetOnSuccess?: boolean;
  onSuccess?: () => void;
}) {
  const [state, formAction] = useActionState(action, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) {
      if (resetOnSuccess) ref.current?.reset();
      onSuccess?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state?.at]);
  return (
    <form ref={ref} action={formAction} className={className}>
      {children}
      <div className="mt-3 empty:hidden">
        <Status state={state} />
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  hint?: string;
  className?: string;
};

export function Input({
  label, name, hint, className = "", ...rest
}: FieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <input name={name} className={inputCls} {...rest} />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Textarea({
  label, name, hint, className = "", rows = 4, ...rest
}: FieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <textarea name={name} rows={rows} className={inputCls} {...rest} />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Select({
  label, name, hint, className = "", options, ...rest
}: FieldProps & { options: { value: string; label: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <select name={name} className={inputCls} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Checkbox({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="flex items-start gap-2.5 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-0.5 h-4.5 w-4.5 accent-[#1f4d3a]" />
      <span>
        <span className="font-medium text-ink">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
    </label>
  );
}

/** Upload a file, or paste a link. Server reads `${name}_file` first, then `${name}`. */
export function FileOrUrl({
  label, name, defaultValue, accept = "image/*", hint, className = "",
}: { label: string; name: string; defaultValue?: string | null; accept?: string; hint?: string; className?: string }) {
  return (
    <fieldset className={`rounded-xl border border-brand/15 p-3 ${className}`}>
      <legend className="px-1 text-sm font-semibold text-ink">{label}</legend>
      <input
        type="file"
        name={`${name}_file`}
        accept={accept}
        aria-label={`${label}: upload file`}
        className="block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-brand-light file:px-4 file:py-2 file:font-semibold file:text-brand"
      />
      <input
        name={name}
        defaultValue={defaultValue ?? ""}
        placeholder="…or paste a link (https://…)"
        aria-label={`${label}: link`}
        className={inputCls}
      />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </fieldset>
  );
}

/** One-button form (e.g. "Mark refunded"); `confirm` adds a built-in second click */
export function ActionButton({
  action, fields, children, confirm, variant = "ghost",
}: {
  action: Action;
  fields: Record<string, string>;
  children: ReactNode;
  confirm?: string;
  variant?: "green" | "accent" | "danger" | "ghost";
}) {
  const [state, formAction] = useActionState(action, undefined);
  const [armed, setArmed] = useState(false);
  return (
    <form action={formAction} className="inline-flex flex-col items-start gap-1">
      {Object.entries(fields).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {confirm && !armed ? (
        <button
          type="button"
          onClick={() => setArmed(true)}
          className="rounded-full border border-brand/20 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-cream"
        >
          {children}
        </button>
      ) : (
        <span className="inline-flex items-center gap-2">
          {confirm && <span className="text-xs text-muted">{confirm}</span>}
          <Submit variant={confirm ? "danger" : variant} className="!px-3 !py-1.5 !text-xs">
            {confirm ? "Yes" : children}
          </Submit>
          {confirm && (
            <button type="button" onClick={() => setArmed(false)} className="text-xs text-muted underline">
              Cancel
            </button>
          )}
        </span>
      )}
      {state?.error && <span className="text-xs text-red-700">{state.error}</span>}
    </form>
  );
}

/** Hidden honeypot field for public forms */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
