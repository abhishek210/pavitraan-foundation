import type { ReactNode } from "react";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-semibold text-brand-dark shadow-sm transition hover:bg-[#dc962c] active:scale-[0.98]";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand px-6 py-3 text-base font-semibold text-brand transition hover:bg-brand hover:text-white active:scale-[0.98]";
export const btnGreen =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark active:scale-[0.98]";

export function Section({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  intro,
  light = false,
}: {
  id: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <span aria-hidden className="mx-auto mb-4 block h-1 w-12 rounded-full bg-accent" />
      <h2
        id={`${id}-title`}
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-white" : "text-brand"}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/85" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
