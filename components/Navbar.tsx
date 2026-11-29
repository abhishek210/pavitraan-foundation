"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, LogIn, Menu, X } from "lucide-react";
import { site } from "@/data/site";

function Logo({ orgName, light }: { orgName: string; light: boolean }) {
  const [first, ...rest] = orgName.split(" ");
  return (
    <Link href="/" className={`flex min-w-0 items-center gap-2.5 transition-colors duration-300 ${light ? "text-white" : "text-brand"}`} aria-label={`${orgName} — home`}>
      <Image
        src="/logo.png"
        alt=""
        width={48}
        height={48}
        priority
        className="h-11 w-11 shrink-0 rounded-full shadow-[0_6px_16px_-8px_rgb(31_77_58/0.6)] lg:h-12 lg:w-12"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="truncate text-[17px] font-extrabold tracking-tight">{first}</span>
        {rest.length > 0 && (
          <span className={`mt-1 text-[10px] font-bold uppercase tracking-[0.22em] ${light ? "text-accent" : "text-accent-dark"}`}>{rest.join(" ")}</span>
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

  // Home page: see-through header over the hero video until the visitor scrolls
  const clear = pathname === "/" && !scrolled && !open;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const account = signedInHref ? { href: signedInHref, label: "My workspace" } : { href: "/login", label: "Login" };

  return (
    <>
    <header
      className={`sticky top-0 z-50 transition-[background,box-shadow,border-color] duration-300 ${
        clear
          ? "border-b border-white/10 bg-transparent"
          : scrolled || open
            ? "border-b border-brand/10 bg-cream/95 shadow-[0_8px_24px_-18px_rgb(31_77_58/0.35)] backdrop-blur-xl"
            : "border-b border-transparent bg-cream"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8 lg:h-[4.5rem]">
        <Logo orgName={orgName} light={clear} />

        <div className="hidden items-center gap-0.5 lg:flex">
          {site.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-3 py-2 text-[14.5px] font-medium transition-colors ${
                clear ? "text-white/85 hover:text-white" : isActive(l.href) ? "text-brand" : "text-ink/70 hover:text-brand"
              }`}
            >
              {l.label}
              {isActive(l.href) && <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={account.href}
            className={`rounded-full px-3.5 py-2 text-[14.5px] font-semibold transition-colors ${clear ? "text-white hover:bg-white/15" : "text-brand hover:bg-brand-light"}`}
          >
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
            className={`grid h-10 w-10 place-items-center rounded-full transition ${clear ? "text-white hover:bg-white/15" : "text-brand hover:bg-brand-light"}`}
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
