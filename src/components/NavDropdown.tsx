"use client";

import Link from "next/link";
import { useState } from "react";

type Item = { href: string; label: string };

// 导航下拉：悬停或键盘聚焦时展开。
// 点击子项跳转后，焦点会留在链接上、鼠标也还停在菜单上，纯 CSS 会让菜单一直开着；
// 所以点击时移开焦点，并在鼠标离开之前暂停展开。
export default function NavDropdown({
  href,
  label,
  items,
  linkClass,
}: {
  href: string;
  label: string;
  items: Item[];
  linkClass: string;
}) {
  const [closed, setClosed] = useState(false);

  const close = () => {
    setClosed(true);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const openClass = closed
    ? ""
    : "group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100";

  return (
    <div className="group relative" onMouseLeave={() => setClosed(false)}>
      <Link href={href} className={linkClass} onClick={close}>
        {label}
      </Link>
      <div
        className={`invisible absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 transition ${openClass}`}
      >
        <ul className="min-w-[200px] rounded-sm border border-line bg-white py-2 shadow-lg">
          {items.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={close}
                className="block px-4 py-2 text-[0.86rem] whitespace-nowrap text-ink-soft hover:bg-brand-soft hover:text-foreground"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
