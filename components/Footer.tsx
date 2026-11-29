import Link from "next/link";
import Img from "./Img";
import { HeartHandshake } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import type { Settings } from "@/lib/types";

/* lucide-react no longer ships brand logos, so these are simple line icons in the same style */
const svg = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
    {children}
  </svg>
);

const socialIcons = {
  facebook: { label: "Facebook", icon: svg(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />) },
  instagram: {
    label: "Instagram",
    icon: svg(
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>,
    ),
  },
  youtube: {
    label: "YouTube",
    icon: svg(
      <>
        <path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>,
    ),
  },
  x: { label: "X (Twitter)", icon: svg(<path d="M4 4h4.5L20 20h-4.5zM4 20l6.5-6.5M20 4l-6.5 6.5" />) },
} as const;

const support = [
  { label: "Donate", href: "/donate" },
  { label: "Volunteer / Join us", href: "/apply" },
  { label: "Documents", href: "/documents" },
  { label: "Verify a member", href: "/verify" },
];

export default function Footer({ st }: { st: Settings }) {
  const year = new Date().getFullYear();
  const socials = (Object.keys(socialIcons) as (keyof typeof socialIcons)[]).filter((k) => st[k]);

  return (
    <footer className="relative overflow-hidden bg-brand-deep text-white/80 glow-dark">
      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 pb-10 pt-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-accent">
              <HeartHandshake className="h-5 w-5" aria-hidden />
            </span>
            {st.org_name}
          </Link>
          <p className="mt-3 text-white/70">{st.tagline}</p>
          {st.urn_80g && <p className="mt-2 text-sm text-white/70">Registered NGO · Unique Registration No. {st.urn_80g}</p>}
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-3" aria-label="Social media">
              {socials.map((k) => (
                <li key={k}>
                  <a
                    href={st[k]}
                    aria-label={socialIcons[k].label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-brand-dark"
                  >
                    {socialIcons[k].icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer: visit">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">Visit</p>
          <ul className="space-y-2 text-sm">
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: support">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">Support</p>
          <ul className="space-y-2 text-sm">
            {support.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">Office</p>
          <address className="space-y-1.5 text-sm not-italic">
            <p>{st.address}</p>
            <p><a href={`tel:${st.phone.replace(/[^\d+]/g, "")}`} className="hover:text-accent">{st.phone}</a></p>
            <p><a href={`mailto:${st.email}`} className="break-all hover:text-accent">{st.email}</a></p>
          </address>
          {st.upi_qr_url && (
            <Link href="/donate" className="mt-4 inline-flex items-center gap-3 rounded-xl bg-white/5 p-2 pr-4 hover:bg-white/10">
              <span className="rounded-lg bg-white p-1">
                <Img src={st.upi_qr_url} alt="" className="h-14 w-14" />
              </span>
              <span className="text-sm">
                <span className="block font-semibold text-white">Scan to donate</span>
                <span className="text-white/60">Any UPI app</span>
              </span>
            </Link>
          )}
        </div>
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t border-white/10 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 text-sm text-white/60 sm:px-8 max-lg:pb-24">
        <span>© {year} {st.org_name}. All rights reserved.</span>
        <Link href="/login" className="hover:text-accent">Member login</Link>
      </div>
    </footer>
  );
}
