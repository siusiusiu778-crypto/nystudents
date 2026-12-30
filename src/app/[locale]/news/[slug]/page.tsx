import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import { newsLabels as L, posts } from "@/data/news";
import { getService } from "@/data/services";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";

const PARA = "mt-6 text-[1.0625rem] leading-8 sm:text-lg sm:leading-9 text-[#4d4a47]";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    posts.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/news/[slug]">) {
  const { locale, slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!hasLocale(locale) || !post) return {};
  return { title: post.title[locale], description: post.excerpt[locale] };
}

export default async function ArticlePage({
  params,
}: PageProps<"/[locale]/news/[slug]">) {
  const { locale, slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const article = articles[slug];
  if (!hasLocale(locale) || !post || !article) notFound();
  const t = getDictionary(locale);
  const service = getService(article.service);
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white pb-16">
      {/* 杂志式长文：标题左对齐、通宽大图、窄栏连贯段落，中间插引文和配图 */}
      <header className="mx-auto max-w-4xl px-4 pt-10 sm:pt-16">
        <Link href={`/${locale}/news`} className="text-sm text-[#857d75] hover:text-[#282f83]">
          ← {t.news.title}
        </Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#282f83]">
          {post.tags.map((tag) => tag[locale]).join(" · ")}
        </p>
        <h1 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-balance max-md:text-2xl sm:text-[2.75rem]">
          {post.title[locale]}
        </h1>
        <p className="mt-5 text-sm text-[#857d75]">
          {post.author[locale]} · {post.date[locale]} · {post.read[locale]}
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-4xl px-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[var(--slot-bg)] sm:aspect-[2/1]">
          <Image
            src={post.img}
            alt=""
            fill
            priority
            sizes="(min-width: 896px) 864px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <article className="mx-auto max-w-4xl px-4">
        <p className="mt-12 text-xl leading-relaxed text-[#1d1d24] sm:text-[1.375rem]">
          {article.lead[locale]}
        </p>
        {article.before.map((p) => (
          <p key={p.en} className={PARA}>{p[locale]}</p>
        ))}
        <blockquote className="mt-10 border-l-4 border-[#282f83] pl-5 text-2xl font-semibold leading-snug text-balance text-[#282f83]">
          {article.quote[locale]}
        </blockquote>
        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-[var(--slot-bg)]">
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(min-width: 896px) 864px, 100vw"
            className="object-cover"
          />
        </div>
        {article.after.map((p) => (
          <p key={p.en} className={PARA}>{p[locale]}</p>
        ))}
        {article.note && (
          <p className="mt-9 border-t border-[#303038]/10 pt-4 text-sm text-[#857d75]">
            {article.note[locale]}
          </p>
        )}

        {service && (
          <aside className="mt-12 rounded-[20px] bg-[#282f83] p-7 text-white">
            <p className="text-sm text-white/70">{L.help[locale]}</p>
            <p className="mt-1 text-xl font-bold">{service.name[locale]}</p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
              <Link href={`/${locale}/services/${service.slug}`} className="rounded-full bg-white px-5 py-2.5 text-[#282f83]">
                {L.learnMore[locale]} →
              </Link>
              <Link href={`/${locale}/contact`} className="rounded-full border border-white/40 px-5 py-2.5">
                {L.contact[locale]}
              </Link>
            </div>
          </aside>
        )}
      </article>

      <section className="mx-auto max-w-4xl px-4 pt-24 sm:pt-32">
        <h2 className="text-2xl font-bold">{L.more[locale]}</h2>
        {/* 手机端：紧凑列表 + 查看全部按钮 */}
        <div className="mt-3 md:hidden">
          <ul>
            {more.map((p) => (
              <li key={p.slug} className="border-t border-black/10">
                <Link href={`/${locale}/news/${p.slug}`} className="flex items-center gap-4 py-4">
                  <h3 className="min-w-0 flex-1 text-[15px] leading-snug font-semibold">{p.title[locale]}</h3>
                  <div className="relative aspect-[4/3] w-[42%] shrink-0 overflow-hidden rounded-xl bg-[var(--slot-bg)]">
                    <Image src={p.img} alt="" fill sizes="42vw" className="object-cover" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={`/${locale}/news`}
            className="mt-2 block rounded-full border border-[#303038]/20 py-3 text-center text-sm font-semibold"
          >
            {L.viewAll[locale]} →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 max-md:hidden md:grid-cols-3">
          {more.map((p) => (
            <Link key={p.slug} href={`/${locale}/news/${p.slug}`} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--slot-bg)]">
                <Image src={p.img} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-3 font-semibold leading-snug group-hover:text-[#282f83]">
                {p.title[locale]}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
