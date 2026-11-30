import Link from "next/link";
import { FileCheck2, RotateCw, ShieldCheck, Truck } from "lucide-react";
import { getPosts, getProducts, home } from "@/lib/data";
import { Carousel } from "@/components/sites/buffbag/Carousel";
import { NewsCard, NewsRow, ProductCard } from "@/components/sites/buffbag/Cards";

const benefitIcons = [Truck, FileCheck2, RotateCw, ShieldCheck];

export default function Home() {
  const news = getPosts(home.news.posts);
  return (
    <>
      {/* Hero slider sits under the transparent header */}
      <section className="xl:-mt-[70px]">
        <Carousel autoplay={5000} arrows="white" dots>
          {home.banners.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" className="block w-full" />
          ))}
        </Carousel>
      </section>

      <section className="py-5 xl:py-10">
        <div className="container-x grid grid-cols-2 gap-x-4 xl:grid-cols-4">
          {home.benefits.map((b, i) => {
            const Icon = benefitIcons[i];
            return (
              <div key={b.title} className="flex items-center gap-3 py-2.5 xl:py-5">
                <Icon className="size-8 shrink-0 text-primary xl:size-11" strokeWidth={1.3} />
                <h4 className="text-[100%] font-medium text-black xl:text-[105%]">{b.title}</h4>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="container-x mb-12 grid gap-4 md:grid-cols-3">
          <div className="relative overflow-hidden rounded-md md:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={home.promo.image} alt="" className="h-full min-h-[200px] w-full object-cover xl:max-h-[430px]" />
            <div className="absolute inset-0 flex items-center p-5 xl:p-10">
              <div className="text-white">
                <h4 className="mb-2 text-[180%] font-semibold xl:text-[250%]">{home.promo.title}</h4>
                <p className="mb-5 text-[90%] font-normal">{home.promo.desc}</p>
                <Link href={home.promo.href} className="inline-block rounded-md border border-[#333] bg-white px-4 py-2 text-xs font-medium uppercase text-[#333] hover:bg-primary hover:text-white">{home.promo.cta}</Link>
              </div>
            </div>
          </div>
          <Link href={home.promo.side.href} title="Khám phá" className="group overflow-hidden rounded-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={home.promo.side.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          </Link>
        </div>
      </section>

      <section className="bg-soft py-[60px]">
        <div className="container-x">
          <h2 className="box-title">{home.featured.title}</h2>
          <div className="-mx-2.5">
            <Carousel item="w-1/2 px-2.5 xl:w-1/4" arrows="gray">
              {getProducts(home.featured.products).map((p) => <ProductCard key={p.slug} p={p} />)}
            </Carousel>
          </div>
        </div>
      </section>

      <section className="py-[60px]">
        <div className="container-x">
          <h2 className="box-title">{home.latest.title}</h2>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5">
            {getProducts(home.latest.products).map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="pb-[60px] pt-5">
        <div className="container-x grid gap-4 md:grid-cols-2 xl:gap-5">
          {home.bannerList.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" className="w-full rounded-md" />
          ))}
        </div>
      </section>

      <section className="pb-[60px]">
        <div className="container-x">
          <h4 className="box-title">{home.news.title}</h4>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {news.slice(0, 2).map((p) => <NewsCard key={p.slug} p={p} />)}
            <div className="flex flex-col gap-5 md:col-span-2 xl:col-span-1">
              {news.slice(2).map((p) => <NewsRow key={p.slug} p={p} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[60px]">
        <div className="container-x">
          <p className="box-title">{home.partners.title}</p>
          <div className="-mx-1.5">
            <Carousel item="w-1/3 px-1.5 md:w-1/6 xl:w-[11.11%]" arrows="gray">
              {home.partners.logos.map((src) => (
                <div key={src} className="flex h-[60px] items-center justify-center rounded-md border border-line bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section>
    </>
  );
}
