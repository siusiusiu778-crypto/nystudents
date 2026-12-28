"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeImages } from "@/data/homeImages";

type Copy = { label: string; title: string; body: string; cta: string; swipeHint: string; tags: string[][] };

const pics = homeImages.showcase.map((b) => b.src).filter(Boolean);

/** 手机端 showcase：标题 + 叠放照片翻页 + 按钮 */
export default function ShowcaseMobile({ copy, href }: { copy: Copy; href: string }) {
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
    <div className="l-section md:hidden">
      {heading}
      <Stack hint={copy.swipeHint} tags={copy.tags} />
      {cta}
    </div>
  );
}

/** 叠放的照片自动翻页，也可以左右滑动手动翻 */
function Stack({ hint, tags }: { hint: string; tags: string[][] }) {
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
              className={`absolute inset-0 overflow-hidden rounded-[10px] bg-[var(--slot-bg)] shadow-[0_10px_28px_rgba(0,0,0,0.16)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${look}`}
            >
              <Image src={src} alt="" fill sizes="320px" className="object-cover" />
              {/* 业务名称和业务类型，顺序与 homeImages.showcase 一致 */}
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-black/60 to-transparent p-3 pt-12">
                {tags[i]?.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#303038]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {/* 提示访客可以用手指左右滑动切换 */}
      <p className="mt-6 flex items-center justify-center gap-2 text-xs font-medium t-muted">
        <span aria-hidden>←</span>
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 13V4.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-2a1.5 1.5 0 0 1 3 0V12M14 10.5a1.5 1.5 0 0 1 3 0V12M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a1.5 1.5 0 0 1 .5-2.5 2 2 0 0 1 2.2.5L8 15" />
        </svg>
        {hint}
        <span aria-hidden>→</span>
      </p>
    </div>
  );
}
