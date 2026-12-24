import { notFound } from "next/navigation";
import ImageSlot from "@/components/ImageSlot";
import { tsi } from "@/data/tsiPage";
import { getDictionary, hasLocale } from "@/lib/i18n";

const th = { "--accent": "#289dd2", "--soft": "#f6f6f4", "--soft2": "#ecece9" } as React.CSSProperties;
const IMG_A = "/images/showcase-tsi.webp";
const IMG_B = "/images/tsi-who.webp";

function Tag({ children }: { children: string }) {
  return <div className="bg-black px-4 py-3 text-sm font-bold text-white">{children}</div>;
}
function Eyebrow({ children }: { children: string }) {
  return <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent)]/70">{children}</p>;
}

export default async function Demo({ params }: PageProps<"/[locale]/services/tsi-network-demo">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);
  const zh = locale === "zh";
  const n = tsi.network;
  const [y1, y2, c1, c2] = n.stats;
  const clinics = [
    { img: IMG_A, city: { en: "Brookline, Boston", zh: "波士顿 Brookline" }, year: y1.value },
    { img: IMG_B, city: { en: "Manhattan, New York", zh: "纽约曼哈顿" }, year: y2.value },
  ];
  const head = (
    <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
      <div>
        <Eyebrow>{n.label[locale]}</Eyebrow>
        <h2 className="mt-4 max-w-md text-3xl font-bold text-balance sm:text-4xl">{n.title[locale]}</h2>
      </div>
      <p className="text-ink-soft">{n.body[locale]}</p>
    </div>
  );
  // 数字单独成块，不与年份混排
  const cases = (
    <div className="mt-12 grid gap-4 sm:grid-cols-2">
      {[c1, c2].map((s, i) => (
        <div key={i} className="flex items-baseline gap-4 rounded-[20px] border border-line bg-white px-7 py-6">
          <span className="text-3xl font-bold text-[var(--accent)]">{s.value}</span>
          <span className="text-ink-soft">{s.label[locale]}</span>
        </div>
      ))}
    </div>
  );
  const note = <p className="mt-8 max-w-3xl text-sm text-ink-soft">{(n as { note?: Record<string, string> }).note?.[locale]}</p>;
  return (
    <div style={th}>
      {/* V */}
      <Tag>设计 V · 上：两家诊所图卡（年份只在诊所上）；下：两个数字单独一行</Tag>
      <section className="bg-[var(--soft)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          {head}
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {clinics.map((c, i) => (
              <div key={i} className="overflow-hidden rounded-[24px] bg-white">
                <ImageSlot src={c.img} alt={c.city[locale]} t={t} className="aspect-[16/10]" />
                <div className="flex items-center justify-between gap-4 p-6 sm:p-8">
                  <h3 className="text-xl font-semibold">{c.city[locale]}</h3>
                  <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-[var(--accent)]">
                    {zh ? `${c.year} 年开业` : `Opened ${c.year}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {cases}
          {note}
        </div>
      </section>

      {/* W */}
      <Tag>设计 W · 左文右图，图上只标两个诊所的年份；数字在下面单独两张卡</Tag>
      <section className="bg-[var(--soft)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <Eyebrow>{n.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{n.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{n.body[locale]}</p>
            </div>
            <div className="relative">
              <ImageSlot src={IMG_A} alt={n.title[locale]} t={t} className="aspect-[4/3] rounded-[2rem]" />
              <ul className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-2">
                {[y1, y2].map((s, i) => (
                  <li key={i} className="rounded-2xl bg-white/95 px-4 py-3 backdrop-blur">
                    <p className="text-lg font-bold text-[var(--accent)]">{s.value}</p>
                    <p className="mt-0.5 text-xs leading-snug text-ink-soft">{s.label[locale]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {cases}
          {note}
        </div>
      </section>

      {/* X */}
      <Tag>设计 X · 两家诊所做成两行（年份 + 城市 + 缩略图）；数字另起一块</Tag>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          {head}
          <ul className="mt-14 border-t border-line">
            {clinics.map((c, i) => (
              <li key={i} className="grid items-center gap-6 border-b border-line py-8 md:grid-cols-[7rem_1fr_11rem] md:gap-10">
                <p className="text-3xl font-bold text-[var(--accent)]">{c.year}</p>
                <div>
                  <h3 className="text-2xl font-bold">{c.city[locale]}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{(i ? y2 : y1).label[locale]}</p>
                </div>
                <ImageSlot src={c.img} alt={c.city[locale]} t={t} className="aspect-[4/3] rounded-[14px] md:w-44 md:justify-self-end" />
              </li>
            ))}
          </ul>
          {cases}
          {note}
        </div>
      </section>
    </div>
  );
}
