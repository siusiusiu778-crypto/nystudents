"use client";

import { createContext, useContext, useEffect, useRef } from "react";

const WebMotionContext = createContext(false);
/** 在 WebMotion 里时，Appear 的逐板块动效关闭，统一由这里接管 */
export const useWebMotion = () => useContext(WebMotionContext);

const TARGETS = "h2, p, li, dl > div, table, details, a.rounded-full, [data-slot], [data-rise]";

/**
 * 网站式滚动动效：内容滚到时轻轻上浮淡入（同组依次）、图片视差、数字滚动。
 * 样式在 globals.css 的 [data-motion] 里；系统开了「减少动效」时什么都不做。
 */
export default function WebMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    let raf = 0;
    let countRaf = 0;

    // 1) 上浮淡入。首屏（第一个 section）用 CSS 动画，这里只处理后面的内容
    const targets = [...root.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (el) => !el.closest("section:first-of-type, [data-still]") && !el.parentElement!.closest(TARGETS),
    );
    const reveal = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            reveal.unobserve(el);
            el.style.transitionDelay = `${i * 90}ms`;
            el.setAttribute("data-rv", "in");
            // 播完后清掉，避免影响悬停效果
            timers.push(
              window.setTimeout(() => {
                el.removeAttribute("data-rv");
                el.style.transitionDelay = "";
              }, 1100 + i * 90),
            );
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.setAttribute("data-rv", "");
      reveal.observe(el);
    });

    // 2) 图片视差
    const frames = [...root.querySelectorAll<HTMLElement>("[data-slot]")];
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      frames.forEach((f) => {
        const r = f.getBoundingClientRect();
        const p = (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2);
        f.style.setProperty("--py", `${(-Math.max(-1, Math.min(1, p)) * 6).toFixed(2)}%`);
      });
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // 3) 数字从 0 滚到目标值
    const count = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      count.disconnect();
      const el = e.target as HTMLElement;
      const end = Number(el.dataset.count);
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / 1400);
        el.textContent = String(Math.round(end * (1 - (1 - k) ** 3)));
        if (k < 1) countRaf = requestAnimationFrame(step);
      };
      countRaf = requestAnimationFrame(step);
    });
    const num = root.querySelector<HTMLElement>("[data-count]");
    if (num) count.observe(num);

    return () => {
      reveal.disconnect();
      count.disconnect();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(countRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      targets.forEach((el) => el.removeAttribute("data-rv"));
    };
  }, []);

  return (
    <WebMotionContext.Provider value={true}>
      <div ref={ref} data-motion="">
        {children}
      </div>
    </WebMotionContext.Provider>
  );
}
