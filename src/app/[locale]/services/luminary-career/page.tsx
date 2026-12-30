import { notFound } from "next/navigation";
import BrandPage from "@/components/BrandPage";
import { luminaryCareer } from "@/data/luminaryCareerPage";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/luminary-career">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { title: "Luminary Career", description: luminaryCareer.hero.body[locale] };
}

export default async function LuminaryCareerPage({
  params,
}: PageProps<"/[locale]/services/luminary-career">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <BrandPage
      d={luminaryCareer}
      locale={locale}
      shortName={locale === "zh" ? "留明求职" : "Luminary Career"}
      image="/images/career-hero.jpg"
      imageAlt="Luminary Career"
    />
  );
}
