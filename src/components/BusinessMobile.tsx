"use client";

import { useState } from "react";
import ImageSlot from "@/components/ImageSlot";
import { homeImages } from "@/data/homeImages";
import type { Dictionary } from "@/lib/i18n";

/** 手机端业务卡片对比版：A 左右滑动 / B 横向小卡列表（选定后删掉另一个和版本标签） */
export default function BusinessMobile({ t }: { t: Dictionary }) {
  const groups = t.home.businesses.groups;
  const img = (i: number) => homeImages.businesses[i]?.src ?? "";
  const num = (i: number) => String(i + 1).padStart(2, "0");
  const [active, setActive] = useState(0);

  return (
    <div className="md:hidden">
      <p className="mb-4 text-xs font-semibold tracking-widest t-faint">VERSION A</p>
      <div
        className="-mx-[var(--space-gutter)] flex snap-x snap-mandatory scroll-px-[var(--space-gutter)] gap-3 overflow-x-auto px-[var(--space-gutter)] [scrollbar-width:none]"
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollWidth - el.clientWidth;
          setActive(Math.round((el.scrollLeft / max) * (groups.length - 1)));
        }}
      >
        {groups.map((g, i) => (
          <div
            key={g.title}
            className="flex w-[82%] shrink-0 snap-start flex-col rounded-[20px] border border-line bg-white p-4"
          >
            <ImageSlot src={img(i)} alt={g.title} t={t} className="aspect-[4/3] rounded-[12px]" />
            <p className="mt-4 text-xs font-medium t-faint">{num(i)}</p>
            <h3 className="mt-1 text-lg leading-snug font-bold">{g.title}</h3>
            <p className="mt-2 text-sm t-muted">{g.body}</p>
            <p className="mt-auto pt-3 text-xs font-medium">{g.brands}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2" aria-hidden>
        {groups.map((g, i) => (
          <span
            key={g.title}
            className={`h-1.5 w-1.5 rounded-full ${i === active ? "bg-brand" : "bg-line"}`}
          />
        ))}
      </div>

      <p className="mt-10 mb-4 text-xs font-semibold tracking-widest t-faint">VERSION B</p>
      <div className="grid gap-3">
        {groups.map((g, i) => (
          <div
            key={g.title}
            className="flex items-center gap-4 rounded-[16px] border border-line bg-white p-3"
          >
            <div className="w-20 shrink-0">
              <ImageSlot src={img(i)} alt={g.title} t={t} sizes="80px" className="h-24 rounded-[10px]" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base leading-snug font-bold">{g.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed t-muted">{g.brands}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
