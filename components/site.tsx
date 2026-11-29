import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import Img from "./Img";
import { fmtDate, fmtDateTime, inr, initials } from "@/lib/format";
import type { Campaign, EventItem, Member, NewsItem } from "@/lib/types";

export function PageHeader({ title, intro, eyebrow }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <div className="relative overflow-hidden bg-brand glow-dark">
      <svg aria-hidden className="absolute -right-24 -top-24 h-72 w-72 text-white/[0.06] sm:h-96 sm:w-96" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="100" r="42" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-5 py-11 sm:px-8 sm:py-16 lg:py-20">
        {eyebrow && <p className="eyebrow mb-3 !text-accent">{eyebrow}</p>}
        <h1 className="rise max-w-3xl text-[2.1rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">{title}</h1>
        {intro && <p className="rise mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg" style={{ animationDelay: "80ms" }}>{intro}</p>}
      </div>
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Consistent vertical rhythm: tighter on phones */
export function Section({ children, className = "", tone, labelledBy }: { children: ReactNode; className?: string; tone?: "white" | "sand"; labelledBy?: string }) {
  const bg = tone === "white" ? "bg-white" : tone === "sand" ? "bg-sand" : "";
  return (
    <section aria-labelledby={labelledBy} className={`py-14 sm:py-20 lg:py-24 ${bg} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function H2({ children, action, eyebrow, id }: { children: ReactNode; action?: ReactNode; eyebrow?: string; id?: string }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4 sm:mb-10">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 id={id} className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-brand sm:text-4xl">{children}</h2>
      </div>
      {action}
    </div>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group mb-1 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand">
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-3xl border border-dashed border-brand/20 bg-white/60 p-6 text-center text-muted">{children}</p>;
}

export function Avatar({ name, photo, size = "h-24 w-24 text-2xl" }: { name: string; photo?: string | null; size?: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-brand to-brand-dark ring-4 ring-accent/30 ${size}`}>
      {photo ? (
        <Img src={photo} alt={`Photo of ${name}`} className="h-full w-full object-cover" />
      ) : (
        <span role="img" aria-label={`${name} (no photo)`} className="grid h-full w-full place-items-center font-bold tracking-wide text-accent">
          {initials(name)}
        </span>
      )}
    </div>
  );
}

/** Team card: compact row on phones, centred card from small screens up */
export function MemberCard({ m }: { m: Member }) {
  return (
    <li className="card lift flex items-center gap-4 p-4 sm:flex-col sm:gap-0 sm:p-6 sm:text-center">
      <Avatar name={m.name} photo={m.photo_url} size="h-16 w-16 text-lg sm:h-24 sm:w-24 sm:text-2xl" />
      <div className="min-w-0 sm:mt-4 sm:flex sm:flex-col sm:items-center">
        <h3 className="truncate text-lg font-bold leading-snug text-brand sm:whitespace-normal">{m.name}</h3>
        <p className="mt-1 inline-block rounded-full bg-accent-light px-3 py-0.5 text-[13px] font-semibold text-brand-dark">{m.designation}</p>
        {m.city && <p className="mt-1 text-sm text-muted sm:mt-2">{m.city}</p>}
      </div>
    </li>
  );
}

export function Progress({ raised, goal }: { raised: number; goal: number | null }) {
  if (!goal) return <p className="text-sm font-semibold text-brand">{inr(raised)} raised</p>;
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  return (
    <div>
      <div className="h-2 overflow-hidden rounded-full bg-brand-light" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Funds raised">
        <div className="h-full rounded-full bg-gradient-to-r from-accent to-[#f0b95c]" style={{ width: `${Math.max(pct, 2)}%` }} />
      </div>
      <p className="mt-2 flex justify-between text-sm text-muted">
        <span><span className="font-bold text-brand">{inr(raised)}</span> raised</span>
        <span>{pct}% of {inr(goal)}</span>
      </p>
    </div>
  );
}

export function CampaignCard({ c, swipe = false }: { c: Campaign; swipe?: boolean }) {
  return (
    <li className={`card lift flex flex-col overflow-hidden ${swipe ? "w-[85%] min-[480px]:w-[60%] md:w-auto" : ""}`}>
      <Link href={`/donate/${c.slug}`} className="group relative block overflow-hidden" tabIndex={-1} aria-hidden>
        {c.image_url ? (
          <Img src={c.image_url} alt="" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="aspect-[16/10] w-full bg-gradient-to-br from-brand to-brand-deep glow-dark" />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {c.location && <p className="eyebrow">{c.location}</p>}
        <h3 className="mt-1.5 text-xl font-bold leading-snug text-brand">
          <Link href={`/donate/${c.slug}`} className="hover:underline">{c.title}</Link>
        </h3>
        {c.summary && <p className="mt-2 line-clamp-3 flex-1 leading-relaxed text-muted">{c.summary}</p>}
        <div className="mt-5">
          <Progress raised={c.raised ?? 0} goal={c.goal ? Number(c.goal) : null} />
        </div>
        <Link
          href={`/donate/${c.slug}`}
          className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-brand-dark transition hover:bg-[#dc962c]"
        >
          Donate to this
        </Link>
      </div>
    </li>
  );
}

export function EventRow({ e }: { e: EventItem }) {
  const d = new Date(e.starts_at);
  const day = d.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" });
  const mon = d.toLocaleDateString("en-IN", { month: "short", timeZone: "Asia/Kolkata" });
  return (
    <li>
      <Link href={`/events/${e.id}`} className="card lift flex items-center gap-4 p-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-center leading-none text-white">
          <span>
            <span className="block text-lg font-extrabold">{day}</span>
            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-accent">{mon}</span>
          </span>
        </span>
        <span className="min-w-0">
          <span className="block truncate font-bold text-brand">{e.title}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted">
            <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" aria-hidden />{fmtDateTime(e.starts_at).split(",").slice(-1)[0]?.trim()}</span>
            {e.location && <span className="inline-flex min-w-0 items-center gap-1"><MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden /><span className="truncate">{e.location}</span></span>}
            {e.status !== "upcoming" && <span className="rounded-full bg-sand px-2 py-0.5 text-xs font-semibold capitalize">{e.status}</span>}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function NewsCard({ n }: { n: NewsItem }) {
  return (
    <li className="card lift overflow-hidden">
      <Link href={`/news/${n.id}`} className="group flex h-full flex-col sm:flex-row">
        {n.image_url && <Img src={n.image_url} alt="" className="aspect-[16/9] w-full object-cover sm:aspect-auto sm:w-52" />}
        <div className="p-5">
          <p className="eyebrow">{n.category} · {fmtDate(n.published_at)}</p>
          <h3 className="mt-1.5 text-lg font-bold leading-snug text-brand group-hover:underline">{n.title}</h3>
          {n.excerpt && <p className="mt-1.5 line-clamp-3 text-muted">{n.excerpt}</p>}
        </div>
      </Link>
    </li>
  );
}
