import { HandHeart, PawPrint, Siren, type LucideIcon } from "lucide-react";
import { site, type WorkIcon } from "@/data/site";

const icons: Record<WorkIcon, LucideIcon> = { people: HandHeart, animals: PawPrint, emergency: Siren };

export default function WorkCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
      {site.work.map((item, i) => {
        const Icon = icons[item.icon];
        return (
          <li key={item.title} className="card lift relative flex gap-4 overflow-hidden p-5 md:flex-col md:gap-0 md:p-7">
            <span aria-hidden className="pointer-events-none absolute -right-2 -top-4 hidden select-none md:block text-[5.5rem] font-extrabold leading-none text-brand/[0.04]">
              0{i + 1}
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent-light to-[#f7dfb5] text-brand md:mb-6 md:h-14 md:w-14">
              <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.75} aria-hidden />
            </span>
            <div>
              <h3 className="text-lg font-bold text-brand md:text-xl">{item.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted md:mt-3">{item.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
