import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cities } from "@/data/cities";
import { servicesByDisplay } from "@/data/services";
import HeaderShell from "./HeaderShell";
import LanguageSwitch from "./LanguageSwitch";
import MobileMenu from "./MobileMenu";
import NavDropdown from "./NavDropdown";

export default function Header({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  const serviceItems = servicesByDisplay.map((s) => ({
    href: `/${locale}/services/${s.slug}`,
    label: s.name[locale],
  }));
  const cityItems = cities.map((c) => ({
    href: c.url || `/${locale}/city/${c.slug}`,
    label: c.name[locale],
  }));
  const links = [
    { href: `/${locale}/services`, label: t.nav.services, children: serviceItems },
    { href: `/${locale}/city`, label: t.nav.city, children: cityItems },
    { href: `/${locale}/news`, label: t.nav.news },
    { href: `/${locale}/partnership`, label: t.nav.partnership },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/career`, label: t.nav.career },
  ];
  const cta = { href: `/${locale}/contact`, label: t.nav.contact };

  return (
    <HeaderShell className="relative top-0 z-40 md:sticky border-b border-line bg-white/90 max-md:border-b-0 backdrop-blur-[10px]">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-[clamp(20px,5vw,56px)] py-[18px]">
        <Link
          href={`/${locale}`}
          aria-label={t.siteName}
          className="flex shrink-0 items-center max-md:h-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt={t.siteName} width={40} height={40} className="h-10 w-10 max-md:h-8 max-md:w-8" />
        </Link>
        <nav className="hidden items-center gap-[clamp(12px,1.8vw,22px)] md:flex">
          {links.map((l) => {
            const linkClass =
              "border-b border-transparent px-0.5 py-1 text-[0.86rem] font-medium whitespace-nowrap text-ink-soft transition-colors hover:border-accent hover:text-foreground";
            if (!l.children) {
              return (
                <Link key={l.href} href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              );
            }
            return (
              <NavDropdown
                key={l.href}
                href={l.href}
                label={l.label}
                items={l.children}
                linkClass={linkClass}
              />
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href={cta.href}
            className="hidden rounded-sm bg-accent px-[18px] py-2.5 text-[0.85rem] font-semibold whitespace-nowrap text-white hover:opacity-85 md:inline-block"
          >
            {cta.label}
          </Link>
          <LanguageSwitch locale={locale} label={t.lang.switchTo} />
          <MobileMenu links={[...links, cta]} />
        </div>
      </div>
    </HeaderShell>
  );
}
