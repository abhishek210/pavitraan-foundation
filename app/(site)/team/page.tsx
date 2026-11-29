import type { Metadata } from "next";
import Link from "next/link";
import { Container, Empty, MemberCard, PageHeader } from "@/components/site";
import { getPublicMembers } from "@/lib/data";

export const metadata: Metadata = { title: "Our Team | Pavitraan Foundation" };

export default async function TeamPage() {
  const members = await getPublicMembers();
  const groups = [
    { title: "Management", list: members.filter((m) => m.team === "leadership") },
    { title: "Members", list: members.filter((m) => m.team === "member") },
    { title: "Volunteers", list: members.filter((m) => m.team === "volunteer") },
  ];
  return (
    <>
      <PageHeader eyebrow="Our team" title="The people behind the work" intro="Pavitraan Foundation was started by three friends from Chauri Chaura, and grows with every volunteer who joins." />
      <Container className="space-y-14 py-10 sm:py-16">
        {groups.map((g) =>
          g.list.length ? (
            <section key={g.title}>
              <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-brand">{g.title}</h2>
              <ul className="grid gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">{g.list.map((m) => <MemberCard key={m.id} m={m} />)}</ul>
            </section>
          ) : null,
        )}
        <Empty>
          Want to be part of this team? <Link href="/apply" className="font-semibold text-brand underline">Apply to volunteer</Link>.
        </Empty>
      </Container>
    </>
  );
}
