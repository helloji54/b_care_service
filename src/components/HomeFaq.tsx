import { FAQS } from "@/lib/seo";

export default function HomeFaq() {
  return (
    <section aria-label="Frequently asked questions" className="w-full max-w-3xl mx-auto px-md py-xl">
      <h2 className="font-headline text-headline-lg-mobile text-light-on-surface mb-md">Common questions</h2>
      {FAQS.map((f) => (
        <details key={f.q} className="border-b border-light-outline-variant">
          <summary className="cursor-pointer py-md font-label text-label-lg text-light-on-surface">{f.q}</summary>
          <p className="pb-md text-light-on-surface">{f.a}</p>
        </details>
      ))}
    </section>
  );
}
