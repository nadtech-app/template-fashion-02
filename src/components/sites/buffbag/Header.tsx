"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Search, ShoppingCart, X } from "lucide-react";
import { useCart } from "./cart";

type NavItem = { href: string; title: string; mega: boolean; children: { href: string; title: string; image: string | null }[] };
type SearchItem = { slug: string; name: string; image: string; price: string };

export function Header({ nav, logo, logoWhite, search }: { nav: NavItem[]; logo: string; logoWhite: string; search: SearchItem[] }) {
  const path = usePathname();
  const isHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const { items } = useCart();
  const count = items.reduce((n, i) => n + i.qty, 0);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // close menus on navigation (render-time reset, no effect)
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) { setLastPath(path); setOpen(false); setSearchOpen(false); }

  // Home: transparent header over the hero until scrolled (source: .home .header / .header-fixed)
  const dark = isHome && !scrolled && !open;
  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
  const results = q.trim().length >= 2 ? search.filter((p) => norm(p.name).includes(norm(q.trim()))) : [];

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 border-[#f5f5f5] bg-white shadow-[0_2px_10px_rgba(0,0,0,.05)] ${dark ? "xl:border-white/10 xl:bg-transparent xl:shadow-none" : ""}`}>
        <nav className="container-x flex h-[60px] items-center gap-4 xl:h-[70px]">
          <button className={`-ml-2 p-2 xl:hidden text-black`} aria-label="Mở menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link href="/" title="BuffBag" className="shrink-0 max-xl:absolute max-xl:left-1/2 max-xl:-translate-x-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="BuffBag" className={`h-[30px] w-auto xl:h-[40px] ${dark ? "xl:hidden" : ""}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {dark && <img src={logoWhite} alt="BuffBag" className="hidden h-[40px] w-auto xl:block" />}
          </Link>
          <ul className="mx-auto hidden items-center xl:flex">
            {nav.map((n) => (
              <li key={n.href} className={`group ${n.mega ? "" : "relative"}`}>
                <Link href={n.href} className={`flex items-center gap-1 px-3 py-6 text-[15px] font-normal uppercase transition-colors hover:text-primary ${dark ? "text-[#ddd]" : "text-black"} ${path === n.href ? "!text-primary" : ""}`}>
                  {n.title}
                  {n.children.length > 0 && <ChevronDown size={16} strokeWidth={1.5} />}
                </Link>
                {n.children.length > 0 && (
                  <div className={`invisible absolute top-full z-50 translate-y-2 bg-white opacity-0 shadow-[0_5px_20px_rgba(0,0,0,.1)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${n.mega ? "inset-x-0 border-t border-[#f5f5f5]" : "left-0 min-w-[220px] rounded-md py-2"}`}>
                    {n.mega ? (
                      <ul className="container-x grid grid-cols-5 gap-5 py-6">
                        {n.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="flex flex-col items-center gap-3 rounded-md border border-[#e5e5e5] p-2.5 text-sm font-normal text-black transition-colors hover:border-primary hover:text-primary">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              {c.image && <img src={c.image} alt={c.title} className="aspect-square w-full rounded object-cover" />}
                              {c.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ul>
                        {n.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="block px-5 py-2 text-[15px] font-normal text-black hover:text-primary">{c.title}</Link></li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className={`ml-auto flex items-center gap-1 xl:ml-0 text-[#333] ${dark ? "xl:text-[#ddd]" : ""}`}>
            <button className="flex size-10 items-center justify-center rounded-md hover:bg-soft hover:text-[#333]" aria-label="Tìm kiếm" onClick={() => setSearchOpen(true)}>
              <Search size={24} strokeWidth={1.5} />
            </button>
            <Link href="/gio-hang.html" title="Giỏ hàng" rel="nofollow" className="relative flex size-10 items-center justify-center rounded-md hover:bg-soft hover:text-[#333]">
              <ShoppingCart size={24} strokeWidth={1.5} />
              <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-red px-1.5 py-0.5 text-center text-[11px] leading-none text-white">{count}</span>
            </Link>
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[calc(100vh-60px)] overflow-y-auto border-t border-[#f5f5f5] bg-white xl:hidden">
            <ul className="container-x py-2">
              {nav.map((n) => (
                <li key={n.href} className="border-b border-[#f5f5f5] last:border-0">
                  {n.children.length ? (
                    <details>
                      <summary className="flex cursor-pointer items-center justify-between py-3 text-[15px] font-normal uppercase text-black">
                        <Link href={n.href}>{n.title}</Link>
                        <ChevronDown size={16} />
                      </summary>
                      <ul className="pb-2 pl-4">
                        {n.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="block py-2 text-[15px] font-normal text-[#333]">{c.title}</Link></li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={n.href} className="block py-3 text-[15px] font-normal uppercase text-black">{n.title}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-white px-5 py-[100px]" role="dialog" aria-label="Tìm kiếm">
          <button className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full transition hover:rotate-180 hover:bg-soft" aria-label="Đóng tìm kiếm" onClick={() => setSearchOpen(false)}>
            <X size={24} />
          </button>
          <div className="mx-auto max-w-[700px]">
            <div className="flex gap-2.5">
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm kiếm..." className="h-12 flex-1 rounded-md border border-line px-4 text-base text-black outline-none focus:border-primary" />
              <button className="flex h-12 items-center gap-2 rounded-md bg-primary px-5 font-normal text-white hover:bg-primary-hover"><Search size={18} />Tìm kiếm</button>
            </div>
            <ul className="mt-6 divide-y divide-line">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}.html`} className="flex items-center gap-4 py-3 text-black hover:text-primary">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt="" className="size-14 rounded object-contain" />
                    <span className="flex-1 font-normal">{p.name}</span>
                    <span className="font-medium text-primary">{p.price}</span>
                  </Link>
                </li>
              ))}
              {q.trim().length >= 2 && !results.length && <li className="py-3">Không tìm thấy sản phẩm phù hợp.</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
