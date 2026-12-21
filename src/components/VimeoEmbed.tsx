import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  buildVimeoEmbedUrl,
  resolveVimeoVideo,
  vimeoPosterUrl,
} from "@/lib/videoEmbeds";
import VideoPlayCover from "@/components/VideoPlayCover";

type AspectRatioPreset = "video" | "square" | "portrait";

export interface VimeoEmbedProps {
  videoId?: string;
  videoUrl?: string;
  hash?: string;
  title: string;
  aspectRatio?: AspectRatioPreset;
  className?: string;
  loop?: boolean;
  priority?: boolean;
  showPortrait?: boolean;
  autoplay?: boolean;
  /** Cover plus play button, same as Instagram walkthroughs. Click loads Vimeo. */
  clickToPlay?: boolean;
  posterSrc?: string;
  playLabel?: string;
  /** Hosted MP4. Used when Vimeo's player cannot play in-page. */
  hostedSrc?: string;
  /** Rendered width of the cover image (next/image `sizes`). */
  posterSizes?: string;
}

const ASPECT_CLASS: Record<AspectRatioPreset, string> = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[9/16]",
};

const VimeoEmbed: React.FC<VimeoEmbedProps> = ({
  videoId,
  videoUrl,
  hash,
  title,
  aspectRatio = "video",
  className = "",
  loop = false,
  priority = false,
  showPortrait = false,
  autoplay = false,
  clickToPlay = false,
  posterSrc,
  playLabel = "Play walkthrough",
  hostedSrc,
  posterSizes,
}) => {
  const [clicked, setClicked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const resolvedVideo = useMemo(
    () => resolveVimeoVideo({ videoId, videoUrl, hash }),
    [hash, videoId, videoUrl]
  );

  const shouldPlay = !clickToPlay || clicked || autoplay;
  const shouldAutoplay = autoplay || (clickToPlay && clicked);
  const coverSrc =
    posterSrc ??
    (resolvedVideo ? vimeoPosterUrl(resolvedVideo.videoId) : undefined);

  useEffect(() => {
    if (!shouldPlay || !hostedSrc) return;
    const video = videoRef.current;
    if (!video) return;
    const playAttempt = video.play();
    if (playAttempt) {
      playAttempt.catch(() => undefined);
    }
  }, [hostedSrc, shouldPlay]);

  if (!resolvedVideo && !hostedSrc) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-neutral-900 ${ASPECT_CLASS[aspectRatio]} ${className}`}
        aria-hidden="true"
      />
    );
  }

  const embedUrl = resolvedVideo
    ? buildVimeoEmbedUrl(resolvedVideo.videoId, {
        hash: resolvedVideo.hash,
        loop,
        showPortrait,
        autoplay: shouldAutoplay,
      })
    : null;

  return (
    <div
      className={`relative w-full overflow-hidden bg-black ${ASPECT_CLASS[aspectRatio]} ${className}`}
    >
      {!shouldPlay ? (
        <VideoPlayCover
          title={title}
          posterSrc={coverSrc}
          playLabel={playLabel}
          onPlay={() => setClicked(true)}
          priority={priority}
          sizes={posterSizes}
        />
      ) : hostedSrc ? (
        <video
          ref={videoRef}
          src={hostedSrc}
          poster={coverSrc}
          autoPlay
          playsInline
          controls
          loop={loop}
          preload={priority ? "auto" : "metadata"}
          aria-label={title}
          className="absolute inset-0 h-full w-full bg-black object-cover"
        />
      ) : embedUrl ? (
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          loading={priority || shouldAutoplay ? "eager" : "lazy"}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : null}
    </div>
  );
};

export default VimeoEmbed;
