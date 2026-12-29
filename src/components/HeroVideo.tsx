"use client";

import { useEffect, useRef } from "react";

/** 首页 hero 视频：手机用竖版，电脑用横版；窗口跨过 767px 时重新选片 */
export default function HeroVideo({ poster, src, mobileSrc }: { poster?: string; src: string; mobileSrc: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  // <source media> 只在视频加载时判断一次，窗口变宽或变窄后要手动 load() 才会换片
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia("(max-width: 767px)");
    const reload = () => {
      video.load();
      video.play().catch(() => {});
    };
    // 页面接管前宽度可能已经变过，先核对一次
    if (video.currentSrc && video.currentSrc.endsWith(mobileSrc) !== mq.matches) reload();
    mq.addEventListener("change", reload);
    return () => mq.removeEventListener("change", reload);
  }, [mobileSrc]);

  return (
    <video
      ref={ref}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover"
    >
      {/* 手机用单独裁好的竖版，保证公司路牌完整；换视频时两个文件都要换 */}
      <source src={mobileSrc} media="(max-width: 767px)" type="video/mp4" />
      <source src={src} type="video/mp4" />
    </video>
  );
}
