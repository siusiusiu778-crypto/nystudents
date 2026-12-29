"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** 顶栏外层：首页停在最顶部时加 data-overlay，手机端据此变透明、盖在视频上（样式见 globals.css） */
export default function HeaderShell({ className, children }: { className: string; children: React.ReactNode }) {
  const isHome = /^\/(en|zh)\/?$/.test(usePathname());
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={className} data-overlay={isHome && atTop ? "" : undefined}>
      {children}
    </header>
  );
}
