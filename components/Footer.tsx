import { HeartHandshake } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/data/site";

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

export default function Footer() {
  const { footer } = site;
  const year = new Date().getFullYear();
  const socials = (Object.keys(socialIcons) as (keyof typeof socialIcons)[]).filter((k) => footer.social[k]);

  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#" className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-accent">
                <HeartHandshake className="h-5 w-5" aria-hidden />
              </span>
              {site.name}
            </a>
            <p className="mt-3 text-white/70">{footer.tagline}</p>
            <p className="mt-1 text-sm text-white/70">{footer.registration}</p>
            <p className="mt-1 text-sm text-white/70">
              {site.city}, {site.state}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {site.nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 && (
            <ul className="flex gap-3" aria-label="Social media">
              {socials.map((k) => (
                <li key={k}>
                  <a
                    href={footer.social[k]}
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

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60">
          © {year} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
