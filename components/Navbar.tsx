"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeartHandshake, LogIn, Menu, X } from "lucide-react";
import { site } from "@/data/site";

export default function Navbar({ orgName, signedInHref }: { orgName: string; signedInHref: string | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const account = signedInHref
    ? { href: signedInHref, label: "My workspace" }
    : { href: "/login", label: "Login" };

  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-cream/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-bold text-brand">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-accent">
            <HeartHandshake className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-lg leading-tight">{orgName}</span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {site.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-[14.5px] font-medium transition hover:bg-brand-light hover:text-brand ${
                isActive(l.href) ? "bg-brand-light text-brand" : "text-ink/80"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href={account.href} className="rounded-full px-3 py-2 text-[14.5px] font-semibold text-brand hover:bg-brand-light">
            {account.label}
          </Link>
          <Link href="/donate" className="rounded-full bg-accent px-5 py-2 text-[14.5px] font-semibold text-brand-dark transition hover:bg-[#dc962c]">
            Donate
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/donate" className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-brand-dark">
            Donate
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl text-brand hover:bg-brand-light"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-brand/10 bg-cream lg:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
          <li>
            <Link href="/" className="block rounded-xl px-4 py-3 font-medium text-ink hover:bg-brand-light">Home</Link>
          </li>
          {site.nav.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`block rounded-xl px-4 py-3 font-medium hover:bg-brand-light hover:text-brand ${isActive(l.href) ? "bg-brand-light text-brand" : "text-ink"}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link href={account.href} className="flex items-center justify-center gap-2 rounded-full border-2 border-brand px-4 py-3 font-semibold text-brand">
              <LogIn className="h-4 w-4" aria-hidden />
              {account.label}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
