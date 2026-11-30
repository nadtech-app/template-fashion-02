import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "@/lib/data";
import { PageView } from "@/components/sites/buffbag/Views";

export const dynamicParams = false;
const authors = pages.filter((p) => p.path.startsWith("author/"));

export function generateStaticParams() {
  return authors.map((p) => ({ slug: p.path.slice("author/".length) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = authors.find((p) => p.path === `author/${slug}`);
  return page ? { title: page.metaTitle, description: page.metaDescription } : {};
}

export default async function Author({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = authors.find((p) => p.path === `author/${slug}`);
  if (!page) notFound();
  return <PageView page={page} />;
}
