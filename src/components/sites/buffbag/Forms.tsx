"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Send, Trash2 } from "lucide-react";
import { useCart } from "./cart";

type Mini = { slug: string; name: string; image: string; price: string; value: number };
const field = "w-full rounded-md border border-line px-4 py-3 text-black outline-none focus:border-primary";
const vnd = (n: number) => n.toLocaleString("en-US") + " đ";

/** No backend: compose a mailto to the site's contact email. */
function mailto(email: string, subject: string, lines: string[]) {
  location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function ContactForm({ email }: { email: string }) {
  const [f, setF] = useState({ name: "", phone: "", email: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); mailto(email, `Liên hệ từ ${f.name}`, [`Họ tên: ${f.name}`, `Điện thoại: ${f.phone}`, `Email: ${f.email}`, "", f.message]); }}
      className="grid gap-4 md:grid-cols-2"
    >
      <input required maxLength={100} placeholder="Họ tên (*)" value={f.name} onChange={set("name")} className={field} />
      <input required maxLength={30} type="tel" placeholder="Số điện thoại (*)" value={f.phone} onChange={set("phone")} className={field} />
      <input type="email" maxLength={100} placeholder="Email..." value={f.email} onChange={set("email")} className={`${field} md:col-span-2`} />
      <textarea required rows={5} placeholder="Nội dung liên hệ (*)" value={f.message} onChange={set("message")} className={`${field} md:col-span-2`} />
      <div><button className="flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-normal text-white hover:bg-primary-hover"><Send size={16} />Gửi ngay</button></div>
    </form>
  );
}

export function CartView({ catalog, email }: { catalog: Mini[]; email: string }) {
  const { items, set } = useCart();
  const [f, setF] = useState({ name: "", phone: "", address: "", note: "" });
  const rows = items.map((i) => ({ ...i, p: catalog.find((c) => c.slug === i.slug) })).filter((r) => r.p) as (typeof items[number] & { p: Mini })[];
  const total = rows.reduce((n, r) => n + r.p.value * r.qty, 0);

  if (!rows.length) return (
    <div className="py-10 text-center">
      <p className="mb-5">Giỏ hàng của bạn đang trống.</p>
      <Link href="/san-pham.html" className="inline-block rounded-md bg-primary px-6 py-3 font-normal text-white hover:bg-primary-hover">Tiếp tục mua sắm</Link>
    </div>
  );
  return (
    <div className="grid gap-10 xl:grid-cols-[1fr_420px]">
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.slug} className="flex items-center gap-4 py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.p.image} alt="" className="size-20 rounded border border-line object-contain" />
            <div className="flex-1">
              <Link href={`/${r.slug}.html`} className="font-medium text-black hover:text-primary">{r.p.name}</Link>
              <p className="text-primary">{r.p.price}</p>
            </div>
            <div className="flex h-10 items-center rounded-md border border-line">
              <button aria-label="Giảm" className="px-3" onClick={() => set(r.slug, r.qty - 1)}><Minus size={14} /></button>
              <span className="w-8 text-center text-black">{r.qty}</span>
              <button aria-label="Tăng" className="px-3" onClick={() => set(r.slug, r.qty + 1)}><Plus size={14} /></button>
            </div>
            <button aria-label="Xóa" className="p-2 hover:text-red" onClick={() => set(r.slug, 0)}><Trash2 size={18} /></button>
          </li>
        ))}
      </ul>
      <form
        className="h-fit rounded-md bg-soft p-6"
        onSubmit={(e) => {
          e.preventDefault();
          mailto(email, `Đơn hàng từ ${f.name}`, [
            `Họ tên: ${f.name}`, `Điện thoại: ${f.phone}`, `Địa chỉ: ${f.address}`, `Ghi chú: ${f.note}`, "",
            ...rows.map((r) => `- ${r.p.name} x ${r.qty} = ${vnd(r.p.value * r.qty)}`), "", `Tổng cộng: ${vnd(total)}`,
          ]);
        }}
      >
        <p className="mb-4 flex justify-between text-[120%] font-semibold text-black">Tổng cộng <span className="text-primary">{vnd(total)}</span></p>
        <div className="grid gap-3">
          <input required placeholder="Họ tên (*)" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={`${field} bg-white`} />
          <input required type="tel" placeholder="Số điện thoại (*)" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={`${field} bg-white`} />
          <input required placeholder="Địa chỉ nhận hàng (*)" value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} className={`${field} bg-white`} />
          <textarea rows={3} placeholder="Ghi chú" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} className={`${field} bg-white`} />
          <button className="h-12 rounded-md bg-primary font-medium uppercase text-white hover:bg-primary-hover">Đặt hàng</button>
        </div>
      </form>
    </div>
  );
}
