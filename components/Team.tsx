import Image from "next/image";
import { site } from "@/data/site";
import { Section, SectionHeading } from "./ui";

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Team() {
  const { team } = site;
  return (
    <Section id="team" className="bg-white">
      <SectionHeading id="team" title={team.title} intro={team.intro} />
      <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
        {team.members.map((m) => (
          <li key={m.name} className="flex flex-col items-center rounded-3xl bg-cream p-7 text-center">
            <div className="relative mb-5 h-28 w-28 overflow-hidden rounded-full bg-brand ring-4 ring-accent/40">
              {m.photo ? (
                <Image src={m.photo} alt={`Photo of ${m.name}`} fill sizes="112px" className="object-cover" />
              ) : (
                <span
                  role="img"
                  aria-label={`${m.name} (no photo)`}
                  className="grid h-full w-full place-items-center text-3xl font-bold text-accent"
                >
                  {initials(m.name)}
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-brand">{m.name}</h3>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-muted">{m.role}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
