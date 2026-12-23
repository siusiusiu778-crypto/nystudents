import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import WebMotion from "@/components/WebMotion";
import type { CityPageData } from "@/data/cityPages";
import { getDictionary, type Locale } from "@/lib/i18n";

const num = (i: number) => String(i + 1).padStart(2, "0");

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent/70">{children}</p>;
}

/** 整屏大图首屏，文字压在左下角（各城市页共用） */
export function CityHero({
  d,
  locale,
  shortName,
}: {
  d: CityPageData;
  locale: Locale;
  shortName: string;
}) {
  const t = getDictionary(locale);
  return (
    <section className="relative flex h-[calc(100svh-77px)] min-h-[34rem] items-end overflow-hidden bg-[#1c1c22] text-white">
      <div className="absolute inset-0">
        <ImageSlot src={d.image} alt={shortName} t={t} className="h-full" priority sizes="100vw" quality={90} />
      </div>
      {/* 底部与左侧压暗，保证白字可读 */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/35 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 sm:pb-16">
        <Link href={`/${locale}/city`} className="text-sm text-white/80 hover:text-white">
          ← {t.city.title}
        </Link>
        <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-white/80">{`${shortName} · ${d.eyebrow[locale]}`}</p>
        <h1 className="mt-4 max-w-3xl whitespace-pre-line text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">{d.hero.title[locale]}</h1>
        <p className="mt-5 max-w-xl leading-relaxed text-white/85">{d.hero.body[locale]}</p>
        <a href="#local" className="mt-7 inline-block rounded-full bg-white px-8 py-3.5 font-medium text-[#1c1c22] hover:opacity-90">
          {d.hero.cta[locale]} ↓
        </a>
      </div>
    </section>
  );
}

/** 城市详情页：整屏大图 → 本地服务列表 → 大字宣言 → 人群手风琴 → 联系卡片 */
export default function CityPage({
  d,
  locale,
  shortName,
}: {
  d: CityPageData;
  locale: Locale;
  shortName: string;
}) {
  const t = getDictionary(locale);
  return (
    <WebMotion>
      <CityHero d={d} locale={locale} shortName={shortName} />

      {/* 本地服务：左侧标题吸顶，右侧一行一项（文字 + 横图） */}
      <section id="local" className="scroll-mt-16 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-[4fr_8fr] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            <Eyebrow>{d.services.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance">{d.services.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.services.body[locale]}</p>
          </div>
          <ul className="border-t border-line">
            {d.services.items.map((s, i) => (
              <li key={s.title.en} className="grid items-center gap-5 border-b border-line py-6 sm:grid-cols-[1fr_14rem] sm:gap-8">
                <div>
                  <p className="text-sm text-accent">{num(i)}</p>
                  <h3 className="mt-2 text-xl font-semibold">{s.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                </div>
                <ImageSlot src={s.image} alt="" t={t} className="aspect-[16/10] rounded-2xl" sizes="(min-width: 640px) 300px, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 为什么加入：居中大字宣言 + 一排三点 */}
      <section className="bg-[#f6f6f4]">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
          <Eyebrow>{d.why.label[locale]}</Eyebrow>
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-balance sm:text-5xl">{d.why.title[locale]}</h2>
          <p className="mx-auto mt-5 max-w-xl text-ink-soft">{d.why.body[locale]}</p>
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {d.why.items.map((a) => (
              <li key={a.title.en} className="mx-auto max-w-xs">
                <span aria-hidden className="mx-auto block h-px w-10 bg-accent" />
                <h3 className="mt-5 text-lg font-semibold">{a.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 适合谁：左图 + 右侧手风琴（同名 details 一次只展开一项） */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
          <ImageSlot src={d.who.image} alt="" t={t} className="aspect-[4/3] rounded-[2rem] md:aspect-[4/5]" sizes="(min-width: 768px) 800px, 130vw" quality={90} />
          <div>
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
            <div className="mt-8 border-b border-line">
              {d.who.items.map((w, i) => (
                <details key={w.title.en} name="who" open={i === 0} className="group border-t border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {w.title[locale]}
                    <span aria-hidden className="text-2xl font-normal leading-none text-accent transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 联系本地团队：一整块深色卡片（-mb-20 抵消页脚的 mt-20，卡片下方留白） */}
      <section className="-mb-20 bg-white pb-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-[2rem] bg-[#1c1c22] px-6 py-12 text-white sm:px-12 sm:py-16">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">{d.contact.label[locale]}</p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-3xl font-bold text-balance sm:text-5xl">{d.contact.title[locale]}</h2>
              <Link href={`/${locale}/contact`} className="inline-block rounded-full bg-white px-8 py-3.5 font-medium text-[#1c1c22] hover:opacity-90">
                {d.contact.cta[locale]}
              </Link>
            </div>
            <dl className="mt-12 grid gap-8 border-t border-white/20 pt-8 md:grid-cols-3">
              {d.contact.items.map((c) => (
                <div key={c.title.en}>
                  <dt className="font-semibold">{c.title[locale]}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/70">{c.desc[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </WebMotion>
  );
}
