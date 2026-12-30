type Step = { title: string; desc: string };

/** 四步图标：比较、投保、提交、结果 */
const ICONS = [
  "M12 4v16M5 8h14M5 8l-3 6h6zM19 8l-3 6h6zM8 20h8",
  "M4 5h16v14H4zM12 9v6M9 12h6",
  "M21 3 3 10l7 3 3 7zM10 13l11-10",
  "M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.700 7-5.500 7-10V6zM9 12l2 2 4-4",
];

function Head({ i, title, locale }: { i: number; title: string; locale: string }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={ICONS[i % ICONS.length]} />
        </svg>
      </span>
      <div>
        <p className="text-xs font-semibold tracking-[0.12em] text-[var(--accent)] uppercase">{locale === "zh" ? `第 ${i + 1} 步` : `Step ${i + 1}`}</p>
        <h3 className="mt-0.5 text-lg leading-snug font-bold">{title}</h3>
      </div>
    </div>
  );
}

/** 手机端步骤区：层叠卡片。每张吸顶位置依次下移，一张张叠上来；
 *  外层 li 的上下留白之和相同，所以最后一起滚走，不会挤在一起盖住前面的标题 */
export default function StackedSteps({ items, locale }: { items: Step[]; locale: string }) {
  return (
    <ol className="mt-8 md:hidden">
      {items.map((s, i) => (
        <li key={s.title} className={`pointer-events-none sticky top-20 ${i ? "-mt-[17rem]" : ""}`} style={{ paddingTop: `${i * 4.5}rem`, paddingBottom: `${(items.length - 1 - i) * 4.5}rem` }}>
          {/* 占位高度统一（保证最后一起滚走），卡片本身按文字自动收高 */}
          <div className="h-48">
            <div className="rounded-[1.5rem] border border-line bg-white p-5 shadow-[0_-4px_14px_rgba(0,0,0,0.05)]">
              <Head i={i} title={s.title} locale={locale} />
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
