import { notFound } from "next/navigation";
import BrandPage from "@/components/BrandPage";
import { insurance } from "@/data/insurancePage";
import { hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/insurance">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return {
    title: locale === "zh" ? "OSSCINS 途美保险" : "OSSCINS Insurance",
    description: insurance.hero.body[locale],
  };
}

export default async function InsurancePage({
  params,
}: PageProps<"/[locale]/services/insurance">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <BrandPage
      d={insurance}
      locale={locale}
      shortName={locale === "zh" ? "途美保险" : "OSSCINS"}
      image="/images/insurance-hero.jpg"
      imageAlt="An advisor with a tablet talking with a student"
    />
  );
}
