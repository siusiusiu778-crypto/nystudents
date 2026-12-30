"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TARGETS =
  "h1, h2, h3, p, li, dl > div, table, details, blockquote, form, article, img, video, a.rounded-full, [data-slot], [data-rise]";
/** 本身就在动或可横向滑动的区域、以及标了 data-still 的区块不加动效 */
const SKIP = "[data-still], .net-marquee, .show-col-up, .show-col-down, .show-row-right, .show-fade, .net-strips";

type Effect = { from: Keyframe; to: Keyframe; duration: number; stagger: number };

/** 默认：轻轻上浮淡入 */
const RISE: Effect = {
  from: { opacity: 0, translate: "0 16px" },
  to: { opacity: 1, translate: "0 0" },
  duration: 700,
  stagger: 70,
};

/**
 * 标了 data-motion="varied" 的页面（目前只有 The Smile Institute）按内容类型换动效，从上往下匹配第一条。
 * clip-path 起始值不能裁到 100%，否则 IntersectionObserver 认为元素不可见、永远不触发。
 */
const VARIED: [selector: string, effect: Effect][] = [
  // 服务理念整块：只做缓慢淡入，不位移，三栏先后出现
  ['[class*="approach-bg"] *', { from: { opacity: 0 }, to: { opacity: 1 }, duration: 1000, stagger: 150 }],
  // 服务人群整块：照片缓缓浮现，文字和编号列表逐行轻轻上浮
  ["section:has(ol) [data-slot]", { from: { opacity: 0, scale: "1.03" }, to: { opacity: 1, scale: "1" }, duration: 1400, stagger: 0 }],
  ["section:has(ol) *", { from: { opacity: 0, translate: "0 10px" }, to: { opacity: 1, translate: "0 0" }, duration: 800, stagger: 90 }],
  // 服务卡片：略微放大着浮出，依次出现
  ["#services li", { from: { opacity: 0, translate: "0 32px", scale: "0.94" }, to: { opacity: 1, translate: "0 0", scale: "1" }, duration: 800, stagger: 120 }],
  // 一排名称：原地快速淡入
  ["ul.flex-wrap > li", { from: { opacity: 0 }, to: { opacity: 1 }, duration: 500, stagger: 80 }],
  // 图片：自上而下展开
  ["[data-slot], img", { from: { opacity: 0, clipPath: "inset(0 0 85% 0)" }, to: { opacity: 1, clipPath: "inset(0 0 0% 0)" }, duration: 1100, stagger: 120 }],
  // 大标题：从下沿揭开
  ["h2", { from: { opacity: 0, translate: "0 28px", clipPath: "inset(0 0 80% 0)" }, to: { opacity: 1, translate: "0 0", clipPath: "inset(0 0 -10% 0)" }, duration: 900, stagger: 70 }],
  // 按钮：轻微放大出现
  ["a.rounded-full", { from: { opacity: 0, scale: "0.9" }, to: { opacity: 1, scale: "1" }, duration: 600, stagger: 120 }],
];

/** 元素在横向滑动列表里（屏幕外的卡片不该一直藏着） */
function inScroller(el: HTMLElement, root: Element) {
  for (let p = el.parentElement; p && p !== root; p = p.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(p).overflowX)) return true;
  }
  return false;
}

/**
 * 全站统一动效：内容滚到时轻轻上浮淡入（同组依次），关键数字滚动。
 * 样式在 globals.css 的「全站动效」里；系统开了「减少动效」时什么都不做。
 */
export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector("main");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let countRaf = 0;
    // 用 Web Animations API：不往元素上写属性和样式，不会和 React 水合冲突
    const waiting = new Map<Element, { anim: Animation; stagger: number }>();
    const varied = root.querySelector('[data-motion="varied"]') !== null;

    const reveal = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const { anim, stagger } = waiting.get(e.target)!;
            reveal.unobserve(e.target);
            anim.effect!.updateTiming({ delay: Math.min(i, 5) * stagger });
            anim.play();
            // 播完即移除，不影响悬停效果
            anim.onfinish = () => anim.cancel();
          });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    root.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
      // 只处理首屏以下的内容，已经看得见的不再藏起来
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      if (el.parentElement!.closest(TARGETS) || el.closest(SKIP)) return;
      const style = getComputedStyle(el);
      if (style.position === "absolute" || style.opacity !== "1" || inScroller(el, root)) return;
      const effect = (varied && VARIED.find(([selector]) => el.matches(selector))?.[1]) || RISE;
      const anim = el.animate([effect.from, effect.to], {
        duration: effect.duration,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
      anim.pause();
      waiting.set(el, { anim, stagger: effect.stagger });
      reveal.observe(el);
    });

    // 数字从 0 滚到目标值
    const count = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      count.disconnect();
      const el = e.target as HTMLElement;
      const end = Number(el.dataset.count);
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / 1200);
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
      cancelAnimationFrame(countRaf);
      waiting.forEach(({ anim }) => anim.cancel());
    };
  }, [pathname]);

  return null;
}
