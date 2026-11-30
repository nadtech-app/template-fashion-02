import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site, type Crumb } from "@/lib/data";

export function PageHero({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="relative bg-cover bg-center py-10 xl:py-[60px]" style={{ backgroundImage: `url(${site.breadcrumbBg})` }}>
      <div className="absolute inset-0 bg-black/70" />
      <div className="container-x relative text-center text-white">
        <h1 className="mb-2.5 text-[150%] font-semibold leading-tight xl:text-[200%]">{title}</h1>
        <ol className="flex flex-wrap justify-center gap-x-2 text-[90%] font-normal">
          {crumbs.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <ChevronRight size={12} />}
              <Link href={c.href} className="hover:underline">{c.title}</Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
