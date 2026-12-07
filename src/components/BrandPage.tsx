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
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]/70">
      {children}
    </p>
  );
}

type Text = Record<Locale, string>;
type Item = { title: Text; desc: Text };

/** 业务线详情页（Aura 结构）所需文案，见 src/data/tsiPage.ts 等 */
export type BrandData = {
  /** 配色：主色（按钮、编号等强调）/ 浅灰底 / 深一档灰底；不填则用品牌蓝 + 白灰 */
  theme?: { accent: string; soft: string; soft2: string; approachBg?: string; ctaBg?: string };
  /** 服务理念区排版：默认左标题右列表；"columns" = 居中标题 + 三栏（TSI 使用） */
  approachLayout?: "columns";
  /** 服务人群区：默认 2×2 格子；"split" = 左图右文（图片取 whoImage，没填则用 Hero 图） */
  whoLayout?: "split";
  whoImage?: string;
  eyebrow: Text;
  hero: { title: Text; cta: Text; body: Text; body2?: Text };
  services: { label: Text; title: Text; body: Text; items: Item[] };
  approach: { label: Text; title: Text; body: Text; items: Item[] };
  who: { label: Text; title: Text; body: Text; items: Item[] };
  network: {
    label: Text;
    title: Text;
    body: Text;
    /** 数据卡片（可选）：数字 + 说明，最后一张高亮 */
    stats?: { value: string; label: Text }[];
    /** 为 true 时用「医生引言式」：大引号 + 一句大字主句 + 小字说明 */
    quoteLayout?: boolean;
    /** "inline" = 不用卡片，一行大数字 + 说明，细线分隔 */
    statsLayout?: "inline";
    /** 合作企业 / 设备名称（可选），以格子展示 */
    names?: string[];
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

  const th = d.theme ?? { accent: "#282f83", soft: "#f6f6f4", soft2: "#ecece9" };
  return (
    <div
      style={
        { "--accent": th.accent, "--soft": th.soft, "--soft2": th.soft2, "--approach-bg": (th as { approachBg?: string }).approachBg, "--cta-bg": (th as { ctaBg?: string }).ctaBg } as React.CSSProperties
      }
    >
      {/* Hero: 左文右图 */}
      <section className={SOFT}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-20 md:grid-cols-2 md:gap-16">
          <Appear variant="focus">
            <Link href={`/${locale}/services`} className="text-sm text-ink-soft hover:text-black">
              ← {t.services.back}
            </Link>
            <div className="mt-8">
              <Eyebrow>{`${shortName} · ${d.eyebrow[locale]}`}</Eyebrow>
            </div>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] sm:text-6xl">{d.hero.title[locale]}</h1>
            <p className="mt-6 text-lg text-ink-soft">{d.hero.body[locale]}</p>
            {d.hero.body2 && <p className="mt-4 text-ink-soft">{d.hero.body2[locale]}</p>}
            <a
              href="#services"
              className="mt-8 inline-block rounded-full bg-[var(--accent)] px-8 py-3.5 font-medium text-white hover:opacity-90"
            >
              {d.hero.cta[locale]} ↓
            </a>
          </Appear>
          <Appear variant="wipe">
            <ImageSlot src={image} alt={imageAlt} t={t} className="aspect-[4/5] rounded-[2rem]" priority />
          </Appear>
        </div>
      </section>

      {/* Services: 标题 + 四张错落卡片 */}
      <section id="services" className="scroll-mt-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <Eyebrow>{d.services.label[locale]}</Eyebrow>
              <h2 className="mt-4 max-w-md text-3xl font-bold text-balance sm:text-5xl">{d.services.title[locale]}</h2>
            </div>
            <p className="text-lg text-ink-soft">{d.services.body[locale]}</p>
          </div>
          <Appear variant="flip">
            <ul className={`mt-14 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:items-start ${d.services.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {d.services.items.map((s, i) => (
                <li key={i} className={`rounded-[1.25rem] ${SOFT} p-7 ${i % 2 ? "lg:mt-12" : ""}`}>
                  <p className="text-sm text-[var(--accent)]/70">{num(i)}</p>
                  <h3 className="mt-6 text-xl font-semibold">{s.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                </li>
              ))}
            </ul>
          </Appear>
        </div>
      </section>

      {/* Approach */}
      {d.approachLayout === "columns" ? (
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
                  <p className="text-5xl font-bold text-[var(--accent)]">{num(i)}</p>
                  <h3 className="mt-6 text-xl font-semibold">{a.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      ) : (
      /* 左标题右三条要点 */
      <Appear variant="drop" className={SOFT2}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
          <div>
            <Eyebrow>{d.approach.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
            <p className="mt-4 text-lg text-ink-soft">{d.approach.body[locale]}</p>
          </div>
          <ul className="border-t border-[var(--accent)]/20">
            {d.approach.items.map((a, i) => (
              <li key={i} className="border-b border-[var(--accent)]/20 py-6">
                <h3 className="text-lg font-semibold">{a.title[locale]}</h3>
                <p className="mt-2 text-ink-soft">{a.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </Appear>
      )}

      {/* Who we serve */}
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
                    <span className="pt-0.5 text-sm font-medium text-[var(--accent)]">{num(i)}</span>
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
                <p className="text-sm text-[var(--accent)]/70">{num(i)}</p>
                <h3 className="mt-3 text-xl font-semibold">{w.title[locale]}</h3>
                <p className="mt-2 text-ink-soft">{w.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      {/* Professional network + CTA（-mb-20 抵消页脚的 mt-20） */}
      <section className="-mb-20">
        <div className={SOFT}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            {d.network.quoteLayout ? (
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <span aria-hidden className="select-none text-7xl font-bold leading-[0.8] text-[var(--accent)] sm:text-8xl">“</span>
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
              {d.network.stats && d.network.statsLayout !== "inline" && !d.network.quoteLayout && (
                <ul className={`mt-12 grid gap-4 sm:grid-cols-2 ${d.network.stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
                  {d.network.stats.map((s, i) => {
                    const hl = i === d.network.stats!.length - 1;
                    return (
                      <li
                        key={s.value}
                        className={`rounded-[20px] border p-7 ${hl ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-line bg-white"}`}
                      >
                        <p className={`text-sm font-medium ${hl ? "text-white/70" : "text-[var(--accent)]"}`}>{num(i)}</p>
                        <p className="mt-6 text-4xl font-bold sm:text-5xl">{s.value}</p>
                        <p className={`mt-3 leading-relaxed ${hl ? "text-white/80" : "text-ink-soft"}`}>{s.label[locale]}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
              {d.network.names && (
                <ul className={`mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[var(--accent)]/20 ${d.network.names.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"}`}>
                  {d.network.names.map((n) => (
                    <li key={n} className="bg-white px-5 py-8 text-center text-lg font-semibold">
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
                  className="inline-block rounded-full bg-[var(--accent)] px-8 py-3.5 font-medium text-white hover:opacity-90"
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
