import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages, posts, products } from "@/lib/data";
import { Cart, PageView, PostPage, ProductPage } from "@/components/sites/buffbag/Views";

export const dynamicParams = false;
const CART = "gio-hang.html";

export function generateStaticParams() {
  return [
    ...products.map((p) => ({ slug: `${p.slug}.html` })),
    ...posts.map((p) => ({ slug: `${p.slug}.html` })),
    ...pages.filter((p) => !p.path.includes("/")).map((p) => ({ slug: p.path })),
    { slug: CART },
  ];
}

function resolve(slug: string) {
  const s = slug.replace(/\.html$/, "");
  return {
    product: products.find((p) => p.slug === s),
    post: posts.find((p) => p.slug === s),
    page: pages.find((p) => p.path === slug),
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === CART) return { title: "Giỏ Hàng Của Bạn", robots: { index: false } };
  const { product, post, page } = resolve(slug);
  if (product) return { title: product.name, description: product.metaDescription };
  if (post) return { title: post.title, description: post.metaDescription };
  return page ? { title: page.metaTitle, description: page.metaDescription } : {};
}

export default async function Route({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === CART) return <Cart />;
  const { product, post, page } = resolve(slug);
  if (product) return <ProductPage p={product} />;
  if (post) return <PostPage p={post} />;
  if (!page) notFound();
  return <PageView page={page} />;
}

