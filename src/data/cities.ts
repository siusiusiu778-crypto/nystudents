import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;

export type City = {
  slug: string;
  name: Text;
  /** 该城市的独立网站；留空则卡片和导航进入本站城市详情页 /city/[slug] */
  url: string;
};

// 导航 City 下拉与城市页的条目
export const cities: City[] = [
  { slug: "ny", name: { zh: "New York Students", en: "New York Students" }, url: "" },
  {
    slug: "boston",
    name: { zh: "Boston Students", en: "Boston Students" },
    url: "",
  },
  {
    slug: "california",
    name: { zh: "California Students", en: "California Students" },
    url: "",
  },
  { slug: "uk", name: { zh: "United Kingdom Students", en: "United Kingdom Students" }, url: "" },
];
