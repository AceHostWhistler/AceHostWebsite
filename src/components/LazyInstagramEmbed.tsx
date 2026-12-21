import React, { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight } from "lucide-react";
import {
  buildInstagramEmbedUrl,
  instagramReelUrl,
} from "@/lib/videoEmbeds";
import VideoEmbedFrame from "@/components/VideoEmbedFrame";
import VideoPlayCover from "@/components/VideoPlayCover";

type LoadStrategy = "click" | "immediate" | "inView";

interface LazyInstagramEmbedProps {
  reelId: string;
  title: string;
  aspectRatio?: "video" | "square" | "portrait";
  className?: string;
  loadStrategy?: LoadStrategy;
  posterSrc?: string;
  /** Hosted reel file. Used when Instagram's embed has no in-page player. */
  hostedSrc?: string;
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
  hostedSrc,
}) => {
  const [clicked, setClicked] = useState(loadStrategy === "immediate");
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "200px 0px",
  });

  const shouldPlay =
    loadStrategy === "immediate" ||
    clicked ||
    (loadStrategy === "inView" && inView);

  const startedByClick = clicked || loadStrategy === "immediate";

  const aspectRatioClass =
    aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "portrait"
        ? "aspect-[9/16]"
        : "aspect-video";

  const embedUrl = buildInstagramEmbedUrl(reelId, {
    autoplay: startedByClick,
  });
  const instagramUrl = instagramReelUrl(reelId);

  useEffect(() => {
    if (!shouldPlay || !hostedSrc) return;
    const video = videoRef.current;
    if (!video) return;
    const playAttempt = video.play();
    if (playAttempt) {
      playAttempt.catch(() => undefined);
    }
  }, [shouldPlay, hostedSrc]);

  return (
    <div className={className}>
      <div
        ref={ref}
        className={`relative ${aspectRatioClass} overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200`}
      >
        {!shouldPlay ? (
          <VideoPlayCover
            title={title}
            posterSrc={posterSrc}
            onPlay={() => setClicked(true)}
            sizes="288px"
          />
        ) : hostedSrc ? (
          <video
            ref={videoRef}
            src={hostedSrc}
            poster={posterSrc}
            autoPlay
            playsInline
            controls
            preload="metadata"
            aria-label={title}
            className="absolute inset-0 h-full w-full bg-black object-cover"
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
