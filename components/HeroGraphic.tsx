import { HandHeart, HeartHandshake, PawPrint } from "lucide-react";

/** Brand illustration shown in the hero until a real photo is set (hero.image in data/site.ts) */
export default function HeroGraphic() {
  return (
    <div
      role="img"
      aria-label="Illustration: a helping hand for people and animals"
      className="relative h-full w-full overflow-hidden rounded-3xl bg-brand"
    >
      {/* soft decorative rings */}
      <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/5" />
      <div aria-hidden className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-accent/15" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[70%] w-[70%] max-h-80 max-w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-white/15" />

      {/* center mark */}
      <div className="absolute left-1/2 top-1/2 grid aspect-square w-[34%] max-w-44 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent shadow-2xl shadow-black/20">
        <HeartHandshake className="h-1/2 w-1/2 text-brand-dark" strokeWidth={1.5} aria-hidden />
      </div>

      {/* chips */}
      <div className="absolute left-[7%] top-[10%] flex items-center gap-2.5 rounded-2xl bg-cream px-4 py-3 shadow-lg">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-light text-brand">
          <HandHeart className="h-5 w-5" aria-hidden />
        </span>
        <span className="text-sm font-bold text-brand sm:text-base">Insaan</span>
      </div>
      <div className="absolute bottom-[14%] right-[7%] flex items-center gap-2.5 rounded-2xl bg-cream px-4 py-3 shadow-lg">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-light text-brand">
          <PawPrint className="h-5 w-5" aria-hidden />
        </span>
        <span className="text-sm font-bold text-brand sm:text-base">Bezubaan</span>
      </div>

      <p className="absolute bottom-[4%] left-0 right-0 text-center text-xs font-medium tracking-wide text-white/70">
        Chauri Chaura · Gorakhpur
      </p>
    </div>
  );
}
