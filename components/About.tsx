import { CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";
import { Section, SectionHeading } from "./ui";

export default function About() {
  const { about } = site;
  return (
    <Section id="about" className="bg-white">
      <SectionHeading id="about" title={about.title} />
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-ink/85">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <ul className="space-y-4 self-start rounded-3xl bg-brand-light p-6 sm:p-8">
          {about.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 font-medium text-brand">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
