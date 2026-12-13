import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PartDetail from "@/components/PartDetail";
import { fetchParts } from "@/lib/catalog";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const part = (await fetchParts()).find((p) => p.slug === slug);
  if (!part) return {};
  return {
    title: `${part.title} | B Care Service`,
    description: `${part.title}${part.model ? ` for ${part.model}` : ""}. Quality grade, price and stock status. Enquire on WhatsApp.`,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await fetchParts();
  const part = all.find((p) => p.slug === slug);
  if (!part) notFound();
  return <PartDetail part={part} all={all} />;
}
