import Image from "next/image";

const CARD_SIZES = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px";
const HERO_SIZES = "(max-width: 1024px) 33vw, 320px";
const CARD_QUALITY = 85;

/** TimberVue cover is 1536x1024, used as the shared property-card frame. */
export const PROPERTY_CARD_FRAME_CLASS =
  "relative aspect-[3/2] w-full overflow-hidden bg-neutral-100";

type PropertyCoverImageProps = {
  src: string;
  alt: string;
  /** The page's largest image: preload it at high priority. */
  priority?: boolean;
  /**
   * In the first screen but not the largest image: load right away, without
   * a preload that would compete with the hero on a slow connection.
   */
  eager?: boolean;
  variant?: "card" | "hero";
  className?: string;
  onError?: () => void;
};

export default function PropertyCoverImage({
  src,
  alt,
  priority = false,
  eager = false,
  variant = "card",
  className = "object-cover",
  onError,
}: PropertyCoverImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={variant === "hero" ? HERO_SIZES : CARD_SIZES}
      quality={CARD_QUALITY}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      loading={priority || eager ? "eager" : "lazy"}
      className={className}
      onError={
        onError
          ? () => {
              onError();
            }
          : undefined
      }
    />
  );
}
