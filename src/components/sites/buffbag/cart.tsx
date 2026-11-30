"use client";

import { useSyncExternalStore } from "react";

export type CartItem = { slug: string; qty: number };

const KEY = "buffbag-cart";
const EMPTY: CartItem[] = [];
const subs = new Set<() => void>();
let raw: string | null = null;
let cache: CartItem[] = EMPTY;

function read() {
  try {
    const r = localStorage.getItem(KEY);
    if (r !== raw) { raw = r; cache = r ? JSON.parse(r) : EMPTY; }
  } catch { /* storage unavailable: keep in-memory cart */ }
  return cache;
}
function write(next: CartItem[]) {
  cache = next; raw = JSON.stringify(next);
  try { localStorage.setItem(KEY, raw); } catch { /* storage unavailable */ }
  subs.forEach((f) => f());
}
function subscribe(f: () => void) {
  subs.add(f);
  window.addEventListener("storage", f);
  return () => { subs.delete(f); window.removeEventListener("storage", f); };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  return children;
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const add = (slug: string, qty = 1) => {
    const cur = read();
    write(cur.some((i) => i.slug === slug) ? cur.map((i) => (i.slug === slug ? { ...i, qty: i.qty + qty } : i)) : [...cur, { slug, qty }]);
  };
  const set = (slug: string, qty: number) =>
    write(qty <= 0 ? read().filter((i) => i.slug !== slug) : read().map((i) => (i.slug === slug ? { ...i, qty } : i)));
  return { items, add, set, clear: () => write([]) };
}
