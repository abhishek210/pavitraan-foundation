"use client";

import { useEffect, useState } from "react";
import { HeartHandshake, Menu, X } from "lucide-react";
import { site } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = site.nav.filter((l) => l.href !== "#donate");

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-brand/10 bg-cream/95 backdrop-blur" : "border-transparent bg-cream"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2 font-bold text-brand" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-accent">
            <HeartHandshake className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-lg leading-tight">{site.name}</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[15px] font-medium text-ink/80 transition hover:bg-brand-light hover:text-brand"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#donate"
            className="ml-2 rounded-full bg-accent px-5 py-2 text-[15px] font-semibold text-brand-dark transition hover:bg-[#dc962c]"
          >
            Donate
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl text-brand hover:bg-brand-light md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-brand/10 bg-cream md:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-ink hover:bg-brand-light hover:text-brand"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#donate"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-accent px-4 py-3 text-center text-base font-semibold text-brand-dark"
            >
              Donate
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
