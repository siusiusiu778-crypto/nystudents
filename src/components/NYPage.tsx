import Link from "next/link";
import ImageSlot from "@/components/ImageSlot";
import WebMotion from "@/components/WebMotion";
import type { CityPageData } from "@/data/cityPages";
import { nyPage as g } from "@/data/nyPage";
import { getDictionary, type Locale } from "@/lib/i18n";

const H2 = "mt-4 text-3xl font-bold text-balance sm:text-4xl";
const num = (i: number) => String(i + 1).padStart(2, "0");

/** 服务图标：房子、纸箱、医疗十字、学位帽、公文包、对话气泡 */
const ICONS = {
  home: "M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6",
  box: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8",
  health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  cap: "M22 9 12 5 2 9l10 4 10-4v6M6 10.6V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.4",
  briefcase: "M3 8h18v12H3zM9 8V5h6v3M3 13h18",
  chat: "M4 5h16v11H9l-5 4z",
};

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent/70">{children}</p>;
}

/** 纽约页：整屏大图 → 简介 → 三列服务卡 → 理念三张竖图 → 人群时间线 → 品牌图文 → 了解更多 */
export default function NYPage({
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
      {/* 首屏：电脑版照片铺满、左侧蓝色渐变压字；手机版照片在上、白卡片压住下缘 */}
      <section className="relative bg-white md:h-[calc(100svh-77px)] md:min-h-[34rem] md:overflow-hidden">
        <div className="h-[58svh] md:absolute md:inset-y-0 md:right-0 md:left-[12%] md:h-auto">
          <ImageSlot src={g.heroImage} alt={shortName} t={t} className="h-full" priority sizes="(min-width: 768px) 100vw, 180vw" quality={90} />
        </div>
        {/* 实色部分要盖过照片左边缘（12%），否则会露出一条接缝 */}
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[44%] bg-gradient-to-r from-accent from-40% via-accent/75 via-68% to-transparent md:block" />
        <div className="relative mx-4 -mt-12 rounded-[1.75rem] bg-white p-6 shadow-xl md:absolute md:inset-y-0 md:left-0 md:m-0 md:flex md:max-w-[48%] md:flex-col md:justify-center md:rounded-none md:bg-transparent md:py-0 md:pr-0 md:pl-12 md:text-white md:shadow-none md:[text-shadow:0_1px_12px_rgb(0_0_0/0.35)]">
          <Link href={`/${locale}/city`} className="text-sm text-ink-soft hover:text-accent md:text-white/80 md:hover:text-white">
            ← {t.city.title}
          </Link>
          <h1 className="mt-4 whitespace-pre-line text-balance text-[1.75rem] font-bold leading-[1.2] tracking-tight xl:text-4xl">{g.hero.title[locale]}</h1>
          <p className="mt-3 leading-relaxed text-ink-soft md:mt-5 md:max-w-sm md:text-white/85">{g.hero.body[locale]}</p>
          <a href="#local" className="mt-5 inline-block self-start rounded-full bg-accent px-7 py-3 font-medium text-white hover:opacity-90 md:mt-7 md:bg-white md:text-accent md:[text-shadow:none]">
            {g.hero.cta[locale]} ↓
          </a>
        </div>
      </section>

      {/* 简介：两段大字正文 */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:py-20 md:grid-cols-2 md:gap-16">
          {g.intro.map((p) => (
            <p key={p.en} className="text-lg leading-relaxed">{p[locale]}</p>
          ))}
        </div>
      </section>

      {/* 核心服务：三列对齐，统一浅灰底；卡片用精简版介绍（brief），四行以内 */}
      <section id="local" className="scroll-mt-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <Eyebrow>{g.services.label[locale]}</Eyebrow>
          <h2 className={H2}>{g.services.title[locale]}</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.services.items.map((s) => (
              <li key={s.title.en}>
                <div className="h-full rounded-[2rem] bg-[#f6f6f4] p-6 transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-accent">
                    <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={ICONS[s.icon]} />
                    </svg>
                  </span>
                  <h3 className="mt-6 text-base font-semibold leading-snug lg:text-[0.9rem] xl:text-base">{s.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/65">{s.brief[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 服务理念：三张竖图并排（窄屏上下排列） */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div>
            <Eyebrow>{g.approach.label[locale]}</Eyebrow>
            <h2 className={H2}>{g.approach.title[locale]}</h2>
            <p className="mt-4 max-w-2xl text-ink-soft">{g.approach.body[locale]}</p>
          </div>
          {/* 桌面端用 subgrid：三张卡的标题、正文各自从同一高度开始 */}
          <ul className="mt-10 flex flex-col gap-3 md:grid md:h-[28rem] md:grid-cols-3 md:grid-rows-[1fr_auto] md:gap-y-0">
            {g.approach.items.map((a) => (
              <li key={a.title.en} className="relative h-72 overflow-hidden rounded-[1.5rem] text-white md:row-span-2 md:grid md:h-auto md:grid-rows-subgrid">
                <div className="absolute inset-0">
                  <ImageSlot src={a.image} alt="" t={t} className="h-full" sizes="(min-width: 768px) 700px, 100vw" quality={90} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:contents">
                  <h3 className="text-base font-semibold md:relative md:self-end md:px-5 md:text-[0.8rem] lg:text-[0.9rem] xl:text-base">{a.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85 md:relative md:px-5 md:pb-5">{a.desc[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 服务人群：横向时间线，四个阶段由一条线串起（窄屏改为竖向） */}
      <section className="bg-[#f6f6f4]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <Eyebrow>{g.audience.label[locale]}</Eyebrow>
          <h2 className={H2}>{g.audience.title[locale]}</h2>
          <ul className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            {/* 横线穿过编号圆点中心 */}
            <span aria-hidden className="absolute top-6 right-0 left-0 hidden h-px bg-accent/25 md:block" />
            {g.audience.items.map((w, i) => (
              <li key={w.title.en} className="relative grid grid-cols-[3rem_1fr] gap-4 md:block">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-white text-sm font-semibold text-accent">{num(i)}</span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug md:mt-6">{w.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 本地与品牌资源：标题一行，下面左图右文 + 品牌列表（链接到各业务页） */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <Eyebrow>{g.network.label[locale]}</Eyebrow>
          <h2 className={H2}>{g.network.title[locale]}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            <ImageSlot src="/images/celehome-skyline.webp" alt="" t={t} className="aspect-[4/3] rounded-[2rem] md:aspect-auto md:h-full" sizes="(min-width: 768px) 800px, 130vw" quality={90} />
            <div>
              {g.network.body.map((p) => (
                <p key={p.en} className="mb-4 text-ink-soft">{p[locale]}</p>
              ))}
              <ul className="mt-8 border-t border-line">
                {g.network.brands.map((b) => (
                  <li key={b.slug} className="border-b border-line">
                    <Link href={`/${locale}/services/${b.slug}`} className="group flex items-center justify-between py-4 font-heading text-xl font-medium tracking-tight hover:text-accent">
                      {b.name}
                      <span aria-hidden className="text-accent transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 了解更多（-mb-20 抵消页脚的 mt-20） */}
      <section className="-mb-20 bg-[#f6f6f4]">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:py-28">
          <h2 className="text-3xl font-bold text-balance sm:text-5xl">{g.cta.title[locale]}</h2>
          <p className="mt-5 text-lg text-ink-soft">{g.cta.body[locale]}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`/${locale}/services`} className="rounded-full bg-accent px-8 py-3.5 font-medium text-white hover:opacity-90">
              {g.cta.button[locale]}
            </Link>
            <Link href={`/${locale}/contact`} className="rounded-full border border-black/15 px-8 py-3.5 font-medium hover:bg-white">
              {g.cta.contact[locale]}
            </Link>
          </div>
        </div>
      </section>
    </WebMotion>
  );
}
