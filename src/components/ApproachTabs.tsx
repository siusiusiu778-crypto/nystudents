"use client";

// 手机端服务理念：顶部标签切换，一次显示一张照片和说明
import Image from "next/image";
import { useState } from "react";

type Item = { tag: string; title: string; short: string; image: string };

export default function ApproachTabs({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  return (
    <div className="mt-8 md:hidden">
      <div role="tablist" className="flex gap-2">
        {items.map((a, i) => (
          <button
            key={a.tag}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`flex-1 rounded-full px-2 py-2 text-[13px] font-semibold ${i === active ? "bg-accent text-white" : "bg-[#f1f2f5]"}`}
          >
            {a.tag}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[var(--slot-bg)]">
          <Image key={item.image} src={item.image} alt="" fill sizes="100vw" quality={90} className="object-cover" />
        </div>
        <h3 className="mt-4 text-lg leading-snug font-semibold">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-black/65">{item.short}</p>
      </div>
    </div>
  );
}
