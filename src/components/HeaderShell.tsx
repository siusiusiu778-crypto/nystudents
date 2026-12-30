"use client";

import { usePathname } from "next/navigation";

/** 手机端：顶部是照片的页面（路径不含语言前缀），顶栏透明盖在照片上 */
const PHOTO_TOP = ["", "/about", "/career", "/contact", "/partnership", "/city/ny", "/city/boston", "/city/california", "/city/uk"];

/** 手机端：首屏底色不是白色的页面，顶栏用同一个颜色（改页面首屏底色时这里要同步） */
const TOP_BG: Record<string, string> = {
  "/services/tsi": "#f6f6f4",
  "/services/express": "#f6f6f4",
  "/services/luminary-career": "#f3f9fd",
  "/services/celehome": "#f6f1ee",
  "/services/uswoo": "#fcfaf6",
  "/services/aura": "#f8f0eb",
  "/services/insurance": "#f8f6f2",
  "/services/foundation": "#f7f8f9",
};

/** 顶栏外层：按页面首屏设置手机端的样子（样式见 globals.css） */
export default function HeaderShell({ className, children }: { className: string; children: React.ReactNode }) {
  const path = usePathname().replace(/^\/(en|zh)/, "").replace(/\/$/, "");

  return (
    <header
      className={className}
      data-overlay={PHOTO_TOP.includes(path) ? "" : undefined}
      style={{ "--top-bg": TOP_BG[path] } as React.CSSProperties}
    >
      {children}
    </header>
  );
}
