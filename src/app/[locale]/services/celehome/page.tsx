import { notFound } from "next/navigation";
import BrandPage from "@/components/BrandPage";
import { celehome } from "@/data/celehomePage";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/celehome">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return {
    title: locale === "zh" ? "CeleHome 塞拉家品质生活" : "CeleHome Realty",
    description: celehome.hero.body[locale],
  };
}

export default async function CelehomePage({
  params,
}: PageProps<"/[locale]/services/celehome">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <BrandPage
      d={celehome}
      locale={locale}
      shortName="CeleHome"
      // 曼哈顿高层公寓（窗外中央公园）；比总览卡片那张更清晰的竖版
      image="/images/celehome-hero.webp"
      imageAlt="Manhattan apartment overlooking Central Park"
    />
  );
}
