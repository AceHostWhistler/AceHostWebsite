import React, { useMemo, useState } from "react";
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
}) => {
  const [clicked, setClicked] = useState(false);
  const resolvedVideo = useMemo(
    () => resolveVimeoVideo({ videoId, videoUrl, hash }),
    [hash, videoId, videoUrl]
  );

  if (!resolvedVideo) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-neutral-900 ${ASPECT_CLASS[aspectRatio]} ${className}`}
        aria-hidden="true"
      />
    );
  }

  const shouldPlay = !clickToPlay || clicked || autoplay;
  const shouldAutoplay = autoplay || (clickToPlay && clicked);
  const embedUrl = buildVimeoEmbedUrl(resolvedVideo.videoId, {
    hash: resolvedVideo.hash,
    loop,
    showPortrait,
    autoplay: shouldAutoplay,
  });
  const coverSrc = posterSrc ?? vimeoPosterUrl(resolvedVideo.videoId);

  return (
    <div
      className={`relative w-full overflow-hidden bg-black ${ASPECT_CLASS[aspectRatio]} ${className}`}
    >
      {shouldPlay ? (
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          loading={priority || shouldAutoplay ? "eager" : "lazy"}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <VideoPlayCover
          title={title}
          posterSrc={coverSrc}
          playLabel={playLabel}
          onPlay={() => setClicked(true)}
        />
      )}
    </div>
  );
};

export default VimeoEmbed;
