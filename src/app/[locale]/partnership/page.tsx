import Image from "next/image";
import { notFound } from "next/navigation";
import PartnershipForm from "@/components/PartnershipForm";
import StrengthsMobile from "@/components/StrengthsMobile";
import WebMotion from "@/components/WebMotion";
import { partnership as p } from "@/data/partnershipPage";
import { getDictionary, hasLocale } from "@/lib/i18n";

/** How We Collaborate 手机版图标：业务 / 品牌营销 / 教育 */
const collaborateIcons = [
  "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  "M4 10v4h3l9 5V5l-9 5H4zM19 9.5a4 4 0 0 1 0 5M8 14l1 5h3",
  "M2 9l10-5 10 5-10 5L2 9zM6 11v5c3 3 9 3 12 0v-5M22 9v6",
];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/partnership">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { title: getDictionary(locale).partnership.title };
}

export default async function PartnershipPage({
  params,
}: PageProps<"/[locale]/partnership">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const eyebrow = (text: string) => (
    <p className="mb-[var(--space-eyebrow-gap)] text-sm font-medium tracking-widest t-faint">
      {text}
    </p>
  );
  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <WebMotion>
      {/* 01 Hero */}
      <section className="l-section l-bg-dark relative overflow-hidden py-24 lg:py-32">
        <Image
          src="/images/partnership-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30"
        />
        <div className="l-container relative">
          <div>
            {eyebrow(p.hero.label[locale])}
            <h1 className="max-w-4xl text-5xl leading-[1.05] font-bold text-balance max-md:text-[1.75rem] max-md:leading-[1.15] sm:text-7xl">
              {p.hero.title[locale]}
            </h1>
            <p className="mt-[var(--space-heading-gap)] max-w-2xl text-lg t-muted">
              {p.hero.body[locale]}
            </p>
            <a
              href="#contact"
              className="btn-primary mt-[var(--space-action-gap)] inline-block rounded-sm px-6 py-3 font-medium hover:opacity-90"
            >
              {p.hero.cta[locale]} →
            </a>
          </div>
        </div>
      </section>

      {/* 02 Why OSSC */}
      <section id="why" className="l-section l-bg-white scroll-mt-16">
        <div className="l-container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            {eyebrow(p.why.label[locale])}
            <h2 className="text-3xl leading-[1.1] font-bold text-balance sm:text-5xl">
              {p.why.title[locale]}
            </h2>
          </div>
          <div className="grid gap-5 text-lg t-muted lg:pt-9">
            {p.why.body.map((b) => (
              <p key={b.en}>{b[locale]}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Our strengths */}
      <section id="strengths" className="l-section l-bg-gray scroll-mt-16">
        <div className="l-container">
          {eyebrow(p.strengths.label[locale])}
          <h2 className="max-w-3xl text-3xl leading-[1.1] font-bold text-balance sm:text-5xl">
            {p.strengths.title[locale]}
          </h2>
          <p className="mt-[var(--space-heading-gap)] max-w-2xl text-lg t-muted">
            {p.strengths.body[locale]}
          </p>
          <StrengthsMobile
            items={p.strengths.items.map((it) => ({
              title: it.title[locale],
              desc: it.mobileDesc[locale],
            }))}
          />
          <div className="l-cards mt-[var(--space-block-gap)] max-md:!hidden lg:!grid-cols-3">
            {p.strengths.items.map((it, i) => (
              <div
                key={it.title.en}
                data-rise
                className="rounded-[20px] bg-[#282f83] p-7 text-white"
              >
                <p className="text-sm font-medium text-white/60">{num(i)}</p>
                <h3 className="mt-6 text-xl font-bold">{it.title[locale]}</h3>
                <p className="mt-3 leading-relaxed text-white/75">
                  {it.desc[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 How we collaborate */}
      <section id="collaborate" className="l-section l-bg-white scroll-mt-16">
        <div className="l-container">
          {eyebrow(p.collaborate.label[locale])}
          <h2 className="max-w-3xl text-3xl leading-[1.1] font-bold text-balance sm:text-5xl">
            {p.collaborate.title[locale]}
          </h2>
          <p className="mt-[var(--space-heading-gap)] max-w-2xl text-lg t-muted">
            {p.collaborate.body[locale]}
          </p>
          {/* 手机版：折叠清单，直接放在背景上 */}
          <div className="mt-6 border-t border-line md:hidden">
            {p.collaborate.items.map((it, i) => (
              <details
                key={it.title.en}
                name="collaborate"
                open={i === 0}
                className="group border-b border-line"
              >
                <summary className="flex cursor-pointer list-none items-center gap-3.5 py-5 font-bold leading-snug [&::-webkit-details-marker]:hidden">
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="h-8 w-8 shrink-0 text-[#282f83]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={collaborateIcons[i]} />
                  </svg>
                  <h3 className="flex-1">{it.title[locale]}</h3>
                  <span
                    aria-hidden
                    className="text-2xl font-normal leading-none text-[#282f83]"
                  >
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="-mt-1 pb-5 pl-[46px] text-sm leading-relaxed t-muted">
                  {it.desc[locale]}
                </p>
              </details>
            ))}
          </div>
          <ul className="mt-[var(--space-block-gap)] border-t border-line max-md:hidden">
            {p.collaborate.items.map((it, i) => (
              <li
                key={it.title.en}
                className="grid gap-3 border-b border-line py-8 sm:grid-cols-[5rem_1fr_1.2fr] sm:gap-8"
              >
                <span className="text-3xl font-bold text-[#282f83]">
                  {num(i)}
                </span>
                <h3 className="text-xl font-bold">{it.title[locale]}</h3>
                <p className="leading-relaxed text-[#857d75]">
                  {it.desc[locale]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 Contact —— 背景分配同 About：米白 / 白交替；-mb-20 抵消页脚的 mt-20 */}
      <section
        id="contact"
        className="l-section l-bg-gray relative md:-mb-20 scroll-mt-16"
      >
        <div className="l-container grid gap-12 max-md:gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            {eyebrow(p.contact.label[locale])}
            <h2 className="text-4xl leading-[1.05] font-bold text-balance sm:text-6xl">
              {p.contact.title[locale]}
            </h2>
            <p className="mt-[var(--space-heading-gap)] max-w-md text-lg t-muted max-md:hidden">
              {p.contact.body[locale]}
            </p>
            <p className="mt-3 t-muted md:hidden">
              {p.contact.mobileBody[locale]}
            </p>
            <a
              data-rise
              href={`/${locale}/contact`}
              className="mt-[var(--space-action-gap)] inline-block rounded-sm border border-[#282f83]/40 px-6 py-3 font-medium text-[#282f83] hover:bg-[#282f83]/5 max-md:hidden"
            >
              {p.contact.cta[locale]} →
            </a>
          </div>
          <div data-rise>
            <PartnershipForm locale={locale} />
          </div>
        </div>
      </section>
    </WebMotion>
  );
}
