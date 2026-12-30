import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { newsLabels as L, posts } from "@/data/news";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/news">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { title: getDictionary(locale).news.title };
}

export default async function NewsPage({
  params,
}: PageProps<"/[locale]/news">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);
  const [lead, ...rest] = posts;

  const meta = (p: (typeof posts)[number]) => (
    <div
      className="flex items-center gap-2 text-xs text-[#857d75]"
    >
      <span className="grid h-6 w-6 place-items-center rounded-full bg-[#282f83] text-[0.6rem] font-semibold text-white">
        O
      </span>
      <span className="font-medium">{p.author[locale]}</span>
      <span>·</span>
      <span>{p.date[locale]}</span>
    </div>
  );

  return (
    <div id="headlines" className="scroll-mt-24">
      {/* 首屏（手机版）：标题在上，头条大图、文字放在图下面 */}
      <section className="bg-[var(--surface-white)] px-4 pt-8 max-md:bg-white sm:pt-10 md:hidden">
        <h1 className="mx-auto max-w-3xl text-center text-4xl font-bold leading-[1.1] text-balance sm:text-5xl">
          {t.news.title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-balance text-[#857d75]">{t.news.subtitle}</p>
        <Link href={`/${locale}/news/${lead.slug}`} className="mt-6 block">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-[var(--slot-bg)]">
            <Image
              src={lead.img}
              alt=""
              fill
              sizes="(min-width: 768px) 1px, 100vw"
              loading="eager"
              className="object-cover"
            />
          </div>
          <h2 className="mt-3 text-xl leading-snug font-semibold">
            {lead.title[locale]}
          </h2>
          <p className="mt-1 text-xs text-[#857d75]">
            {lead.tags[0][locale]} · {lead.date[locale]}
          </p>
        </Link>
      </section>

      {/* 首屏（电脑版）：左右对半分占满一屏，左边蓝底色块（标题在上、头条沉底），右边照片贴边铺满 */}
      <section className="hidden h-[calc(100svh-77px)] min-h-[34rem] grid-cols-2 bg-[var(--surface-white)] md:grid">
        <div className="flex justify-center bg-[#282f83] px-8 py-14 text-white">
          <div className="flex w-full max-w-lg flex-col justify-between">
            <div className="my-auto">
              <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-balance xl:text-6xl">
                {t.news.title}
              </h1>
              <p className="mt-5 text-[clamp(0.8rem,1.45vw,1.125rem)] leading-relaxed text-balance text-white/75">
                {t.news.subtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/news/${lead.slug}`}
              className="group block border-t border-white/30 pt-6"
            >
              <p className="text-xs font-semibold text-white/70">
                {L.headline[locale]} · {lead.tags[0][locale]}
              </p>
              <h2 className="mt-2 text-xl leading-snug font-semibold text-balance">
                {lead.title[locale]}
              </h2>
              <p className="mt-4 text-sm font-semibold group-hover:underline">
                {L.readMore[locale]} →
              </p>
            </Link>
          </div>
        </div>
        <div className="relative bg-[var(--slot-bg)]">
          <Image
            src="/images/news-hero.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 70vw, 1px"
            quality={90}
            loading="eager"
            className="object-cover"
          />
        </div>
      </section>

    <section data-still className="bg-[var(--surface-white)] pb-16 max-md:bg-white">
      <div className="mx-auto max-w-6xl px-4">
        {/* 精选文章 */}
        <div id="featured" className="flex scroll-mt-24 items-center justify-between gap-4 max-md:pt-5 md:mt-14">
          <h2 className="text-2xl font-bold max-md:sr-only sm:text-3xl">
            {L.featured[locale]}
          </h2>
          <span className="rounded-full border border-[#303038]/20 px-4 py-1.5 text-sm font-medium max-md:hidden">
            {L.viewAll[locale]}
          </span>
        </div>
        {/* 手机端：紧凑列表（标题在左、小图在右）；桌面端仍是卡片网格 */}
        <div className="grid md:mt-6 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:grid-cols-3">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/${locale}/news/${p.slug}`}
              className="group flex gap-4 max-md:flex-row-reverse max-md:items-center max-md:border-t max-md:border-black/10 max-md:py-4 md:flex-col md:gap-0"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--slot-bg)] max-md:aspect-[4/3] max-md:w-[42%] max-md:shrink-0 max-md:rounded-xl">
                <Image
                  src={p.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 md:flex md:flex-col">
                <h3 className="text-[15px] leading-snug font-semibold group-hover:text-[#282f83] md:mt-4 md:text-lg">
                  {p.title[locale]}
                </h3>
                <p className="mt-1.5 text-xs text-[#857d75] md:hidden">
                  {p.date[locale]}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#857d75] max-md:hidden">
                  {p.excerpt[locale]}
                </p>
                <div className="mt-auto pt-3 max-md:hidden">{meta(p)}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}
