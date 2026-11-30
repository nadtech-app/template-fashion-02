"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Scroll-snap carousel. `item` sets slide width classes (e.g. "w-1/2 xl:w-1/4"). */
export function Carousel({ children, item = "w-full", gap = "", autoplay = 0, arrows = "gray", dots = true }: {
  children: React.ReactNode; item?: string; gap?: string; autoplay?: number; arrows?: "gray" | "white" | false; dots?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const n = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05));
    setPages(n);
    // a partial last page can't scroll a full width, so treat "at the end" as the last page
    setPage(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 ? n - 1 : Math.round(el.scrollLeft / el.clientWidth));
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = useCallback((p: number) => {
    const el = ref.current;
    if (!el) return;
    const n = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05));
    el.scrollTo({ left: ((p + n) % n) * el.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => go(page + 1), autoplay);
    return () => clearInterval(t);
  }, [autoplay, page, go]);

  const btn = arrows === "white"
    ? "bg-white/0 text-white hover:bg-white/10"
    : "bg-black/30 text-white hover:bg-black/50";

  return (
    <div className="relative">
      <div ref={ref} onScroll={measure} className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto ${gap}`}>
        {Children.map(children, (c) => <div className={`shrink-0 snap-start ${item}`}>{c}</div>)}
      </div>
      {arrows && pages > 1 && (
        <>
          <button aria-label="Trước" onClick={() => go(page - 1)} className={`absolute left-4 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full ${btn}`}><ChevronLeft size={22} strokeWidth={1.5} /></button>
          <button aria-label="Sau" onClick={() => go(page + 1)} className={`absolute right-4 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full ${btn}`}><ChevronRight size={22} strokeWidth={1.5} /></button>
        </>
      )}
      {dots && pages > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} aria-label={`Trang ${i + 1}`} onClick={() => go(i)} className={`size-2 rounded-full ${i === page ? "bg-[#555]" : "bg-[#ccc]"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
