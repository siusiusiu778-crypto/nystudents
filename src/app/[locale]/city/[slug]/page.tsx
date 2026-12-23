import { notFound } from "next/navigation";
import CityPage from "@/components/CityPage";
import NYPage from "@/components/NYPage";
import { cities } from "@/data/cities";
import { getCityPage } from "@/data/cityPages";
import { hasLocale, locales } from "@/lib/i18n";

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
  const page = getCityPage(slug);
  if (!hasLocale(locale) || !city || !page) notFound();
  // 纽约单独一套版式
  const Page = slug === "ny" ? NYPage : CityPage;
  return <Page d={page} locale={locale} shortName={city.name[locale]} />;
}
