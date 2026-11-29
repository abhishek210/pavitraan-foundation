"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, HeartHandshake, LogIn, Menu, X } from "lucide-react";
import { site } from "@/data/site";

function Logo({ orgName }: { orgName: string }) {
  const [first, ...rest] = orgName.split(" ");
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 text-brand" aria-label={`${orgName} — home`}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-brand text-accent shadow-[inset_0_1px_0_rgb(255_255_255/0.15),0_6px_16px_-8px_rgb(31_77_58/0.6)]">
        <HeartHandshake className="h-5 w-5" aria-hidden />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="truncate text-[17px] font-extrabold tracking-tight">{first}</span>
        {rest.length > 0 && (
          <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-accent-dark">{rest.join(" ")}</span>
        )}
      </span>
    </Link>
  );
}

export default function Navbar({ orgName, signedInHref }: { orgName: string; signedInHref: string | null }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const account = signedInHref ? { href: signedInHref, label: "My workspace" } : { href: "/login", label: "Login" };

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-brand/10 bg-cream/85 shadow-[0_8px_24px_-18px_rgb(31_77_58/0.35)] backdrop-blur-xl"
          : "border-b border-transparent bg-cream"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8 lg:h-[4.5rem]">
        <Logo orgName={orgName} />

        <div className="hidden items-center gap-0.5 lg:flex">
          {site.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-3 py-2 text-[14.5px] font-medium transition-colors hover:text-brand ${
                isActive(l.href) ? "text-brand" : "text-ink/70"
              }`}
            >
              {l.label}
              {isActive(l.href) && <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href={account.href} className="rounded-full px-3.5 py-2 text-[14.5px] font-semibold text-brand hover:bg-brand-light">
            {account.label}
          </Link>
          <Link
            href="/donate"
            className="rounded-full bg-accent px-5 py-2.5 text-[14.5px] font-bold text-brand-dark shadow-[0_8px_20px_-10px_rgb(232_163_61/0.9)] transition hover:-translate-y-px hover:bg-[#dc962c]"
          >
            Donate
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <Link href="/donate" className="rounded-full bg-accent px-4 py-2 text-sm font-bold text-brand-dark shadow-[0_6px_16px_-8px_rgb(232_163_61/0.9)]">
            Donate
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-brand transition hover:bg-brand-light"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </nav>
    </header>

      {/* Full-screen mobile menu — outside <header> so the header's backdrop blur can't trap it */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-cream glow lg:hidden"
      >
        <div className="mx-auto flex min-h-full max-w-6xl flex-col px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-4">
          <ul className="divide-y divide-brand/10">
            {[{ label: "Home", href: "/" }, ...site.nav].map((l, i) => {
              const active = l.href === "/" ? pathname === "/" : isActive(l.href);
              return (
                <li key={l.href} className="rise" style={{ animationDelay: `${i * 35}ms` }}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-[1.4rem] font-bold tracking-tight ${active ? "text-brand" : "text-ink"}`}
                  >
                    <span className="flex items-center gap-3">
                      {active && <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />}
                      {l.label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <Link href="/donate" className="rounded-full bg-accent px-4 py-3.5 text-center text-base font-bold text-brand-dark">
              Donate now
            </Link>
            <Link href={account.href} className="flex items-center justify-center gap-2 rounded-full border-2 border-brand/80 px-4 py-3 font-semibold text-brand">
              <LogIn className="h-4 w-4" aria-hidden />
              {account.label}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
