import Link from "next/link";
import Appear from "@/components/Appear";
import ImageSlot from "@/components/ImageSlot";
import { getDictionary, type Locale } from "@/lib/i18n";

// 排版沿用 Aura 页：Hero → 服务 → 理念 → 人群 → 专业资源 → CTA。配色用品牌蓝的浅色调
const SOFT = "bg-[var(--soft)]";
const SOFT2 = "bg-[var(--soft2)]";
const num = (i: number) => String(i + 1).padStart(2, "0");

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent-text)]/70">
      {children}
    </p>
  );
}

type Text = Record<Locale, string>;
type Item = { title: Text; desc: Text };

/** 业务线详情页（Aura 结构）所需文案，见 src/data/tsiPage.ts 等 */
export type BrandData = {
  /** 配色：主色（按钮、编号等强调）/ 浅灰底 / 深一档灰底；不填则用品牌蓝 + 白灰 */
  theme?: {
    accent: string;
    soft: string;
    soft2: string;
    approachBg?: string;
    ctaBg?: string;
    /** 按钮底色（可选，默认等于 accent）：只改按钮，不影响编号等强调色 */
    button?: string;
    /** Hero 底色（可选，默认等于 soft） */
    heroBg?: string;
    /** 专业资源区底色（可选，默认等于 soft） */
    networkBg?: string;
    /** 服务人群区底色（可选，默认白色） */
    whoBg?: string;
    /** 主色太浅、白字看不清时（如天寄线的黄色）：按钮上的文字颜色，默认白色 */
    onAccent?: string;
    /** 同上：编号、小标题等文字用的颜色，默认等于 accent */
    accentText?: string;
  };
  /** 核心业务区排版：默认四张错落卡片；"boxes" = 2×2 细边框白色卡片；"checklist" = 上下错落的白卡（顶部粗色边 + 打勾要点 + 卡片下方一句收获，取各项 points / outcome）；"bento" = 图片拼贴卡片（01 大图、02/03 右侧叠放、04 通栏；图片取各项 image，文字压在图片底部）；"rows" = 编号 / 标题 / 说明三栏的横排列表，细线分隔；"compare" = 两类产品并排对比表（取 services.compare） */
  servicesLayout?: "boxes" | "bento" | "checklist" | "rows" | "compare";
  /** 服务理念区排版：默认左标题右列表；"columns" = 居中标题 + 三栏（TSI 使用）；"numbered" = 默认排版 + 01/02 编号；"cards" = 标题 + 一行白色卡片；"panel" = 白底上的一块圆角色块（approachBg），内含标题与竖线分隔的三栏；"checks" = 左标题右卡片，每张卡片前带勾选框 */
  approachLayout?: "columns" | "numbered" | "cards" | "panel" | "checks";
  /** 服务人群区：默认 2×2 格子；"split" = 左图右文（图片取 whoImage，没填则用 Hero 图）；"row" = 一行四栏、竖线分隔；"list" = 两栏列表、浅底无框；"timeline" = 横向时间轴（各项可带阶段小标签 tag）；"stairs" = 阶梯卡片（底部对齐、逐级升高，最后一张主色填充；各项带 tag 与 chips） */
  whoLayout?: "split" | "row" | "list" | "timeline" | "stairs";
  whoImage?: string;
  /** "row" 排版时每栏上方加一张扁图（取各项 image，没填显示「图片待补充」） */
  whoRowImages?: boolean;
  /** "timeline" 排版时阶段标签用实心胶囊 */
  whoTagPill?: boolean;
  /** 核心业务之后的「步骤」区（可选）：空心大数字 + 箭头，一行四步 */
  steps?: { label: Text; title: Text; body: Text; items: Item[] };
  /** 为 true 时服务人群放在服务理念前面 */
  whoFirst?: boolean;
  eyebrow: Text;
  hero: { title: Text; cta: Text; body: Text; body2?: Text };
  services: {
    label: Text;
    title: Text;
    body: Text;
    items: (Item & { image?: string; points?: Record<Locale, string[]>; outcome?: Text })[];
    /** 对比表（"compare" 排版用）：两列产品名 + 若干行 */
    compare?: { columns: [Text, Text]; rows: { label: Text; cells: [Text, Text] }[] };
  };
  approach: { label: Text; title: Text; body: Text; items: Item[] };
  who: { label: Text; title: Text; body: Text; items: (Item & { tag?: Text; chips?: Text[]; image?: string })[] };
  network: {
    label: Text;
    title: Text;
    body: Text;
    /** 数据卡片（可选）：数字 + 说明，最后一张高亮 */
    stats?: { value: string; label: Text }[];
    /** 为 true 时用「医生引言式」：大引号 + 一句大字主句 + 小字说明 */
    quoteLayout?: boolean;
    /** "inline" = 不用卡片，一行大数字 + 说明，细线分隔（居中）；"band" = 数字放在最上方（上下细线），下方左标题右正文；"below" = 标题、正文在上，下方一行大数字（每项顶部一条细线） */
    statsLayout?: "inline" | "band" | "below";
    /** 「图片 + logo 墙」排版（可选）：左侧图片，右侧标题、行业标签和合作企业 logo（logo 文件取 logos 里的 src，没有时显示企业名） */
    logoWall?: { image: string; imageAlt: Text; logos: { name: string; src?: string }[] };
    /** 合作企业 / 设备名称（可选），以格子展示 */
    names?: string[];
    /** 企业名称格子上方的小标题（可选） */
    namesLabel?: Text;
    /** 行业标签（可选）：小标题 + 一排胶囊 */
    industries?: { label: Text; items: Text[] };
    note?: Text;
    /** 第二段正文（可选） */
    body2?: Text;
  };
  cta: { title: Text; body: Text; buttons: { url: string; label: Text }[] };
};

export default function BrandPage({
  d,
  locale,
  shortName,
  image,
  imageAlt,
}: {
  d: BrandData;
  locale: Locale;
  shortName: string;
  image: string;
  imageAlt: string;
}) {
  const t = getDictionary(locale);

  const th: NonNullable<BrandData["theme"]> = d.theme ?? { accent: "#282f83", soft: "#f6f6f4", soft2: "#ecece9" };
  // 服务理念区
  const approachSection = (
    <>
      {d.approachLayout === "checks" ? (
        /* 左标题（桌面端吸顶），右侧浅底卡片，每张前带勾选框 */
        <Appear variant="drop" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-[2fr_3fr] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.approach.body[locale]}</p>
            </div>
            <ul className="space-y-4">
              {d.approach.items.map((a, i) => (
                <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-4 rounded-[1.25rem] bg-[var(--soft)] p-6">
                  <span
                    aria-hidden
                    className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--accent)] bg-white text-sm font-bold text-[var(--accent-text)]"
                  >
                    ✓
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">{a.title[locale]}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      ) : d.approachLayout === "panel" ? (
        /* 白底上的一块圆角色块：标题 + 竖线分隔的三栏 */
        <Appear variant="drop" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <div className={`rounded-[1.75rem] px-6 py-10 sm:px-12 sm:py-14 ${d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2}`}>
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className="mt-4 max-w-2xl text-ink-soft">{d.approach.body[locale]}</p>
              <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
                {d.approach.items.map((a, i) => (
                  <li key={i} className="md:border-l md:border-[var(--accent)]/25 md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
                    <h3 className="text-lg font-semibold leading-snug">{a.title[locale]}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Appear>
      ) : d.approachLayout === "cards" ? (
        /* 左对齐标题 + 一行白色卡片（大编号） */
        <Appear variant="drop" className={d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <div className="max-w-2xl">
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className="mt-4 text-lg text-ink-soft">{d.approach.body[locale]}</p>
            </div>
            <ul className={`mt-12 grid gap-5 sm:grid-cols-2 ${d.approach.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {d.approach.items.map((a, i) => (
                <li key={i} className="rounded-[1.25rem] bg-white p-7">
                  <p className="text-3xl font-bold text-[var(--accent-text)]">{num(i)}</p>
                  <h3 className="mt-5 text-lg font-semibold">{a.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      ) : d.approachLayout === "columns" ? (
        <Appear variant="drop" className={d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className="mt-4 text-lg text-ink-soft">{d.approach.body[locale]}</p>
            </div>
            <ul className="mt-14 grid md:grid-cols-3">
              {d.approach.items.map((a, i) => (
                <li
                  key={i}
                  className="border-t border-[var(--accent)]/25 py-8 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
                >
                  <p className="text-5xl font-bold text-[var(--accent-text)]">{num(i)}</p>
                  <h3 className="mt-6 text-xl font-semibold">{a.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      ) : (
      /* 左标题右三条要点（"numbered" 时每条前加编号） */
      <Appear variant="drop" className={d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <Eyebrow>{d.approach.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
            <p className="mt-4 text-lg text-ink-soft">{d.approach.body[locale]}</p>
          </div>
          <ul className="border-t border-[var(--accent)]/20">
            {d.approach.items.map((a, i) => (
              <li
                key={i}
                className={`border-b border-[var(--accent)]/20 py-6 ${d.approachLayout === "numbered" ? "grid grid-cols-[3rem_1fr] gap-3" : ""}`}
              >
                {d.approachLayout === "numbered" && (
                  <span className="text-2xl font-bold leading-tight text-[var(--accent-text)]">{num(i)}</span>
                )}
                <div>
                  <h3 className="text-lg font-semibold">{a.title[locale]}</h3>
                  <p className="mt-2 text-ink-soft">{a.desc[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Appear>
      )}
    </>
  );

  // 服务人群区
  const whoSection = (
    <>
      {d.whoLayout === "split" ? (
        <section className="bg-white">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
            <ImageSlot
              src={d.whoImage ?? image}
              alt={d.who.title[locale]}
              t={t}
              className="aspect-[4/5] rounded-[2rem] md:sticky md:top-28"
            />
            <div>
              <Eyebrow>{d.who.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
              <ol className="mt-10 border-t border-line">
                {d.who.items.map((w, i) => (
                  <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-6">
                    <span className="pt-0.5 text-sm font-medium text-[var(--accent-text)]">{num(i)}</span>
                    <div>
                      <h3 className="text-lg font-semibold">{w.title[locale]}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      ) : d.whoLayout === "stairs" ? (
      /* 阶梯卡片：底部对齐，从左到右逐级升高；最后一张用主色填充 */
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
            {d.who.items.map((w, i) => {
              const last = i === d.who.items.length - 1;
              // 桌面端每级高出约 3rem
              const step = ["lg:min-h-[20rem]", "lg:min-h-[23rem]", "lg:min-h-[26rem]", "lg:min-h-[29rem]"][i] ?? "";
              return (
                <li
                  key={i}
                  className={`flex flex-col rounded-[1.25rem] p-6 ${step} ${last ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-line bg-white"}`}
                >
                  {w.tag && (
                    <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${last ? "opacity-80" : "text-[var(--accent-text)]"}`}>{w.tag[locale]}</p>
                  )}
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{w.title[locale]}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${last ? "opacity-90" : "text-ink-soft"}`}>{w.desc[locale]}</p>
                  {w.chips && (
                    <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                      {w.chips.map((c) => (
                        <li
                          key={c.en}
                          className={`rounded-full px-3 py-1 text-xs font-medium ${last ? "bg-white/20" : "bg-[var(--accent)]/10 text-[var(--accent-text)]"}`}
                        >
                          {c[locale]}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      ) : d.whoLayout === "timeline" ? (
      /* 横向时间轴：圆点 + 连线，每段带阶段小标签；窄屏改为竖向 */
      <section className={d.theme?.whoBg ? "bg-[var(--who-bg)]" : "bg-white"}>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ol className="relative mt-12 grid gap-8 border-l-2 border-[var(--accent)] pl-8 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0">
            {/* 桌面端横线，穿过圆点中心 */}
            <span aria-hidden className="absolute top-[0.6rem] right-0 left-0 hidden h-0.5 bg-[var(--accent)] md:block" />
            {d.who.items.map((w, i) => (
              <li key={i} className="relative">
                <span
                  aria-hidden
                  className="absolute top-0 -left-[2.6rem] h-5 w-5 rounded-full border-[3px] border-[var(--accent)] bg-white md:static md:block"
                />
                {w.tag &&
                  (d.whoTagPill ? (
                    <p className="md:mt-4">
                      <span className="inline-block rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-medium text-[var(--on-accent)]">{w.tag[locale]}</span>
                    </p>
                  ) : (
                    <p className="mt-0 text-xs font-medium text-[var(--accent-text)] md:mt-4">{w.tag[locale]}</p>
                  ))}
                <h3 className="mt-1.5 text-lg font-semibold leading-snug">{w.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      ) : d.whoLayout === "list" ? (
      /* 两栏列表：编号 + 标题 + 说明，细线分隔；与下方专业资源同一浅底 */
      <section className={SOFT}>
        <div className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {d.who.items.map((w, i) => (
              <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-[var(--accent)]/15 py-6">
                <span className="pt-1 text-sm font-medium text-[var(--accent-text)]">{num(i)}</span>
                <div>
                  <h3 className="text-lg font-semibold">{w.title[locale]}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : d.whoLayout === "row" ? (
      /* 一行四栏，竖线分隔（窄屏变两栏 / 一栏） */
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ul className="mt-12 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {d.who.items.map((w, i) => (
              <li key={i} className="border-l border-[var(--accent)]/25 pl-6 pr-4">
                {d.whoRowImages && (
                  <ImageSlot src={w.image ?? ""} alt="" t={t} className="mb-6 aspect-[16/10] rounded-2xl" sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw" />
                )}
                <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                <h3 className="mt-3 text-lg font-semibold">{w.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : (
      /* 2×2 */
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ul className={`mt-12 grid gap-px overflow-hidden rounded-2xl bg-[var(--accent)]/15 sm:grid-cols-2 ${d.who.items.length === 3 ? "lg:grid-cols-3" : ""}`}>
            {d.who.items.map((w, i) => (
              <li key={i} className="bg-white p-7 sm:p-9">
                <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                <h3 className="mt-3 text-xl font-semibold">{w.title[locale]}</h3>
                <p className="mt-2 text-ink-soft">{w.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}
    </>
  );

  return (
    <div
      style={
        {
          "--accent": th.accent,
          "--accent-text": th.accentText ?? th.accent,
          "--on-accent": th.onAccent ?? "#ffffff",
          "--button": th.button ?? th.accent,
          "--soft": th.soft,
          "--soft2": th.soft2,
          "--approach-bg": th.approachBg,
          "--cta-bg": th.ctaBg,
          "--who-bg": th.whoBg,
          "--hero-bg": th.heroBg,
          "--network-bg": th.networkBg,
        } as React.CSSProperties
      }
    >
      {/* Hero: 左文右图。桌面端整块控制在一屏内（含按钮）：图片高度跟随视口，正文字号收小 */}
      <section className={th.heroBg ? "bg-[var(--hero-bg)]" : SOFT}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-8 sm:py-10 md:grid-cols-2 md:gap-16">
          <Appear variant="focus">
            <Link href={`/${locale}/services`} className="text-sm text-ink-soft hover:text-black">
              ← {t.services.back}
            </Link>
            <div className="mt-6">
              <Eyebrow>{`${shortName} · ${d.eyebrow[locale]}`}</Eyebrow>
            </div>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">{d.hero.title[locale]}</h1>
            {/* 两段正文同一字号 */}
            <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">{d.hero.body[locale]}</p>
            {d.hero.body2 && <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{d.hero.body2[locale]}</p>}
            <a
              href="#services"
              className="mt-6 inline-block rounded-full bg-[var(--button)] px-8 py-3.5 font-medium text-[var(--on-accent)] hover:opacity-90"
            >
              {d.hero.cta[locale]} ↓
            </a>
          </Appear>
          <Appear variant="wipe">
            <ImageSlot
              src={image}
              alt={imageAlt}
              t={t}
              className="aspect-[4/5] rounded-[2rem] md:aspect-auto md:h-[min(calc(100svh-9rem),680px)]"
              priority
            />
          </Appear>
        </div>
      </section>

      {/* Services: 标题 + 四张错落卡片 */}
      <section id="services" className={`scroll-mt-16 ${d.servicesLayout === "bento" ? SOFT : "bg-white"}`}>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          {d.servicesLayout === "rows" || d.servicesLayout === "compare" ? (
            <div className="max-w-2xl">
              <Eyebrow>{d.services.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.services.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.services.body[locale]}</p>
            </div>
          ) : (
          <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <Eyebrow>{d.services.label[locale]}</Eyebrow>
              <h2 className="mt-4 max-w-md text-3xl font-bold text-balance sm:text-5xl">{d.services.title[locale]}</h2>
            </div>
            <p className="text-lg text-ink-soft">{d.services.body[locale]}</p>
          </div>
          )}
          <Appear variant="flip">
            {d.servicesLayout === "compare" && d.services.compare ? (
            /* 两类产品并排对比：第一列为行名，两列表头分别用主色和深灰；窄屏可横向滑动 */
            <div className="mt-12 overflow-x-auto">
              <table className="w-full min-w-[40rem] border-separate border-spacing-0 text-left text-sm">
                <thead>
                  <tr>
                    <th className="w-[22%]" />
                    {d.services.compare.columns.map((c, ci) => (
                      <th
                        key={ci}
                        scope="col"
                        className={`rounded-t-2xl px-6 py-5 text-base font-semibold text-white ${ci === 0 ? "bg-[var(--accent)]" : "bg-[#26262e]"} ${ci === 0 ? "border-r-4 border-white" : ""}`}
                      >
                        {c[locale]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {d.services.compare.rows.map((r, ri) => (
                    <tr key={ri}>
                      <th scope="row" className="border-b border-line py-5 pr-4 align-top font-medium text-ink-soft">
                        {r.label[locale]}
                      </th>
                      {r.cells.map((c, ci) => (
                        <td key={ci} className={`border-b border-line px-6 py-5 align-top leading-relaxed ${ci === 0 ? "bg-[var(--accent)]/[0.04]" : ""}`}>
                          {c[locale]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            ) : d.servicesLayout === "rows" ? (
            /* 横排列表：编号 / 标题 / 说明，细线分隔；窄屏说明落到标题下方 */
            <ol className="mt-12 border-b border-line">
              {d.services.items.map((s, i) => (
                <li key={i} className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-t border-line py-7 md:grid-cols-[5rem_1fr_1.2fr] md:gap-x-8">
                  <span className="text-2xl font-bold leading-tight text-[var(--accent-text)]">{num(i)}</span>
                  <h3 className="text-lg font-semibold leading-snug">{s.title[locale]}</h3>
                  <p className="col-start-2 text-sm leading-relaxed text-ink-soft md:col-start-3">{s.desc[locale]}</p>
                </li>
              ))}
            </ol>
            ) : d.servicesLayout === "bento" ? (
            /* 拼贴：桌面端三列，01 占两列两行，02/03 叠在右侧，04 通栏；窄屏一列 */
            <ul className="mt-12 grid gap-4 lg:grid-cols-3 lg:auto-rows-[minmax(15rem,auto)]">
              {d.services.items.map((s, i) => (
                <li
                  key={i}
                  className={`relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-[1.25rem] ${
                    i === 0 ? "lg:col-span-2 lg:row-span-2" : i === 3 ? "lg:col-span-3" : ""
                  }`}
                >
                  <div className="absolute inset-0">
                    <ImageSlot src={s.image ?? ""} alt="" t={t} className="h-full" sizes={i === 0 || i === 3 ? "(min-width: 1152px) 760px, 100vw" : "(min-width: 1152px) 380px, 100vw"} />
                  </div>
                  {/* 底部深色渐变，保证白字可读 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                  {/* 文字在文档流里，文字多时卡片会自动变高，不会溢出 */}
                  <div className="relative p-6 pt-16 text-white sm:p-7 sm:pt-20">
                    <p className="text-sm font-medium text-white/70">{num(i)}</p>
                    <h3 className={`mt-2 font-semibold ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{s.title[locale]}</h3>
                    <p className={`mt-2 text-sm leading-relaxed text-white/80 ${i === 0 || i === 3 ? "max-w-xl" : ""}`}>{s.desc[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
            ) : d.servicesLayout === "checklist" ? (
            /* 白卡上下错落：顶部粗色边、大编号、打勾要点；卡片下方一句「收获」 */
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
              {d.services.items.map((s, i) => (
                <li key={i} className={i % 2 ? "lg:mt-12" : ""}>
                  <div className="rounded-[1.25rem] border border-line border-t-4 border-t-[var(--accent)] bg-white p-6">
                    <p className="text-2xl font-bold text-[var(--accent-text)]">{num(i)}</p>
                    <h3 className="mt-4 text-lg font-semibold leading-snug">{s.title[locale]}</h3>
                    {s.points ? (
                      <ul className="mt-4 space-y-2.5">
                        {s.points[locale].map((pt) => (
                          <li key={pt} className="grid grid-cols-[1.1rem_1fr] gap-1.5 text-sm leading-snug text-ink-soft">
                            <span aria-hidden className="font-bold text-[var(--accent-text)]">✓</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                    )}
                  </div>
                  {s.outcome && <p className="mt-4 px-1 text-sm font-semibold">{s.outcome[locale]}</p>}
                </li>
              ))}
            </ul>
            ) : d.servicesLayout === "boxes" ? (
            /* 2×2 细边框白色卡片 */
            <ul className="mt-14 grid gap-6 sm:grid-cols-2">
              {d.services.items.map((s, i) => (
                <li key={i} className="rounded-[1.25rem] border border-line bg-white p-7">
                  <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                  <h3 className="mt-3 text-xl font-semibold">{s.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                </li>
              ))}
            </ul>
            ) : (
            <ul className={`mt-14 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:items-start ${d.services.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {d.services.items.map((s, i) => (
                <li key={i} className={`rounded-[1.25rem] ${SOFT} p-7 ${i % 2 ? "lg:mt-12" : ""}`}>
                  <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                  <h3 className="mt-6 text-xl font-semibold">{s.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                </li>
              ))}
            </ul>
            )}
          </Appear>
        </div>
      </section>

      {/* 步骤区（可选）：空心大数字 + 箭头 */}
      {d.steps && (
        <section className="border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <div className="max-w-2xl">
              <Eyebrow>{d.steps.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.steps.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.steps.body[locale]}</p>
            </div>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {d.steps.items.map((st, i) => (
                <li key={i}>
                  <p className="flex items-center gap-3">
                    {i > 0 && <span aria-hidden className="hidden text-2xl text-[var(--accent-text)]/60 lg:inline">→</span>}
                    <span className="text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--accent)]">{i + 1}</span>
                  </p>
                  <h3 className="mt-5 text-lg font-semibold">{st.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{st.desc[locale]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 服务理念 / 服务人群：默认理念在前；whoFirst 时人群在前 */}
      {d.whoFirst ? whoSection : approachSection}
      {d.whoFirst ? approachSection : whoSection}

      {/* Professional network + CTA（-mb-20 抵消页脚的 mt-20） */}
      <section className="-mb-20">
        <div className={th.networkBg ? "bg-[var(--network-bg)]" : SOFT}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            {d.network.logoWall ? (
              /* 左图右文：图片 + 标题、行业标签、合作企业 logo 墙 */
              <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-14">
                <Appear variant="wipe">
                  <ImageSlot
                    src={d.network.logoWall.image}
                    alt={d.network.logoWall.imageAlt[locale]}
                    t={t}
                    className="aspect-[4/3] rounded-[2rem] md:aspect-[4/5]"
                    sizes="(min-width: 768px) 440px, 100vw"
                  />
                </Appear>
                <div>
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.network.title[locale]}</h2>
                  <p className="mt-4 text-ink-soft">{d.network.body[locale]}</p>
                  {d.network.industries && (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={d.network.industries.label[locale]}>
                      {d.network.industries.items.map((it) => (
                        <li key={it.en} className="rounded-full bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent-text)]">
                          {it[locale]}
                        </li>
                      ))}
                    </ul>
                  )}
                  {d.network.namesLabel && (
                    <p className="mt-10 text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">{d.network.namesLabel[locale]}</p>
                  )}
                  <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {d.network.logoWall.logos.map((l) => (
                      <li key={l.name} className="flex h-20 items-center justify-center rounded-2xl bg-white px-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                        {l.src ? (
                          // logo 统一灰度显示，悬停恢复原色
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={l.src} alt={l.name} className="max-h-7 max-w-[7rem] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
                        ) : (
                          <span className="text-center text-[0.95rem] font-semibold text-ink-soft">{l.name}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : d.network.statsLayout === "band" ? (
              <>
                <Eyebrow>{d.network.label[locale]}</Eyebrow>
                {d.network.stats && (
                  <Appear variant="shutter">
                    <ul className="mt-6 grid gap-8 border-y border-[var(--accent)]/15 py-10 sm:grid-cols-3">
                      {d.network.stats.map((s) => (
                        <li key={s.value}>
                          <p className="text-4xl font-bold leading-none text-[var(--accent-text)] sm:text-5xl">{s.value}</p>
                          <p className="mt-3 text-sm text-ink-soft">{s.label[locale]}</p>
                        </li>
                      ))}
                    </ul>
                  </Appear>
                )}
                <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-16">
                  <h2 className="text-2xl font-bold text-balance sm:text-3xl">{d.network.title[locale]}</h2>
                  <div>
                    <p className="text-ink-soft">{d.network.body[locale]}</p>
                    {d.network.body2 && <p className="mt-4 text-ink-soft">{d.network.body2[locale]}</p>}
                  </div>
                </div>
              </>
            ) : d.network.statsLayout === "below" ? (
              <>
                <div className="max-w-2xl">
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.network.title[locale]}</h2>
                  <p className="mt-4 text-ink-soft">{d.network.body[locale]}</p>
                  {d.network.body2 && <p className="mt-4 text-ink-soft">{d.network.body2[locale]}</p>}
                </div>
                {d.network.stats && (
                  <Appear variant="shutter">
                    <ul className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-10">
                      {d.network.stats.map((s) => (
                        <li key={s.value} className="border-t-2 border-[var(--accent)]/30 pt-6">
                          <p className="text-4xl font-bold leading-none text-[var(--accent-text)] sm:text-5xl">{s.value}</p>
                          <p className="mt-3 text-sm text-ink-soft">{s.label[locale]}</p>
                        </li>
                      ))}
                    </ul>
                  </Appear>
                )}
              </>
            ) : d.network.quoteLayout ? (
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <span aria-hidden className="select-none text-7xl font-bold leading-[0.8] text-[var(--accent-text)] sm:text-8xl">“</span>
                <div className="mt-4">
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-2xl font-bold leading-snug text-balance sm:text-4xl">{d.network.title[locale]}</h2>
                </div>
                {d.network.stats && (
                  <Appear variant="shutter">
                    <ul className="mt-10 flex flex-wrap justify-center gap-x-14 gap-y-8">
                      {d.network.stats.map((s) => (
                        <li key={s.value} className="border-l-[3px] border-[var(--accent)] px-5 text-center">
                          <p className="text-4xl font-bold leading-none sm:text-5xl">{s.value}</p>
                          <p className="mt-2 text-ink-soft">{s.label[locale]}</p>
                        </li>
                      ))}
                    </ul>
                  </Appear>
                )}
                <p className="mx-auto mt-10 max-w-2xl text-center text-balance text-ink-soft">{d.network.body[locale]}</p>
              </div>
            ) : (
            <div className="max-w-2xl">
              <Eyebrow>{d.network.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.network.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.network.body[locale]}</p>
              {d.network.body2 && <p className="mt-4 text-ink-soft">{d.network.body2[locale]}</p>}
            </div>
            )}
            <Appear variant="shutter">
              {/* 数据卡片：与职业机会页「Why join」同款（圆角 20、细边框、编号） */}
              {d.network.stats && d.network.statsLayout === "inline" && !d.network.quoteLayout && (
                <ul className="mt-10 flex flex-wrap justify-center gap-x-14 gap-y-8">
                  {d.network.stats.map((s) => (
                    <li key={s.value} className="border-l-[3px] border-[var(--accent)] px-5 text-center">
                      <p className="text-4xl font-bold leading-none sm:text-5xl">{s.value}</p>
                      <p className="mt-2 text-ink-soft">{s.label[locale]}</p>
                    </li>
                  ))}
                </ul>
              )}
              {d.network.stats && !d.network.statsLayout && !d.network.quoteLayout && (
                <ul className={`mt-12 grid gap-4 sm:grid-cols-2 ${d.network.stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
                  {d.network.stats.map((s, i) => {
                    const hl = i === d.network.stats!.length - 1;
                    return (
                      <li
                        key={s.value}
                        className={`rounded-[20px] border p-7 ${hl ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-line bg-white"}`}
                      >
                        <p className={`text-sm font-medium ${hl ? "text-white/70" : "text-[var(--accent-text)]"}`}>{num(i)}</p>
                        <p className="mt-6 text-4xl font-bold sm:text-5xl">{s.value}</p>
                        <p className={`mt-3 leading-relaxed ${hl ? "text-white/80" : "text-ink-soft"}`}>{s.label[locale]}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
              {d.network.industries && !d.network.logoWall && (
                <div className="mt-10">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">{d.network.industries.label[locale]}</p>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {d.network.industries.items.map((it) => (
                      <li key={it.en} className="rounded-full bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent-text)]">
                        {it[locale]}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {d.network.names && d.network.namesLabel && !d.network.logoWall && (
                <p className="mt-10 text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">{d.network.namesLabel[locale]}</p>
              )}
              {d.network.names && !d.network.logoWall && (
                <ul className={`${d.network.namesLabel ? "mt-3" : "mt-12"} grid grid-cols-2 border-t border-l border-line ${d.network.names.length === 3 ? "sm:grid-cols-3" : d.network.names.length >= 8 ? "sm:grid-cols-4 lg:grid-cols-5" : "sm:grid-cols-4"}`}>
                  {d.network.names.map((n) => (
                    // 每格自带右/下边框：最后一行不满时空位保持透明
                    <li key={n} className="border-r border-b border-line bg-white px-5 py-8 text-center text-lg font-semibold">
                      {n}
                    </li>
                  ))}
                </ul>
              )}
            </Appear>
            {d.network.note && <p className={`mt-8 max-w-3xl text-sm text-ink-soft ${d.network.quoteLayout ? "mx-auto text-center" : ""}`}>{d.network.note[locale]}</p>}
          </div>
        </div>
        <div className={d.theme?.ctaBg ? "bg-[var(--cta-bg)]" : SOFT2}>
          <Appear variant="zoom" className="mx-auto max-w-3xl px-4 py-20 text-center sm:py-28">
            <h2 className="text-4xl font-bold text-balance sm:text-5xl">{d.cta.title[locale]}</h2>
            <p className="mt-5 text-lg text-ink-soft">{d.cta.body[locale]}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {d.cta.buttons.map((b) => (
                <a
                  key={b.label.en}
                  href={b.url || "#"}
                  {...(b.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-block rounded-full bg-[var(--button)] px-8 py-3.5 font-medium text-[var(--on-accent)] hover:opacity-90"
                >
                  {b.label[locale]} {b.url ? "↗" : ""}
                </a>
              ))}
            </div>
          </Appear>
        </div>
      </section>
    </div>
  );
}
