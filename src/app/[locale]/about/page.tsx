import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AboutMotion from "@/components/AboutMotion";
import ImageSlot from "@/components/ImageSlot";
import JourneySteps from "@/components/JourneySteps";
import JourneyMobile from "@/components/JourneyMobile";
import CultureMobile from "@/components/CultureMobile";
import { about as a, aboutImages } from "@/data/aboutPage";
import { getDictionary, hasLocale } from "@/lib/i18n";

/** Our Journey 样式：image = 图片背景版，plain = 纯色版（展开的为蓝色块） */
const JOURNEY_VARIANT: "image" | "plain" = "image";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { title: getDictionary(locale).about.title };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);

  const eyebrow = (text: string) => (
    <p className="mb-[var(--space-eyebrow-gap)] text-sm font-medium tracking-widest t-faint">
      {text}
    </p>
  );

  return (
    <AboutMotion>
      {/* 01 Hero：左右对半分屏，右侧图片铺满 */}
      <section className="l-bg-gray grid min-h-[calc(100svh-4.9rem)] grid-rows-[minmax(240px,42svh)_1fr] lg:grid-cols-2 lg:grid-rows-1">
        <div className="order-2 flex items-center px-5 py-12 lg:order-1 lg:py-20 lg:pr-20 lg:pl-[max(var(--space-gutter),calc((100vw-var(--space-container))/2+var(--space-gutter)))]">
          <div data-am-hero-text>
            {eyebrow(a.hero.label[locale])}
            <h1 className="max-w-2xl text-4xl leading-[1.08] font-bold text-balance sm:text-6xl lg:text-[3.5rem] xl:text-6xl">
              {a.hero.title[locale]}
            </h1>
            <div className="mt-[var(--space-heading-gap)] grid max-w-xl gap-4 text-base leading-7 t-muted lg:mt-8 lg:text-[1.0625rem] lg:leading-8">
              {a.hero.body.map((b) => (
                <p key={b.en}>{b[locale]}</p>
              ))}
            </div>
          </div>
        </div>
        <div data-am-hero-img className="relative order-1 overflow-hidden bg-[var(--slot-bg)] lg:order-2">
          {aboutImages.hero && (
            <Image
              src={aboutImages.hero}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
      </section>

      {/* 02 Our journey：时间轴 */}
      <section id="journey" className="l-section l-bg-white scroll-mt-16">
        <div className="l-container">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              {eyebrow(a.journey.label[locale])}
              <h2 className="text-3xl font-bold sm:text-4xl">
                {a.journey.title[locale]}
              </h2>
            </div>
            <div data-am-view data-am-read className="grid gap-4 text-lg t-muted lg:pt-9">
              {a.journey.body.map((b) => (
                <p key={b.en}>{b[locale]}</p>
              ))}
            </div>
          </div>

          {/* 四列：当前列蓝色色块，默认第 2 列，鼠标移入切换 */}
          <JourneyMobile
            images={aboutImages.steps}
            steps={a.journey.steps.map((s) => ({
              tag: s.tag[locale],
              title: s.title[locale],
              desc: s.desc[locale],
            }))}
          />
          <div data-am-view data-am-grow className="max-md:hidden">
          <JourneySteps
            images={JOURNEY_VARIANT === "image" ? aboutImages.steps : undefined}
            steps={a.journey.steps.map((s) => ({
              tag: s.tag[locale],
              title: s.title[locale],
              desc: s.desc[locale],
            }))}
          />
          </div>
        </div>
      </section>

      {/* 03 Our culture：大标题 + 导语，下方拼贴（大图 / 小图 / 蓝色文字卡） */}
      <section id="culture" className="l-section l-bg-gray scroll-mt-16">
        <div className="l-container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              {eyebrow(a.culture.label[locale])}
              <h2 className="text-4xl leading-[1.05] font-bold text-balance sm:text-6xl">
                {a.culture.title[locale]}
              </h2>
            </div>
            <p className="text-lg leading-relaxed t-muted max-md:hidden lg:col-span-5 lg:pb-1 lg:text-xl">
              {a.culture.body[0][locale]}
            </p>
          </div>

          <CultureMobile
            image={aboutImages.culture}
            points={a.culture.mobilePoints.map((p) => p[locale])}
          />

          <div data-am-view data-am-collage className="mt-[var(--space-block-gap)] grid gap-4 max-md:hidden lg:mt-16 lg:h-[540px] lg:grid-cols-12">
            <ImageSlot
              src={aboutImages.culture}
              alt={a.culture.title[locale]}
              t={t}
              className="aspect-[4/3] rounded-[20px] lg:col-span-7 lg:aspect-auto lg:h-full"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
            <div className="flex min-h-0 flex-col gap-4 lg:col-span-5">
              <ImageSlot
                src={aboutImages.culture2}
                alt={a.culture.title[locale]}
                t={t}
                className="aspect-[16/10] rounded-[20px] lg:aspect-auto lg:min-h-0 lg:flex-1"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="grid gap-4 rounded-[20px] bg-[var(--brand)] p-7 leading-relaxed text-white/85 lg:p-8">
                {a.culture.body.slice(1).map((b) => (
                  <p key={b.en}>{b[locale]}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 Looking ahead：横向时间线（起点 → 扩张 → 未来） */}
      <section id="ahead" className="l-section l-bg-white scroll-mt-16">
        <div className="l-container">
          <div className="max-w-3xl">
            {eyebrow(a.ahead.label[locale])}
            <h2 className="text-4xl leading-[1.05] font-bold text-balance text-[var(--brand)] sm:text-6xl">
              {a.ahead.title[locale]}
            </h2>
          </div>
          {/* 手机版：紧凑竖线时间线 */}
          <ol className="mt-8 md:hidden">
            {a.ahead.mobileBody.map((b, i) => {
              const last = i === a.ahead.mobileBody.length - 1;
              return (
                <li key={b.en} className="flex gap-4">
                  <div aria-hidden className="flex flex-col items-center">
                    <span
                      className={`mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[var(--brand)] ${last ? "bg-transparent" : "bg-[var(--brand)]"}`}
                    />
                    {!last && <span className="w-px flex-1 bg-[var(--brand)]/30" />}
                  </div>
                  <div className={last ? "" : "pb-6"}>
                    <p className="text-sm font-semibold tracking-widest text-[var(--brand)]">
                      {a.ahead.steps[i][locale]}
                    </p>
                    <p className="mt-1 leading-relaxed text-neutral-700">{b[locale]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div data-am-view className="relative mt-16 grid gap-10 max-md:hidden lg:grid-cols-3 lg:gap-8">
            <div aria-hidden data-am-line className="absolute top-[11px] right-0 left-0 hidden h-px bg-[var(--brand)]/30 lg:block" />
            {a.ahead.body.map((b, i) => (
              <div key={b.en} data-am-step className="relative">
                <span
                  className={`relative block h-[22px] w-[22px] rounded-full border-2 border-[var(--brand)] ${i === a.ahead.body.length - 1 ? "bg-white" : "bg-[var(--brand)]"}`}
                />
                <p className="mt-5 text-sm font-semibold tracking-widest text-[var(--brand)]">
                  {a.ahead.steps[i][locale]}
                </p>
                <p className="mt-3 text-lg leading-relaxed text-neutral-700">{b[locale]}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 max-md:mt-8">
            <Link
              href={`/${locale}/services`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 font-medium text-white hover:opacity-90 max-md:w-full max-md:justify-center"
            >
              {a.ahead.cta[locale]} →
            </Link>
          </div>
        </div>
      </section>
    </AboutMotion>
  );
}
