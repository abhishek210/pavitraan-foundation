import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import Img from "./Img";
import { fmtDate, fmtDateTime, inr, initials } from "@/lib/format";
import type { Campaign, EventItem, Member, NewsItem } from "@/lib/types";

export function PageHeader({ title, intro, eyebrow }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <div className="bg-brand">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>}
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
      </div>
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function H2({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="text-2xl font-bold tracking-tight text-brand sm:text-3xl">{children}</h2>
      {action}
    </div>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="shrink-0 text-sm font-semibold text-brand underline-offset-4 hover:underline">
      {children} →
    </Link>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-brand/20 bg-white/60 p-6 text-center text-muted">{children}</p>;
}

export function Avatar({ name, photo, size = "h-24 w-24 text-2xl" }: { name: string; photo?: string | null; size?: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-full bg-brand ring-4 ring-accent/40 ${size}`}>
      {photo ? (
        <Img src={photo} alt={`Photo of ${name}`} className="h-full w-full object-cover" />
      ) : (
        <span role="img" aria-label={`${name} (no photo)`} className="grid h-full w-full place-items-center font-bold text-accent">
          {initials(name)}
        </span>
      )}
    </div>
  );
}

export function MemberCard({ m }: { m: Member }) {
  return (
    <li className="flex flex-col items-center rounded-3xl bg-white p-6 text-center ring-1 ring-brand/10">
      <Avatar name={m.name} photo={m.photo_url} />
      <h3 className="mt-4 text-lg font-bold text-brand">{m.name}</h3>
      <p className="mt-0.5 text-sm font-semibold text-[#9a6412]">{m.designation}</p>
      {m.city && <p className="mt-1 text-sm text-muted">{m.city}</p>}
    </li>
  );
}

export function Progress({ raised, goal }: { raised: number; goal: number | null }) {
  if (!goal) return <p className="text-sm font-semibold text-brand">{inr(raised)} raised</p>;
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  return (
    <div>
      <div className="h-2 overflow-hidden rounded-full bg-brand-light" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Funds raised">
        <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted">
        <span className="font-semibold text-brand">{inr(raised)}</span> of {inr(goal)} · {pct}%
      </p>
    </div>
  );
}

export function CampaignCard({ c }: { c: Campaign }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-brand/10">
      {c.image_url ? (
        <Img src={c.image_url} alt="" className="aspect-[16/10] w-full object-cover" />
      ) : (
        <div className="aspect-[16/10] w-full bg-gradient-to-br from-brand to-brand-dark" />
      )}
      <div className="flex flex-1 flex-col p-6">
        {c.location && <p className="text-xs font-semibold uppercase tracking-wider text-[#9a6412]">{c.location}</p>}
        <h3 className="mt-1 text-xl font-bold text-brand">{c.title}</h3>
        {c.summary && <p className="mt-2 flex-1 leading-relaxed text-muted">{c.summary}</p>}
        <div className="mt-4">
          <Progress raised={c.raised ?? 0} goal={c.goal ? Number(c.goal) : null} />
        </div>
        <div className="mt-5 flex gap-2">
          <Link href={`/donate/${c.slug}`} className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-brand-dark hover:bg-[#dc962c]">
            Donate
          </Link>
          <Link href={`/donate/${c.slug}`} className="rounded-full border border-brand/20 px-5 py-2 text-sm font-semibold text-brand hover:bg-brand-light">
            Read more
          </Link>
        </div>
      </div>
    </li>
  );
}

export function EventRow({ e }: { e: EventItem }) {
  return (
    <li>
      <Link href={`/events/${e.id}`} className="block rounded-2xl bg-white p-4 ring-1 ring-brand/10 transition hover:ring-brand/30">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#9a6412]">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          {fmtDateTime(e.starts_at)}
          {e.status !== "upcoming" && <span className="ml-1 rounded-full bg-cream px-2 py-0.5 text-muted">{e.status}</span>}
        </p>
        <p className="mt-1 font-bold text-brand">{e.title}</p>
        {e.location && (
          <p className="mt-0.5 flex items-center gap-1 text-sm text-muted">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {e.location}
          </p>
        )}
      </Link>
    </li>
  );
}

export function NewsCard({ n }: { n: NewsItem }) {
  return (
    <li className="overflow-hidden rounded-3xl bg-white ring-1 ring-brand/10">
      <Link href={`/news/${n.id}`} className="group flex h-full flex-col sm:flex-row">
        {n.image_url && <Img src={n.image_url} alt="" className="aspect-[16/10] w-full object-cover sm:aspect-auto sm:w-48" />}
        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#9a6412]">
            {n.category} · {fmtDate(n.published_at)}
          </p>
          <h3 className="mt-1 text-lg font-bold text-brand group-hover:underline">{n.title}</h3>
          {n.excerpt && <p className="mt-1.5 line-clamp-3 text-muted">{n.excerpt}</p>}
        </div>
      </Link>
    </li>
  );
}
