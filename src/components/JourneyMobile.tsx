"use client";

import Image from "next/image";
import { useState } from "react";

/** About 页 Our Journey 的手机版：左右滑动的图片卡片 */
export default function JourneyMobile({
  images,
  steps,
}: {
  images: string[];
  steps: { tag: string; title: string; desc: string }[];
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-6 md:hidden">
      <ul
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollWidth - el.clientWidth;
          setActive(
            Math.round((el.scrollLeft / max) * (steps.length - 1)) || 0,
          );
        }}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none]"
      >
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-white"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={images[i]}
                alt=""
                fill
                sizes="85vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-medium text-[#282f83]">
                {String(i + 1).padStart(2, "0")} {s.tag}
              </p>
              <h3 className="mt-1 font-bold leading-snug">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed t-muted">
                {s.desc}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mt-4 flex justify-center gap-1.5">
        {steps.map((s, i) => (
          <span
            key={s.title}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-4 bg-[#282f83]" : "w-1.5 bg-line"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
