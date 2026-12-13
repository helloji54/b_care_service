import { PHOTOS, type PhotoId } from "@/data/photos";

// Responsive photo: the browser picks the smallest file that fits. width/height + a fixed ratio box
// reserve the space, so the page never jumps while the image loads.
export default function Photo({
  id,
  ratio = "aspect-[16/9]",
  sizes = "100vw",
  priority = false,
  className = "",
}: {
  id: PhotoId;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const p = PHOTOS[id];
  const mid = p.widths.includes(1000) ? 1000 : p.widths[p.widths.length - 1];
  const srcSet = p.widths.map((w) => `/images/photos/${id}-${w}.webp ${w}w`).join(", ");
  return (
    <div className={`${ratio} w-full overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-low ${className}`}>
      <img
        src={`/images/photos/${id}-${mid}.webp`}
        srcSet={srcSet}
        sizes={sizes}
        alt={p.alt}
        width={p.width}
        height={p.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={{ objectPosition: p.focus }}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
