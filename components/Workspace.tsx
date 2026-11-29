"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  BookOpen, CalendarDays, ExternalLink, FileText, HandCoins, HeartHandshake, Image as ImageIcon, Inbox, LayoutDashboard,
  LogOut, Megaphone, Menu, Newspaper, Settings, UserCheck, UserCog, Users, X, type LucideIcon,
} from "lucide-react";
import { initials } from "@/lib/format";

/** Icon keys are strings so the server layout can pass nav items to this client component */
const ICONS: Record<string, LucideIcon> = {
  "/admin": LayoutDashboard,
  "/admin/donations": HandCoins,
  "/admin/members": Users,
  "/admin/applications": UserCheck,
  "/admin/campaigns": Megaphone,
  "/admin/events": CalendarDays,
  "/admin/news": Newspaper,
  "/admin/gallery": ImageIcon,
  "/admin/content": BookOpen,
  "/admin/documents": FileText,
  "/admin/messages": Inbox,
  "/admin/accounts": UserCog,
  "/admin/settings": Settings,
  "/member": LayoutDashboard,
  "/member/donations": HandCoins,
  "/member/profile": UserCog,
};

export type NavItem = { href: string; label: string; badge?: number };

export function Workspace({
  title, nav, userName, roleLabel, children,
}: { title: string; nav: NavItem[]; userName: string; roleLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = (href: string) => (href === nav[0]?.href ? pathname === href : pathname.startsWith(href));
  const current = nav.find((n) => active(n.href))?.label ?? title;
  const totalBadges = nav.reduce((s, n) => s + (n.badge ?? 0), 0);

  const brand = (
    <div className="flex items-center gap-2.5 px-3">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-accent">
        <HeartHandshake className="h-5 w-5" aria-hidden />
      </span>
      <span className="leading-none">
        <span className="block text-[15px] font-extrabold text-white">Pavitraan</span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-accent">{title}</span>
      </span>
    </div>
  );

  const links = (
    <ul className="space-y-0.5">
      {nav.map((n) => {
        const Icon = ICONS[n.href] ?? LayoutDashboard;
        const on = active(n.href);
        return (
          <li key={n.href}>
            <Link
              href={n.href}
              aria-current={on ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition ${
                on ? "bg-white text-brand shadow-sm" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`h-[18px] w-[18px] shrink-0 ${on ? "text-accent-dark" : ""}`} aria-hidden />
              <span className="flex-1">{n.label}</span>
              {!!n.badge && <span className="rounded-full bg-accent px-2 text-xs font-bold text-brand-dark">{n.badge}</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const footerLinks = (
    <div className="space-y-1 border-t border-white/10 pt-4">
      <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white">
        <ExternalLink className="h-[18px] w-[18px]" aria-hidden /> View website
      </Link>
      <form action="/auth/signout" method="post">
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white">
          <LogOut className="h-[18px] w-[18px]" aria-hidden /> Sign out
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[256px_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen flex-col gap-6 overflow-y-auto bg-brand px-3 py-6 glow-dark lg:flex">
        {brand}
        <nav aria-label={title} className="flex-1">{links}</nav>
        {footerLinks}
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          className={`absolute inset-0 bg-brand-deep/50 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute inset-y-0 left-0 flex w-[82%] max-w-[300px] flex-col gap-6 overflow-y-auto bg-brand px-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5 shadow-2xl glow-dark transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            {brand}
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full text-white/80 hover:bg-white/10">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <nav aria-label={title} className="flex-1">{links}</nav>
          {footerLinks}
        </aside>
      </div>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-brand/10 bg-cream/90 px-3 backdrop-blur-xl sm:h-16 sm:px-6">
          <div className="flex min-w-0 items-center gap-1">
            <button
              type="button"
              className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full text-brand hover:bg-brand-light lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden />
              {totalBadges > 0 && <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-cream" aria-label={`${totalBadges} items need attention`} />}
            </button>
            <span className="truncate font-bold text-brand lg:hidden">{current}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-right sm:block">
              <span className="block text-sm font-semibold text-ink">{userName}</span>
              <span className="block text-xs text-muted">{roleLabel}</span>
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-xs font-bold text-accent" title={`${userName} · ${roleLabel}`}>
              {initials(userName) || "?"}
            </span>
            <form action="/auth/signout" method="post" className="hidden lg:block">
              <button className="flex items-center gap-1.5 rounded-full border border-brand/20 px-3 py-1.5 text-sm font-semibold text-brand hover:bg-brand-light">
                <LogOut className="h-4 w-4" aria-hidden /> Sign out
              </button>
            </form>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}

export function PageTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
      <h1 className="sr-only text-2xl font-extrabold tracking-tight text-brand sm:not-sr-only sm:text-3xl">{children}</h1>
      {action}
    </div>
  );
}

export function Card({ children, className = "", title }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <section className={`card p-5 sm:p-6 ${className}`}>
      {title && <h2 className="mb-4 text-lg font-bold text-brand">{title}</h2>}
      {children}
    </section>
  );
}
