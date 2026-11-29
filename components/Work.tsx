import Image from "next/image";
import { HandHeart, PawPrint, Siren, type LucideIcon } from "lucide-react";
import { site, type WorkIcon } from "@/data/site";

const icons: Record<WorkIcon, LucideIcon> = { people: HandHeart, animals: PawPrint, emergency: Siren };

export default function WorkCards() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
      {site.work.map((item, i) => {
        const Icon = icons[item.icon];
        return (
          <li key={item.title} className={`card lift group overflow-hidden ${i === 2 ? "sm:col-span-2 md:col-span-1" : ""}`}>
            <div className="relative aspect-[16/10] overflow-hidden bg-brand-light">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep/45 to-transparent" />
              <span aria-hidden className="absolute right-4 top-3 text-xs font-bold tracking-[0.2em] text-white/85">0{i + 1}</span>
            </div>
            <div className="relative px-6 pb-6 pt-9">
              <span className="absolute -top-6 left-6 grid h-12 w-12 place-items-center rounded-2xl bg-accent text-brand-dark shadow-[0_10px_24px_-10px_rgb(232_163_61/0.9)] ring-4 ring-white">
                <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden />
              </span>
              <h3 className="text-xl font-bold text-brand">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
