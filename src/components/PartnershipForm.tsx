"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { partnership } from "@/data/partnershipPage";

const f = partnership.form;

/** 合作咨询表单。后端/邮箱尚未接入：提交时只提示，不会真正发送。 */
export default function PartnershipForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const interest = useRef<HTMLSelectElement>(null);
  // 手机版不显示字段标题，下拉框默认显示「合作意向」占位项
  useEffect(() => {
    if (interest.current && window.matchMedia("(max-width: 767px)").matches) {
      interest.current.value = "";
    }
  }, []);
  // 手机版：浅底无边框，提示字在框内；桌面版保持标题 + 白底边框
  const field =
    "mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-3 placeholder:text-transparent focus:border-[#282f83] focus:outline-none max-md:mt-0 max-md:border-transparent max-md:bg-[#f7f6f3] max-md:text-base max-md:font-normal max-md:placeholder:text-[#8a8a85]";
  const label = "block text-sm font-medium";
  const caption = "max-md:sr-only";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-5 max-md:gap-2.5"
    >
      <div className="grid gap-5 max-md:gap-2.5 sm:grid-cols-2">
        <label className={label}>
          <span className={caption}>{f.name[locale]}</span>
          <input
            required
            name="name"
            placeholder={f.name[locale]}
            className={field}
          />
        </label>
        <label className={label}>
          <span className={caption}>{f.company[locale]}</span>
          <input
            name="company"
            placeholder={f.mobileCompany[locale]}
            className={field}
          />
        </label>
      </div>
      <label className={label}>
        <span className={caption}>{f.email[locale]}</span>
        <input
          required
          type="email"
          name="email"
          placeholder={f.email[locale]}
          className={field}
        />
      </label>
      <label className={label}>
        <span className={caption}>{f.interest[locale]}</span>
        <select
          ref={interest}
          name="interest"
          defaultValue={f.options[0].en}
          className={`${field}`}
        >
          <option value="" disabled hidden>
            {f.interest[locale]}
          </option>
          {f.options.map((o) => (
            <option key={o.en} value={o.en}>
              {o[locale]}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        <span className={caption}>{f.idea[locale]}</span>
        <textarea
          name="idea"
          rows={3}
          placeholder={f.mobileIdea[locale]}
          className={`${field} md:h-32`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 max-md:mt-1">
        <button
          type="submit"
          className="rounded-sm bg-[#282f83] px-6 py-3 font-medium text-white hover:opacity-90 max-md:w-full max-md:rounded-lg"
        >
          {f.submit[locale]}
        </button>
        {sent && <p className="text-sm t-muted">{f.pending[locale]}</p>}
      </div>
    </form>
  );
}
