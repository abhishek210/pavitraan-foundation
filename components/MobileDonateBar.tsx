"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

/** Slim bar that slides up on phones once the visitor scrolls past the top */
export default function MobileDonateBar({ whatsappHref }: { whatsappHref: string }) {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const hiddenHere = pathname.startsWith("/donate") || pathname === "/login" || pathname.startsWith("/verify");

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 320;
      setShow(window.scrollY > 520 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (hiddenHere) return null;
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-[120%]"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-2 rounded-full border border-brand/10 bg-white/90 p-1.5 shadow-[0_18px_40px_-16px_rgb(15_42_31/0.55)] backdrop-blur-xl">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          aria-label="Message us on WhatsApp"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-light text-brand"
        >
          <WhatsAppIcon />
        </a>
        <p className="min-w-0 flex-1 truncate pl-1 text-sm font-semibold text-ink">Help someone today</p>
        <Link
          href="/donate"
          tabIndex={show ? 0 : -1}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-brand-dark"
        >
          <Heart className="h-4 w-4" aria-hidden />
          Donate
        </Link>
      </div>
    </div>
  );
}
