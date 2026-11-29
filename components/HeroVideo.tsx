"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type Src = { src: string; poster: string };

/**
 * Muted, looping background video with a pause button (accessibility: moving content must be pausable).
 * Picks the wide cut on desktop and the portrait cut on phones, so each visitor downloads one file.
 * Visitors who prefer reduced motion or have Data Saver on get the still frame only.
 */
export default function HeroVideo({ wide, tall, label }: { wide: Src; tall: Src; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [pick, setPick] = useState<Src | null>(null);
  const [still, setStill] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const choose = () => setPick(mq.matches ? wide : tall);
    choose();
    mq.addEventListener("change", choose);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    setStill(reduce || saveData);
    return () => mq.removeEventListener("change", choose);
  }, [wide, tall]);

  useEffect(() => {
    if (pick && !still && !paused) ref.current?.play().catch(() => setPaused(true));
  }, [pick, still, paused]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  // Still frame (before the script runs, or for reduced-motion / Data Saver): one download per device
  const poster = (
    <picture>
      <source media="(min-width: 768px)" srcSet={wide.poster} />
      <img src={tall.poster} alt={label} className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );

  if (!pick || still) return poster;
  return (
    <>
      <video
        key={pick.src}
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={pick.src}
        poster={pick.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={label}
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="absolute right-4 top-20 z-10 grid h-9 w-9 md:bottom-24 md:right-6 md:top-auto place-items-center rounded-full border border-white/25 bg-black/25 text-white/90 backdrop-blur-md transition hover:bg-black/40"
      >
        {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
      </button>
    </>
  );
}
