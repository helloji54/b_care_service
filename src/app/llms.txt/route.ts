import { BUSINESS_CONFIG as B } from "@/config/business";
import { fetchParts } from "@/lib/catalog";
import { fetchServices } from "@/lib/services";
import { formatInr } from "@/lib/format";
import { FAQS } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export async function GET() {
  const [parts, services] = await Promise.all([fetchParts(), fetchServices()]);
  const text = [
    `# ${B.shopName}`,
    "",
    "> Mobile phone repair and spare parts shop at Jagatdal Purani Bazaar, West Bengal, India, with doorstep repair.",
    "",
    `- Address: ${B.streetAddress}, West Bengal ${B.postcode}, India`,
    `- Phone and WhatsApp: +${B.phoneE164}`,
    `- Email: ${B.email}`,
    `- Hours: ${B.hours}`,
    `- Doorstep repair radius: ${B.serviceRadiusKm} km`,
    "",
    "## Pages",
    ...[["Home", "/"], ["Repair services", "/repair-services"], ["Doorstep repair", "/doorstep-repair"], ["Spare parts", "/spare-parts"], ["About and contact", "/about"]].map(([n, p]) => `- [${n}](${SITE_URL}${p})`),
    "",
    "## Repair services",
    ...services.map((s) => `- ${s.name}: ${s.summary}`),
    "",
    "## Spare parts",
    ...parts.map((p) => `- [${p.title}](${SITE_URL}/spare-parts/${p.slug}): ${formatInr(p.price)}, ${p.stock}`),
    "",
    "## FAQ",
    ...FAQS.map((f) => `- ${f.q} ${f.a}`),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
