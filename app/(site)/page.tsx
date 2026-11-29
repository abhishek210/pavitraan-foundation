import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HandHeart, Heart, Newspaper, Quote, Users } from "lucide-react";
import Hero from "@/components/Hero";
import OrgSchema from "@/components/OrgSchema";
import WorkCards from "@/components/Work";
import { CampaignCard, Container, EventRow, H2, MemberCard, MoreLink, NewsCard, Section } from "@/components/site";
import { site } from "@/data/site";
import {
  getCampaigns, getNews, getPartners, getPublicMembers, getPublicStats, getPublicSupporters, getSettings, getStories,
  getUpcomingEvents,
} from "@/lib/data";
import { inr, paragraphs } from "@/lib/format";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const quick = [
  { href: "/apply", label: "Volunteer", sub: "Give your time", icon: Users },
  { href: "/donate", label: "Donate", sub: "Any UPI app", icon: Heart },
  { href: "/events", label: "Events", sub: "What's coming up", icon: Newspaper },
  { href: "/team", label: "Our team", sub: "Who we are", icon: HandHeart },
];

export default async function Home() {
  const [st, stats, campaigns, news, events, members, stories, supporters, partners] = await Promise.all([
    getSettings(), getPublicStats(), getCampaigns(), getNews(3), getUpcomingEvents(4), getPublicMembers(),
    getStories(), getPublicSupporters(8), getPartners(),
  ]);
  const leaders = members.filter((m) => m.team === "leadership");
  const volunteers = members.filter((m) => m.team !== "leadership").slice(0, 8);
  const showStats = stats && stats.gifts + stats.events > 0;

  return (
    <>
      <OrgSchema st={st} leaders={leaders} />
      <Hero />

      {/* Quick actions */}
      <Container className="relative z-10 -mt-12 sm:-mt-14">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {quick.map(({ href, label, sub, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="card lift group flex h-full items-center gap-3 p-3.5 sm:p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-light text-brand transition group-hover:bg-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold leading-tight text-brand">{label}</span>
                  <span className="block truncate text-xs text-muted">{sub}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {showStats && (
        <Container className="pt-12 sm:pt-16">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 text-white shadow-[0_30px_60px_-30px_rgb(15_42_31/0.6)] sm:grid-cols-4">
            {[
              [inr(stats.raised), "Received in donations"],
              [stats.gifts, "Gifts on record"],
              [stats.members, "Members & volunteers"],
              [stats.events, "Events listed"],
            ].map(([v, l]) => (
              <div key={l as string} className="bg-brand p-5 glow-dark sm:p-7">
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-extrabold tracking-tight text-accent sm:text-3xl">{v}</dd>
                <dd className="mt-1 text-[13px] text-white/70">{l}</dd>
              </div>
            ))}
          </dl>
        </Container>
      )}

      {/* About */}
      <Section labelledBy="about-h">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <div>
            <p className="eyebrow mb-2">About us</p>
            <h2 id="about-h" className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-brand sm:text-4xl">Why we started</h2>
            <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-ink/80 sm:text-lg">
              {paragraphs(st.about).slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <Link href="/about" className="group mt-6 inline-flex items-center gap-1.5 font-semibold text-brand">
              Read our story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
          <div className="relative self-start pb-16 sm:pb-20">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgb(31_77_58/0.5)] max-md:mx-auto max-md:max-w-sm">
              <Image src={site.aboutImage} alt={site.aboutImageAlt} fill sizes="(min-width: 768px) 35vw, 90vw" className="object-cover object-[center_78%]" />
            </div>
            <ul className="absolute inset-x-4 bottom-0 space-y-2.5 rounded-3xl bg-brand p-5 text-white shadow-[0_24px_48px_-20px_rgb(15_42_31/0.7)] glow-dark sm:inset-x-6 sm:p-6 max-md:mx-auto max-md:max-w-sm">
              {site.aboutHighlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[15px] font-medium">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Work */}
      <Section tone="white" labelledBy="work-h" className="rounded-t-[2rem] sm:rounded-t-[3rem]">
        <H2 eyebrow="What we do" id="work-h">Three ways we show up</H2>
        <WorkCards />
      </Section>

      {campaigns.length > 0 && (
        <Section tone="white" className="!pt-0">
          <H2 eyebrow="Give with purpose" action={<MoreLink href="/donate">All</MoreLink>}>Open campaigns</H2>
          <ul className="swipe md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:p-0 md:m-0">
            {campaigns.slice(0, 3).map((c) => <CampaignCard key={c.id} c={c} swipe />)}
          </ul>
        </Section>
      )}

      {(news.length > 0 || events.length > 0) && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <H2 eyebrow="Updates" action={<MoreLink href="/events">All</MoreLink>}>Latest from the work</H2>
              {news.length ? <ul className="space-y-4">{news.map((n) => <NewsCard key={n.id} n={n} />)}</ul> : <p className="text-muted">Updates will appear here soon.</p>}
            </div>
            <div>
              <H2 eyebrow="Calendar">Upcoming</H2>
              {events.length ? <ul className="space-y-3">{events.map((e) => <EventRow key={e.id} e={e} />)}</ul> : <p className="text-muted">No upcoming events right now.</p>}
            </div>
          </div>
        </Section>
      )}

      {leaders.length > 0 && (
        <Section tone="sand">
          <H2 eyebrow="Leadership" action={<MoreLink href="/team">Full team</MoreLink>}>The people behind it</H2>
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-5">
            {leaders.map((m) => <MemberCard key={m.id} m={m} />)}
          </ul>
          {volunteers.length > 0 && (
            <>
              <h3 className="mb-5 mt-12 text-xl font-bold text-brand">Our volunteers</h3>
              <ul className="grid gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
                {volunteers.map((m) => <MemberCard key={m.id} m={m} />)}
              </ul>
            </>
          )}
        </Section>
      )}

      {(stories.length > 0 || supporters.length > 0) && (
        <Section tone="white">
          <div className="grid gap-12 lg:grid-cols-2">
            {stories.length > 0 && (
              <div>
                <H2 eyebrow="Voices">From the field</H2>
                <ul className="space-y-4">
                  {stories.slice(0, 3).map((s) => (
                    <li key={s.id} className="relative rounded-3xl bg-cream p-6 pl-14">
                      <Quote className="absolute left-5 top-6 h-6 w-6 text-accent" aria-hidden />
                      <blockquote className="text-lg leading-relaxed text-ink">{s.quote}</blockquote>
                      <p className="mt-3 text-sm font-semibold text-brand">
                        {s.person}
                        {s.context && <span className="font-normal text-muted"> · {s.context}</span>}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {supporters.length > 0 && (
              <div>
                <H2 eyebrow="Thank you">Supporters</H2>
                <ul className="card divide-y divide-brand/10 px-6">
                  {supporters.map((s, i) => (
                    <li key={i} className="flex items-center justify-between gap-3 py-3.5">
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-ink">{s.name}</span>
                        {s.city && <span className="block text-sm text-muted">{s.city}</span>}
                      </span>
                      <span className="font-bold text-brand">{inr(s.amount)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {partners.length > 0 && (
        <Section className="!py-12">
          <p className="eyebrow mb-4 text-center">Working alongside</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {partners.map((p) => (
              <li key={p.id} className="rounded-full border border-brand/10 bg-white px-5 py-2.5 font-semibold text-brand">
                {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{p.name}</a> : p.name}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Closing call to action */}
      <Container className="py-14 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand p-7 text-white glow-dark sm:p-12">
          <svg aria-hidden className="absolute -bottom-20 -right-16 h-64 w-64 text-white/[0.06]" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="2" />
            <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="2" />
          </svg>
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl">Every rupee reaches someone in need.</h2>
              <p className="mt-3 max-w-xl text-white/75">Donate in seconds with any UPI app — or give your time as a volunteer.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <Link href="/donate" className="rounded-full bg-accent px-6 py-3.5 text-center font-bold text-brand-dark shadow-[0_12px_28px_-12px_rgb(232_163_61/0.95)] hover:bg-[#dc962c]">Donate now</Link>
              <Link href="/apply" className="rounded-full border border-white/40 px-6 py-3.5 text-center font-semibold text-white hover:bg-white hover:text-brand">Volunteer</Link>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
