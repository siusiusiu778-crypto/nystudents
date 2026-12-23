import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";

export default function ImageSlot({
  src,
  alt,
  t,
  className = "aspect-[4/3] rounded-sm",
  priority = false,
  imgClassName = "object-cover",
  sizes = "(min-width: 1152px) 560px, 100vw",
  quality,
}: {
  src: string;
  alt: string;
  t: Dictionary;
  className?: string;
  priority?: boolean;
  imgClassName?: string;
  sizes?: string;
  quality?: 75 | 90;
}) {
  return (
    <div
      data-slot=""
      className={`relative w-full overflow-hidden bg-[var(--slot-bg)] ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={quality}
          className={imgClassName}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sm text-[color:var(--slot-fg)]">
          {t.home.imagePending}
        </div>
      )}
    </div>
  );
}
