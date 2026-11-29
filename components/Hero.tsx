import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, HandHeart, Heart, MapPin, PawPrint, Users } from "lucide-react";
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
              <>
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover object-[center_35%]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-brand-deep/5 to-transparent" />
                {/* Brand chips over the photo */}
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-2xl bg-cream/95 px-3 py-2 shadow-lg backdrop-blur sm:left-5 sm:top-5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent-light text-brand"><HandHeart className="h-4 w-4" aria-hidden /></span>
                  <span className="text-sm font-bold text-brand">Insaan</span>
                </div>
                <div className="absolute bottom-12 right-4 flex items-center gap-2 rounded-2xl bg-cream/95 px-3 py-2 shadow-lg backdrop-blur sm:bottom-14 sm:right-5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent-light text-brand"><PawPrint className="h-4 w-4" aria-hidden /></span>
                  <span className="text-sm font-bold text-brand">Bezubaan</span>
                </div>
                <p className="absolute inset-x-0 bottom-3 text-center text-[11px] font-medium tracking-wide text-white/75">Representative photo</p>
              </>
            ) : (
              <HeroGraphic />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
