import siteJson from "@/data/site.json";
import homeJson from "@/data/home.json";
import productsJson from "@/data/products.json";
import postsJson from "@/data/posts.json";
import pagesJson from "@/data/pages.json";

export type Crumb = { href: string; title: string };
export type Product = {
  slug: string; id: number; name: string; metaDescription: string; breadcrumb: Crumb[];
  image: string; isNew: boolean; badgeDiscount: string | null; gallery: string[]; sku: string;
  reviews: string; summaryHtml: string; price: string; oldPrice: string | null; discount: string | null;
  value: number; sections: { title: string; html: string }[]; related: string[];
};
export type Post = {
  slug: string; id: number; title: string; metaDescription: string; breadcrumb: Crumb[]; category: string;
  author: { name: string; href: string }; datetime: string; date: string; image: string; desc: string;
  bodyHtml: string; related: string[];
};
export type Landing = {
  name: string; desc: string; price: string; oldPrice: string; discount: string; promo: string[];
  gallery: string[]; productSlug: string; features: { title: string; text: string }[];
  featureImages: string[]; colorSlides: string[]; specsBg: string;
  faq: { q: string; a: string }[]; specs: { k: string; v: string }[];
};
export type Page = {
  path: string; title: string; metaTitle: string; metaDescription: string; breadcrumb: Crumb[];
  type: "products" | "news" | "article" | "contact" | "landing" | "author";
  products?: string[]; posts?: string[]; sidebarBanner?: string | null; bodyHtml?: string;
  avatar?: string; specialize?: string; landing?: Landing;
};

export const site = siteJson;
export const home = homeJson;
export const products = productsJson as Product[];
export const posts = postsJson as Post[];
export const pages = pagesJson as Page[];

const bySlug = <T extends { slug: string }>(list: T[]) => (slugs: string[] = []) =>
  slugs.map((s) => list.find((x) => x.slug === s)).filter((x): x is T => !!x);
export const getProducts = bySlug(products);
export const getPosts = bySlug(posts);
