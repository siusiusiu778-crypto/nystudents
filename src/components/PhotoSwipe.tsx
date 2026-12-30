"use client";

import Image from "next/image";
import { useState } from "react";

/** 手机端：左右滑动的照片卡片，下方圆点指示当前位置 */
export default function PhotoSwipe({ items }: { items: { title: string; brief: string; image: string }[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-8 md:hidden">
      <ul
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none]"
        onScroll={(e) => {
          const el = e.currentTarget;
          const step = (el.firstElementChild as HTMLElement).offsetWidth + 12;
          const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
          setActive(atEnd ? items.length - 1 : Math.round(el.scrollLeft / step));
        }}
      >
        {items.map((s) => (
          <li key={s.title} className="w-[82%] shrink-0 snap-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={s.image} alt="" fill sizes="82vw" className="object-cover" />
            </div>
            <h3 className="mt-3 text-base leading-snug font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{s.brief}</p>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mt-4 flex justify-center gap-1.5">
        {items.map((s, i) => (
          <span key={s.title} className={`h-1.5 w-1.5 rounded-full ${i === active ? "bg-[var(--accent-text)]" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}
