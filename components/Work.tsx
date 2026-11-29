import { HandHeart, PawPrint, Siren, type LucideIcon } from "lucide-react";
import { site, type WorkIcon } from "@/data/site";
import { Section, SectionHeading } from "./ui";

const icons: Record<WorkIcon, LucideIcon> = {
  people: HandHeart,
  animals: PawPrint,
  emergency: Siren,
};

export default function Work() {
  const { work } = site;
  return (
    <Section id="work">
      <SectionHeading id="work" title={work.title} intro={work.intro} />
      <ul className="grid gap-5 md:grid-cols-3">
        {work.items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li
              key={item.title}
              className="rounded-3xl border border-brand/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-accent-light text-brand">
                <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="text-xl font-bold text-brand">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
