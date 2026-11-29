import Link from "next/link";
import { BadgeCheck, HandHeart, Heart, MapPin, PawPrint, Users } from "lucide-react";
import { site } from "@/data/site";
import HeroVideo from "./HeroVideo";

export default function Hero() {
  const { hero } = site;
  return (
    <section aria-labelledby="hero-title" className="relative isolate -mt-16 overflow-hidden bg-brand-deep lg:-mt-[4.5rem]">
      {/* Background video */}
      <div className="absolute inset-0 -z-10">
        <HeroVideo
          wide={{ src: hero.videoWide, poster: hero.videoWidePoster }}
          tall={{ src: hero.video, poster: hero.videoPoster }}
          label={hero.videoLabel}
        />
        {/* Tint for readable text: darker on the text side (left on desktop, bottom on phones) */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/70 to-brand-deep/25 md:bg-gradient-to-r md:from-brand-deep/95 md:via-brand-deep/65 md:to-brand-deep/10" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-deep/70 to-transparent" />
      </div>

      <div className="pointer-events-none mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-24 pt-32 sm:px-8 md:min-h-[min(100svh,840px)] md:justify-center md:pb-28 md:pt-36">
        <div className="rise pointer-events-auto max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.25)] sm:text-6xl lg:text-[4.4rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-[1.075rem] leading-relaxed text-white/85 sm:text-lg">{hero.subtext}</p>
          <div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-bold text-brand-dark shadow-[0_12px_32px_-10px_rgb(232_163_61/0.9)] transition hover:-translate-y-0.5 hover:bg-[#f0b04f]"
            >
              <Heart className="h-5 w-5" aria-hidden />
              Donate Now
            </Link>
            <Link
              href="/apply"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white hover:text-brand"
            >
              <Users className="h-5 w-5" aria-hidden />
              Join as Volunteer
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
              <HandHeart className="h-4 w-4 text-accent" aria-hidden /> Insaan
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
              <PawPrint className="h-4 w-4 text-accent" aria-hidden /> Bezubaan
            </span>
            <span className="inline-flex items-center gap-1.5 pl-1 text-sm font-medium text-white/75">
              <BadgeCheck className="h-4 w-4" aria-hidden /> Registered NGO
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
