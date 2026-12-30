/** 手机端：2×2 图标格 */
export default function IconGrid({ items, white }: { items: { title: string; brief: string; icon: string }[]; white?: boolean }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 md:hidden">
      {items.map((w) => (
        <li key={w.title} className={`rounded-2xl p-4 ${white ? "bg-white" : "bg-[#f7f8f9]"}`}>
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d={w.icon} />
          </svg>
          <h3 className="mt-3 text-base leading-snug font-semibold">{w.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{w.brief}</p>
        </li>
      ))}
    </ul>
  );
}
