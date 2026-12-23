"use client";

import { useEffect, useRef, useState } from "react";
import { useWebMotion } from "@/components/WebMotion";

export type AppearVariant = "focus" | "wipe" | "flip" | "drop" | "shutter" | "zoom";

/**
 * 板块入场：进入视口时给容器加 data-in，具体动画按 variant 写在 globals.css 的 [data-ap="…"] 里。
 * 只触发一次；系统开了「减少动效」时直接显示。
 */
export default function Appear({
  variant,
  className = "",
  children,
}: {
  /** 不传则不加动效 */
  variant?: AppearVariant;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const webMotion = useWebMotion();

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
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-ap={webMotion ? undefined : variant} data-in={shown ? "" : undefined} className={className}>
      {children}
    </div>
  );
}
