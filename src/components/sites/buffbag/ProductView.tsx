"use client";

import { useState } from "react";
import { Minus, Plus, Share2, Star } from "lucide-react";
import type { Product } from "@/lib/data";
import { AddToCart } from "./AddToCart";

export function ProductGallery({ images, alt, below = false }: { images: string[]; alt: string; below?: boolean }) {
  const [i, setI] = useState(0);
  return (
    <div className={`flex flex-col-reverse gap-3 ${below ? "" : "xl:flex-row"}`}>
      <div className={`no-scrollbar flex gap-2.5 overflow-x-auto ${below ? "" : "xl:w-[125px] xl:shrink-0 xl:flex-col"}`}>
        {images.map((src, k) => (
          <button key={src} onClick={() => setI(k)} className={`w-[100px] shrink-0 overflow-hidden rounded-md border-2 ${below ? "" : "xl:w-full"} ${k === i ? "border-primary" : "border-transparent"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
      <a href={images[i]} target="_blank" rel="noopener" className="flex-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[i]} alt={alt} className="aspect-square w-full object-contain" />
      </a>
    </div>
  );
}

export function BuyBox({ p }: { p: Product }) {
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);
  return (
    <>
      <div className="flex items-center gap-2 border-b border-line pb-4">
        <span className="flex text-[#ffc107]">{Array.from({ length: 5 }, (_, k) => <Star key={k} size={20} fill="currentColor" strokeWidth={0} />)}</span>
        <span className="text-[90%] font-normal text-[#333]">{p.reviews}</span>
      </div>
      <div className="flex items-center justify-between py-4 text-[90%]">
        <p>Mã SP: <span className="font-medium text-black">{p.sku}</span></p>
        <button
          className="flex items-center gap-1.5 font-normal uppercase text-black hover:text-primary"
          onClick={async () => {
            try { await navigator.clipboard.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard blocked */ }
          }}
        >
          <Share2 size={14} />{copied ? "Đã sao chép" : "Chia sẻ"}
        </button>
      </div>
      {p.summaryHtml && <div className="detail-content mb-2" dangerouslySetInnerHTML={{ __html: p.summaryHtml }} />}
      <div className="mb-8 flex flex-wrap items-center gap-2.5">
        <span className="text-[200%] font-medium text-primary">{p.price}</span>
        {p.oldPrice && <span className="text-[110%] italic text-[#666] line-through">{p.oldPrice}</span>}
        {p.discount && <span className="rounded bg-red px-2 py-0.5 font-medium text-white">-{p.discount}%</span>}
      </div>
      <div className="grid grid-cols-[auto_1fr] items-end gap-3">
        <div>
          <span className="mb-2 block text-[90%]">Số lượng:</span>
          <div className="flex h-12 items-center rounded-md border border-[#333]">
            <button aria-label="Giảm" className="px-3.5" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={14} /></button>
            <input aria-label="Số lượng" value={qty} onChange={(e) => setQty(Math.max(1, Math.min(9999, parseInt(e.target.value) || 1)))} className="w-8 text-center text-black outline-none" />
            <button aria-label="Tăng" className="px-3.5" onClick={() => setQty(qty + 1)}><Plus size={14} /></button>
          </div>
        </div>
        <AddToCart slug={p.slug} qty={qty} className="h-12 rounded-md border border-[#333] text-[110%] font-normal uppercase text-black hover:border-primary hover:text-primary">Thêm vào giỏ hàng</AddToCart>
        <AddToCart slug={p.slug} qty={qty} buyNow className="col-span-2 h-12 rounded-md bg-primary text-[110%] font-medium uppercase text-white hover:bg-primary-hover">Mua ngay</AddToCart>
      </div>
    </>
  );
}
