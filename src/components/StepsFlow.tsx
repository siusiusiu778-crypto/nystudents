import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;
export type Step = { title: Text; desc: Text };

/** 节点图标，按四步顺序对应：天平（比较方案）、电脑加号（在线投保）、纸飞机（提交申请）、盾牌打勾（审核结果） */
const ICONS = [
  "M12 4v16M8 20h8M5 7h14M5 7l-3 6.5a3 3 0 0 0 6 0zM19 7l-3 6.5a3 3 0 0 0 6 0z",
  "M5 5h14v11H5zM2 19.5h20M12 8v5M9.5 10.5h5",
  "M21 3L3 10.5l7 3 3 7zM10 13.5L21 3",
  "M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6zM8.5 12l2.5 2.5 4.5-5",
];

/** 曲线路线图：节点上下起伏，一条虚线串起来；手机上改为竖排 */
export function RouteSteps({ items, locale }: { items: Step[]; locale: Locale }) {
  return (
    <div className="relative mt-12">
      <svg aria-hidden viewBox="0 0 1000 160" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-40 w-full md:block">
        <path
          d="M125 40C250 40 250 100 375 100S500 40 625 40S750 100 875 100"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeDasharray="6 7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ol className="relative grid gap-8 md:grid-cols-4 md:gap-0">
        {items.map((st, i) => {
          return (
            <li key={i} className={`flex gap-4 md:flex-col md:items-center md:gap-0 md:px-3 md:text-center ${i % 2 ? "md:pt-[4.25rem]" : "md:pt-2"}`}>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-white text-[var(--accent-text)]">
                <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={ICONS[i % ICONS.length]} />
                </svg>
              </span>
              <div className="md:mt-4">
                <p className="text-xs font-medium text-[var(--accent-text)]">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold">{st.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{st.desc[locale]}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
