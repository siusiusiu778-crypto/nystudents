"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeImages } from "@/data/homeImages";

type Copy = { label: string; title: string; body: string; cta: string };

const pics = homeImages.showcase.map((b) => b.src).filter(Boolean);

/** 手机端 showcase 对比版：A 两排横向滚动 / C 叠放照片翻页（选定后删掉另一个和版本标签） */
export default function ShowcaseMobile({ copy, href }: { copy: Copy; href: string }) {
  const versionTag = "mb-4 text-xs font-semibold tracking-widest t-faint";
  const heading = (
    <div className="l-container">
      <p className="text-sm font-medium tracking-[0.35em] t-faint">{copy.label.toUpperCase()}</p>
      <h2 className="mt-4 text-4xl leading-[1.1] font-bold text-balance">{copy.title}</h2>
      <p className="mt-[var(--space-heading-gap)] text-lg t-muted">{copy.body}</p>
    </div>
  );
  const cta = (
    <div className="l-container mt-[var(--space-action-gap)]">
      <Link href={href} className="btn-primary inline-block rounded-sm px-6 py-3 font-medium hover:opacity-90">
        {copy.cta} →
      </Link>
    </div>
  );

  return (
    <div className="md:hidden">
      <div className="l-section">
        <p className={`l-container ${versionTag}`}>VERSION A</p>
        {heading}
        <Rows />
        {cta}
      </div>
      <div className="l-section border-t border-line">
        <p className={`l-container ${versionTag}`}>VERSION C</p>
        {heading}
        <Stack />
        {cta}
      </div>
    </div>
  );
}

/** A：两排照片，一排向左、一排向右循环滚动 */
function Rows() {
  return (
    <div className="mt-[var(--space-block-gap)] grid gap-3 overflow-hidden">
      {[0, 1].map((k) => (
        <ul key={k} className={`flex w-max gap-3 pr-3 ${k ? "show-row-right" : "net-marquee"}`}>
          {[...pics, ...pics].map((_, j) => (
            <li key={j} className="relative h-[150px] w-[200px] shrink-0 overflow-hidden rounded-[16px] bg-[var(--slot-bg)]">
              <Image src={pics[(j + k * 3) % pics.length]} alt="" fill sizes="200px" className="object-cover" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** C：叠放的照片自动翻页，也可以左右滑动手动翻 */
function Stack() {
  const n = pics.length;
  const ref = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const go = (step: number) => setActive((a) => (a + step + n) % n);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // active 作为依赖：手动翻页后重新计时
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), 2500);
    return () => clearTimeout(id);
  }, [inView, active, n]);

  return (
    <div className="mt-[var(--space-block-gap)] overflow-hidden py-3">
      <div
        ref={ref}
        className="relative mx-auto aspect-[3/4] w-[72%] max-w-[320px] touch-pan-y"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {pics.map((src, i) => {
          const pos = (i - active + n) % n; // 0 = 最上面一张
          const look =
            pos === 0
              ? "z-30"
              : pos === 1
                ? "z-20 rotate-6"
                : pos === 2
                  ? "z-10 -rotate-6"
                  : pos === n - 1
                    ? "z-40 -translate-x-[125%] -rotate-12 opacity-0" // 刚翻走的那张
                    : "opacity-0";
          return (
            <div
              key={src}
              className={`absolute inset-0 overflow-hidden rounded-[20px] bg-[var(--slot-bg)] shadow-[0_10px_28px_rgba(0,0,0,0.16)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${look}`}
            >
              <Image src={src} alt="" fill sizes="320px" className="object-cover" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
