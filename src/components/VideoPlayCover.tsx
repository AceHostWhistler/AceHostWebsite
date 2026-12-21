import React from "react";
import Image from "next/image";

interface VideoPlayCoverProps {
  title: string;
  posterSrc?: string;
  playLabel?: string;
  onPlay: () => void;
  /** Above-the-fold cover (the homepage hero): preload it at high priority. */
  priority?: boolean;
  /** Rendered width of the cover, so the browser picks a right-sized file. */
  sizes?: string;
}

/** Hosts next.config.js lets the image optimizer fetch from. */
const OPTIMIZABLE_HOSTS = new Set([
  "acehost.ca",
  "www.acehost.ca",
  "acehost.vercel.app",
  "assets.guesty.com",
  "vumbnail.com",
  "i.vimeocdn.com",
  "img.youtube.com",
  "images.unsplash.com",
]);

function canOptimize(src: string): boolean {
  if (src.startsWith("/") && !src.startsWith("//")) return true;
  try {
    return OPTIMIZABLE_HOSTS.has(new URL(src).hostname);
  } catch {
    return false;
  }
}

const VideoPlayCover: React.FC<VideoPlayCoverProps> = ({
  title,
  posterSrc,
  playLabel = "Play walkthrough",
  onPlay,
  priority = false,
  sizes = "(min-width: 1280px) 1152px, 100vw",
}) => (
  <button
    type="button"
    className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 text-white"
    onClick={onPlay}
    aria-label={`Play ${title}`}
  >
    {posterSrc && canOptimize(posterSrc) ? (
      <Image
        src={posterSrc}
        alt=""
        fill
        sizes={sizes}
        quality={80}
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="object-cover"
      />
    ) : posterSrc ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={posterSrc}
        alt=""
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : (
      <span className="absolute inset-0 bg-stone-900" />
    )}
    <span className="absolute inset-0 bg-black/35" />
    <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-stone-900 shadow-sm">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="ml-0.5"
      >
        <path d="M8 5v14l11-7L8 5z" />
      </svg>
    </span>
    <span className="relative text-xs font-medium tracking-wide text-white">
      {playLabel}
    </span>
  </button>
);

export default VideoPlayCover;
