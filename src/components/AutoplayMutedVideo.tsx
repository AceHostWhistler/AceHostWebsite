import React, { useEffect, useRef, useState } from "react";

interface AutoplayMutedVideoProps {
  src: string;
  /** Optional: leave out when an optimized cover image sits underneath. */
  poster?: string;
  className?: string;
  preload?: "none" | "metadata" | "auto";
}

/**
 * Muted looping clip that starts only once the page has finished loading and
 * the clip is on screen, so its megabytes never compete with the page's own
 * first paint on a slow connection. Until then the cover underneath shows.
 */
export default function AutoplayMutedVideo({
  src,
  poster,
  className = "",
  preload = "metadata",
}: AutoplayMutedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let observer: IntersectionObserver | null = null;
    const watch = () => {
      if (typeof IntersectionObserver === "undefined") {
        setReady(true);
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setReady(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "200px 0px" }
      );
      observer.observe(video);
    };

    if (document.readyState === "complete") {
      watch();
    } else {
      window.addEventListener("load", watch, { once: true });
    }
    return () => {
      window.removeEventListener("load", watch);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const playAttempt = video.play();
    if (playAttempt) {
      playAttempt.catch(() => {
        /* Autoplay can be rejected; the cover remains visible. */
      });
    }
  }, [ready, src]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      src={ready ? src : undefined}
      muted
      loop
      playsInline
      preload={ready ? preload : "none"}
      aria-hidden="true"
    />
  );
}
