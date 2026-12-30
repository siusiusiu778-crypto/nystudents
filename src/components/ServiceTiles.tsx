"use client";

import { useState } from "react";

type Tile = { title: string; desc: string; points: string[]; icon?: string };

/** 手机端核心业务：图标 + 标题的白色卡片，点开后说明显示在卡片里 */
export default function ServiceTiles({ items }: { items: Tile[] }) {
  const [active, setActive] = useState<number | null>(0);
  return (
    <ul className="mt-8 space-y-2 md:hidden">
      {items.map((s, i) => {
        const open = i === active;
        return (
          <li key={i} className="rounded-2xl border border-line bg-white">
            <button type="button" aria-expanded={open} onClick={() => setActive(open ? null : i)} className="flex w-full items-center gap-3 p-4 text-left">
              {s.icon && (
                <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.icon} />
                </svg>
              )}
              <span className="min-w-0 flex-1 text-base leading-snug font-semibold">{s.title}</span>
              <span aria-hidden className="text-xl leading-none text-ink-soft">{open ? "−" : "+"}</span>
            </button>
            {open && (
              <div className="px-4 pb-4">
                <p className="text-[0.9375rem] leading-relaxed text-ink-soft">{s.desc}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {s.points.map((p) => (
                    <li key={p} className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft">{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
