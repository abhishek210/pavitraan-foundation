import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Heart, MapPin, Users } from "lucide-react";
import { site } from "@/data/site";
import HeroGraphic from "./HeroGraphic";

export default function Hero() {
  const { hero } = site;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden glow">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-8 sm:px-8 sm:pb-20 sm:pt-14 md:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24">
        <div className="rise">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/70 px-3.5 py-1.5 text-[13px] font-semibold text-brand-dark shadow-sm backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-accent-dark" aria-hidden />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-brand sm:text-5xl lg:text-[4rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-[1.075rem] leading-relaxed text-muted sm:text-lg">{hero.subtext}</p>
          <div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-bold text-brand-dark shadow-[0_12px_28px_-12px_rgb(232_163_61/0.95)] transition hover:-translate-y-0.5 hover:bg-[#dc962c]"
            >
              <Heart className="h-5 w-5" aria-hidden />
              Donate Now
            </Link>
            <Link
              href="/apply"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand/20 bg-white px-6 py-3.5 text-base font-semibold text-brand shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40"
            >
              <Users className="h-5 w-5" aria-hidden />
              Join as Volunteer
            </Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-muted">
            <BadgeCheck className="h-4.5 w-4.5 text-brand" aria-hidden />
            Registered NGO · Run by local volunteers
          </p>
        </div>

        <div className="rise relative" style={{ animationDelay: "120ms" }}>
          <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/25 via-transparent to-brand/15 blur-2xl" />
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgb(31_77_58/0.55)] ring-1 ring-brand/10 md:aspect-[4/5]">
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
