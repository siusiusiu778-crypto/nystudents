"use client";

import { useEffect, useRef, useState } from "react";

/** 业务卡片动效：进入视口后加 data-in，滚动时给图片框写入视差偏移；样式在 globals.css 的 .biz-* 里 */
export default function BizRowReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);

    // 视差：按图片框在视口中的位置，让图片比页面滚得慢一点
    const frames = el.querySelectorAll<HTMLElement>(".biz-img");
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      frames.forEach((f) => {
        const r = f.getBoundingClientRect();
        const p = (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2);
        f.style.setProperty("--py", `${(-Math.max(-1, Math.min(1, p)) * 7).toFixed(2)}%`);
      });
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} data-in={shown ? "" : undefined} className="biz-row">
      {children}
    </div>
  );
}
