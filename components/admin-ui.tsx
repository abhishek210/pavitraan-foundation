import Link from "next/link";
import type { ReactNode } from "react";

export function Table({ head, children, empty }: { head: string[]; children: ReactNode; empty?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-brand/10">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-brand/10 bg-cream/60 text-xs uppercase tracking-wide text-muted">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-brand/5">{children}</tbody>
      </table>
      {empty && <p className="p-6 text-center text-muted">Nothing here yet.</p>}
    </div>
  );
}

export function Td({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return <td className={`px-4 py-3 align-top ${className}`}>{children}</td>;
}

export function Pill({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "gold" | "red" | "grey" }) {
  const c = { green: "bg-brand-light text-brand", gold: "bg-accent-light text-brand-dark", red: "bg-red-50 text-red-800", grey: "bg-cream text-muted" }[tone];
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${c}`}>{children}</span>;
}

export function EditLink({ href }: { href: string }) {
  return <Link href={href} className="rounded-full border border-brand/20 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand-light">Edit</Link>;
}

export function PdfLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="rounded-full bg-brand-light px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand hover:text-white">
      {children}
    </a>
  );
}

export function Stat({ value, label, tone }: { value: ReactNode; label: string; tone?: "gold" }) {
  return (
    <div className={`rounded-2xl p-5 ring-1 ring-brand/10 ${tone === "gold" ? "bg-accent-light" : "bg-white"}`}>
      <p className="text-2xl font-extrabold text-brand">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}

export function ReadOnlyNote() {
  return <p className="mb-4 rounded-xl bg-accent-light px-4 py-3 text-sm text-brand-dark">You can view this list. Only an admin can make changes here.</p>;
}
