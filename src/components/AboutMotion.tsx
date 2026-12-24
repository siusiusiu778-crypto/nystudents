"use client";

import { useEffect, useRef } from "react";

/**
 * About 页动效：带 data-am-view 的区块进到视野中部时播放一次（加上 data-in）。
 * 样式在 globals.css 的 [data-am] 里；系统开了「减少动效」时什么都不做。
 */
export default function AboutMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = [...root.querySelectorAll<HTMLElement>("[data-am-view]")];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    root.setAttribute("data-am", "on");
    items.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      root.removeAttribute("data-am");
      items.forEach((el) => el.removeAttribute("data-in"));
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
