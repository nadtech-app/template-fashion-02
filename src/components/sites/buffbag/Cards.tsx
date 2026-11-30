import Link from "next/link";
import { ChevronRight, Ellipsis, ShoppingCart } from "lucide-react";
import type { Post, Product } from "@/lib/data";
import { AddToCart } from "./AddToCart";

export function ProductCard({ p, list = false }: { p: Product; list?: boolean }) {
  const href = `/${p.slug}.html`;
  return (
    <div className={`group h-full overflow-hidden rounded-md border border-[#eee] bg-white p-4 transition hover:shadow-[0_5px_20px_rgba(0,0,0,.08)] ${list ? "flex gap-5" : ""}`}>
      <div className={`relative ${list ? "w-40 shrink-0" : ""}`}>
        <Link href={href} title={p.name} className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.name} className="aspect-square w-full object-contain transition duration-300 group-hover:scale-105" loading="lazy" />
        </Link>
        <div className="absolute inset-x-0 bottom-2 flex translate-y-3 justify-center gap-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 max-xl:hidden">
          <AddToCart slug={p.slug} className="flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-normal text-white hover:bg-primary-hover">
            <ShoppingCart size={14} />Thêm vào giỏ
          </AddToCart>
          <Link href={href} title="Xem chi tiết" className="flex size-9 items-center justify-center rounded-md bg-white text-black shadow hover:text-primary"><Ellipsis size={16} /></Link>
        </div>
        {p.isNew && <span className="absolute left-0 top-0 rounded bg-blue px-2 py-0.5 text-xs font-semibold text-white">NEW</span>}
        {p.badgeDiscount && <span className="absolute right-0 top-0 rounded bg-red px-2 py-0.5 text-xs font-semibold text-white">{p.badgeDiscount}</span>}
      </div>
      <div className={`mt-4 ${list ? "self-center text-left" : "text-center"}`}>
        <h3 className="mb-2 line-clamp-2 min-h-[2.8em] text-[15px] font-medium leading-[1.4] text-black">
          <Link href={href} title={p.name} className="hover:text-primary">{p.name}</Link>
        </h3>
        <div className={`flex flex-wrap items-baseline gap-x-2 ${list ? "" : "justify-center"}`}>
          <span className="font-medium text-primary">{p.price}</span>
          {p.oldPrice && <span className="text-[90%] italic text-[#666] line-through">{p.oldPrice}</span>}
        </div>
      </div>
    </div>
  );
}

export function NewsCard({ p }: { p: Post }) {
  const href = `/${p.slug}.html`;
  return (
    <article className="group">
      <Link href={href} title={p.title} className="mb-4 block overflow-hidden rounded-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.title} className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
      </Link>
      <div className="mb-2 flex items-center justify-between gap-2">
        {p.category && <p className="rounded bg-primary px-2 py-0.5 text-[80%] uppercase text-white">{p.category}</p>}
        <time className="text-[90%]" dateTime={p.datetime}>{p.date}</time>
      </div>
      <h3 className="mb-2 text-[110%] font-semibold leading-snug text-black"><Link href={href} className="hover:text-primary">{p.title}</Link></h3>
      <p className="mb-4 line-clamp-4 text-[90%]">{p.desc}</p>
      <Link href={href} className="inline-flex items-center gap-1 border-b border-black pb-0.5 text-xs font-medium uppercase text-black hover:text-primary">
        Xem chi tiết <ChevronRight size={12} />
      </Link>
    </article>
  );
}

export function NewsRow({ p }: { p: Post }) {
  const href = `/${p.slug}.html`;
  return (
    <article className="group flex gap-4">
      <Link href={href} title={p.title} className="w-[40%] shrink-0 overflow-hidden rounded-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.title} className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
      </Link>
      <div>
        <h4 className="mb-1 line-clamp-2 font-medium leading-snug text-black"><Link href={href} className="hover:text-primary">{p.title}</Link></h4>
        <time className="text-[90%]" dateTime={p.datetime}>{p.date}</time>
      </div>
    </article>
  );
}
