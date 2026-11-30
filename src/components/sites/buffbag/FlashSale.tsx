import { Check } from "lucide-react";
import type { Landing } from "@/lib/data";
import { AddToCart } from "./AddToCart";
import { Carousel } from "./Carousel";
import { ProductGallery } from "./ProductView";

function ProductInfo({ l, phone }: { l: Landing; phone: string }) {
  return (
    <div>
      <h2 className="mb-4 text-[30px] font-bold leading-[1.15] text-black lg:text-[80px]">{l.name}</h2>
      <p className="mb-4 text-[90%] lg:text-[120%]">{l.desc}</p>
      <div className="mb-5 flex items-baseline gap-2.5">
        <span className="text-[150%] font-bold text-red lg:text-[200%]">{l.price}</span>
        <span className="text-[80%] italic text-[#666] line-through lg:text-[120%]">{l.oldPrice}</span>
        <span className="rounded bg-red px-2.5 py-1 text-[80%] text-white lg:text-base">{l.discount}</span>
      </div>
      <ul className="mb-8 space-y-2.5 rounded-md border-2 border-dashed border-primary bg-[#f4f4f7] p-5 text-[90%] lg:text-[120%]">
        {l.promo.map((html) => (
          <li key={html} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-6 shrink-0 rounded-full bg-primary/15 p-1 text-primary" />
            <span dangerouslySetInnerHTML={{ __html: html.replace('class="text-danger"', 'style="color:#dc3545"') }} />
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2.5">
        <AddToCart slug={l.productSlug} buyNow className="w-full rounded-md bg-primary px-[30px] py-[15px] text-[120%] font-medium uppercase text-white hover:bg-primary-hover lg:w-auto">Đặt hàng ngay</AddToCart>
        <a href={`tel:${phone}`} className="w-full rounded-md border border-primary px-[30px] py-[15px] text-center text-[120%] font-normal uppercase text-primary hover:bg-primary hover:text-white lg:w-auto">Liên hệ tư vấn</a>
      </div>
    </div>
  );
}

const Img = ({ src }: { src?: string }) => (src ? (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" className="mb-4 w-full rounded-md" loading="lazy" />
) : null);

export function FlashSale({ l, banners, phone }: { l: Landing; banners: string[]; phone: string }) {
  const [f1, f2, f3, f4] = l.features;
  const [i1, i2, i3, i4, i5, i6] = l.featureImages;
  const full = "flex min-h-screen flex-col justify-center py-[60px]";
  return (
    <>
      <section className={full}>
        <div className="container-x grid items-center gap-8 md:grid-cols-[7fr_5fr]">
          <div className="order-2 md:order-1"><ProductInfo l={l} phone={phone} /></div>
          <div className="order-1 md:order-2"><ProductGallery images={l.gallery} alt={l.name} below /></div>
        </div>
      </section>

      <section className="py-[60px]">
        <div className="container-x grid gap-4 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {banners.map((src) => <img key={src} src={src} alt="" className="w-full" />)}
        </div>
      </section>

      <section className={`${full} bg-[#222] text-white`}>
        <div className="container-x grid items-center gap-8 md:grid-cols-[1fr_2fr_1fr]">
          <div><Img src={i1} /><h2 className="mb-3 text-[150%] font-semibold text-white lg:text-[200%]">{f1.title}</h2><p>{f1.text}</p></div>
          <Img src={i2} />
          <div><Img src={i3} /><h2 className="mb-3 text-[150%] font-semibold text-white lg:text-[200%]">{f2.title}</h2><p>{f2.text}</p></div>
        </div>
      </section>

      <section className="py-[60px]">
        <div className="container-x grid items-center gap-8 md:grid-cols-2">
          <div className="grid items-center gap-6 md:grid-cols-[2fr_1fr]">
            <div><h2 className="mb-3 text-[150%] font-semibold text-black lg:text-[200%]">{f3.title}</h2><p>{f3.text}</p></div>
            <Img src={i4} />
            <Img src={i5} />
            <div><h2 className="mb-3 text-[150%] font-semibold text-black lg:text-[200%]">{f4.title}</h2><p>{f4.text}</p></div>
          </div>
          <Carousel autoplay={4000} arrows="gray">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {l.colorSlides.map((src) => <img key={src} src={src} alt="BuffBag" className="w-full rounded-md" />)}
          </Carousel>
        </div>
      </section>

      <section className={`${full} relative bg-cover bg-center text-white`} style={{ backgroundImage: `url(${l.specsBg})` }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="container-x relative grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="box-title !text-white">Câu hỏi thường gặp</h2>
            {l.faq.map((x, k) => (
              <details key={x.q} open={k === 0} className="border-b border-white/10 last:border-0">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-[110%] font-normal lg:text-[130%]">{x.q}<span className="acc-plus text-2xl transition">+</span></summary>
                <p className="pb-5">{x.a}</p>
              </details>
            ))}
          </div>
          <div>
            <h2 className="box-title !text-white">Thông số sản phẩm</h2>
            <table className="w-full border-collapse bg-white/10">
              <tbody>
                {l.specs.map((s) => (
                  <tr key={s.k}>
                    <th className="w-[30%] border border-white/20 bg-white/50 px-5 py-[15px] text-left align-top font-semibold text-[#222]">{s.k}</th>
                    <td className="border border-white/20 bg-white/10 px-5 py-[15px] align-top">{s.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={full}>
        <div className="container-x grid items-center gap-8 lg:grid-cols-2">
          <Img src={i6 ?? l.gallery[0]} />
          <ProductInfo l={l} phone={phone} />
        </div>
      </section>
    </>
  );
}
