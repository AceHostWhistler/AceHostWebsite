import Image from "next/image";

interface PageCoverBackgroundProps {
  src: string;
}

/**
 * Full-bleed hero photo behind a page title. It is the page's largest paint,
 * so it goes through the image optimizer (AVIF/WebP sized to the screen
 * instead of the full-resolution JPEG) and is preloaded at high priority.
 */
export default function PageCoverBackground({ src }: PageCoverBackgroundProps) {
  return (
    <>
      {/* Dark base so the white title reads before the photo arrives */}
      <div className="absolute inset-0 bg-stone-950" aria-hidden="true" />
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        quality={75}
        preload
        fetchPriority="high"
        className="object-cover object-center brightness-[0.55] animate-kenburns motion-reduce:animate-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/40 to-stone-950/75"
        aria-hidden="true"
      />
      <div className="film-grain absolute inset-0" aria-hidden="true" />
    </>
  );
}
