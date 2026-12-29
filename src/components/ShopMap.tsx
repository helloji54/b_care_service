import { BUSINESS_CONFIG } from "@/config/business";

// Google Maps embed of the shop (no API key needed) plus plain links to open it or get directions.
export default function ShopMap({ heightClass = "h-[320px]", className = "" }: { heightClass?: string; className?: string }) {
  const q = encodeURIComponent(BUSINESS_CONFIG.mapQuery);
  const embed = `https://www.google.com/maps?q=${q}&output=embed`;
  const open = `https://www.google.com/maps/search/?api=1&query=${q}&query_place_id=${BUSINESS_CONFIG.mapPlaceId}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}&destination_place_id=${BUSINESS_CONFIG.mapPlaceId}`;
  const link =
    "inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant hover:border-light-primary font-label text-label-lg";
  return (
    <div className={`flex flex-col gap-sm ${className}`}>
      <div className={`${heightClass} rounded border border-light-outline-variant overflow-hidden bg-light-surface-container-low`}>
        <iframe
          src={embed}
          title="B Care Service shop location on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        />
      </div>
      <div className="flex flex-wrap gap-sm">
        <a href={open} target="_blank" rel="noopener noreferrer" className={link}>
          Open in Google Maps
        </a>
        <a href={directions} target="_blank" rel="noopener noreferrer" className={link}>
          Get directions
        </a>
      </div>
    </div>
  );
}
