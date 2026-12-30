import Image from "next/image";
import Link from "next/link";
import { servicesByDisplay } from "@/data/services";
import { offices } from "@/data/site";
import type { Dictionary, Locale } from "@/lib/i18n";

export default function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const company = [
    { href: `/${locale}/city`, label: t.nav.city },
    { href: `/${locale}/news`, label: t.nav.news },
    { href: `/${locale}/partnership`, label: t.nav.partnership },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/career`, label: t.nav.career },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];
  // 业务线平分两列
  const half = Math.ceil(servicesByDisplay.length / 2);
  const serviceCols = [
    servicesByDisplay.slice(0, half),
    servicesByDisplay.slice(half),
  ];
  const labelClass =
    "mb-3 text-[0.72rem] font-semibold tracking-[0.1em] text-white/50 uppercase";
  const linkClass = "text-[0.9rem] text-white/80 transition-colors hover:text-white";

  // 手机版：两组折叠链接
  const mobileGroups = [
    {
      title: t.footer.explore,
      links: [
        { href: `/${locale}/services`, label: t.footer.services },
        ...company.slice(0, 3),
      ],
    },
    { title: t.footer.company, links: company.slice(3) },
  ];
  const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;

  // 桌面版办公室联系方式
  const officeList = offices.map((o) => (
    <li key={o.phone} className="text-[0.8rem] leading-relaxed">
      <p className="font-semibold text-white">{o.name[locale]}</p>
      <p className="text-white/60">{o.address}</p>
      <a href={tel(o.phone)} className={linkClass}>
        {o.phone}
      </a>
    </li>
  ));

  return (
    <footer className="bg-[var(--surface-dark)] pt-10 text-white md:mt-20 md:pt-12">
      {/* 手机端：链接按组折叠 */}
      <div className="px-5 md:hidden">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <Image src="/logo.png" alt="" width={36} height={36} className="rounded-md" />
          <span className="font-heading text-lg font-semibold">
            {t.siteName}
          </span>
        </Link>

        <div className="mt-5 border-t border-white/15">
          {mobileGroups.map((g) => (
            <details key={g.title} name="footer" className="group border-b border-white/15">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-medium [&::-webkit-details-marker]:hidden">
                {g.title}
                <span aria-hidden className="text-xl leading-none text-white/70">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <ul className="grid grid-cols-2 gap-x-6 pb-3">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={`block py-2 ${linkClass}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <ul className="mt-5 grid gap-4">
          {offices.map((o) => (
            <li key={o.phone} className="text-sm leading-relaxed">
              <p>
                <span className="font-semibold">{o.name[locale]}</span>
                {" · "}
                <a href={tel(o.phone)} className="font-medium">
                  {o.phone}
                </a>
              </p>
              <p className="text-white/60">{o.address}</p>
            </li>
          ))}
        </ul>

        <p className="py-5 text-xs text-white/45">
          © 2026 {t.siteName} · {t.footer.rights}
        </p>
      </div>
      <div className="mx-auto max-w-[1180px] px-[clamp(20px,5vw,56px)] max-md:hidden">
        <div className="flex flex-wrap justify-between gap-8 border-b border-white/15 pb-10">
          <div>
            <div className={labelClass}>{t.footer.services}</div>
            <div className="grid grid-cols-2 gap-x-10 sm:gap-x-14">
              {[serviceCols[0], serviceCols[1]].map((col, i) => (
                <ul key={i} className="grid content-start gap-2">
                  {col.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/${locale}/services/${s.slug}`} className={linkClass}>
                        {s.name[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <div className="min-w-[200px]">
            <div className={labelClass}>{t.footer.company}</div>
            <ul className="grid gap-2">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="max-w-[18rem]">
            <div className={labelClass}>{t.nav.contact}</div>
            <ul className="grid gap-4">{officeList}</ul>
          </div>
        </div>
        <p className="pt-6 text-[0.66rem] leading-[1.6] text-white/45">
          © 2026 {t.siteName} · {t.footer.rights}
        </p>
        <div className="overflow-hidden pt-7 pb-5 text-center">
          <div className="font-heading text-[clamp(3.2rem,14vw,11rem)] leading-none font-extrabold tracking-[-0.02em] whitespace-nowrap">
            {t.footer.wordmark}
          </div>
        </div>
      </div>
    </footer>
  );
}
