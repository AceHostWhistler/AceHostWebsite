import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight } from "lucide-react";
import {
  buildInstagramEmbedUrl,
  instagramReelUrl,
} from "@/lib/videoEmbeds";
import VideoEmbedFrame from "@/components/VideoEmbedFrame";
import VimeoEmbed from "@/components/VimeoEmbed";

type LoadStrategy = "click" | "immediate" | "inView";

interface LazyInstagramEmbedProps {
  reelId: string;
  title: string;
  aspectRatio?: "video" | "square" | "portrait";
  className?: string;
  loadStrategy?: LoadStrategy;
  posterSrc?: string;
  vimeoVideoId?: string;
}

/** Play inside the iframe. Do not let Instagram navigate this page or open a tab. */
const INSTAGRAM_EMBED_SANDBOX =
  "allow-scripts allow-same-origin allow-presentation";

const LazyInstagramEmbed: React.FC<LazyInstagramEmbedProps> = ({
  reelId,
  title,
  aspectRatio = "portrait",
  className = "",
  loadStrategy = "click",
  posterSrc,
  vimeoVideoId,
}) => {
  const [clicked, setClicked] = useState(loadStrategy === "immediate");
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "200px 0px",
  });

  const shouldLoadIframe =
    loadStrategy === "immediate" ||
    clicked ||
    (loadStrategy === "inView" && inView);

  const startedByClick = clicked || loadStrategy === "immediate";
  const playOnPageWithVimeo = Boolean(vimeoVideoId);

  const aspectRatioClass = playOnPageWithVimeo
    ? "aspect-video"
    : aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "portrait"
        ? "aspect-[9/16]"
        : "aspect-video";

  const embedUrl = buildInstagramEmbedUrl(reelId, {
    autoplay: startedByClick && !playOnPageWithVimeo,
  });
  const instagramUrl = instagramReelUrl(reelId);

  return (
    <div className={className}>
      <div
        ref={ref}
        className={`relative ${aspectRatioClass} overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200`}
      >
        {!shouldLoadIframe ? (
          <button
            type="button"
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 text-white"
            onClick={() => setClicked(true)}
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
              Play walkthrough
            </span>
          </button>
        ) : playOnPageWithVimeo && vimeoVideoId ? (
          <VimeoEmbed
            videoId={vimeoVideoId}
            title={title}
            aspectRatio="video"
            className="absolute inset-0 h-full w-full"
            priority={startedByClick}
            autoplay={startedByClick}
          />
        ) : (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-x-0 -top-20 bottom-0">
              <VideoEmbedFrame
                src={embedUrl}
                title={title}
                loading={startedByClick ? "eager" : "lazy"}
                referrerPolicy="origin-when-cross-origin"
                sandbox={INSTAGRAM_EMBED_SANDBOX}
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-14" aria-hidden />
          </div>
        )}
      </div>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-stone-600 underline-offset-2 hover:text-stone-900 hover:underline"
      >
        Watch on Instagram
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      </a>
    </div>
  );
};

export default LazyInstagramEmbed;
