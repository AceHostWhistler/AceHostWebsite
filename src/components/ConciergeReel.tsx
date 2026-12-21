import React from "react";
import Image from "next/image";
import AutoplayMutedVideo from "@/components/AutoplayMutedVideo";

export default function ConciergeReel() {
  return (
    <div className="relative w-full max-w-[308px] sm:max-w-[330px]" aria-hidden="true">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-white/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-[1.75rem] bg-black shadow-2xl ring-1 ring-white/20">
        <div className="border-b border-white/10 bg-black/80 px-4 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-300">
            Concierge Reel
          </span>
        </div>
        <div className="relative aspect-[9/16] bg-black">
          <Image
            src="/videos/concierge-reel-poster.jpg"
            alt=""
            fill
            sizes="(min-width: 640px) 330px, 308px"
            quality={75}
            // The reel sits in the concierge hero and is the largest paint on
            // phones. Fetched early, but not preloaded in <head>, so it does
            // not hold up the stylesheet and font.
            loading="eager"
            fetchPriority="high"
            className="object-contain"
            aria-hidden="true"
          />
          <AutoplayMutedVideo
            src="/videos/concierge-reel.mp4"
            className="absolute inset-0 h-full w-full object-contain"
            preload="metadata"
          />
        </div>
      </div>
    </div>
  );
}
