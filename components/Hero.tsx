import Image from "next/image";
import Link from "next/link";
import { Heart, Users } from "lucide-react";
import { site } from "@/data/site";
import { btnPrimary, btnSecondary } from "./ui";
import HeroGraphic from "./HeroGraphic";

export default function Hero() {
  const { hero } = site;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-8 sm:px-8 sm:pt-14 md:grid-cols-2 md:pb-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent-light px-4 py-1.5 text-sm font-semibold text-brand-dark">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="text-4xl font-extrabold leading-[1.1] tracking-tight text-brand sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{hero.subtext}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/donate" className={btnPrimary}>
              <Heart className="h-5 w-5" aria-hidden />
              Donate Now
            </Link>
            <Link href="/apply" className={btnSecondary}>
              <Users className="h-5 w-5" aria-hidden />
              Join as Volunteer
            </Link>
          </div>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-accent/25 blur-2xl" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-light shadow-xl shadow-brand/10 md:aspect-[4/5]">
            {hero.image ? (
              <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            ) : (
              <HeroGraphic />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
