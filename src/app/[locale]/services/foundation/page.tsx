import { notFound } from "next/navigation";
import BrandPage from "@/components/BrandPage";
import { foundation } from "@/data/foundationPage";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/foundation">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return {
    title: locale === "zh" ? "北美留学生基金会" : "Overseas Students Foundation",
    description: foundation.hero.body[locale],
  };
}

export default async function FoundationPage({
  params,
}: PageProps<"/[locale]/services/foundation">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    /* data-static：本页不做出场动画 */
    <div data-static>
      <BrandPage
        d={foundation}
        locale={locale}
        shortName={locale === "zh" ? "北美留学生基金会" : "Overseas Students Foundation"}
        image="/images/foundation-hero.webp"
        imageAlt="Students walking and chatting on campus"
      />
    </div>
  );
}
