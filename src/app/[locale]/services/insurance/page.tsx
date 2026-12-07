import Link from "next/link";
import { notFound } from "next/navigation";
import Appear from "@/components/Appear";
import ContactSection from "@/components/ContactSection";
import InsuranceArt from "@/components/InsuranceArt";
import { insurance } from "@/data/insurancePage";
import { getService } from "@/data/services";
import { getDictionary, hasLocale } from "@/lib/i18n";

// 版式照搬 Aura 详情页，配色换成 OSSCINS 品牌的薰衣草蓝系
const LAVENDER = "bg-[#eef0fd]"; // 主底色（浅薰衣草）
const TINT = "bg-[#e1e4fb]"; // 深一档
const ACCENT = "#5a64d8"; // 长春花蓝：按钮、强调
const EYEBROW = "text-[#4b56c8]"; // 深靛蓝：小标题

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/insurance">) {
  const { locale } = await params;
  const service = getService("insurance");
  if (!hasLocale(locale) || !service) return {};
  return { title: service.name[locale], description: service.summary[locale] };
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className={`text-xs font-medium uppercase tracking-[0.2em] ${EYEBROW}`}>
      {children}
    </p>
  );
}

export default async function InsurancePage({
  params,
}: PageProps<"/[locale]/services/insurance">) {
  const { locale } = await params;
  const service = getService("insurance");
  if (!hasLocale(locale) || !service) notFound();
  const t = getDictionary(locale);

  return (
    <>
      {/* Hero: 左文右图 */}
      <section className={LAVENDER}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-20 md:grid-cols-2 md:gap-16">
          <Appear variant="focus">
            <Link href={`/${locale}/services`} className="text-sm text-ink-soft hover:text-black">
              ← {t.services.back}
            </Link>
            <div className="mt-8">
              <Eyebrow>{`OSSCINS · ${insurance.eyebrow[locale]}`}</Eyebrow>
            </div>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] sm:text-6xl">
              {service.name[locale]}
            </h1>
            <p className="mt-6 text-lg text-ink-soft">{service.summary[locale]}</p>
            <a
              href={service.link.url || "#services"}
              {...(service.link.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mt-8 inline-block rounded-full px-8 py-3.5 font-medium text-white hover:opacity-90"
              style={{ backgroundColor: ACCENT }}
            >
              {insurance.heroCta[locale]} {service.link.url ? "↗" : "↓"}
            </a>
          </Appear>
          <Appear variant="wipe">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[2rem]">
              <InsuranceArt className="h-full w-full" />
            </div>
          </Appear>
        </div>
      </section>

      {/* Services: 标题 + 四张卡片 */}
      <section id="services" className="scroll-mt-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <Eyebrow>{insurance.services.label[locale]}</Eyebrow>
              <h2 className="mt-4 max-w-md text-3xl font-bold text-balance sm:text-5xl">
                {insurance.services.title[locale]}
              </h2>
            </div>
            <p className="text-lg text-ink-soft">{insurance.services.body[locale]}</p>
          </div>
          <Appear variant="flip">
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {service.offerings.map((o, i) => (
                <li key={i} className={`rounded-[1.5rem] ${LAVENDER} p-7`}>
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white"
                    style={{ backgroundColor: ACCENT }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{o.title[locale]}</h3>
                  <p className="mt-2 text-ink-soft">{o.desc[locale]}</p>
                </li>
              ))}
            </ul>
          </Appear>
        </div>
      </section>

      {/* Who we serve: 左标题右列表 */}
      <Appear variant="drop" className={TINT}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-[2fr_3fr] md:gap-16">
          <div>
            <Eyebrow>{insurance.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{insurance.who.title[locale]}</h2>
          </div>
          <ul className="grid gap-4">
            {service.audience.map((a, i) => {
              // 受众文案写成「标题：说明」，拆开以便标题加粗
              const [head, ...rest] = a[locale].split(/[:：]/);
              const body = rest.join(":").trim();
              return (
                <li key={i} className="rounded-2xl bg-white p-6">
                  {body ? (
                    <>
                      <p className="font-semibold">{head}</p>
                      <p className="mt-1 text-ink-soft">{body}</p>
                    </>
                  ) : (
                    <p>{a[locale]}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Appear>

      <ContactSection t={t} />
    </>
  );
}
