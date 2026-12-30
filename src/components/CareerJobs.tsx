"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { career, careerCities, type CareerCityKey } from "@/data/careerPage";

const j = career.jobsSection;

/** 按城市筛选的职位列表（纽约 / 波士顿 / 洛杉矶） */
export default function CareerJobs({
  locale,
  email,
}: {
  locale: Locale;
  email: string;
}) {
  const [city, setCity] = useState<CareerCityKey | "all">("all");
  // 手机版先显示前几条
  const [expanded, setExpanded] = useState(false);

  const rows = careerCities.flatMap((c) =>
    c.jobs.map((job) => ({ ...job, city: c })),
  );
  const shown = city === "all" ? rows : rows.filter((r) => r.city.key === city);
  const active = careerCities.find((c) => c.key === city);
  const options: { key: CareerCityKey | "all"; label: string }[] = [
    { key: "all", label: j.allShort[locale] },
    ...careerCities.map((c) => ({ key: c.key, label: c.name[locale] })),
  ];

  // 邮箱尚未提供时，退回到联系页
  const applyHref = (r: (typeof rows)[number]) =>
    r.applyUrl ||
    (email
      ? `mailto:${email}?subject=${encodeURIComponent(
          `${r.title.en} – ${r.city.name.en}`,
        )}`
      : `/${locale}/contact`);

  const tab = (on: boolean) =>
    `rounded-full border px-5 py-2.5 text-sm font-medium transition ${
      on
        ? "border-[var(--surface-dark)] bg-[var(--surface-dark)] text-white"
        : "border-line bg-white hover:border-black/40"
    }`;

  return (
    <div>
      {/* 手机版：下划线标签 */}
      <div
        role="tablist"
        className="flex justify-between gap-3 border-b border-line md:hidden"
      >
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            role="tab"
            aria-selected={city === o.key}
            onClick={() => {
              setCity(o.key);
              setExpanded(false);
            }}
            className={`-mb-px whitespace-nowrap border-b-2 pb-3 text-sm font-medium ${
              city === o.key
                ? "border-[#282f83] text-[#282f83]"
                : "border-transparent t-muted"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div
        role="tablist"
        className="flex flex-wrap gap-2 max-md:hidden"
      >
        <button
          role="tab"
          aria-selected={city === "all"}
          onClick={() => {
            setCity("all");
            setExpanded(false);
          }}
          className={tab(city === "all")}
        >
          {j.all[locale]} · {rows.length}
        </button>
        {careerCities.map((c) => (
          <button
            key={c.key}
            role="tab"
            aria-selected={city === c.key}
            onClick={() => {
              setCity(c.key);
              setExpanded(false);
            }}
            className={tab(city === c.key)}
          >
            {c.name[locale]} · {c.jobs.length}
          </button>
        ))}
      </div>

      {active && (
        <p className="mt-6 text-lg t-muted max-md:hidden">
          {active.blurb[locale]}
        </p>
      )}

      {/* 手机版：紧凑行，整行可点 */}
      {shown.length > 0 && (
        <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white px-4 md:hidden">
          {(expanded ? shown : shown.slice(0, 4)).map((r) => (
            <li key={`${r.city.key}-${r.title.en}`}>
              <a href={applyHref(r)} className="flex items-center gap-3 py-4">
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold leading-snug">{r.title[locale]}</h3>
                  <p className="mt-0.5 text-sm t-faint">
                    {r.city.name[locale]} · {r.type[locale]}
                  </p>
                </div>
                <span className="sr-only">{j.apply[locale]}</span>
                <span aria-hidden className="text-lg text-[#282f83]">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {!expanded && shown.length > 4 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-4 w-full rounded-full border border-[#282f83]/40 py-2.5 text-sm font-medium text-[#282f83] md:hidden"
        >
          {j.showAll[locale].replace("{n}", String(shown.length))}
        </button>
      )}

      <ul className="mt-8 border-t border-line max-md:hidden">
        {shown.map((r) => {
          const href = applyHref(r);
          return (
            <li
              key={`${r.city.key}-${r.title.en}`}
              className="grid items-center gap-3 border-b border-line py-6 sm:grid-cols-[1fr_12rem_8rem_auto] sm:gap-6"
            >
              <div>
                <h3 className="text-xl font-bold">{r.title[locale]}</h3>
                <p className="mt-1 text-sm t-faint">{r.business[locale]}</p>
              </div>
              <p className="text-[#857d75]">{r.city.name[locale]}</p>
              <p className="text-[#857d75]">{r.type[locale]}</p>
              <a
                href={href}
                className="btn-primary inline-block justify-self-start rounded-sm px-5 py-2.5 text-sm font-medium hover:opacity-90"
              >
                {j.apply[locale]} →
              </a>
            </li>
          );
        })}
      </ul>

      {shown.length === 0 && (
        <p className="mt-8 text-lg t-muted">{j.empty[locale]}</p>
      )}
    </div>
  );
}
