"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { optimizedSrc, srcSetFor } from "@/data/parts";

// Swipeable photo gallery for the part detail page.
// - Phone: swipe left/right (native scroll-snap, so it feels smooth).
// - Desktop: Prev/Next arrows and clickable thumbnails.
// Thumbnails are buttons (not links), so touching them never opens or downloads the image.
export default function PartGallery({
  images,
  title,
  logo,
  brand,
}: {
  images: string[];
  title: string;
  logo?: string;
  brand?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(count - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    setIndex(next);
  }, [count]);

  // Keep the active dot/thumbnail in sync while the visitor swipes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
        setIndex((prev) => (prev === i ? prev : i));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const arrow =
    "hidden md:flex absolute top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full bg-light-surface/90 text-light-on-surface border border-light-outline-variant disabled:opacity-40";

  return (
    <div className="flex flex-col gap-sm md:col-start-1">
      <div className="relative aspect-[4/3] bg-light-surface border border-light-outline-variant rounded overflow-hidden">
        <div
          ref={track}
          role="group"
          aria-roledescription="carousel"
          aria-label={`${title} photos`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") goTo(index - 1);
            if (e.key === "ArrowRight") goTo(index + 1);
          }}
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ touchAction: "pan-x pan-y", WebkitOverflowScrolling: "touch" }}
        >
          {images.map((u, i) => (
            <div
              key={u + i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              className="snap-center shrink-0 w-full h-full"
            >
              <img
                src={optimizedSrc(u, 828)}
                srcSet={srcSetFor(u, [828, 1200]) || undefined}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={count > 1 ? `${title} photo ${i + 1}` : title}
                width={800}
                height={600}
                draggable={false}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                className="w-full h-full object-cover select-none"
                style={{ WebkitTouchCallout: "none", WebkitUserDrag: "none" } as CSSProperties}
              />
            </div>
          ))}
        </div>

        {logo && (
          <span className="absolute top-sm left-sm w-8 h-8 rounded-sm bg-light-surface border border-light-outline-variant flex items-center justify-center pointer-events-none">
            <img src={logo} alt={brand || ""} className="w-5 h-5" />
          </span>
        )}

        {count > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => goTo(index - 1)} disabled={index === 0} className={arrow + " left-sm"}>
              &#8249;
            </button>
            <button type="button" aria-label="Next photo" onClick={() => goTo(index + 1)} disabled={index === count - 1} className={arrow + " right-sm"}>
              &#8250;
            </button>
            <span className="absolute top-sm right-sm px-sm py-xs rounded-xs bg-light-surface/90 border border-light-outline-variant font-label text-label-md text-light-on-surface tabular-nums pointer-events-none">
              {index + 1} / {count}
            </span>
            <div className="absolute bottom-sm inset-x-0 flex justify-center gap-xs pointer-events-none" aria-hidden="true">
              {images.map((u, i) => (
                <span key={u + i} className={"w-2 h-2 rounded-full border border-light-outline-variant " + (i === index ? "bg-light-primary" : "bg-light-surface")} />
              ))}
            </div>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="flex gap-sm">
          {images.map((u, i) => (
            <li key={u + i}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={"block w-20 h-20 rounded-sm overflow-hidden border " + (i === index ? "border-light-primary border-2" : "border-light-outline-variant")}
              >
                <img src={optimizedSrc(u, 128)} alt="" width={80} height={80} loading="lazy" decoding="async" draggable={false} className="w-full h-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
