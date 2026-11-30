"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "./cart";

/** Icon-ish button used on cards; `buyNow` sends to cart after adding. */
export function AddToCart({ slug, qty = 1, buyNow = false, className, children }: {
  slug: string; qty?: number; buyNow?: boolean; className?: string; children: React.ReactNode;
}) {
  const { add } = useCart();
  const router = useRouter();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        add(slug, qty);
        if (buyNow) router.push("/gio-hang.html");
        else { setDone(true); setTimeout(() => setDone(false), 1500); }
      }}
    >
      {done ? "Đã thêm vào giỏ ✓" : children}
    </button>
  );
}
