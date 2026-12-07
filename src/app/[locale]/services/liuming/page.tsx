import { notFound } from "next/navigation";
import BrandPage from "@/components/BrandPage";
import { luminaryEducation } from "@/data/luminaryEducationPage";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/liuming">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { title: "Luminary Education", description: luminaryEducation.hero.body[locale] };
}

export default async function LuminaryEducationPage({
  params,
}: PageProps<"/[locale]/services/liuming">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <BrandPage
      d={luminaryEducation}
      locale={locale}
      shortName="Luminary Education"
      image="/images/showcase-campus.webp"
      imageAlt="Luminary Education"
    />
  );
}
