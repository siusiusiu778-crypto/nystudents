import Image from "next/image";
import Link from "next/link";
import { servicesByDisplay } from "@/data/services";
import type { Dictionary, Locale } from "@/lib/i18n";

// 每条业务线的配图与分类标签（图片暂用站内现有图，之后可替换）
const meta: Record<
  string,
  { img: string; tags: { zh: string; en: string }[] }
> = {
  tsi: {
    img: "/images/showcase-tsi.webp",
    tags: [
      { zh: "牙科", en: "Dental" },
      { zh: "洗牙", en: "Cleaning" },
      { zh: "矫正", en: "Braces" },
    ],
  },
  aura: {
    img: "/images/showcase-aura.webp",
    tags: [
      { zh: "医美", en: "Med Spa" },
      { zh: "护肤", en: "Skincare" },
      { zh: "美丽", en: "Beauty" },
    ],
  },
  liuming: {
    img: "/images/showcase-campus.webp",
    tags: [
      { zh: "留学", en: "Study" },
      { zh: "申请", en: "Apply" },
      { zh: "教育", en: "Education" },
    ],
  },
  "luminary-career": {
    img: "/images/showcase-event.jpg",
    tags: [
      { zh: "求职", en: "Jobs" },
      { zh: "实习", en: "Intern" },
      { zh: "职业", en: "Career" },
    ],
  },
  express: {
    img: "/images/showcase-moving.webp",
    tags: [
      { zh: "快递", en: "Shipping" },
      { zh: "中美物流", en: "US-China" },
      { zh: "仓储", en: "Storage" },
    ],
  },
  uswoo: {
    img: "/images/showcase-home.webp",
    tags: [
      { zh: "租房", en: "Rentals" },
      { zh: "找房", en: "Housing" },
      { zh: "搬家", en: "Moving" },
    ],
  },
  celehome: {
    img: "/images/biz-realestate.webp",
    tags: [
      { zh: "买房", en: "Buy Home" },
      { zh: "豪宅", en: "Luxury" },
      { zh: "高净值", en: "HNW" },
    ],
  },
  insurance: {
    img: "/images/biz-health.webp",
    tags: [
      { zh: "保险", en: "Insurance" },
      { zh: "医疗", en: "Health" },
      { zh: "保障", en: "Safety" },
    ],
  },
  foundation: {
    img: "/images/biz-community.webp",
    tags: [
      { zh: "公益", en: "Charity" },
      { zh: "社群", en: "Community" },
      { zh: "留学生", en: "Students" },
    ],
  },
};

// 展示顺序在 src/data/services.ts 的 servicesByDisplay 里统一维护
const sorted = servicesByDisplay;

export default function ServiceGrid({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <>
    {/* 手机端：点开展开的列表（默认展开 USWOO 和留明留学，每项单独开合） */}
    <div className="md:hidden">
      {sorted.map((s) => {
        const m = meta[s.slug];
        return (
          <details key={s.slug} open={s.slug === "uswoo" || s.slug === "liuming"} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-semibold">{s.name[locale]}</h3>
              <span aria-hidden className="text-xl leading-none text-brand transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <Link href={`/${locale}/services/${s.slug}`} className="block pb-5">
              {m && (
                <span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] bg-[var(--slot-bg)]">
                  <Image src={m.img} alt="" fill sizes="100vw" className="object-cover" />
                </span>
              )}
              <span className="mt-3 flex items-center justify-between gap-3">
                <span className="text-xs t-muted">{m?.tags.map((tag) => tag[locale]).join(" · ")}</span>
                <span className="shrink-0 text-sm font-medium text-brand underline underline-offset-4">
                  {t.servicesPage.viewDetails} →
                </span>
              </span>
            </Link>
          </details>
        );
      })}
    </div>

    <div className="grid gap-5 max-md:hidden sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((s) => {
        const m = meta[s.slug];
        return (
          <Link
            key={s.slug}
            href={`/${locale}/services/${s.slug}`}
            className="group relative block aspect-square overflow-hidden rounded-[18px] bg-[var(--slot-bg)]"
          >
            {m && (
              <Image
                src={m.img}
                alt=""
                fill
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            {/* 底部渐变，保证文字清晰 */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            />
            <span
              aria-hidden
              className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-white text-sm text-[#282f83] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <h3 className="text-lg leading-tight font-semibold">
                {s.name[locale]}
              </h3>
              <ul className="mt-2 flex flex-nowrap gap-1">
                {m?.tags.map((tag) => (
                  <li
                    key={tag.en}
                    className="rounded-full bg-white/20 px-2 py-0.5 text-[0.65rem] font-medium whitespace-nowrap backdrop-blur-sm"
                  >
                    {tag[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        );
      })}
    </div>
    </>
  );
}
