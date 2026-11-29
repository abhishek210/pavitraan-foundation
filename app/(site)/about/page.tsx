import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import WorkCards from "@/components/Work";
import { Container, MemberCard, PageHeader } from "@/components/site";
import { site } from "@/data/site";
import { getPublicMembers, getSettings } from "@/lib/data";
import { paragraphs } from "@/lib/format";

export const metadata: Metadata = { title: "About Us | Pavitraan Foundation" };

export default async function AboutPage() {
  const [st, members] = await Promise.all([getSettings(), getPublicMembers()]);
  const leaders = members.filter((m) => m.team === "leadership");
  const facts = [
    ["Registered office", st.address],
    ["Established", st.established_year],
    ["PAN", st.pan],
    ["Unique Registration No.", st.urn_80g],
    ["Registration No.", st.reg_number],
    ["12A", st.reg_12a],
    ["NGO DARPAN ID", st.darpan],
  ].filter(([, v]) => v);

  return (
    <>
      <PageHeader eyebrow="About us" title="Why we started" intro={st.short_about} />
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-ink/85">
          {paragraphs(st.about).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="space-y-5 self-start">
          <ul className="space-y-4 rounded-3xl bg-brand-light p-6">
            {site.aboutHighlights.map((h) => (
              <li key={h} className="flex items-start gap-3 font-medium text-brand">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
          <dl className="space-y-3 rounded-3xl bg-white p-6 ring-1 ring-brand/10">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{k}</dt>
                <dd className="font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
      <section className="bg-white py-14">
        <Container>
          <h2 className="mb-8 text-3xl font-bold text-brand">What we do</h2>
          <WorkCards />
        </Container>
      </section>
      {leaders.length > 0 && (
        <Container className="py-14">
          <h2 className="mb-8 text-3xl font-bold text-brand">Leadership</h2>
          <ul className="grid gap-5 sm:grid-cols-3">{leaders.map((m) => <MemberCard key={m.id} m={m} />)}</ul>
        </Container>
      )}
    </>
  );
}
