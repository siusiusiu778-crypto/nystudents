import { notFound } from "next/navigation";
import BrandPage from "@/components/BrandPage";
import { tsi } from "@/data/tsiPage";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/tsi">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { title: "The Smile Institute", description: tsi.hero.body[locale] };
}

export default async function TsiPage({
  params,
}: PageProps<"/[locale]/services/tsi">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    // 手机端不做出场动画
    <div data-mobile-static>
      <BrandPage
        d={tsi}
        locale={locale}
        shortName="The Smile Institute"
        image="/images/showcase-tsi.webp"
        imageAlt="The Smile Institute"
      />
    </div>
  );
}
