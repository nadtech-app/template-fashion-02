import Link from "next/link";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, Plus } from "lucide-react";
import { getPosts, getProducts, home, products, site, type Page, type Post, type Product } from "@/lib/data";
import { PageHero } from "@/components/sites/buffbag/PageHero";
import { NewsCard, ProductCard } from "@/components/sites/buffbag/Cards";
import { BuyBox, ProductGallery } from "@/components/sites/buffbag/ProductView";
import { Listing } from "@/components/sites/buffbag/Listing";
import { CartView, ContactForm } from "@/components/sites/buffbag/Forms";
import { FlashSale } from "@/components/sites/buffbag/FlashSale";

const CART = "gio-hang.html";

export function PageView({ page }: { page: Page }) {
  switch (page.type) {
    case "products": return <ListingPage page={page} />;
    case "news": return (
      <>
        <PageHero title={page.title} crumbs={page.breadcrumb} />
        <div className="container-x grid gap-10 py-[60px] md:grid-cols-2 xl:grid-cols-4">
          {getPosts(page.posts).map((p) => <NewsCard key={p.slug} p={p} />)}
        </div>
      </>
    );
    case "author": return (
      <>
        <PageHero title={page.title} crumbs={page.breadcrumb} />
        <div className="container-x py-[60px]">
          <div className="mb-12 flex items-center gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={page.avatar} alt={page.title} className="size-32 rounded-full object-cover" />
            <div><p className="text-[150%] font-semibold text-black">{page.title}</p><p>{page.specialize}</p></div>
          </div>
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {getPosts(page.posts).map((p) => <NewsCard key={p.slug} p={p} />)}
          </div>
        </div>
      </>
    );
    case "contact": return <ContactPage page={page} />;
    case "landing": return <FlashSale l={page.landing!} banners={home.bannerList} phone={site.contact.phone} />;
    default: return (
      <>
        <PageHero title={page.title} crumbs={page.breadcrumb} />
        <div className="container-x py-[60px]">
          <div className="detail-content mx-auto max-w-[900px]" dangerouslySetInnerHTML={{ __html: page.bodyHtml ?? "" }} />
        </div>
      </>
    );
  }
}

function ListingPage({ page }: { page: Page }) {
  const { categories, tags } = site.sidebar;
  const before = (
    <>
      <p className="side-title">Danh mục</p>
      <ul className="space-y-3">
        {categories.map((c) => (
          <li key={c.href}>
            {c.children.length ? (
              <details open={c.children.some((x) => x.href === `/${page.path}`)}>
                <summary className="flex cursor-pointer items-center justify-between">
                  <Link href={c.href} className="font-normal text-[#333] hover:text-primary">{c.title}</Link>
                  <span className="acc-plus flex size-6 items-center justify-center rounded-full bg-soft transition"><Plus size={14} /></span>
                </summary>
                <ul className="mt-2 space-y-2 pl-3">
                  {c.children.map((x) => <li key={x.href}><Link href={x.href} className={`text-[95%] font-normal hover:text-primary ${x.href === `/${page.path}` ? "text-primary" : "text-[#333]"}`}>{x.title}</Link></li>)}
                </ul>
              </details>
            ) : (
              <Link href={c.href} className={`font-normal hover:text-primary ${c.href === `/${page.path}` ? "text-primary" : "text-[#333]"}`}>{c.title}</Link>
            )}
          </li>
        ))}
      </ul>
    </>
  );
  const after = (
    <>
      <p className="side-title mt-10">Phổ biến</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => <Link key={t.title} href={t.href} className="rounded bg-soft px-2 py-1 font-normal text-[#333] hover:bg-primary hover:text-white">{t.title}</Link>)}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {page.sidebarBanner && <img src={page.sidebarBanner} alt="" className="mt-10 w-full rounded-md" />}
    </>
  );
  return (
    <>
      <PageHero title={page.title} crumbs={page.breadcrumb} />
      <Suspense><Listing items={getProducts(page.products)} before={before} after={after} /></Suspense>
    </>
  );
}

export function ProductPage({ p }: { p: Product }) {
  return (
    <>
      <PageHero title={p.name} crumbs={p.breadcrumb} />
      <section className="py-10 xl:py-[60px]">
        <div className="container-x grid gap-8 xl:grid-cols-2">
          <ProductGallery images={p.gallery} alt={p.name} />
          <div className="xl:pl-12">
            <BuyBox p={p} />
            <div className="mt-6">
              {p.sections.map((s) => (
                <details key={s.title} className="border-b border-line">
                  <summary className="flex cursor-pointer items-center justify-between py-5 text-[130%] font-medium text-black">
                    {s.title}<Plus className="acc-plus transition" size={22} strokeWidth={1.5} />
                  </summary>
                  <div className="detail-content pb-5" dangerouslySetInnerHTML={{ __html: s.html }} />
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      {p.related.length > 0 && (
        <section className="pb-[60px]">
          <div className="container-x">
            <h2 className="box-title">Sản phẩm liên quan</h2>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5">
              {getProducts(p.related).map((r) => <ProductCard key={r.slug} p={r} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function PostPage({ p }: { p: Post }) {
  return (
    <>
      <PageHero title={p.title} crumbs={p.breadcrumb} />
      <section className="py-[60px]">
        <article className="container-x max-w-[924px]">
          <header className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-4 text-[90%]">
            <span className="rounded bg-primary px-2 py-0.5 uppercase text-white">{p.category}</span>
            <span>Tác giả: <Link href={p.author.href} className="font-normal text-black hover:text-primary">{p.author.name}</Link></span>
            <time dateTime={p.datetime}>Cập nhật lúc: {p.date}</time>
          </header>
          <div className="detail-content" dangerouslySetInnerHTML={{ __html: p.bodyHtml }} />
        </article>
      </section>
      {p.related.length > 0 && (
        <section className="pb-[60px]">
          <div className="container-x">
            <p className="box-title">Bài viết liên quan</p>
            <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {getPosts(p.related).slice(0, 3).map((r) => <NewsCard key={r.slug} p={r} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function ContactPage({ page }: { page: Page }) {
  const c = site.contact;
  const info = [
    { icon: MapPin, label: "Địa chỉ", body: <a href={c.map} target="_blank" rel="noopener">{c.address}</a> },
    { icon: Phone, label: "Hotline (24/7)", body: <a href={`tel:${c.phone}`}>{c.phoneDisplay}</a> },
    { icon: Mail, label: "Email", body: <a href={`mailto:${c.email}`}>{c.email}</a> },
    { icon: Clock, label: "Thời gian làm việc", body: c.hours.map((h) => <span key={h} className="block">{h}</span>) },
  ];
  return (
    <>
      <PageHero title={page.title} crumbs={page.breadcrumb} />
      <section className="py-[60px]">
        <div className="container-x mb-12 grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            {info.map(({ icon: Icon, label, body }) => (
              <div key={label} className="flex items-center gap-5">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Icon size={24} /></span>
                <div><p className="font-medium text-black">{label}</p><div className="text-[#333]">{body}</div></div>
              </div>
            ))}
          </div>
          <div className="rounded-md border border-line p-6 shadow-sm md:p-12">
            <p className="mb-2 text-[150%] font-semibold text-black">Liên hệ với chúng tôi</p>
            <p className="mb-6">Nếu bạn có bất kỳ câu hỏi nào, vui lòng liên hệ với chúng tôi:</p>
            <ContactForm email={c.email} />
          </div>
        </div>
        <div className="container-x">
          <iframe src={c.mapEmbed} title="Bản đồ" width="100%" height="400" className="rounded-md border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}

export function Cart() {
  const catalog = products.map(({ slug, name, image, price, value }) => ({ slug, name, image, price, value }));
  return (
    <>
      <PageHero title="Giỏ hàng" crumbs={[{ href: "/", title: "Trang chủ" }, { href: `/${CART}`, title: "Giỏ hàng" }]} />
      <section className="container-x py-[60px]"><CartView catalog={catalog} email={site.contact.email} /></section>
    </>
  );
}
