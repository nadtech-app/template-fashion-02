import Link from "next/link";
import { site } from "@/lib/data";

const icons: Record<string, React.ReactNode> = {
  facebook: <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.5 1.5-1.5H17V2h-2.6C11.6 2 11 3.8 11 6v2H9v3h2v11h3V11h2.4l.6-3z" /></svg>,
  messenger: <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M12 2C6.4 2 2 6.1 2 11.5c0 2.9 1.3 5.4 3.4 7.1V22l3.1-1.7c1.1.3 2.3.5 3.5.5 5.6 0 10-4.1 10-9.5S17.6 2 12 2zm1 12.6-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.5 5.8z" /></svg>,
  zalo: <span className="text-[10px] font-bold">Zalo</span>,
};

export function Footer() {
  const { contact, footer, logo } = site;
  return (
    <footer className="mt-auto bg-footer pt-[60px] text-[#555]">
      <div className="container-x grid grid-cols-1 gap-8 md:grid-cols-3 xl:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <div className="md:col-span-2 xl:col-span-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="Logo" className="mb-4 h-10 w-auto" />
          <p className="mb-1 font-normal text-black">Hotline CSKH (24/7):</p>
          <a href={`tel:${contact.phone}`} className="mb-4 block text-[30px] font-medium leading-tight text-black">{contact.phoneDisplay}</a>
          <address className="mb-3 not-italic">Địa chỉ: {contact.address}</address>
          <p>Email: <a href={`mailto:${contact.email}`} className="font-normal text-black">{contact.email}</a></p>
        </div>
        {footer.columns.map((col) => (
          <div key={col.title}>
            <p className="relative mb-[30px] text-[120%] font-semibold uppercase text-black after:absolute after:-bottom-[5px] after:left-0 after:h-0.5 after:w-[50px] after:bg-primary">{col.title}</p>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.title}><Link href={l.href} className="font-normal hover:text-primary">{l.title}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="relative mb-[30px] text-[120%] font-semibold uppercase text-black after:absolute after:-bottom-[5px] after:left-0 after:h-0.5 after:w-[50px] after:bg-primary">Kết nối với chúng tôi</p>
          <ul className="mb-4 flex flex-wrap gap-2.5">
            {footer.social.map((s) => (
              <li key={s.title}>
                <a href={s.href} title={s.title} target="_blank" rel="noopener" className="flex size-10 items-center justify-center rounded-full border border-[#ddd] text-black transition hover:border-primary hover:bg-primary hover:text-white">{icons[s.icon]}</a>
              </li>
            ))}
          </ul>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={footer.badge} alt="Thông báo Website với Bộ Công Thương" className="w-[150px]" />
        </div>
      </div>
      <div className="mt-12 border-t border-line py-5 text-center text-[90%]">
        <p className="container-x">
          Copyright© 2026 - BuffBag ·{" "}
          <a href="https://nadtech.app/" target="_blank" rel="noopener" className="font-normal text-black hover:text-primary">Design &amp; development by NAD</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a>
        </p>
      </div>
    </footer>
  );
}
