import Image from "next/image";
import { getGalleryPhotoSrc } from "@/lib/optimizedPropertyPhotos";

type WriteupImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export default function WriteupImage({ src, alt, className }: WriteupImageProps) {
  return (
    <div className={`relative overflow-hidden bg-stone-100 ${className ?? "aspect-[4/3]"}`}>
      <Image
        src={getGalleryPhotoSrc(src)}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}
