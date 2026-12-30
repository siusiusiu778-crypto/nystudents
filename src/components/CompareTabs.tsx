"use client";

import { useState } from "react";

/** 各行图标，顺序对应：适用人群、先确认、比较、然后、投保后 */
const ICONS = [
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 3.5-6 8-6s8 2 8 6",
  "M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h9",
  "M12 4v16M5 8h14M5 8l-3 6h6zM19 8l-3 6h6zM8 20h8",
  "M5 12h14M13 6l6 6-6 6",
  "M3 6h18v12H3zM3 10h18M7 15h4",
];

/** 手机端对比表：用标签切换两类产品，整块是一张大卡片，每行带图标、细线分隔 */
export default function CompareTabs({ columns, rows }: { columns: string[]; rows: { label: string; cells: string[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-8 rounded-[1.5rem] border border-line bg-white p-3 md:hidden">
      <div className="grid grid-cols-2 divide-x divide-line overflow-hidden rounded-xl border border-line">
        {columns.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`px-3 py-3 text-sm leading-snug font-semibold ${i === active ? "bg-[var(--accent)]/10 text-[var(--accent)]" : "text-ink-soft"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <dl className="mt-2 divide-y divide-line px-1" aria-live="polite">
        {rows.map((r, i) => (
          <div key={r.label} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 last:pb-2">
            <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d={ICONS[i % ICONS.length]} />
              </svg>
            </span>
            <div>
              <dt className="font-semibold leading-snug">{r.label}</dt>
              <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-soft">{r.cells[active]}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
