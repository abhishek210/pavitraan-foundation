import Link from "next/link";
import { CheckCircle2, HandHeart, Heart, Newspaper, Users } from "lucide-react";
import Hero from "@/components/Hero";
import WorkCards from "@/components/Work";
import { CampaignCard, Container, EventRow, H2, MemberCard, MoreLink, NewsCard } from "@/components/site";
import { site } from "@/data/site";
import {
  getCampaigns, getNews, getPartners, getPublicMembers, getPublicStats, getPublicSupporters, getSettings, getStories,
  getUpcomingEvents,
} from "@/lib/data";
import { inr, paragraphs } from "@/lib/format";

const quick = [
  { href: "/apply", label: "Become a volunteer", icon: Users },
  { href: "/donate", label: "Donate", icon: Heart },
  { href: "/events", label: "Upcoming events", icon: Newspaper },
  { href: "/team", label: "Our team", icon: HandHeart },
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
      <Hero />

      <Container className="-mt-6 pb-4 md:-mt-10">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {quick.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="flex h-full items-center gap-3 rounded-2xl bg-white p-4 font-semibold text-brand ring-1 ring-brand/10 transition hover:ring-brand/30">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-light">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {showStats && (
        <Container className="py-10">
          <dl className="grid grid-cols-2 gap-4 rounded-3xl bg-brand p-6 text-white sm:grid-cols-4 sm:p-8">
            {[
              [inr(stats.raised), "Received in donations"],
              [stats.gifts, "Gifts on record"],
              [stats.members, "Members & volunteers"],
              [stats.events, "Events listed"],
            ].map(([v, l]) => (
              <div key={l as string}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-2xl font-extrabold text-accent sm:text-3xl">{v}</dd>
                <dd className="mt-1 text-sm text-white/75">{l}</dd>
              </div>
            ))}
          </dl>
        </Container>
      )}

      <section className="bg-white py-16 sm:py-20" aria-labelledby="about-h">
        <Container className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#9a6412]">About us</p>
            <h2 id="about-h" className="mt-1 text-3xl font-bold tracking-tight text-brand">Why we started</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/85">
              {paragraphs(st.about).slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <Link href="/about" className="mt-5 inline-block font-semibold text-brand underline underline-offset-4">Read more about us</Link>
          </div>
          <ul className="space-y-4 self-start rounded-3xl bg-brand-light p-6 sm:p-8">
            {site.aboutHighlights.map((h) => (
              <li key={h} className="flex items-start gap-3 font-medium text-brand">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="work-h">
        <Container>
          <h2 id="work-h" className="mb-8 text-3xl font-bold tracking-tight text-brand">What our work covers</h2>
          <WorkCards />
        </Container>
      </section>

      {campaigns.length > 0 && (
        <section className="pb-16 sm:pb-20">
          <Container>
            <H2 action={<MoreLink href="/donate">All campaigns</MoreLink>}>Open campaigns</H2>
            <ul className="grid gap-5 md:grid-cols-3">
              {campaigns.slice(0, 3).map((c) => <CampaignCard key={c.id} c={c} />)}
            </ul>
          </Container>
        </section>
      )}

      {(news.length > 0 || events.length > 0) && (
        <section className="bg-white py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <H2 action={<MoreLink href="/events">All updates</MoreLink>}>Latest from the work</H2>
              {news.length ? (
                <ul className="space-y-4">{news.map((n) => <NewsCard key={n.id} n={n} />)}</ul>
              ) : (
                <p className="text-muted">Updates will appear here soon.</p>
              )}
            </div>
            <div>
              <H2>Upcoming</H2>
              {events.length ? (
                <ul className="space-y-3">{events.map((e) => <EventRow key={e.id} e={e} />)}</ul>
              ) : (
                <p className="text-muted">No upcoming events right now.</p>
              )}
            </div>
          </Container>
        </section>
      )}

      {leaders.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container>
            <H2 action={<MoreLink href="/team">Full team</MoreLink>}>Management</H2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {leaders.map((m) => <MemberCard key={m.id} m={m} />)}
            </ul>
          </Container>
        </section>
      )}

      {volunteers.length > 0 && (
        <section className="pb-16 sm:pb-20">
          <Container>
            <H2 action={<MoreLink href="/team">Everyone</MoreLink>}>Our volunteers</H2>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {volunteers.map((m) => <MemberCard key={m.id} m={m} />)}
            </ul>
          </Container>
        </section>
      )}

      {(stories.length > 0 || supporters.length > 0) && (
        <section className="bg-white py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-2">
            {stories.length > 0 && (
              <div>
                <H2>From the field</H2>
                <ul className="space-y-4">
                  {stories.slice(0, 3).map((s) => (
                    <li key={s.id} className="rounded-3xl bg-cream p-6">
                      <blockquote className="text-lg leading-relaxed text-ink">“{s.quote}”</blockquote>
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
                <H2>Supporters</H2>
                <ul className="divide-y divide-brand/10 rounded-3xl bg-cream px-6">
                  {supporters.map((s, i) => (
                    <li key={i} className="flex items-center justify-between py-3">
                      <span>
                        <span className="font-semibold text-ink">{s.name}</span>
                        {s.city && <span className="block text-sm text-muted">{s.city}</span>}
                      </span>
                      <span className="font-semibold text-brand">{inr(s.amount)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Container>
        </section>
      )}

      {partners.length > 0 && (
        <section className="py-14">
          <Container>
            <H2>Partners</H2>
            <ul className="flex flex-wrap gap-3">
              {partners.map((p) => (
                <li key={p.id} className="rounded-full bg-white px-5 py-2.5 font-semibold text-brand ring-1 ring-brand/10">
                  {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{p.name}</a> : p.name}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand p-8 text-white sm:p-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Every rupee reaches someone in need.</h2>
              <p className="mt-2 max-w-xl text-white/80">Donate in seconds with any UPI app — or give your time as a volunteer.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/donate" className="rounded-full bg-accent px-6 py-3 font-semibold text-brand-dark hover:bg-[#dc962c]">Donate now</Link>
              <Link href="/apply" className="rounded-full border-2 border-white/70 px-6 py-3 font-semibold text-white hover:bg-white hover:text-brand">Volunteer</Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
