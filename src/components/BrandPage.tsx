import PhotoSwipe from "@/components/PhotoSwipe";
import Link from "next/link";
import Appear from "@/components/Appear";
import ImageSlot from "@/components/ImageSlot";
import ServiceTiles from "@/components/ServiceTiles";
import CompareTabs from "@/components/CompareTabs";
import StackedSteps from "@/components/StackedSteps";
import { RouteSteps } from "@/components/StepsFlow";
import IconGrid from "@/components/IconGrid";
import WebMotion from "@/components/WebMotion";
import { getDictionary, type Locale } from "@/lib/i18n";

// 排版沿用 Aura 页：Hero → 服务 → 理念 → 人群 → 专业资源 → CTA。配色用品牌蓝的浅色调
const SOFT = "bg-[var(--soft)]";
const SOFT2 = "bg-[var(--soft2)]";
const num = (i: number) => String(i + 1).padStart(2, "0");

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--accent-text)]/70">
      {children}
    </p>
  );
}

type Text = Record<Locale, string>;

/** 线性图标：教学楼、学位帽、翻开的书、显微镜、奖章 */
const SERVICE_ICONS = {
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h4v5H6a2 2 0 0 1-2-2zM20 14h-4v5h2a2 2 0 0 0 2-2zM18 19c0 1.5-2 2.5-5 2.5",
  tag: "M3 12V4h8l10 10-8 8zM8 8h.01",
  plane: "M10 15l-7-2v-2l7 1V6a2 2 0 0 1 4 0v6l7-1v2l-7 2v4l3 1v1l-5-1-5 1v-1l3-1z",
  truck: "M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  parcel: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10M8 5l8 4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 3.5-6 8-6s8 2 8 6",
  scale: "M12 4v16M5 8h14M5 8l-3 6h6zM19 8l-3 6h6zM8 20h8",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z",
  school: "M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M12 5V2h4v2h-4M8 12h.01M16 12h.01",
  cap: "M22 9 12 5 2 9l10 4 10-4v6M6 10.6V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.4",
  book: "M12 6C10 4.5 7 4 3 4v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2M12 6v14",
  award: "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12M8.5 14 7 22l5-3 5 3-1.5-8",
  flag: "M5 22V3M5 4h13l-3 4.5 3 4.5H5",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M15.5 8.5l-2 5-5 2 2-5z",
  heart: "M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z",
  rocket: "M12 15l-3-3c1-5 5-9 11-9 0 6-4 10-9 11zM9 12H5l2-4h4M12 15v4l4-2v-4M6 16c-2 .5-2.5 4-2.5 4.5 0 0 4-.5 4.5-2.5",
  gem: "M6 3h12l4 6-10 12L2 9zM2 9h20M9 3 8 9l4 12 4-12-1-6",
  microscope: "M6 21h12M9 21v-3M6 14h6M10 3h3v3h-3zM9 6h5v5a2.5 2.5 0 0 1-5 0zM14 8a6 6 0 0 1 0 12H9",
};
type Item = { title: Text; desc: Text };

/** 手机端叠层卡片标题前的图标：对话、保险盾牌、钱包 */
const STACK_ICONS = [
  "M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z",
  "M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.500 7-10V6l-7-3Zm-3 9 2 2 4-4",
  "M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Zm0 0 11-3v3m1 7h.01",
];

/** 手机端牙科服务列表的图标：牙齿、补牙工具、笑脸（矫正）、急救箱（外科） */
/** 房产服务图标：高楼、钻石、饼图、握手 */
const HOME_ICONS = [
  "M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17m0-12h3a1 1 0 0 1 1 1v11M3 21h18M8.500 7h3m-3 4h3m-3 4h3",
  "M6 3h12l4 6-10 12L2 9l4-6Zm-4 6h20M11 3 8 9l4 12 4-12-3-6",
  "M21 12a9 9 0 1 1-9-9v9h9ZM16 3.500A9 9 0 0 1 20.500 8H16V3.500Z",
  "m11 17 2 2a1.400 1.400 0 0 0 2-2m-1-1 2.500 2.500a1.400 1.400 0 0 0 2-2l-3.900-3.900a3 3 0 0 0-4.200 0l-.9.9a1.400 1.400 0 0 1-2-2l2.800-2.800a5.800 5.800 0 0 1 7.100-.9l.5.3a2 2 0 0 0 1.400.2L21 4m0-1 1 11h-2M3 3 2 14l6.500 6.500a1.400 1.400 0 0 0 2-2M3 4h8",
];

const DENTAL_ICONS = [
  "M7.5 3C5 3 3.5 5 3.5 7.500c0 2 .8 3.2 1.500 5 .6 1.7.7 8.500 2.700 8.500 1.800 0 1.500-6 4.300-6s2.500 6 4.300 6c2 0 2.100-6.800 2.700-8.500.7-1.800 1.500-3 1.500-5C20.500 5 19 3 16.500 3c-1.800 0-2.700 1-4.500 1S9.300 3 7.500 3Z",
  "M14.500 5.500a4 4 0 0 0 5 5L21 9a6 6 0 0 1-8 7.500L7.500 22a2.100 2.100 0 0 1-3-3L10 13.500A6 6 0 0 1 17.500 5.500l-3 0Z",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8 14c1 1.500 2.400 2.200 4 2.200s3-.7 4-2.200M9 9.500h.01M15 9.500h.01",
  "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm7 4v5m-2.500-2.500h5",
];

/** 手机端服务人群图标：学生帽、对话、家庭、牙齿 */
const WHO_ICONS = [
  "M12 4 2 9l10 5 10-5-10-5ZM6 11v5c0 1.500 2.700 3 6 3s6-1.500 6-3v-5M22 9v6",
  "M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z",
  "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6 9c0-3.300 2.700-6 6-6s6 2.700 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500m2 3.500c1.800 1 3 3 3 5.500",
  "M7.500 3C5 3 3.500 5 3.500 7.500c0 2 .8 3.2 1.500 5 .6 1.7.7 8.500 2.700 8.500 1.800 0 1.500-6 4.300-6s2.500 6 4.300 6c2 0 2.100-6.800 2.700-8.500.7-1.800 1.500-3 1.500-5C20.500 5 19 3 16.500 3c-1.800 0-2.700 1-4.500 1S9.300 3 7.500 3Z",
];

/** 业务线详情页（Aura 结构）所需文案，见 src/data/tsiPage.ts 等 */
export type BrandData = {
  /** "web" = 网站式滚动动效（上浮淡入、图片视差、数字滚动），替代默认的逐板块动效 */
  motion?: "web";
  /** 配色：主色（按钮、编号等强调）/ 浅灰底 / 深一档灰底；不填则用品牌蓝 + 白灰 */
  theme?: {
    accent: string;
    soft: string;
    soft2: string;
    approachBg?: string;
    ctaBg?: string;
    /** 按钮底色（可选，默认等于 accent）：只改按钮，不影响编号等强调色 */
    button?: string;
    /** Hero 底色（可选，默认等于 soft） */
    heroBg?: string;
    /** 专业资源区底色（可选，默认等于 soft） */
    networkBg?: string;
    /** 核心业务区底色（可选，默认白色） */
    servicesBg?: string;
    /** 服务人群区底色（可选，默认白色） */
    whoBg?: string;
    /** 主色太浅、白字看不清时（如天寄线的黄色）：按钮上的文字颜色，默认白色 */
    onAccent?: string;
    /** 同上：编号、小标题等文字用的颜色，默认等于 accent */
    accentText?: string;
    /** 2×2 服务人群格子的分隔线颜色（可选）：主色太浅时单独指定 */
    gridLine?: string;
  };
  /** 核心业务区排版：默认四张错落卡片；"boxes" = 2×2 细边框白色卡片；"checklist" = 上下错落的白卡（顶部粗色边 + 打勾要点 + 卡片下方一句收获，取各项 points / outcome）；"bento" = 图片拼贴卡片（01 大图、02/03 右侧叠放、04 通栏；图片取各项 image，文字压在图片底部）；"rows" = 编号 / 标题 / 说明三栏的横排列表，细线分隔；"icons" = 2×2 图标卡片（各项取 icon、brief 说明、points 关键词标签）；"compare" = 两类产品并排对比表（取 services.compare） */
  servicesLayout?: "staggered" | "boxes" | "bento" | "checklist" | "rows" | "compare" | "icons";
  /** 服务理念区排版：默认左标题右列表；"columns" = 居中标题 + 三栏（TSI 使用）；"numbered" = 默认排版 + 01/02 编号；"cards" = 标题 + 一行白色卡片；"panel" = 白底上的一块圆角色块（approachBg），内含标题与竖线分隔的三栏；"checks" = 左标题右卡片，每张卡片前带勾选框 */
  approachLayout?: "columns" | "numbered" | "cards" | "panel" | "checks";
  /** 服务人群区：默认 2×2 格子；"split" = 左图右文（图片取 whoImage，没填则用 Hero 图）；"cards" = 两列横卡、左图右文（图片取各项 image）；"row" = 一行四栏、竖线分隔；"list" = 两栏列表、浅底无框；"timeline" = 横向时间轴（各项可带阶段小标签 tag）；"stairs" = 阶梯卡片（底部对齐、逐级升高，最后一张主色填充；各项带 tag 与 chips）；"accordion" = 左图右手风琴，一次展开一项（图片取 whoImage，没填显示占位） */
  whoLayout?: "split" | "cards" | "row" | "list" | "timeline" | "stairs" | "accordion";
  whoImage?: string;
  /** "row" 排版时每栏上方加一张扁图（取各项 image，没填显示「图片待补充」） */
  whoRowImages?: boolean;
  /** "timeline" 排版时阶段标签用实心胶囊 */
  whoTagPill?: boolean;
  /** 核心业务之后的「步骤」区（可选）：空心大数字 + 箭头，一行四步 */
  steps?: { label: Text; title: Text; body: Text; items: Item[]; /** 手机端改成竖排卡片 */ mobileStacked?: boolean };
  /** 为 true 时服务人群放在服务理念前面 */
  whoFirst?: boolean;
  eyebrow: Text;
  /** titleCompact：标题字号收小，配合文案里的 \n 固定成两行 */
  hero: { cta: Text; body: Text; body2?: Text; mobileBody?: Text };
  services: {
    label: Text;
    title: Text;
    /** 标题更小更宽，英文长标题控制在两行内 */
    titleCompact?: boolean;
    /** 手机端用的短标题（可选） */
    mobileTitle?: Text;
    /** 手机端：用合并后的短卡片代替原卡片（仅 checklist 版式） */
    mobileCompact?: { title: Text; desc: Text }[];
    /** 手机端：核心业务改成图标清单（仅默认版式） */
    mobileList?: boolean;
    /** 手机端：核心业务改成叠层色块（仅 boxes 版式） */
    mobileStack?: boolean;
    /** 手机端：改成 图标 + 标题的展开卡片（仅 icons 版式） */
    mobileTiles?: boolean;
    /** 手机端：左右滑动照片卡片（仅 staggered 版式，各项需填 image / brief） */
    mobilePhotos?: boolean;
    body: Text;
    items: (Item & { icon?: keyof typeof SERVICE_ICONS; brief?: Text; image?: string; points?: Record<Locale, string[]>; outcome?: Text; mobileDesc?: Text })[];
    /** 对比表（"compare" 排版用）：两列产品名 + 若干行 */
    compare?: { columns: [Text, Text]; /** 手机端标签用的短标题（可选） */ shortColumns?: [Text, Text]; rows: { label: Text; cells: [Text, Text] }[] };
  };
  /** mobileStack：手机端改成叠层色块（仅 columns 版式） */
  approach: { label: Text; title: Text; body: Text; mobileStack?: boolean; /** 手机端：图标 + 短句清单（仅 checks 版式，各项需填 icon / mobileTitle / mobileDesc） */ mobileList?: boolean; /** 手机端：居中图标 + 间隔线（仅 panel 版式，各项需填 icon） */ mobileCentered?: boolean; /** 手机端：浅底上的白色卡片，图标在标题左侧（仅 panel 版式，各项需填 icon / mobileDesc） */ mobileCards?: boolean; /** 手机端改成浅米色底、点开展开的清单（仅 numbered / 默认版式） */ mobileAccordion?: boolean; /** 手机端：2×2 图标格（默认版式，各项需填 icon / mobileTitle / mobileDesc） */ mobileGrid?: boolean; /** 手机端：图标在左的浅色卡片（默认版式，各项需填 icon / mobileTitle / mobileDesc） */ mobileIconCards?: boolean; items: (Item & { icon?: keyof typeof SERVICE_ICONS; mobileDesc?: Text; mobileTitle?: Text })[] };
  /** 不填则不显示服务人群区 */
  /** mobilePills：手机端改成带图标的圆角长条（仅 split 版式） */
  who?: { label: Text; title: Text; body: Text; /** 手机端：2×2 图标格（仅默认 2×2 版式，各项需填 icon / mobileTitle / mobileDesc） */ mobileGrid?: boolean; mobilePills?: boolean; mobileTiles?: boolean; /** 手机端：居中大图标 + 间隔线（仅默认 2×2 版式，各项需填 icon / mobileDesc） */ mobileCentered?: boolean; items: (Item & { icon?: keyof typeof SERVICE_ICONS; mobileTitle?: Text; mobileDesc?: Text; tag?: Text; chips?: Text[]; image?: string })[] };
  network: {
    label: Text;
    title: Text;
    body: Text;
    /** 数据卡片（可选）：数字 + 说明，最后一张高亮 */
    stats?: { value: string; label: Text }[];
    /** 为 true 时用「医生引言式」：大引号 + 一句大字主句 + 小字说明 */
    quoteLayout?: boolean;
    /** "inline" = 不用卡片，一行大数字 + 说明，细线分隔（居中）；"band" = 数字放在最上方（上下细线），下方左标题右正文；"below" = 标题、正文在上，下方一行大数字（每项顶部一条细线） */
    /** 手机端：照片贴边铺满色块顶部（仅 photo 版式） */
    mobileBleed?: boolean;
    /** 手机端：要点行改成 2×2 白色卡片（需给每行填 mobileTitle、mobileDesc） */
    mobileGrid?: boolean;
    statsLayout?: "inline" | "band" | "below" | "dark" | "photo";
    /** 手机端：数字和预约按钮合成一整块（预约文案取 cta.mobile），长文字不显示 */
    mobileBlock?: boolean;
    /** 手机端精简版（photo 版式）：短正文，不显示「经验」行和结尾长段 */
    mobileBody?: Text;
    mobileTitle?: Text;
    /** 「资历 + 团队 + 区域」非并列排版（statsLayout 为 "dark" 或 "photo" 时使用）：dark = 深色整行大标题；photo = 左图右文 + 三行说明 */
    facts?: {
      years: string;
      yearsUnit: Text;
      yearsLabel: Text;
      headline: Text;
      image: string;
      /** 图片顶部有重要内容时靠上裁切（这样的图不做视差缩放） */
      keepTop?: boolean;
      /** 带小标题的三行（CeleHome）；不用时改填 lines */
      agents?: { label: Text; items: string[] };
      areas?: { label: Text; items: string[] };
      experience?: { label: Text; value: Text };
      /** 不带小标题的要点行 */
      lines?: { icon: keyof typeof SERVICE_ICONS; text: Text; mobileTitle?: Text; mobileDesc?: Text }[];
    };
    /** 「图片 + logo 墙」排版（可选）：左侧图片，右侧标题、行业标签和合作企业 logo（logo 文件取 logos 里的 src，没有时显示企业名） */
    logoWall?: { image: string; imageAlt: Text; logos: { name: string; src?: string }[] };
    /** 「左图右文」分层排版（可选）：网点（body + 地点）与合作（body2 + 标签）两组，各带小标题 */
    split?: {
      image: string;
      stores: { title: Text; places: { name: Text; area: Text }[] };
      partners: { title: Text; tags: Text[] };
    };
    /** 合作企业 / 设备名称（可选），以格子展示 */
    names?: string[];
    /** 企业名称格子上方的小标题（可选） */
    namesLabel?: Text;
    /** 行业标签（可选）：小标题 + 一排胶囊 */
    industries?: { label: Text; items: Text[] };
    note?: Text;
    /** 第二段正文（可选） */
    body2?: Text;
    /** 填了则用小卡片版式：2–3 个卡片标题，正文依次取 body、body2、body3 */
    cardTitles?: Text[];
    body3?: Text;
  };
  cta: {
    title: Text;
    body: Text;
    buttons: { url: string; label: Text }[];
    /** 手机端合并区块里的预约按钮文字 */
    mobile?: { action: Text; url: string };
    /** 手机端用的短标题 */
    mobileTitle?: Text;
  };
};

export default function BrandPage({
  d,
  locale,
  shortName,
  image,
  imageAlt,
}: {
  d: BrandData;
  locale: Locale;
  shortName: string;
  image: string;
  imageAlt: string;
}) {
  const t = getDictionary(locale);

  const f = d.network.facts;
  const darkFacts = !!f && d.network.statsLayout === "dark";
  const th: NonNullable<BrandData["theme"]> = d.theme ?? { accent: "#282f83", soft: "#f6f6f4", soft2: "#ecece9" };
  // 服务理念区
  const approachSection = (
    <>
      {d.approachLayout === "checks" ? (
        /* 左标题（桌面端吸顶），右侧浅底卡片，每张前带勾选框 */
        <Appear variant="drop" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-[2fr_3fr] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className={`mt-4 text-ink-soft ${d.approach.mobileList ? "max-md:hidden" : ""}`}>{d.approach.body[locale]}</p>
            </div>
            {d.approach.mobileList && (
              /* 手机端：图标 + 短句，细线分隔 */
              <ul className="-mt-2 md:hidden">
                {d.approach.items.map((a, i) => (
                  <li key={i} className="flex gap-4 border-t border-line py-5 last:pb-0">
                    {a.icon && (
                      <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 shrink-0 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d={SERVICE_ICONS[a.icon]} />
                      </svg>
                    )}
                    <div>
                      <h3 className="leading-snug font-semibold">{(a.mobileTitle ?? a.title)[locale]}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-soft">{(a.mobileDesc ?? a.desc)[locale]}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <ul className={`space-y-4 ${d.approach.mobileList ? "max-md:hidden" : ""}`}>
              {d.approach.items.map((a, i) => (
                <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-4 rounded-[1.25rem] bg-[var(--soft)] p-6">
                  <span
                    aria-hidden
                    className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--accent)] bg-white text-sm font-bold text-[var(--accent-text)]"
                  >
                    ✓
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">{a.title[locale]}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      ) : d.approachLayout === "panel" ? (
        /* 白底上的一块圆角色块：标题 + 竖线分隔的三栏 */
        <Appear variant="drop" className="bg-white">
          <div className={`mx-auto max-w-6xl px-4 py-12 sm:py-16 ${d.approach.mobileCentered || d.approach.mobileCards ? "max-md:p-0" : ""}`}>
            <div className={`rounded-[1.75rem] px-6 py-10 sm:px-12 sm:py-14 ${d.approach.mobileCentered || d.approach.mobileCards ? "max-md:rounded-none" : ""} ${d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2}`}>
              <div className={d.approach.mobileCentered ? "max-md:text-center" : ""}>
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className="mt-4 max-w-2xl text-ink-soft">{d.approach.body[locale]}</p>
              </div>
              <ul className={`mt-10 grid md:grid-cols-3 md:gap-0 ${d.approach.mobileCentered ? "max-md:divide-y max-md:divide-[var(--accent)]/25 max-md:border-t max-md:border-[var(--accent)]/25" : d.approach.mobileCards ? "max-md:mt-8 max-md:gap-3 md:gap-8" : "gap-8"}`}>
                {d.approach.items.map((a, i) => (
                  <li key={i} className={`${d.approach.mobileCentered ? "max-md:py-7 max-md:text-center max-md:last:pb-0" : ""} ${d.approach.mobileCards ? "max-md:rounded-2xl max-md:bg-white max-md:p-5" : ""} md:border-l md:border-[var(--accent)]/25 md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0`}>
                    <h3 className={`flex items-center gap-2.5 text-lg font-semibold leading-snug ${d.approach.mobileCentered ? "max-md:flex-col max-md:gap-3" : ""}`}>
                      {a.icon && (
                        <svg aria-hidden viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 text-[var(--accent-text)] ${d.approach.mobileCentered ? "max-md:h-8 max-md:w-8 md:hidden" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          <path d={SERVICE_ICONS[a.icon]} />
                        </svg>
                      )}
                      {a.title[locale]}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed text-ink-soft ${(d.approach.mobileCentered || d.approach.mobileCards) && a.mobileDesc ? "max-md:hidden" : ""}`}>{a.desc[locale]}</p>
                    {(d.approach.mobileCentered || d.approach.mobileCards) && a.mobileDesc && <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft md:hidden">{a.mobileDesc[locale]}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Appear>
      ) : d.approachLayout === "cards" ? (
        /* 左对齐标题 + 一行白色卡片（大编号） */
        <Appear variant="drop" className={d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <div className="max-w-2xl">
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className="mt-4 text-lg text-ink-soft">{d.approach.body[locale]}</p>
            </div>
            <ul className={`mt-12 grid gap-5 sm:grid-cols-2 ${d.approach.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {d.approach.items.map((a, i) => (
                <li key={i} className="rounded-[1.25rem] bg-white p-7">
                  <p className="text-3xl font-bold text-[var(--accent-text)]">{num(i)}</p>
                  <h3 className="mt-5 text-lg font-semibold">{a.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      ) : d.approachLayout === "columns" ? (
        <Appear variant="drop" className={d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>{d.approach.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
              <p className={`mt-4 text-lg text-ink-soft ${d.approach.mobileStack ? "max-md:hidden" : ""}`}>{d.approach.body[locale]}</p>
            </div>
            {d.approach.mobileStack && (
              /* 手机端：三张颜色由深到浅的卡片，依次叠在一起 */
              <ul className="mt-8 md:hidden">
                {d.approach.items.map((a, i) => (
                  <li
                    key={i}
                    className={`relative rounded-[14px] px-5 pt-5 ${i < d.approach.items.length - 1 ? "pb-9" : "pb-5"} ${i ? "-mt-4" : ""} ${["bg-[var(--accent)] text-white", "bg-[#bfe0f2]", "bg-white"][i % 3]}`}
                  >
                    <h3 className="flex items-center gap-2.5 text-base leading-snug font-semibold">
                      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d={STACK_ICONS[i % STACK_ICONS.length]} />
                      </svg>
                      {a.title[locale]}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed">{(a.mobileDesc ?? a.desc)[locale]}</p>
                  </li>
                ))}
              </ul>
            )}
            <ul className={`mt-14 grid md:grid-cols-3 ${d.approach.mobileStack ? "max-md:hidden" : ""}`}>
              {d.approach.items.map((a, i) => (
                <li
                  key={i}
                  className="border-t border-[var(--accent)]/25 py-8 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
                >
                  <p className="text-5xl font-bold text-[var(--accent-text)]">{num(i)}</p>
                  <h3 className="mt-6 text-xl font-semibold">{a.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      ) : (
      /* 左标题右三条要点（"numbered" 时每条前加编号） */
      <Appear variant="drop" className={`${d.theme?.approachBg ? "bg-[var(--approach-bg)]" : SOFT2} ${d.approach.mobileAccordion ? "max-md:bg-[#f6f1ee]" : ""}`}>
        <div className={`mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:gap-16`}>
          <div className={d.approach.mobileAccordion ? "max-md:text-center" : ""}>
            <Eyebrow>{d.approach.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.approach.title[locale]}</h2>
            <p className={`mt-4 text-lg text-ink-soft ${d.approach.mobileAccordion ? "max-md:hidden" : ""}`}>{d.approach.body[locale]}</p>
          </div>
          {d.approach.mobileAccordion && (
            /* 手机端：浅米色底，点开展开，一次只开一项 */
            <div className="border-b border-[var(--accent)]/30 md:hidden">
              {d.approach.items.map((a, i) => (
                <details key={i} name="approach" open={i === 0} className="group border-t border-[var(--accent)]/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base leading-snug font-semibold [&::-webkit-details-marker]:hidden">
                    {a.title[locale]}
                    <span aria-hidden className="text-2xl leading-none font-normal text-[var(--accent-text)] transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-[0.9375rem] leading-relaxed text-ink-soft">{a.desc[locale]}</p>
                </details>
              ))}
            </div>
          )}
          {d.approach.mobileGrid && (
            /* 手机端：2×2 浅主色图标格 */
            <ul className="grid grid-cols-2 gap-3 md:hidden">
              {d.approach.items.map((a, i) => (
                <li key={i} className="rounded-2xl bg-[#fbf1da] p-4">
                  {a.icon && (
                    <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={SERVICE_ICONS[a.icon]} />
                    </svg>
                  )}
                  <h3 className="mt-3 text-base leading-snug font-semibold">{(a.mobileTitle ?? a.title)[locale]}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-ink-soft">{(a.mobileDesc ?? a.desc)[locale]}</p>
                </li>
              ))}
            </ul>
          )}
          {d.approach.mobileIconCards && (
            /* 手机端：图标 + 短标题和一句话，浅色卡片竖排 */
            <ul className="-mt-2 space-y-3 md:hidden">
              {d.approach.items.map((a, i) => (
                <li key={i} className="flex gap-4 rounded-2xl bg-[var(--soft)] p-5">
                  {a.icon && (
                    <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 shrink-0 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={SERVICE_ICONS[a.icon]} />
                    </svg>
                  )}
                  <div>
                    <h3 className="leading-snug font-semibold">{(a.mobileTitle ?? a.title)[locale]}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{(a.mobileDesc ?? a.desc)[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <ul className={`border-t border-[var(--accent)]/20 ${d.approach.mobileAccordion || d.approach.mobileGrid || d.approach.mobileIconCards ? "max-md:hidden" : ""}`}>
            {d.approach.items.map((a, i) => (
              <li
                key={i}
                className={`border-b border-[var(--accent)]/20 py-6 ${d.approachLayout === "numbered" ? "grid grid-cols-[3rem_1fr] gap-3" : ""}`}
              >
                {d.approachLayout === "numbered" && (
                  <span className="text-2xl font-bold leading-tight text-[var(--accent-text)]">{num(i)}</span>
                )}
                <div>
                  <h3 className="text-lg font-semibold">{a.title[locale]}</h3>
                  <p className="mt-2 text-ink-soft">{a.desc[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Appear>
      )}
    </>
  );

  // 服务人群区
  const whoSection = (
    <>
      {!d.who ? null : d.whoLayout === "accordion" ? (
        /* 左图右手风琴：同一组 details 共用 name，一次只展开一项 */
        <section className={th.whoBg ? "bg-[var(--who-bg)]" : SOFT}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <div className="max-w-2xl">
              <Eyebrow>{d.who.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
            </div>
            <div className="mt-12 grid items-start gap-8 md:grid-cols-[5fr_7fr] md:gap-14">
              <ImageSlot
                src={d.whoImage ?? ""}
                alt={d.who.title[locale]}
                t={t}
                className="aspect-[4/3] rounded-[2rem]"
                sizes="(min-width: 768px) 800px, 130vw"
                quality={90}
              />
              <div className="border-b border-ink-soft/20">
                {d.who.items.map((w, i) => (
                  <details key={i} name="who" open={i === 0} className="group border-t border-ink-soft/20">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                      {w.title[locale]}
                      <span aria-hidden className="text-2xl font-normal leading-none text-[var(--accent-text)] transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="max-w-xl pb-5 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : d.whoLayout === "split" ? (
        <section className="bg-white">
          <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:py-24 md:grid-cols-2 md:gap-16">
            <ImageSlot
              src={d.whoImage ?? image}
              alt={d.who.title[locale]}
              t={t}
              className="aspect-[4/5] rounded-[2rem] max-md:aspect-[16/9] max-md:rounded-[10px] md:sticky md:top-28"
              imgClassName="object-cover max-md:object-[50%_68%]"
            />
            <div>
              <Eyebrow>{d.who.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
              <p className={`mt-4 text-ink-soft ${d.who.mobilePills ? "max-md:hidden" : ""}`}>{d.who.body[locale]}</p>
              {d.who.mobilePills && (
                /* 手机端：圆角长条，左侧圆形图标 */
                <ul className="mt-8 space-y-3 md:hidden">
                  {d.who.items.map((w, i) => (
                    <li key={i} className="flex items-center gap-3.5 rounded-full bg-[#f2f7fa] py-2 pr-5 pl-2">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                        <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d={WHO_ICONS[i % WHO_ICONS.length]} />
                        </svg>
                      </span>
                      <h3 className="text-[0.9375rem] leading-snug font-semibold">{w.title[locale]}</h3>
                    </li>
                  ))}
                </ul>
              )}
              <ol className={`mt-10 border-t border-line ${d.who.mobilePills ? "max-md:hidden" : ""}`}>
                {d.who.items.map((w, i) => (
                  <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-6">
                    <span className="pt-0.5 text-sm font-medium text-[var(--accent-text)]">{num(i)}</span>
                    <div>
                      <h3 className="text-lg font-semibold">{w.title[locale]}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      ) : d.whoLayout === "stairs" ? (
      /* 阶梯卡片：底部对齐，从左到右逐级升高；最后一张用主色填充 */
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
            {d.who.items.map((w, i, all) => {
              const last = i === all.length - 1;
              // 桌面端每级高出约 3rem
              const step = ["lg:min-h-[20rem]", "lg:min-h-[23rem]", "lg:min-h-[26rem]", "lg:min-h-[29rem]"][i] ?? "";
              return (
                <li
                  key={i}
                  className={`flex flex-col rounded-[1.25rem] p-6 ${step} ${last ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-line bg-white"}`}
                >
                  {w.tag && (
                    <p className={`text-xs font-semibold uppercase tracking-[0.12em] ${last ? "opacity-80" : "text-[var(--accent-text)]"}`}>{w.tag[locale]}</p>
                  )}
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{w.title[locale]}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${last ? "opacity-90" : "text-ink-soft"}`}>{w.desc[locale]}</p>
                  {w.chips && (
                    <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                      {w.chips.map((c) => (
                        <li
                          key={c.en}
                          className={`rounded-full px-3 py-1 text-xs font-medium ${last ? "bg-white/20" : "bg-[var(--accent)]/10 text-[var(--accent-text)]"}`}
                        >
                          {c[locale]}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      ) : d.whoLayout === "timeline" ? (
      /* 横向时间轴：圆点 + 连线，每段带阶段小标签；窄屏改为竖向 */
      <section className={d.theme?.whoBg ? "bg-[var(--who-bg)]" : "bg-white"}>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ol className="relative mt-12 grid gap-8 border-l-2 border-[var(--accent)] pl-8 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0">
            {/* 桌面端横线，穿过圆点中心 */}
            <span aria-hidden className="absolute top-[0.6rem] right-0 left-0 hidden h-0.5 bg-[var(--accent)] md:block" />
            {d.who.items.map((w, i) => (
              <li key={i} className="relative">
                <span
                  aria-hidden
                  className="absolute top-0 -left-[2.6rem] h-5 w-5 rounded-full border-[3px] border-[var(--accent)] bg-white md:static md:block"
                />
                {w.tag &&
                  (d.whoTagPill ? (
                    <p className="md:mt-4">
                      <span className="inline-block rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-medium text-[var(--on-accent)]">{w.tag[locale]}</span>
                    </p>
                  ) : (
                    <p className="mt-0 text-xs font-medium text-[var(--accent-text)] md:mt-4">{w.tag[locale]}</p>
                  ))}
                <h3 className="mt-1.5 text-lg font-semibold leading-snug">{w.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      ) : d.whoLayout === "list" ? (
      /* 两栏列表：编号 + 标题 + 说明，细线分隔；与下方专业资源同一浅底 */
      <section className={SOFT}>
        <div className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {d.who.items.map((w, i) => (
              <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-[var(--accent)]/15 py-6">
                <span className="pt-1 text-sm font-medium text-[var(--accent-text)]">{num(i)}</span>
                <div>
                  <h3 className="text-lg font-semibold">{w.title[locale]}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : d.whoLayout === "cards" ? (
      /* 两列横卡：左图右文（窄屏图在上） */
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className={`mt-4 text-ink-soft ${d.who.mobileTiles ? "max-md:hidden" : ""}`}>{d.who.body[locale]}</p>
          </div>
          {d.who.mobileTiles && (
            /* 手机端：两列照片格，标题压在图上 */
            <ul className="mt-8 grid grid-cols-2 gap-3 md:hidden">
              {d.who.items.map((w, i) => (
                <li key={i} className="relative overflow-hidden rounded-xl">
                  <ImageSlot src={w.image ?? ""} alt="" t={t} className="aspect-[3/4]" sizes="100vw" quality={90} />
                  <h3 className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent px-3 pt-10 pb-3 text-sm leading-snug font-semibold text-white">
                    {w.title[locale]}
                  </h3>
                </li>
              ))}
            </ul>
          )}
          <ul className={`mt-12 grid gap-5 lg:grid-cols-2 ${d.who.mobileTiles ? "max-md:hidden" : ""}`}>
            {d.who.items.map((w, i) => (
              <li key={i} className="grid rounded-[1.25rem] border border-line p-3 sm:grid-cols-[2fr_3fr]">
                <ImageSlot src={w.image ?? ""} alt="" t={t} className="aspect-[4/3] rounded-xl sm:aspect-auto sm:min-h-[15rem]" sizes="(min-width: 1024px) 220px, 90vw" />
                <div className="p-4 sm:pl-5">
                  <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{w.title[locale]}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : d.whoLayout === "row" ? (
      /* 一行四栏，竖线分隔（窄屏变两栏 / 一栏） */
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          <ul className="mt-12 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {d.who.items.map((w, i) => (
              <li key={i} className="pr-4">
                {d.whoRowImages && (
                  <ImageSlot src={w.image ?? ""} alt="" t={t} className="mb-6 aspect-[16/10] rounded-2xl" sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw" />
                )}
                <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                <h3 className="mt-3 text-lg font-semibold">{w.title[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : (
      /* 2×2 */
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="max-w-2xl">
            <Eyebrow>{d.who.label[locale]}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.who.title[locale]}</h2>
            <p className="mt-4 text-ink-soft">{d.who.body[locale]}</p>
          </div>
          {d.who.mobileGrid && (
            <IconGrid items={d.who.items.map((w) => ({ title: (w.mobileTitle ?? w.title)[locale], brief: (w.mobileDesc ?? w.desc)[locale], icon: w.icon ? SERVICE_ICONS[w.icon] : "" }))} />
          )}
          {d.who.mobileCentered && (
            /* 手机端：居中大图标，项目之间一条细线 */
            <ul className="mt-8 divide-y divide-line text-center md:hidden">
              {d.who.items.map((w, i) => (
                <li key={i} className="py-6 last:pb-0">
                  {w.icon && (
                    <svg aria-hidden viewBox="0 0 24 24" className="mx-auto h-9 w-9 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={SERVICE_ICONS[w.icon]} />
                    </svg>
                  )}
                  <h3 className="mt-3 text-base leading-snug font-semibold">{(w.mobileTitle ?? w.title)[locale]}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-ink-soft">{(w.mobileDesc ?? w.desc)[locale]}</p>
                </li>
              ))}
            </ul>
          )}
          <ul className={`mt-12 grid gap-px overflow-hidden rounded-2xl bg-[var(--grid-line)] sm:grid-cols-2 ${d.who.items.length === 3 ? "lg:grid-cols-3" : ""} ${d.who.mobileCentered || d.who.mobileGrid ? "max-md:hidden" : ""}`}>
            {d.who.items.map((w, i) => (
              <li key={i} className="bg-white p-7 sm:p-9">
                <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                <h3 className="mt-3 text-xl font-semibold">{w.title[locale]}</h3>
                <p className="mt-2 text-ink-soft">{w.desc[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}
    </>
  );

  const page = (
    <div
      style={
        {
          "--accent": th.accent,
          "--accent-text": th.accentText ?? th.accent,
          "--on-accent": th.onAccent ?? "#ffffff",
          "--button": th.button ?? th.accent,
          "--soft": th.soft,
          "--soft2": th.soft2,
          "--approach-bg": th.approachBg,
          "--cta-bg": th.ctaBg,
          "--who-bg": th.whoBg,
          "--grid-line": th.gridLine ?? `color-mix(in srgb, ${th.accent} 15%, transparent)`,
          "--hero-bg": th.heroBg,
          "--network-bg": th.networkBg,
          "--services-bg": th.servicesBg,
        } as React.CSSProperties
      }
    >
      {/* Hero: 左文右图。桌面端整块控制在一屏内（含按钮）：图片高度跟随视口，正文字号收小 */}
      <section className={th.heroBg ? "bg-[var(--hero-bg)]" : SOFT}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-8 max-md:pt-1 sm:py-10 md:grid-cols-2 md:gap-16">
          <Appear variant="focus">
            <Link href={`/${locale}/services`} className="text-sm text-ink-soft hover:text-black">
              ← {t.services.back}
            </Link>
            {/* 首屏只放标签、名字和正文 */}
            <div className="mt-6">
              <Eyebrow>{d.eyebrow[locale]}</Eyebrow>
            </div>
            <h1 className="mt-4 text-4xl leading-[1.1] font-bold max-md:text-[1.875rem] sm:text-5xl lg:text-[3.4rem]">{shortName}</h1>
            {/* 两段正文同一字号 */}
            <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">
              {d.hero.mobileBody ? (
                <>
                  <span className="md:hidden">{d.hero.mobileBody[locale]}</span>
                  <span className="max-md:hidden">{d.hero.body[locale]}</span>
                </>
              ) : (
                d.hero.body[locale]
              )}
            </p>
            {d.hero.body2 && <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{d.hero.body2[locale]}</p>}
            <a
              href="#services"
              className="mt-6 inline-block rounded-full bg-[var(--button)] px-8 py-3.5 font-medium text-[var(--on-accent)] hover:opacity-90"
            >
              {d.hero.cta[locale]} →
            </a>
          </Appear>
          <Appear variant="wipe">
            <ImageSlot
              src={image}
              alt={imageAlt}
              t={t}
              className="aspect-[4/5] rounded-[2rem] md:aspect-auto md:h-[min(calc(100svh-9rem),680px)]"
              priority
              sizes="(min-width: 768px) 800px, 130vw"
              quality={90}
            />
          </Appear>
        </div>
      </section>

      {/* Services: 标题 + 四张错落卡片 */}
      <section id="services" className={`scroll-mt-16 ${d.servicesLayout === "bento" ? SOFT : d.theme?.servicesBg ? "bg-[var(--services-bg)]" : "bg-white"}`}>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          {d.servicesLayout === "rows" || d.servicesLayout === "compare" || d.servicesLayout === "icons" ? (
            <div className="max-w-2xl">
              <Eyebrow>{d.services.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.services.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.services.body[locale]}</p>
            </div>
          ) : (
          <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <Eyebrow>{d.services.label[locale]}</Eyebrow>
              <h2 className={`mt-4 font-bold text-balance ${d.services.titleCompact ? "max-w-xl text-3xl sm:text-4xl" : "max-w-md text-3xl sm:text-5xl"}`}>
                {d.services.mobileTitle ? (
                  <>
                    <span className="md:hidden">{d.services.mobileTitle[locale]}</span>
                    <span className="max-md:hidden">{d.services.title[locale]}</span>
                  </>
                ) : (
                  d.services.title[locale]
                )}
              </h2>
            </div>
            <p className={`text-lg text-ink-soft ${d.services.mobileList || d.services.mobileStack ? "max-md:hidden" : ""}`}>{d.services.body[locale]}</p>
          </div>
          )}
          {d.services.mobileList && (
            /* 手机端：图标清单，细线分隔 */
            <ul className="mt-8 border-t border-line md:hidden">
              {d.services.items.map((s, i) => (
                <li key={i} className="flex gap-4 border-b border-line py-5 last:border-b-0 last:pb-0">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 shrink-0 text-[var(--accent-text)]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={DENTAL_ICONS[i % DENTAL_ICONS.length]} />
                  </svg>
                  <div className="min-w-0">
                    <h3 className="text-base leading-snug font-semibold">{s.title[locale]}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{(s.mobileDesc ?? s.desc)[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {d.services.mobilePhotos && (
            <PhotoSwipe items={d.services.items.map((s) => ({ title: s.title[locale], brief: (s.brief ?? s.desc)[locale], image: s.image ?? "" }))} />
          )}
          {d.services.mobileTiles && (
            <ServiceTiles
              items={d.services.items.map((s) => ({
                title: s.title[locale],
                desc: (s.mobileDesc ?? s.brief ?? s.desc)[locale],
                points: s.points?.[locale] ?? [],
                icon: s.icon && SERVICE_ICONS[s.icon],
              }))}
            />
          )}
          <Appear variant={d.servicesLayout === "icons" ? undefined : "flip"}>
            {d.servicesLayout === "staggered" ? (
            /* 与 Aura 页同款：四张方图错落排布，文字左对齐 */
            <ul className={`mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:items-start ${d.services.mobilePhotos ? "max-md:hidden" : ""}`}>
              {d.services.items.map((s, i) => (
                <li key={i} className={i % 2 ? "lg:mt-16" : ""}>
                  <ImageSlot src={s.image ?? ""} alt="" t={t} className="aspect-square rounded-[1.25rem]" sizes="(min-width: 1024px) 400px, (min-width: 640px) 70vw, 140vw" />
                  <p className="mt-6 text-sm text-[var(--accent-text)]">{num(i)}</p>
                  <h3 className="mt-1 text-xl font-semibold leading-snug">{s.title[locale]}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{(s.brief ?? s.desc)[locale]}</p>
                </li>
              ))}
            </ul>
            ) : d.servicesLayout === "compare" && d.services.compare ? (
            /* 两类产品并排对比：第一列为行名，两列表头分别用主色和深灰；窄屏可横向滑动 */
            <>
            <CompareTabs
              columns={d.services.compare.columns.map((c, i) => (d.services.compare?.shortColumns?.[i] ?? c)[locale])}
              rows={d.services.compare.rows.map((r) => ({ label: r.label[locale], cells: r.cells.map((c) => c[locale]) }))}
            />
            <div className="mt-12 overflow-x-auto max-md:hidden">
              <table className="w-full min-w-[40rem] border-separate border-spacing-0 text-left text-sm">
                <thead>
                  <tr>
                    <th className="w-[22%]" />
                    {d.services.compare.columns.map((c, ci) => (
                      <th
                        key={ci}
                        scope="col"
                        className={`rounded-t-2xl px-6 py-5 text-base font-semibold text-white ${ci === 0 ? "bg-[var(--accent)]" : "bg-[#26262e]"} ${ci === 0 ? "border-r-4 border-white" : ""}`}
                      >
                        {c[locale]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {d.services.compare.rows.map((r, ri) => (
                    <tr key={ri}>
                      <th scope="row" className="border-b border-line py-5 pr-4 align-top font-medium text-ink-soft">
                        {r.label[locale]}
                      </th>
                      {r.cells.map((c, ci) => (
                        <td key={ci} className={`border-b border-line px-6 py-5 align-top leading-relaxed ${ci === 0 ? "bg-[var(--accent)]/[0.04]" : ""}`}>
                          {c[locale]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </>
            ) : d.servicesLayout === "icons" ? (
            /* 2×2 图标卡片：图标 / 标题 / 说明 / 关键词 */
            <ul className={`mt-12 grid gap-5 md:grid-cols-2 ${d.services.mobileTiles ? "max-md:hidden" : ""}`}>
              {d.services.items.map((s, i) => (
                <li key={i} className="flex flex-col rounded-[1.25rem] border border-line bg-white p-7">
                  {s.icon && (
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent-text)]">
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d={SERVICE_ICONS[s.icon]} />
                      </svg>
                    </span>
                  )}
                  <h3 className="mt-5 text-xl font-semibold leading-snug">{s.title[locale]}</h3>
                  <p className="mt-3 mb-5 leading-relaxed text-ink-soft">{(s.brief ?? s.desc)[locale]}</p>
                  <ul className="mt-auto flex flex-wrap gap-2">
                    {s.points?.[locale].map((x) => (
                      <li key={x} className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft">{x}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            ) : d.servicesLayout === "rows" ? (
            /* 横排列表：编号 / 标题 / 说明，细线分隔；窄屏说明落到标题下方 */
            <ol className="mt-12 border-b border-line">
              {d.services.items.map((s, i) => (
                <li key={i} className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-t border-line py-7 md:grid-cols-[5rem_1fr_1.2fr] md:gap-x-8">
                  <span className="text-2xl font-bold leading-tight text-[var(--accent-text)]">{num(i)}</span>
                  <h3 className="text-lg font-semibold leading-snug">{s.title[locale]}</h3>
                  <p className="col-start-2 text-sm leading-relaxed text-ink-soft md:col-start-3">{s.desc[locale]}</p>
                </li>
              ))}
            </ol>
            ) : d.servicesLayout === "bento" ? (
            /* 拼贴：桌面端三列，01 占两列两行，02/03 叠在右侧，04 通栏；窄屏一列 */
            <ul className="mt-12 grid gap-4 lg:grid-cols-3 lg:auto-rows-[minmax(15rem,auto)]">
              {d.services.items.map((s, i) => (
                <li
                  key={i}
                  className={`relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-[1.25rem] ${
                    i === 0 ? "lg:col-span-2 lg:row-span-2" : i === 3 ? "lg:col-span-3" : ""
                  }`}
                >
                  <div className="absolute inset-0">
                    <ImageSlot src={s.image ?? ""} alt="" t={t} className="h-full" sizes={i === 0 || i === 3 ? "(min-width: 1152px) 760px, 100vw" : "(min-width: 1152px) 380px, 100vw"} />
                  </div>
                  {/* 底部深色渐变，保证白字可读 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                  {/* 文字在文档流里，文字多时卡片会自动变高，不会溢出 */}
                  <div className="relative p-6 pt-16 text-white sm:p-7 sm:pt-20">
                    <p className="text-sm font-medium text-white/70">{num(i)}</p>
                    <h3 className={`mt-2 font-semibold ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{s.title[locale]}</h3>
                    <p className={`mt-2 text-sm leading-relaxed text-white/80 ${i === 0 || i === 3 ? "max-w-xl" : ""}`}>{s.desc[locale]}</p>
                  </div>
                </li>
              ))}
            </ul>
            ) : d.servicesLayout === "checklist" ? (
            /* 白卡上下错落：顶部粗色边、大编号、打勾要点；卡片下方一句「收获」 */
            <>
            {d.services.mobileCompact && (
              /* 手机端：编号在左，标题加一句话 */
              <ul className="mt-8 space-y-3 md:hidden">
                {d.services.mobileCompact.map((c, i) => (
                  <li key={i} className="flex gap-4 rounded-2xl border border-line border-l-4 border-l-[var(--accent)] bg-white p-4">
                    <span aria-hidden className="text-lg leading-snug font-bold text-[var(--accent-text)]">{num(i)}</span>
                    <div>
                      <h3 className="leading-snug font-semibold">{c.title[locale]}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{c.desc[locale]}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <ul className={`mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start ${d.services.mobileCompact ? "max-md:hidden" : ""}`}>
              {d.services.items.map((s, i) => (
                <li key={i} className={i % 2 ? "lg:mt-12" : ""}>
                  <div className="rounded-[1.25rem] border border-line border-t-4 border-t-[var(--accent)] bg-white p-6">
                    <p className="text-2xl font-bold text-[var(--accent-text)]">{num(i)}</p>
                    <h3 className="mt-4 text-lg font-semibold leading-snug">{s.title[locale]}</h3>
                    {s.points ? (
                      <ul className="mt-4 space-y-2.5">
                        {s.points[locale].map((pt) => (
                          <li key={pt} className="grid grid-cols-[1.1rem_1fr] gap-1.5 text-sm leading-snug text-ink-soft">
                            <span aria-hidden className="font-bold text-[var(--accent-text)]">✓</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                    )}
                  </div>
                  {s.outcome && <p className="mt-4 px-1 text-sm font-semibold">{s.outcome[locale]}</p>}
                </li>
              ))}
            </ul>
            </>
            ) : d.servicesLayout === "boxes" ? (
            /* 2×2 细边框白色卡片 */
            <>
            {d.services.mobileStack && (
              /* 手机端：颜色由深到浅的卡片，依次叠在一起 */
              <ul className="mt-8 md:hidden">
                {d.services.items.map((s, i) => (
                  <li
                    key={i}
                    className={`relative rounded-[14px] px-5 pt-5 ${i < d.services.items.length - 1 ? "pb-9" : "pb-5"} ${i ? "-mt-4" : ""} text-[#3f322a] ${["bg-[#d8c8bd]", "bg-[#e3d7ce]", "bg-[#ece3dd]", "bg-[#f5f0ec]"][i % 4]}`}
                  >
                    <h3 className="flex items-center gap-2.5 text-base leading-snug font-semibold">
                      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d={HOME_ICONS[i % HOME_ICONS.length]} />
                      </svg>
                      {s.title[locale]}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed">{(s.mobileDesc ?? s.desc)[locale]}</p>
                  </li>
                ))}
              </ul>
            )}
            <ul className={`mt-14 grid gap-6 sm:grid-cols-2 ${d.services.mobileStack ? "max-md:hidden" : ""}`}>
              {d.services.items.map((s, i) => (
                <li key={i} className="rounded-[1.25rem] border border-line bg-white p-7">
                  <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                  <h3 className="mt-3 text-xl font-semibold">{s.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                </li>
              ))}
            </ul>
            </>
            ) : (
            <ul className={`mt-14 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:items-start ${d.services.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} ${d.services.mobileList || d.services.mobileTiles ? "max-md:hidden" : ""}`}>
              {d.services.items.map((s, i) => (
                <li key={i} className={`rounded-[1.25rem] ${SOFT} p-7 ${i % 2 ? "lg:mt-12" : ""}`}>
                  <p className="text-sm text-[var(--accent-text)]/70">{num(i)}</p>
                  <h3 className="mt-6 text-xl font-semibold">{s.title[locale]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.desc[locale]}</p>
                </li>
              ))}
            </ul>
            )}
          </Appear>
        </div>
      </section>

      {/* 步骤区（可选）：横向流程（曲线路线图） */}
      {d.steps && (
        <section data-still className="border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
            <div className="max-w-4xl">
              <Eyebrow>{d.steps.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.steps.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.steps.body[locale]}</p>
            </div>
            {d.steps.mobileStacked ? (
              <>
                <StackedSteps locale={locale} items={d.steps.items.map((s) => ({ title: s.title[locale], desc: s.desc[locale] }))} />
                <div className="max-md:hidden">
                  <RouteSteps items={d.steps.items} locale={locale} />
                </div>
              </>
            ) : (
              <RouteSteps items={d.steps.items} locale={locale} />
            )}
          </div>
        </section>
      )}

      {/* 服务理念 / 服务人群：默认理念在前；whoFirst 时人群在前 */}
      {d.whoFirst ? whoSection : approachSection}
      {d.whoFirst ? approachSection : whoSection}

      {/* Professional network + CTA（-mb-20 抵消页脚的 mt-20） */}
      <section className="md:-mb-20">
        <div className={darkFacts ? "bg-[var(--accent)] text-white" : th.networkBg ? "bg-[var(--network-bg)]" : SOFT}>
          {d.network.mobileBlock && (
            /* 手机端：数字和预约合成一整块深蓝 */
            <div className="bg-[#1f7fae] px-6 py-12 text-center text-white md:hidden">
              <h2 className="text-2xl font-bold">{d.network.label[locale]}</h2>
              <ul className="mt-8 grid grid-cols-2 gap-4">
                {d.network.stats?.map((s) => (
                  <li key={s.value}>
                    <p className="text-4xl leading-none font-bold">{s.value.replace("~", "")}</p>
                    <p className="mt-2 text-[0.9375rem] leading-snug">{s.label[locale]}</p>
                  </li>
                ))}
              </ul>
              {d.cta.mobile && (
                <a href={d.cta.mobile.url} target="_blank" rel="noopener noreferrer" className="mt-9 inline-block rounded-full bg-white px-10 py-3.5 font-medium text-[#1b6f97]">
                  {d.cta.mobile.action[locale]} →
                </a>
              )}
            </div>
          )}
          <div className={`mx-auto max-w-6xl px-4 py-16 sm:py-24 ${d.network.mobileBlock ? "max-md:hidden" : ""}`}>
            {d.network.split ? (
              <div className="grid items-stretch gap-10 md:grid-cols-[5fr_6fr] md:gap-14">
                <ImageSlot src={d.network.split.image} alt={d.network.title[locale]} t={t} className="aspect-[4/3] rounded-[2rem] md:aspect-auto md:h-full" sizes="(min-width: 768px) 520px, 100vw" quality={90} />
                <div>
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-2xl font-bold leading-tight text-balance sm:text-[2rem]">{d.network.title[locale]}</h2>
                  {[
                    { title: d.network.split.stores.title, desc: d.network.body, icon: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
                    { title: d.network.split.partners.title, desc: d.network.body2, icon: "M2 9l10-5 10 5-10 5zM6 11.5V17c3 2.5 9 2.5 12 0v-5.5" },
                  ].map((g, i) => (
                    <div key={g.title.en} className="mt-7 flex gap-4 border-t border-line pt-7">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--on-accent,#fff)]">
                        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          <path d={g.icon} />
                        </svg>
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xl font-semibold">{g.title[locale]}</h3>
                        {g.desc && <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{g.desc[locale]}</p>}
                        {i === 0 ? (
                          <ul className="mt-5 grid grid-cols-3">
                            {d.network.split!.stores.places.map((pl, n) => (
                              <li key={pl.name.en} className="relative pt-6">
                                <span aria-hidden className="absolute left-0 top-0 h-3 w-3 rounded-full border-[3px] border-[var(--accent)]" />
                                {n < d.network.split!.stores.places.length - 1 && <span aria-hidden className="absolute left-5 right-2 top-[5px] border-t-2 border-dashed border-[var(--accent)]/60" />}
                                <p className="text-base font-semibold">{pl.name[locale]}</p>
                                <p className="text-xs text-ink-soft">{pl.area[locale]}</p>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {d.network.split!.partners.tags.map((tag) => (
                              <li key={tag.en} className="rounded-full border border-line bg-white px-3 py-1 text-xs text-ink-soft">{tag[locale]}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : d.network.cardTitles ? (
              /* 小卡片：正文依次取 body、body2、body3（第二张深色） */
              <>
                <Eyebrow>{d.network.label[locale]}</Eyebrow>
                <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.network.title[locale]}</h2>
                <ul className="mt-8 grid gap-4 md:grid-cols-3">
                  {[
                    { desc: d.network.body, icon: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 7v6M9 10h6", dark: false },
                    { desc: d.network.body2, icon: "M4 5h16v11H9l-5 4z", dark: true },
                    { desc: d.network.body3, icon: "M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6zM8.5 12l2.5 2.5 4.5-5", dark: false },
                  ].slice(0, d.network.cardTitles.length).map((c, i) => (
                    <li key={i} className={`flex items-start gap-4 rounded-2xl p-5 ${c.dark ? "bg-[#26262e] text-white" : "bg-white"}`}>
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-text)] ${c.dark ? "bg-white" : "bg-[var(--accent)]/10"}`}>
                        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          <path d={c.icon} />
                        </svg>
                      </span>
                      <div>
                        <h3 className="text-base font-semibold">{d.network.cardTitles![i][locale]}</h3>
                        {c.desc && <p className={`mt-1.5 text-sm leading-relaxed ${c.dark ? "text-white/75" : "text-ink-soft"}`}>{c.desc[locale]}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            ) : f && d.network.statsLayout === "dark" ? (
              <>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">{d.network.label[locale]}</p>
                <h2 className="mt-6 max-w-4xl text-3xl font-bold leading-tight text-balance sm:text-5xl">{f.headline[locale]}</h2>
                <p className="mt-6 max-w-2xl text-white/80">{d.network.body[locale]}</p>
                <div className="mt-12 grid gap-8 border-t border-white/25 pt-8 sm:grid-cols-2 sm:gap-16">
                  {[f.agents, f.areas].map((g) => g && (
                    <div key={g.label.en}>
                      <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/60">{g.label[locale]}</p>
                      <p className="mt-3 text-2xl font-semibold">{g.items.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : f && d.network.statsLayout === "photo" ? (
              <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                {/* 手机端（精简版）：照片铺满色块顶部，抵消外层内边距 */}
                <div className={`relative ${d.network.mobileBody || d.network.mobileBleed ? "max-md:-mx-4 max-md:-mt-16 max-md:sm:-mt-24" : ""}`}>
                  <ImageSlot src={f.image} alt={d.network.title[locale]} t={t} className={`aspect-[4/5] rounded-[2rem] ${d.network.mobileBody || d.network.mobileBleed ? "max-md:rounded-none" : ""}`} imgClassName={f.keepTop ? "object-cover object-top" : "object-cover"} sizes="(min-width: 768px) 800px, 130vw" quality={90} />
                  <div className="absolute bottom-5 left-5 rounded-2xl bg-white/95 px-5 py-4 shadow-lg backdrop-blur">
                    <p className="text-4xl font-bold leading-none text-[var(--accent-text)]">
                      <span data-count={Number(f.years) < 100 ? f.years : undefined}>{f.years}</span>
                      <span className="ml-1 text-lg font-semibold text-ink">{f.yearsUnit[locale]}</span>
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">{f.yearsLabel[locale]}</p>
                  </div>
                </div>
                <div>
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">
                    {d.network.mobileTitle ? (
                      <>
                        <span className="md:hidden">{d.network.mobileTitle[locale]}</span>
                        <span className="max-md:hidden">{d.network.title[locale]}</span>
                      </>
                    ) : (
                      d.network.title[locale]
                    )}
                  </h2>
                  <p className="mt-4 text-ink-soft">
                    {d.network.mobileBody ? (
                      <>
                        <span className="md:hidden">{d.network.mobileBody[locale]}</span>
                        <span className="max-md:hidden">{d.network.body[locale]}</span>
                      </>
                    ) : (
                      d.network.body[locale]
                    )}
                  </p>
                  {f.agents && f.areas && f.experience && (
                    <dl className="mt-8 border-t border-line">
                      {[
                        [f.agents.label[locale], f.agents.items.join(", ")],
                        [f.areas.label[locale], f.areas.items.join(", ")],
                        [f.experience.label[locale], f.experience.value[locale]],
                      ].map(([k, v], i) => (
                        <div key={k} className={`grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-4 ${i === 2 && d.network.mobileBody ? "max-md:hidden" : ""}`}>
                          <dt className="text-sm text-ink-soft">{k}</dt>
                          <dd className="font-medium">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {f.lines && (
                    <ul className={`mt-8 border-t border-line ${d.network.mobileBleed ? "max-md:mt-4 max-md:border-t-0" : ""} ${d.network.mobileGrid ? "max-md:hidden" : ""}`}>
                      {f.lines.map((l) => (
                        <li key={l.text.en} className="flex items-center gap-4 border-b border-line py-4 font-medium">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent-text)]">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <path d={SERVICE_ICONS[l.icon]} />
                            </svg>
                          </span>
                          {l.text[locale]}
                        </li>
                      ))}
                    </ul>
                  )}
                  {f.lines && d.network.mobileGrid && (
                    <IconGrid white items={f.lines.map((l) => ({ title: (l.mobileTitle ?? l.text)[locale], brief: l.mobileDesc?.[locale] ?? "", icon: SERVICE_ICONS[l.icon] }))} />
                  )}
                </div>
              </div>
            ) : d.network.logoWall ? (
              /* 左图右文：图片 + 标题、行业标签、合作企业 logo 墙 */
              <div className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-14">
                <Appear variant="wipe">
                  <ImageSlot
                    src={d.network.logoWall.image}
                    alt={d.network.logoWall.imageAlt[locale]}
                    t={t}
                    className="aspect-[4/3] rounded-[2rem] md:aspect-[4/5]"
                    sizes="(min-width: 768px) 800px, 130vw"
                    quality={90}
                  />
                </Appear>
                <div>
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.network.title[locale]}</h2>
                  <p className="mt-4 text-ink-soft">{d.network.body[locale]}</p>
                  {d.network.industries && (
                    <ul className="mt-6 flex flex-wrap gap-2 max-md:hidden" aria-label={d.network.industries.label[locale]}>
                      {d.network.industries.items.map((it) => (
                        <li key={it.en} className="rounded-full bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent-text)]">
                          {it[locale]}
                        </li>
                      ))}
                    </ul>
                  )}
                  {d.network.namesLabel && (
                    <p className="mt-10 text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">{d.network.namesLabel[locale]}</p>
                  )}
                  <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {d.network.logoWall.logos.map((l) => (
                      <li key={l.name} className="flex h-20 items-center justify-center rounded-2xl bg-white px-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                        {l.src ? (
                          // logo 统一灰度显示，悬停恢复原色
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={l.src} alt={l.name} className="max-h-7 max-w-[7rem] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
                        ) : (
                          <span className="text-center text-[0.95rem] font-semibold text-ink-soft">{l.name}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : d.network.statsLayout === "band" ? (
              <>
                <Eyebrow>{d.network.label[locale]}</Eyebrow>
                {d.network.stats && (
                  <Appear variant="shutter">
                    <ul className="mt-6 grid gap-8 border-y border-[var(--accent)]/15 py-10 sm:grid-cols-3">
                      {d.network.stats.map((s) => (
                        <li key={s.value}>
                          <p className="text-4xl font-bold leading-none text-[var(--accent-text)] sm:text-5xl">{s.value}</p>
                          <p className="mt-3 text-sm text-ink-soft">{s.label[locale]}</p>
                        </li>
                      ))}
                    </ul>
                  </Appear>
                )}
                <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-16">
                  <h2 className="text-2xl font-bold text-balance sm:text-3xl">{d.network.title[locale]}</h2>
                  <div>
                    <p className="text-ink-soft">{d.network.body[locale]}</p>
                    {d.network.body2 && <p className="mt-4 text-ink-soft">{d.network.body2[locale]}</p>}
                  </div>
                </div>
              </>
            ) : d.network.statsLayout === "below" ? (
              <>
                <div className="max-w-2xl">
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.network.title[locale]}</h2>
                  <p className="mt-4 text-ink-soft">{d.network.body[locale]}</p>
                  {d.network.body2 && <p className="mt-4 text-ink-soft">{d.network.body2[locale]}</p>}
                </div>
                {d.network.stats && (
                  <Appear variant="shutter">
                    <ul className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-10">
                      {d.network.stats.map((s) => (
                        <li key={s.value} className="border-t-2 border-[var(--accent)]/30 pt-6">
                          <p className="text-4xl font-bold leading-none text-[var(--accent-text)] sm:text-5xl">{s.value}</p>
                          <p className="mt-3 text-sm text-ink-soft">{s.label[locale]}</p>
                        </li>
                      ))}
                    </ul>
                  </Appear>
                )}
              </>
            ) : d.network.quoteLayout ? (
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <span aria-hidden className="select-none text-7xl font-bold leading-[0.8] text-[var(--accent-text)] sm:text-8xl">“</span>
                <div className="mt-4">
                  <Eyebrow>{d.network.label[locale]}</Eyebrow>
                  <h2 className="mt-4 text-2xl font-bold leading-snug text-balance sm:text-4xl">{d.network.title[locale]}</h2>
                </div>
                {d.network.stats && (
                  <Appear variant="shutter">
                    <ul className="mt-10 flex flex-wrap justify-center gap-x-14 gap-y-8">
                      {d.network.stats.map((s) => (
                        <li key={s.value} className="border-l-[3px] border-[var(--accent)] px-5 text-center">
                          <p className="text-4xl font-bold leading-none sm:text-5xl">
                            {/* 手机端数字不带 ~ */}
                            <span className="md:hidden">{s.value.replace("~", "")}</span>
                            <span className="max-md:hidden">{s.value}</span>
                          </p>
                          <p className="mt-2 text-ink-soft">{s.label[locale]}</p>
                        </li>
                      ))}
                    </ul>
                  </Appear>
                )}
                <p className="mx-auto mt-10 max-w-2xl text-center text-balance text-ink-soft">{d.network.body[locale]}</p>
              </div>
            ) : (
            <div className="max-w-2xl">
              <Eyebrow>{d.network.label[locale]}</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold text-balance sm:text-4xl">{d.network.title[locale]}</h2>
              <p className="mt-4 text-ink-soft">{d.network.body[locale]}</p>
              {d.network.body2 && <p className="mt-4 text-ink-soft">{d.network.body2[locale]}</p>}
            </div>
            )}
            <Appear variant="shutter">
              {/* 数据卡片：与职业机会页「Why join」同款（圆角 20、细边框、编号） */}
              {d.network.stats && d.network.statsLayout === "inline" && !d.network.quoteLayout && (
                <ul className="mt-10 flex flex-wrap justify-center gap-x-14 gap-y-8">
                  {d.network.stats.map((s) => (
                    <li key={s.value} className="border-l-[3px] border-[var(--accent)] px-5 text-center">
                      <p className="text-4xl font-bold leading-none sm:text-5xl">
                            {/* 手机端数字不带 ~ */}
                            <span className="md:hidden">{s.value.replace("~", "")}</span>
                            <span className="max-md:hidden">{s.value}</span>
                          </p>
                      <p className="mt-2 text-ink-soft">{s.label[locale]}</p>
                    </li>
                  ))}
                </ul>
              )}
              {d.network.stats && !d.network.statsLayout && !d.network.quoteLayout && (
                <ul className={`mt-12 grid gap-4 sm:grid-cols-2 ${d.network.stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
                  {d.network.stats.map((s, i) => {
                    const hl = i === d.network.stats!.length - 1;
                    return (
                      <li
                        key={s.value}
                        className={`rounded-[20px] border p-7 ${hl ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-line bg-white"}`}
                      >
                        <p className={`text-sm font-medium ${hl ? "text-white/70" : "text-[var(--accent-text)]"}`}>{num(i)}</p>
                        <p className="mt-6 text-4xl font-bold sm:text-5xl">{s.value}</p>
                        <p className={`mt-3 leading-relaxed ${hl ? "text-white/80" : "text-ink-soft"}`}>{s.label[locale]}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
              {d.network.industries && !d.network.logoWall && (
                <div className="mt-10">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">{d.network.industries.label[locale]}</p>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {d.network.industries.items.map((it) => (
                      <li key={it.en} className="rounded-full bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent-text)]">
                        {it[locale]}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {d.network.names && d.network.namesLabel && !d.network.logoWall && (
                <p className="mt-10 text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">{d.network.namesLabel[locale]}</p>
              )}
              {d.network.names && !d.network.logoWall && (
                <ul className={`${d.network.namesLabel ? "mt-3" : "mt-12"} grid grid-cols-2 border-t border-l border-line ${d.network.names.length === 3 ? "sm:grid-cols-3" : d.network.names.length >= 8 ? "sm:grid-cols-4 lg:grid-cols-5" : "sm:grid-cols-4"}`}>
                  {d.network.names.map((n) => (
                    // 每格自带右/下边框：最后一行不满时空位保持透明
                    <li key={n} className="border-r border-b border-line bg-white px-5 py-8 text-center text-lg font-semibold">
                      {n}
                    </li>
                  ))}
                </ul>
              )}
            </Appear>
            {d.network.note && <p className={`mt-8 max-w-3xl text-sm ${darkFacts ? "text-white/70" : "text-ink-soft"} ${d.network.quoteLayout ? "mx-auto text-center" : ""} ${d.network.mobileBody ? "max-md:hidden" : ""}`}>{d.network.note[locale]}</p>}
          </div>
        </div>
        <div className={d.theme?.ctaBg ? "bg-[var(--cta-bg)]" : SOFT2}>
          <Appear variant="zoom" className={`mx-auto max-w-3xl px-4 py-20 text-center sm:py-28 ${d.network.mobileBlock ? "max-md:hidden" : ""}`}>
            <h2 className="text-4xl font-bold text-balance sm:text-5xl">
              {d.cta.mobileTitle ? (
                <>
                  <span className="md:hidden">{d.cta.mobileTitle[locale]}</span>
                  <span className="max-md:hidden">{d.cta.title[locale]}</span>
                </>
              ) : (
                d.cta.title[locale]
              )}
            </h2>
            <p className="mt-5 text-lg text-ink-soft">{d.cta.body[locale]}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {d.cta.buttons.map((b) => (
                <a
                  key={b.label.en}
                  href={b.url || "#"}
                  {...(b.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-block rounded-full bg-[var(--button)] px-8 py-3.5 font-medium text-[var(--on-accent)] hover:opacity-90"
                >
                  {b.label[locale]} →
                </a>
              ))}
            </div>
          </Appear>
        </div>
      </section>
    </div>
  );

  return d.motion === "web" ? <WebMotion>{page}</WebMotion> : page;
}
