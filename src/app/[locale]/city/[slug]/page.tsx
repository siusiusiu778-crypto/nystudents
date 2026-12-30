import { notFound } from "next/navigation";
import CityEditorialPage from "@/components/CityEditorialPage";
import { bostonPage } from "@/data/bostonPage";
import { californiaPage } from "@/data/californiaPage";
import { cities } from "@/data/cities";
import { nyPage, type CityEditorial } from "@/data/nyPage";
import { ukPage } from "@/data/ukPage";
import { hasLocale, locales } from "@/lib/i18n";

/** 四个城市页共用一套版式，只换文案和图片 */
const pages: Record<string, CityEditorial> = {
  ny: nyPage,
  boston: bostonPage,
  california: californiaPage,
  uk: ukPage,
};

export function generateStaticParams() {
  return locales.flatMap((locale) => cities.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/city/[slug]">) {
  const { locale, slug } = await params;
  const city = cities.find((c) => c.slug === slug);
  if (!hasLocale(locale) || !city) return {};
  return { title: city.name[locale] };
}

export default async function CityDetailPage({
  params,
}: PageProps<"/[locale]/city/[slug]">) {
  const { locale, slug } = await params;
  const city = cities.find((c) => c.slug === slug);
  const page = pages[slug];
  if (!hasLocale(locale) || !city || !page) notFound();
  return <CityEditorialPage g={page} locale={locale} shortName={city.name[locale]} website={city.website} />;
}
