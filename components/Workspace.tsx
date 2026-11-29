"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ExternalLink, LogOut, Menu, X } from "lucide-react";

export type NavItem = { href: string; label: string; badge?: number };

export function Workspace({
  title, nav, userName, roleLabel, children,
}: { title: string; nav: NavItem[]; userName: string; roleLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => (href === nav[0]?.href ? pathname === href : pathname.startsWith(href));

  const links = (
    <ul className="space-y-0.5">
      {nav.map((n) => (
        <li key={n.href}>
          <Link
            href={n.href}
            aria-current={active(n.href) ? "page" : undefined}
            className={`flex items-center justify-between rounded-xl px-3 py-2 text-[14.5px] font-medium transition ${
              active(n.href) ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            {n.label}
            {!!n.badge && <span className="rounded-full bg-accent px-2 text-xs font-bold text-brand-dark">{n.badge}</span>}
          </Link>
        </li>
      ))}
      <li className="pt-3">
        <Link href="/" className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm text-white/60 hover:text-white">
          <ExternalLink className="h-4 w-4" aria-hidden /> View website
        </Link>
      </li>
    </ul>
  );

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="hidden bg-brand px-4 py-6 lg:block">
        <p className="px-3 text-lg font-bold text-white">Pavitraan</p>
        <p className="mb-6 px-3 text-xs font-semibold uppercase tracking-wider text-accent">{title}</p>
        <nav aria-label={title}>{links}</nav>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-brand/10 bg-cream/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-xl text-brand hover:bg-brand-light lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
            <span className="font-bold text-brand lg:hidden">{title}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-right sm:block">
              <span className="block font-semibold text-ink">{userName}</span>
              <span className="block text-xs text-muted">{roleLabel}</span>
            </span>
            <form action="/auth/signout" method="post">
              <button className="flex items-center gap-1.5 rounded-full border border-brand/20 px-3 py-1.5 font-semibold text-brand hover:bg-brand-light">
                <LogOut className="h-4 w-4" aria-hidden /> Sign out
              </button>
            </form>
          </div>
        </header>
        {open && (
          <nav aria-label={title} className="bg-brand px-4 py-4 lg:hidden">{links}</nav>
        )}
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}

export function PageTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold text-brand sm:text-3xl">{children}</h1>
      {action}
    </div>
  );
}

export function Card({ children, className = "", title }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <section className={`rounded-2xl bg-white p-5 ring-1 ring-brand/10 sm:p-6 ${className}`}>
      {title && <h2 className="mb-4 text-lg font-bold text-brand">{title}</h2>}
      {children}
    </section>
  );
}
