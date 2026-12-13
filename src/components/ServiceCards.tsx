import Link from "next/link";
import Photo from "@/components/Photo";
import { BUSINESS_CONFIG } from "@/config/business";
import { optimizedSrc, srcSetFor } from "@/data/parts";
import { publicImageUrl } from "@/lib/supabase";
import { AVAILABILITY_LABEL, serviceImage, type Service } from "@/data/services";

const DETAIL_SLUG = "screen-glass-replacement"; // only this service has a detail page

const wa = (name: string) => `https://wa.me/${BUSINESS_CONFIG.phoneE164}`;

function ServicePhoto({ image, sizes }: { image: string; sizes: string }) {
  const img = serviceImage(image);
  if (!img) return null;
  if (img.kind === "local") return <Photo id={img.id} ratio="aspect-[16/9]" sizes={sizes} />;
  const full = publicImageUrl(img.path);
  return (
    <div className="aspect-[16/9] w-full overflow-hidden rounded border border-light-outline-variant bg-light-surface-container-low">
      <img
        src={optimizedSrc(full, 750)}
        srcSet={srcSetFor(full, [384, 750, 1080])}
        sizes={sizes}
        alt=""
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

// Full card used on the Repair services page (desktop and mobile).
export function ServiceCard({ s, mobile = false }: { s: Service; mobile?: boolean }) {
  return (
    <article
      data-availability={s.availability === "in_shop" ? "inshop" : "doorstep"}
      className={
        mobile
          ? "p-md rounded bg-light-surface border border-light-outline-variant flex flex-col gap-md"
          : "h-full p-lg rounded bg-light-surface border border-light-outline-variant flex flex-col justify-between gap-lg"
      }
    >
      <ServicePhoto image={s.image} sizes={mobile ? "(max-width:767px) 100vw, 640px" : "(min-width:1024px) 380px, (min-width:768px) 50vw, 100vw"} />
      <div className={`flex flex-col items-start ${mobile ? "gap-xs" : "gap-sm"}`}>
        <div className="flex items-center gap-xs">
          <span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-sm">
            {AVAILABILITY_LABEL[s.availability]}
          </span>
          {s.time && (
            <span className="px-sm py-xs rounded-xs bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm tabular-nums">
              {s.time}
            </span>
          )}
        </div>
        <h2 className="font-title text-title-lg text-light-on-surface">{s.name}</h2>
        {s.summary && <p className="font-body text-body-md text-light-on-surface-variant">{s.summary}</p>}
      </div>
      <div className={`${mobile ? "pt-sm" : "pt-md"} border-t border-light-surface-container flex items-center justify-between gap-sm`}>
        {s.slug === DETAIL_SLUG ? (
          <Link href={`/repair-services/${DETAIL_SLUG}`} className="font-label text-label-lg text-light-primary hover:underline">
            View details
          </Link>
        ) : (
          <span />
        )}
        <a
          href={wa(s.name)}
          data-wa-service={s.name}
          className="inline-flex items-center justify-center px-md py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary"
        >
          WhatsApp quote
        </a>
      </div>
    </article>
  );
}

export function ServiceEmpty() {
  return (
    <p className="font-body text-body-md text-light-on-surface-variant col-span-full">
      The repair list is being updated. Message us on WhatsApp to ask about your repair.
    </p>
  );
}

// Compact card for the home page.
export function ServiceMini({ s }: { s: Service }) {
  return (
    <article className="p-lg rounded bg-light-surface border border-light-outline-variant flex flex-col justify-between gap-md">
      <div className="flex flex-col items-start gap-xs">
        <span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-sm">
          {AVAILABILITY_LABEL[s.availability]}
        </span>
        <h3 className="font-title text-title-md text-light-on-surface">{s.name}</h3>
        {s.summary && <p className="font-body text-body-md text-light-on-surface-variant">{s.summary}</p>}
      </div>
      <a href={wa(s.name)} data-wa-service={s.name} className="inline-flex items-center gap-xs font-label text-label-lg text-light-primary hover:underline">
        <span>Enquire on WhatsApp</span>
      </a>
    </article>
  );
}
