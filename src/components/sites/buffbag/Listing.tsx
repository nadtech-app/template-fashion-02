"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, LayoutGrid, List } from "lucide-react";
import type { Product } from "@/lib/data";
import { ProductCard } from "./Cards";

const prices: [string, number, number][] = [
  ["Tất cả", 0, 0], ["Dưới 200k", 0, 200000], ["200k - 500k", 200000, 500000], ["500k - 1 triệu", 500000, 1000000],
  ["1 triệu - 2 triệu", 1000000, 2000000], ["2 triệu - 5 triệu", 2000000, 5000000], ["Trên 5 triệu", 5000000, 0],
];
const sorts = ["Mới nhất", "Giá: Tăng dần", "Giá: Giảm dần", "Tên sản phẩm: A đến Z", "Tên sản phẩm: Z đến A"];
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();

export function PriceFilter({ value, onChange }: { value: number; onChange: (i: number) => void }) {
  return (
    <ul className="space-y-2.5">
      {prices.map(([label], i) => (
        <li key={label}><button onClick={() => onChange(i)} className={`font-normal hover:text-primary ${i === value ? "text-primary" : "text-[#333]"}`}>{label}</button></li>
      ))}
    </ul>
  );
}

/** Product grid with the source's filters: type checkboxes, price range, sort, grid/list view, ?q= keyword. */
export function Listing({ items, before, after }: { items: Product[]; before: React.ReactNode; after: React.ReactNode }) {
  const [types, setTypes] = useState<string[]>([]);
  const [price, setPrice] = useState(0);
  const [sort, setSort] = useState(0);
  const [sortOpen, setSortOpen] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const initial = useSearchParams().get("q") ?? "";
  const [q, setQ] = useState(initial);

  const shown = useMemo(() => {
    const [, from, to] = prices[price];
    const r = items.filter((p) =>
      (!types.includes("sale") || !!p.oldPrice) && (!types.includes("new") || p.isNew) && (!types.includes("hot") || !!p.badgeDiscount) &&
      p.value >= from && (!to || p.value <= to) && (!q || norm(p.name).includes(norm(q))));
    const cmp = [(a: Product, b: Product) => b.id - a.id, (a: Product, b: Product) => a.value - b.value, (a: Product, b: Product) => b.value - a.value,
      (a: Product, b: Product) => a.name.localeCompare(b.name, "vi"), (a: Product, b: Product) => b.name.localeCompare(a.name, "vi")][sort];
    return [...r].sort(cmp);
  }, [items, types, price, sort, q]);

  const toggle = (t: string) => setTypes(types.includes(t) ? types.filter((x) => x !== t) : [...types, t]);

  return (
    <div className="container-x flex flex-col-reverse gap-10 py-[60px] xl:flex-row">
      <aside className="xl:w-[16.66%] xl:shrink-0">
        {before}
        <p className="side-title mt-10">Khoảng giá</p>
        <PriceFilter value={price} onChange={setPrice} />
        {after}
      </aside>
      <div className="flex-1 xl:pl-8">
        <div className="mb-5 flex flex-wrap items-center gap-4">
          <div className="flex gap-6">
            {[["sale", "Giảm giá"], ["new", "Mới"], ["hot", "HOT"]].map(([v, l]) => (
              <label key={v} className="flex cursor-pointer items-center gap-2 font-normal">
                <input type="checkbox" checked={types.includes(v)} onChange={() => toggle(v)} className="size-5 accent-primary" />{l}
              </label>
            ))}
          </div>
          {q && <span className="text-sm">Từ khóa: <b className="text-black">{q}</b> <button className="text-red" onClick={() => setQ("")}>✕</button></span>}
          <div className="relative ml-auto">
            <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-2 rounded-md border border-line px-3 py-2 font-normal text-black">
              Xếp theo: <span>{sorts[sort]}</span><ChevronDown size={16} />
            </button>
            {sortOpen && (
              <div className="absolute right-0 z-20 mt-1 min-w-full rounded-md border border-line bg-white py-1 shadow">
                {sorts.map((s, i) => (
                  <button key={s} onClick={() => { setSort(i); setSortOpen(false); }} className={`block w-full whitespace-nowrap px-4 py-2 text-left font-normal hover:bg-soft ${i === sort ? "text-primary" : "text-black"}`}>{s}</button>
                ))}
              </div>
            )}
          </div>
          <div className="flex rounded-md border border-line p-0.5">
            <button aria-label="Chế độ xem danh sách" onClick={() => setView("list")} className={`rounded p-1.5 ${view === "list" ? "bg-primary text-white" : "text-black"}`}><List size={18} /></button>
            <button aria-label="Chế độ xem lưới" onClick={() => setView("grid")} className={`rounded p-1.5 ${view === "grid" ? "bg-primary text-white" : "text-black"}`}><LayoutGrid size={18} /></button>
          </div>
        </div>
        {shown.length ? (
          <div className={view === "grid" ? "grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 xl:gap-5" : "grid gap-4"}>
            {shown.map((p) => <ProductCard key={p.slug} p={p} list={view === "list"} />)}
          </div>
        ) : (
          <p className="py-5">Dữ liệu đang được cập nhật, vui lòng quay lại sau!</p>
        )}
      </div>
    </div>
  );
}
