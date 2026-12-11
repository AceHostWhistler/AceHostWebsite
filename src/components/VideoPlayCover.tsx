import React from "react";

interface VideoPlayCoverProps {
  title: string;
  posterSrc?: string;
  playLabel?: string;
  onPlay: () => void;
}

const VideoPlayCover: React.FC<VideoPlayCoverProps> = ({
  title,
  posterSrc,
  playLabel = "Play walkthrough",
  onPlay,
}) => (
  <button
    type="button"
    className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 text-white"
    onClick={onPlay}
    aria-label={`Play ${title}`}
  >
    {posterSrc ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={posterSrc}
        alt=""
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
