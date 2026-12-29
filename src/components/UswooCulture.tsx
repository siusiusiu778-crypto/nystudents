import type { Locale } from "@/lib/i18n";

type Item = { title: Record<Locale, string>; desc: Record<Locale, string>; mobileDesc?: Record<Locale, string> };
type Culture = {
  label: Record<Locale, string>;
  title: Record<Locale, string>;
  items: Item[];
};

/** 三个图标（线条风格）：团队 / 沟通 / 本地扎根，顺序同 culture.items */
const ICONS = [
  // 团队：两个人
  <svg key="team" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <circle cx="9" cy="8" r="3.2" />
    <path d="M2.8 19.5c0-3.3 2.8-5.5 6.2-5.5s6.2 2.2 6.2 5.5" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M17.2 14.2c2.4.2 4 1.9 4 4.3" />
  </svg>,
  // 沟通：对话气泡
  <svg key="chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M4 5.5h11a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 15 14.5H9.5L6 17.5v-3H4A1.5 1.5 0 0 1 2.5 13V7A1.5 1.5 0 0 1 4 5.5Z" />
    <path d="M17.5 9.5H20a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-1.5v2.5L15.5 18H12" />
  </svg>,
  // 扎根本地：定位点
  <svg key="pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>,
];

/** Our Culture：左对齐标题 + 三栏图标，竖线分隔 */
export default function UswooCulture({
  culture: c,
  locale,
}: {
  culture: Culture;
  locale: Locale;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#FC8C94]">{c.label[locale]}</p>
          <h2 className="mt-4 text-3xl font-bold text-balance sm:text-5xl">{c.title[locale]}</h2>
        </div>
        <ul className="mt-14 grid max-md:mt-8 max-md:gap-3 md:grid-cols-3">
          {c.items.map((it, i) => (
            <li key={i} className="border-t border-black/15 py-8 max-md:flex max-md:gap-4 max-md:rounded-[10px] max-md:border max-md:border-[#e5e2dc] max-md:bg-white max-md:p-4 md:border-t-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0">
              <span className="text-[#FC8C94] max-md:shrink-0 [&_svg]:h-9 [&_svg]:w-9 max-md:[&_svg]:h-7 max-md:[&_svg]:w-7">{ICONS[i]}</span>
              <div>
                <h3 className="mt-8 text-xl font-semibold max-md:mt-0 max-md:text-base">{it.title[locale]}</h3>
                <p className="mt-3 text-sm leading-[1.8] text-ink-soft max-md:mt-1.5 max-md:text-[0.9375rem] max-md:leading-relaxed">
                  <span className="md:hidden">{(it.mobileDesc ?? it.desc)[locale]}</span>
                  <span className="max-md:hidden">{it.desc[locale]}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
