// 手机端品牌链接：圆形图标 + 短名，三列
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const META: Record<string, { icon: string; short: string }> = {
  uswoo: { icon: "M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6", short: "USWOO" },
  liuming: { icon: "M22 9 12 5 2 9l10 4 10-4v6M6 10.6V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.4", short: "Education" },
  "luminary-career": { icon: "M3 8h18v12H3zM9 8V5h6v3M3 13h18", short: "Career" },
  insurance: { icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4", short: "OSSCINS" },
  tsi: { icon: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z", short: "Smile" },
};

export default function BrandIcons({ brands, locale }: { brands: { name: string; slug: string }[]; locale: Locale }) {
  return (
    <ul className="mt-8 grid grid-cols-3 gap-x-2 gap-y-5 md:hidden">
      {brands.map((b) => (
        <li key={b.slug}>
          <Link href={`/${locale}/services/${b.slug}`} aria-label={b.name} className="flex flex-col items-center gap-2 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eef0f9] text-accent">
              <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={META[b.slug]?.icon} />
              </svg>
            </span>
            <span className="text-[13px] leading-snug font-semibold">{META[b.slug]?.short ?? b.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
