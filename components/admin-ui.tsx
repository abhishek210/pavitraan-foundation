import Link from "next/link";
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

/**
 * Responsive table: a normal table from tablet width up; on phones each row becomes a card
 * with labelled fields. Column labels are passed to each <Td> automatically.
 * Columns with an empty heading ("") are treated as action columns.
 */
export function Table({ head, children, empty }: { head: string[]; children: ReactNode; empty?: boolean }) {
  const rows = Children.map(children, (row) => {
    if (!isValidElement(row)) return row;
    const r = row as ReactElement<{ children?: ReactNode; className?: string }>;
    const cells = Children.map(r.props.children, (cell, i) =>
      isValidElement(cell) ? cloneElement(cell as ReactElement<TdProps>, { label: head[i] ?? "", index: i }) : cell,
    );
    return cloneElement(r, { className: `block p-4 md:table-row md:p-0 ${r.props.className ?? ""}` }, cells);
  });
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgb(31_77_58/0.05),0_12px_32px_-20px_rgb(31_77_58/0.3)] ring-1 ring-brand/10 md:overflow-x-auto">
      <table className="block w-full text-left text-sm md:table md:min-w-[640px]">
        <thead className="hidden border-b border-brand/10 bg-cream/60 text-xs uppercase tracking-wide text-muted md:table-header-group">
          <tr>{head.map((h, i) => <th key={h + i} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="block divide-y divide-brand/10 md:table-row-group md:divide-brand/5">{rows}</tbody>
      </table>
      {empty && <p className="p-6 text-center text-muted">Nothing here yet.</p>}
    </div>
  );
}

type TdProps = { children?: ReactNode; className?: string; label?: string; index?: number };

export function Td({ children, className = "", label = "", index = 0 }: TdProps) {
  // Phone layout: first column is the card title, empty-label columns are the action row
  if (index === 0) {
    return <td className={`block pb-2 text-base md:table-cell md:px-4 md:py-3 md:align-top md:text-sm ${className}`}>{children}</td>;
  }
  if (!label) {
    return <td className={`mt-2 block border-t border-brand/10 pt-3 md:mt-0 md:table-cell md:border-0 md:px-4 md:py-3 md:align-top ${className}`}>{children}</td>;
  }
  return (
    <td className={`flex items-start justify-between gap-4 py-1 md:table-cell md:px-4 md:py-3 md:align-top ${className}`}>
      <span className="shrink-0 pt-0.5 text-xs font-semibold uppercase tracking-wide text-muted md:hidden">{label}</span>
      <span className="min-w-0 text-right md:text-left">{children}</span>
    </td>
  );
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
