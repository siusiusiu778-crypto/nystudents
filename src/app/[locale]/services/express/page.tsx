import { notFound } from "next/navigation";
import BrandPage from "@/components/BrandPage";
import { express } from "@/data/expressPage";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/express">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return {
    title: locale === "zh" ? "天寄线快递" : "Skyline Express",
    description: express.hero.body[locale],
  };
}

export default async function ExpressPage({
  params,
}: PageProps<"/[locale]/services/express">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    /* data-static：本页不做出场动画 */
    <div data-static>
      <BrandPage
        d={express}
        locale={locale}
        shortName={locale === "zh" ? "天寄线快递" : "Skyline Express"}
        // 与业务总览页天寄线卡片同一张图（仓库与纸箱）
        image="/images/showcase-moving.webp"
        imageAlt="Packed boxes in a shipping warehouse"
      />
    </div>
  );
}
