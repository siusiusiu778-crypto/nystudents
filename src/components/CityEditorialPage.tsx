import Link from "next/link";
import ApproachTabs from "@/components/ApproachTabs";
import BrandIcons from "@/components/BrandIcons";
import IconGrid from "@/components/IconGrid";
import ImageSlot from "@/components/ImageSlot";
import WebMotion from "@/components/WebMotion";
import type { CityEditorial } from "@/data/nyPage";
import { getDictionary, type Locale } from "@/lib/i18n";

const H2 = "mt-4 text-3xl font-bold text-balance sm:text-4xl";
const HERO_SHADE = "linear-gradient(to right, rgb(0 0 0 / 0.55) 0%, rgb(0 0 0 / 0.4) 25%, rgb(0 0 0 / 0.18) 48%, rgb(0 0 0 / 0.04) 66%, transparent 80%)";
const num = (i: number) => String(i + 1).padStart(2, "0");

/** 服务图标：房子、纸箱、医疗十字、学位帽、公文包、对话气泡 */
const ICONS = {
  home: "M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6",
  box: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8",
  health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  cap: "M22 9 12 5 2 9l10 4 10-4v6M6 10.6V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.4",
  briefcase: "M3 8h18v12H3zM9 8V5h6v3M3 13h18",
  chat: "M4 5h16v11H9l-5 4z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
};

/** 特色活动手机端小卡片图标：音符、人群、优惠券 */
const HIGHLIGHT_ICONS = [
  "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7M18 15c2.5.7 4 2.8 4 6",
  "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10",
];

function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent/70">{children}</p>;
}

/** 纽约、波士顿共用版式：整屏大图 → 简介 → 三列服务卡 → 理念三张竖图 → 人群时间线 → 品牌图文 → 了解更多 */
export default function CityEditorialPage({
  g,
  locale,
  shortName,
  website,
}: {
  g: CityEditorial;
  locale: Locale;
  shortName: string;
  website?: string;
}) {
  const t = getDictionary(locale);
  return (
    <WebMotion>
      {/* 首屏：电脑版照片铺满、左侧淡黑渐变压字；手机版照片在上、白卡片压住下缘 */}
      <section className="relative bg-white md:h-[calc(100svh-77px)] md:min-h-[34rem] md:overflow-hidden">
        <div className="h-[40svh] md:absolute md:inset-0 md:h-auto">
          <ImageSlot src={g.heroImage} alt={shortName} t={t} className="h-full" priority sizes="(min-width: 768px) 100vw, 180vw" quality={90} />
        </div>
        {/* 多段缓降的渐变：照片铺满，左侧逐渐压深，没有明显的分界 */}
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[75%] md:block" style={{ background: HERO_SHADE }} />
        <div className="relative mx-4 -mt-24 rounded-[1.75rem] bg-white p-6 shadow-xl md:absolute md:inset-y-0 md:left-0 md:m-0 md:flex md:max-w-[56%] md:flex-col md:justify-center md:rounded-none md:bg-transparent md:py-0 md:pr-0 md:pl-12 md:text-white md:shadow-none md:[text-shadow:0_1px_12px_rgb(0_0_0/0.35)]">
          <Link href={`/${locale}/city`} className="text-sm text-ink-soft hover:text-accent md:text-white/80 md:hover:text-white">
            ← {t.city.title}
          </Link>
          <h1 className="mt-4 whitespace-pre-line text-balance text-[1.5rem] font-bold leading-[1.15] tracking-tight md:text-[2.75rem] xl:text-[3.25rem]">{g.hero.title[locale]}</h1>
          <p className="mt-3 leading-relaxed text-ink-soft md:mt-5 md:max-w-sm md:text-white/85">{g.hero.body[locale]}</p>
          <a href="#local" className="mt-5 inline-block self-start rounded-full bg-accent px-7 py-3 font-medium text-white hover:opacity-90 md:mt-7 md:bg-white md:text-accent md:[text-shadow:none]">
            {g.hero.cta[locale]} ↓
          </a>
        </div>
      </section>

      {/* 简介：有创立年份的城市用大号年份 + 正文，其余两到三段并排 */}
      <section className="bg-white">
        {g.since ? (
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:py-20 md:grid-cols-[2fr_3fr] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <p className="font-heading text-7xl font-bold leading-none tracking-tight text-accent sm:text-8xl lg:text-9xl">{g.since.year}</p>
              <p className="mt-4 text-lg font-medium">{g.since.caption[locale]}</p>
            </div>
            <div className="space-y-5 border-t border-line pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-16">
              {g.intro.map((p) => (
                <p key={p.en} className="text-lg leading-relaxed">{p[locale]}</p>
              ))}
            </div>
          </div>
        ) : (
          <div className={`mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:py-20 ${g.intro.length > 2 ? "md:grid-cols-3 md:gap-10" : "md:grid-cols-2 md:gap-16"}`}>
            {g.intro.map((p) => (
              <p key={p.en} className="text-lg leading-relaxed">{p[locale]}</p>
            ))}
          </div>
        )}
      </section>

      {/* 核心服务：三列对齐，统一浅灰底；卡片用精简版介绍（brief），四行以内 */}
      <section id="local" className="scroll-mt-16 bg-white max-md:bg-[#f6f6f4]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <Eyebrow>{g.services.label[locale]}</Eyebrow>
          <h2 className={H2}>{g.services.title[locale]}</h2>
          {/* 手机端清单：原生 details，同一时间只展开一项，默认展开第一项 */}
          <div className="mt-8 border-b border-line md:hidden">
            {g.services.items.map((s, i) => (
              <details key={s.title.en} name="city-services" open={i === 0} className="group border-t border-line">
                <summary className="flex cursor-pointer list-none items-center gap-3 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-accent">
                    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={ICONS[s.icon]} />
                    </svg>
                  </span>
                  <h3 className="min-w-0 flex-1 text-[15px] leading-snug font-semibold">{s.title[locale]}</h3>
                  <span aria-hidden className="text-xl text-accent group-open:hidden">+</span>
                  <span aria-hidden className="hidden text-xl text-accent group-open:inline">−</span>
                </summary>
                <p className="pb-4 pl-[3.25rem] text-sm leading-relaxed text-black/65">{s.brief[locale]}</p>
              </details>
            ))}
          </div>
          <ul className="mt-10 grid gap-5 max-md:hidden md:grid-cols-2 lg:grid-cols-3">
            {g.services.items.map((s) => (
              <li key={s.title.en}>
                <div className="h-full rounded-[2rem] bg-[#eef0f9] p-6 transition-transform duration-300 hover:-translate-y-1.5">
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

      {/* 城市特色活动（仅部分城市） */}
      {g.highlight && (
        <section className="bg-accent text-white">
          {/* 手机端：白底，照片铺满整宽，文字和标签在下面 */}
          <div className="bg-white pb-10 text-[#1d1d24] md:hidden">
            <ImageSlot src={g.highlight.image} alt="" t={t} className="aspect-[4/3]" sizes="100vw" quality={90} />
            <div className="px-4 pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent/70">{g.highlight.label[locale]}</p>
              <h2 className="mt-3 whitespace-pre-line text-3xl font-bold leading-tight">{g.highlight.title[locale]}</h2>
              <p className="mt-4 text-sm leading-relaxed text-black/65">{g.highlight.body[locale]}</p>
              <ul className="mt-6 grid grid-cols-3 gap-2">
                {g.highlight.tags.map((tag, i) => (
                  <li key={tag.en} className="rounded-2xl bg-[#eef0f9] px-2 py-4 text-center">
                    <svg aria-hidden viewBox="0 0 24 24" className="mx-auto h-6 w-6 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]} />
                    </svg>
                    <p className="mt-2 text-[13px] leading-snug font-semibold">{(tag.short ?? tag)[locale]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mx-auto grid max-md:hidden max-w-6xl items-center gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">{g.highlight.label[locale]}</p>
              <h2 className="mt-4 whitespace-pre-line text-4xl font-bold leading-tight sm:text-5xl">{g.highlight.title[locale]}</h2>
              <p className="mt-6 max-w-md leading-relaxed text-white/85">{g.highlight.body[locale]}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {g.highlight.tags.map((tag) => (
                  <li key={tag.en} className="rounded-full border border-white/30 px-4 py-2 text-sm">{tag[locale]}</li>
                ))}
              </ul>
            </div>
            <ImageSlot src={g.highlight.image} alt="" t={t} className="aspect-[4/3] rounded-[2rem]" sizes="(min-width: 768px) 560px, 100vw" quality={90} />
          </div>
        </section>
      )}

      {/* 服务理念：三张竖图并排（窄屏上下排列） */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div>
            <Eyebrow>{g.approach.label[locale]}</Eyebrow>
            <h2 className={H2}>{g.approach.title[locale]}</h2>
            <p className="mt-4 max-w-2xl text-ink-soft">{g.approach.body[locale]}</p>
          </div>
          {/* 桌面端用 subgrid：三张卡的标题、正文各自从同一高度开始 */}
          <ApproachTabs
            items={g.approach.items.map((a) => ({ tag: a.tag[locale], title: a.title[locale], short: a.short[locale], image: a.image }))}
          />
          <ul className="mt-10 gap-3 max-md:hidden md:grid md:h-[28rem] md:grid-cols-3 md:grid-rows-[1fr_auto] md:gap-y-0">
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
          {/* 手机端：2×2 白色卡片 */}
          <div className="[--accent-text:var(--accent)]">
            <IconGrid white items={g.audience.items.map((w) => ({ title: w.mobileTitle[locale], brief: w.mobileDesc[locale], icon: ICONS[w.icon] }))} />
          </div>
          <ul className="relative mt-12 grid gap-8 max-md:hidden md:grid-cols-4 md:gap-6">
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
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16" style={{ "--pos": g.network.imagePosition } as React.CSSProperties}>
            <ImageSlot src={g.network.image} alt="" t={t} className="aspect-[4/3] rounded-[2rem] md:aspect-auto md:h-full" imgClassName="object-cover object-[var(--pos)]" sizes="(min-width: 768px) 800px, 130vw" quality={90} />
            <div>
              {g.network.body.map((p) => (
                <p key={p.en} className="mb-4 text-ink-soft">{p[locale]}</p>
              ))}
              <BrandIcons brands={g.network.brands} locale={locale} />
              <ul className="mt-8 border-t border-line max-md:hidden">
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
      <section className="md:-mb-20 bg-[#f6f6f4]">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:py-28">
          <h2 className="whitespace-pre-line text-3xl font-bold text-balance sm:text-5xl">{g.cta.title[locale]}</h2>
          <p className="mt-5 text-lg text-ink-soft">{g.cta.body[locale]}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {website && (
              <a href={website} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-8 py-3.5 font-medium text-white hover:opacity-90">
                {t.city.visit} →
              </a>
            )}
            <Link href={`/${locale}/services`} className={`rounded-full px-8 py-3.5 font-medium ${website ? "border border-black/15 hover:bg-white max-md:hidden" : "bg-accent text-white hover:opacity-90"}`}>
              {g.cta.button[locale]}
            </Link>
            <Link href={`/${locale}/contact`} className={`rounded-full border border-black/15 px-8 py-3.5 font-medium hover:bg-white ${website ? "max-md:hidden" : ""}`}>
              {g.cta.contact[locale]}
            </Link>
          </div>
        </div>
      </section>
    </WebMotion>
  );
}
