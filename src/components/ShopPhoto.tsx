import { BUSINESS_CONFIG as B } from "@/config/business";

export default function ShopPhoto() {
  return (
    <section aria-label="Our shop" className="w-full max-w-xl mx-auto px-md py-xl">
      <h2 className="font-headline text-headline-lg-mobile text-light-on-surface mb-md">Visit our shop</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/photos/shop-540.webp"
        srcSet="/images/photos/shop-540.webp 540w, /images/photos/shop-1086.webp 1086w"
        sizes="(max-width: 576px) 100vw, 540px"
        width={1086}
        height={1073}
        loading="lazy"
        decoding="async"
        alt="Shop front with service counter, mobile accessories and repair service board"
        className="w-full h-auto rounded"
      />
      <p className="mt-sm text-light-on-surface">{B.streetAddress}, {B.postcode}</p>
    </section>
  );
}
