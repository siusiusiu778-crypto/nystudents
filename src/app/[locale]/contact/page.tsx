import Image from "next/image";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { contactPage as c } from "@/data/contactPage";
import { contact, offices } from "@/data/site";
import { getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return { title: getDictionary(locale).contact.title };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = getDictionary(locale);

  // 尚未提供的项目（微信、邮箱）不显示；电话与地址见下方办公室列表
  const rows = [
    { label: t.contact.wechat, value: contact.wechat },
    { label: t.contact.email, value: contact.email },
  ].filter((r) => r.value);

  return (
    /* 左右对半分屏：左侧图片铺满，右侧表单（与 About 页同构，左右对调） */
    <section className="l-bg-gray md:-mb-20 grid min-h-[calc(100svh-4.9rem)] grid-rows-[minmax(240px,42svh)_1fr] max-md:grid-rows-[minmax(320px,60svh)_auto] lg:grid-cols-2 lg:grid-rows-1">
      <div className="relative bg-[var(--slot-bg)]">
        <Image
          src={c.image}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-center px-[var(--space-gutter)] py-12 lg:py-20 lg:pr-[max(var(--space-gutter),calc((100vw-var(--space-container))/2+var(--space-gutter)))] lg:pl-20">
        <div className="w-full max-w-xl">
          <p className="mb-[var(--space-eyebrow-gap)] text-sm font-medium tracking-widest t-faint">
            {c.label[locale]}
          </p>
          <h1 className="mb-8 text-4xl leading-[1.08] font-bold text-balance sm:text-6xl">
            {c.title[locale]}
          </h1>
          <ContactForm locale={locale} />
          <ul className="mt-10 divide-y divide-line border-y border-line max-md:mt-6 max-md:border-y-0">
            {offices.map((o) => {
              const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`;
              return (
                <li key={o.phone} className="flex gap-4 py-5 max-md:py-4">
                  {/* 手机版：地图图标方块，点开地图 */}
                  <a
                    href={map}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${o.name[locale]} map`}
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#eef0fa] text-[#282f83] md:hidden"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="h-7 w-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14" />
                    </svg>
                  </a>
                  <div className="min-w-0">
                    <h2 className="font-bold">{o.name[locale]}</h2>
                    <a
                      href={map}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 block text-sm leading-relaxed t-muted hover:underline max-md:mt-0.5"
                    >
                      {o.address}
                    </a>
                    <a
                      href={`tel:${o.phone.replace(/[^+\d]/g, "")}`}
                      className="mt-1 inline-block text-sm font-medium text-[#282f83] hover:underline"
                    >
                      {o.phone}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          {rows.length > 0 && (
            <dl className="mt-6 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              {rows.map((r) => (
                <div key={r.label}>
                  <dt className="t-faint">{r.label}</dt>
                  <dd className="mt-0.5 font-medium">{r.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
