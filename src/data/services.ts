import { foundation } from "@/data/foundationPage";
import { luminaryEducation } from "@/data/luminaryEducationPage";
import { luminaryCareer } from "@/data/luminaryCareerPage";
import { tsi } from "@/data/tsiPage";
import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;

export type Service = {
  slug: string;
  icon: string;
  name: Text;
  /** 一句话介绍，显示在首页卡片和详情页顶部 */
  summary: Text;
  /** 具体做什么服务：每项 = 标题 + 一两句说明 */
  offerings: { title: Text; desc: Text }[];
  /** 受众：适合哪些人（每条一句话） */
  audience: Text[];
  /** 跳转链接：官网 / 预约页 / 小程序等。url 留空则页面显示「链接待补充」 */
  link: { url: string; label?: Text };
};

const tbd = (zh: string, en: string): Text => ({ zh: `${zh}（待补充）`, en: `${en} (TBD)` });

// 未填写的服务项占位，复制后替换即可
const pendingOfferings: Service["offerings"] = [1, 2, 3].map(() => ({
  title: tbd("服务项目", "Service"),
  desc: tbd("一两句话说明这项服务具体做什么", "One or two sentences on what this service does"),
}));
const pendingAudience: Service["audience"] = [
  tbd("目标人群", "Target audience"),
  tbd("适用场景", "When to use it"),
];

/*
 * 每条业务线要填的内容（新增业务线时复制一个条目）：
 *   slug      网址里的名字，如 /zh/services/tsi
 *   name      业务线名称（中英）
 *   summary   一句话介绍
 *   offerings 具体做什么服务，3~6 项，每项标题 + 说明
 *   audience  受众人群，2~4 条（谁会需要、什么场景）
 *   link      跳转链接（官网 / 预约 / 小程序），没有就留空 url: ""
 * 文案均为占位，待补充真实业务介绍
 */
const serviceList: Service[] = [
  {
    slug: "tsi",
    icon: "🦷",
    name: { zh: "TSI 牙科诊所", en: "The Smile Institute" },
    summary: {
      zh: "在美国看牙，从预约到治疗都能用中文沟通。",
      en: "Dental care in the U.S., with Chinese-English support from booking to treatment.",
    },
    // 详情页为独立页面（services/tsi），内容见 src/data/tsiPage.ts
    offerings: tsi.services.items,
    audience: tsi.who.items.map((w) => w.title),
    link: { url: "https://thesmileinstitute.com/" },
  },
  {
    slug: "liuming",
    icon: "🎓",
    name: { zh: "留明留学", en: "Luminary Education" },
    summary: {
      zh: "指引今日，塑造未来：覆盖中小学至博士阶段的美国升学规划。",
      en: "Guiding today, shaping tomorrow: U.S. admissions guidance from K-12 through doctoral studies.",
    },
    // 详情页为独立页面（services/liuming），内容见 src/data/luminaryEducationPage.ts
    offerings: luminaryEducation.services.items,
    audience: [
      { en: "K-12 Students & Families", zh: "中小学生及家庭" },
      { en: "High School Students & Undergraduate Applicants", zh: "高中生及本科申请者" },
      { en: "Current Undergraduates & Transfer Students", zh: "本科在读及转学学生" },
      { en: "Master's & Doctoral Applicants", zh: "硕士及博士申请者" },
    ],
    link: { url: "https://phemiaedu.com/" },
  },
  {
    slug: "luminary-career",
    icon: "💼",
    name: { zh: "留明求职", en: "Luminary Career" },
    summary: {
      zh: "从职业探索，到理想未来：为在美留学生提供个性化求职与职业发展支持。",
      en: "From career exploration to the future you want: personalized job search and career support for students in the U.S.",
    },
    // 详情页为独立页面（services/luminary-career），内容见 src/data/luminaryCareerPage.ts
    offerings: luminaryCareer.services.items,
    audience: (luminaryCareer.who?.items ?? []).map((w) => w.title),
    link: { url: "https://phemiaedu.com/" },
  },
  {
    slug: "express",
    icon: "📦",
    name: { zh: "天寄线快递", en: "Skyline Express" },
    summary: {
      zh: "面向在美留学生的行李与包裹寄送服务，覆盖国际行李与美国境内寄送。免费预约取件，多对一客服，波士顿、Long Island City、曼哈顿设有线下门店。",
      en: "Luggage and parcel shipping for students in the U.S., international and domestic. Free pickup booking, many-to-one customer support, and stores in Boston, Long Island City and Manhattan.",
    },
    offerings: [
      {
        title: { zh: "国际行李邮寄", en: "International Luggage" },
        desc: { zh: "美国寄往中国的国际行李寄送是我们的核心业务，也是毕业回国学生最常用的服务，并提供自主清关路线。", en: "Shipping luggage from the U.S. to China is our core service, and a common choice for students going home after graduation. Self-customs-clearance options are available." },
      },
      {
        title: { zh: "美国境内行李邮寄", en: "U.S. Domestic Luggage" },
        desc: { zh: "在美国境内搬家、换城市或换学校时，也可以用天寄线寄送行李。", en: "Moving between cities or schools within the U.S.? We ship luggage domestically too." },
      },
      {
        title: { zh: "小包裹与信封邮寄", en: "Small Parcels & Envelopes" },
        desc: { zh: "寄送小件物品、文件和信件，提供小包裹与信封寄送服务。", en: "For smaller items, documents and letters, with a dedicated service for parcels and envelopes." },
      },
    ],
    audience: [
      { zh: "在美国留学的学生：留学期间有行李或包裹寄送需求的学生。", en: "Students Studying in the U.S.: For students who need to send luggage or parcels at any point during their studies." },
      { zh: "即将毕业、准备回国的学生：毕业后搬离宿舍，需要把行李寄回中国的学生。", en: "Graduating Students Heading Home: For students who are moving out and sending their luggage back to China after graduation." },
      { zh: "有行李或小包裹寄送需求的学生：需要寄送国际或美国境内行李、小包裹和信封的学生。", en: "Anyone Shipping Luggage or Small Parcels: For anyone who needs to send international or domestic luggage, small parcels or envelopes." },
    ],
    link: { url: "" },
  },
  {
    slug: "celehome",
    icon: "🏠",
    name: { zh: "Celehome", en: "Celehome" },
    summary: {
      zh: "扎根纽约，连接全球优质置业需求：曼哈顿高端住宅、购房咨询与交易协助。",
      en: "Rooted in New York, connecting buyers worldwide: luxury Manhattan homes, buying advice and transaction support.",
    },
    offerings: pendingOfferings,
    audience: pendingAudience,
    link: { url: "https://www.nycelehome.com/" },
  },
  {
    slug: "uswoo",
    icon: "🏢",
    name: { zh: "美窝 USWOO", en: "USWOO" },
    summary: {
      zh: "租房与安居服务，帮你找到适合的城市和住处。",
      en: "Rental and settling-in services to help you find your place in the city.",
    },
    // 内容参考 USWOO 官网，细节待补充
    offerings: [
      {
        title: { zh: "选对住处", en: "Know Where to Live" },
        desc: {
          zh: "社区、通勤、学区与生活方式，帮你判断住哪里（待补充）",
          en: "Neighborhoods, commute, schools and lifestyle (TBD)",
        },
      },
      {
        title: { zh: "找房与搬家", en: "Find & Move" },
        desc: {
          zh: "从看房到入住的全程协助（待补充）",
          en: "Support from touring to move-in (TBD)",
        },
      },
      {
        title: { zh: "安顿与融入", en: "Settle In & Connect" },
        desc: {
          zh: "入住后的本地资源与社区连接（待补充）",
          en: "Local resources and community after you move (TBD)",
        },
      },
    ],
    audience: [
      tbd("来美读书、需要找房的留学生", "Students looking for housing in the US"),
      tbd("为孩子租房的家长", "Parents renting for their children"),
      tbd("换城市、换工作的年轻租客", "Young renters relocating for school or work"),
    ],
    link: { url: "https://new.uswoo.cn/" },
  },
  {
    slug: "insurance",
    icon: "🛡️",
    name: { zh: "OSSCINS 途美保险", en: "OSSCINS Insurance" },
    summary: {
      zh: "为在美留学和 OPT 阶段安排医疗保障。主要面向 F-1 全日制在校生及 F-1 OPT 毕业生，提供医疗保险计划选择与投保指引。",
      en: "Health coverage for your studies and OPT in the U.S. For full-time F-1 students and F-1 OPT graduates: plan selection and enrollment guidance.",
    },
    offerings: [
      {
        title: { zh: "F-1 在校生医疗保险", en: "F-1 Student Health Insurance" },
        desc: { zh: "面向符合计划资格的 F-1 全日制在校生。对于允许使用校外保险申请豁免的学校，学生可以根据学校当期要求，对照计划的保障与费用，再决定是否申请替换学校保险。", en: "For full-time F-1 students who meet the plan's eligibility. If your school allows outside insurance for a waiver, compare the plan's coverage and cost against your school's current requirements before deciding whether to replace school insurance." },
      },
      {
        title: { zh: "F-1 OPT 医疗保险", en: "F-1 OPT Health Insurance" },
        desc: { zh: "面向处于 F-1 OPT 阶段、符合计划资格的毕业生。学生可根据自己的保障需求和预算，查看适用计划的费用、保障范围及生效日期。", en: "For eligible graduates on F-1 OPT. Review the cost, coverage and effective dates of the plans that apply, based on your coverage needs and budget." },
      },
      {
        title: { zh: "学校保险豁免与投保指引", en: "School Waiver & Enrollment Guidance" },
        desc: { zh: "协助学生了解学校保险豁免（Waiver）的申请要求、截止日期和提交步骤。学生通过保险业务官网自行投保，并在学校系统提交豁免申请。申请结果由学校审核决定。", en: "We explain the requirements, deadlines and steps for a school insurance waiver. You enroll through the insurance website and submit the waiver in your school's system; the school decides the result." },
      },
      {
        title: { zh: "投保后使用指引", en: "Help After You Enroll" },
        desc: { zh: "提供电子保险卡下载、网络内医生查询及续保指引。遇到医疗账单或理赔申请问题，可协助理解保单信息和申请流程，理赔结果由保险方按条款审核。", en: "E-card download, in-network doctor search and renewal guidance. For medical bills or claim questions, we help you understand your policy and the claim process; the insurer reviews claims under the policy terms." },
      },
    ],
    audience: [
      { zh: "即将赴美的 F-1 新生：面向入学前后需要安排医疗保险的新生，帮助他们了解学校的保险要求、可选计划及办理时间。", en: "Incoming F-1 Students: For new students who need to arrange health insurance around enrollment: your school's requirements, available plans and timing." },
      { zh: "希望申请学校保险豁免的 F-1 在校生：面向所在学校允许申请校外保险豁免、希望比较保障和费用的全日制学生，提供计划查看与 Waiver 申请指引。", en: "F-1 Students Seeking a Waiver: For full-time students whose schools allow outside insurance waivers and who want to compare coverage and cost, with plan review and waiver guidance." },
      { zh: "即将毕业并计划进入 OPT 的学生：面向正在确认校内保险何时结束、准备安排毕业后医疗保障的学生，帮助他们了解 OPT 计划的资格条件与可选生效日期。", en: "Students About to Start OPT: For students checking when school insurance ends and planning coverage after graduation: OPT plan eligibility and available effective dates." },
      { zh: "已处于 F-1 OPT 阶段的毕业生：面向有投保或续保需求的 OPT 人群，提供计划选择、购买流程及投保后的使用指引。", en: "Graduates Already on F-1 OPT: For OPT graduates who need to enroll or renew: plan selection, the purchase process and guidance on using your coverage." },
    ],
    link: { url: "" },
  },
  {
    slug: "aura",
    icon: "💎",
    name: { zh: "Aura Institute 医美", en: "Aura Institute" },
    summary: {
      zh: "Aura Institute 医美服务介绍待补充。",
      en: "Aura Institute cosmetic care description coming soon.",
    },
    offerings: pendingOfferings,
    audience: pendingAudience,
    link: { url: "https://aurainstitute.com/" },
  },
  {
    slug: "foundation",
    icon: "💛",
    name: { zh: "北美留学生基金会", en: "Overseas Students Foundation" },
    summary: {
      zh: "专注北美留学生成长与发展的公益组织。",
      en: "A nonprofit focused on the growth and well-being of international students.",
    },
    // 详情页为独立页面（services/foundation），内容见 src/data/foundationPage.ts
    offerings: foundation.services.items,
    audience: foundation.who!.items.map((w) => w.title),
    link: { url: "https://www.overseasstudentsfoundation.org/" },
  },
];

// services：按英文名首字母排序的基础列表（中英文页面顺序一致）。
// 实际展示顺序见下面的 servicesByDisplay。
export const services: Service[] = [...serviceList].sort((a, b) =>
  a.name.en.localeCompare(b.name.en, "en", { sensitivity: "base" }),
);

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/**
 * Services 页卡片、导航下拉、页脚使用的展示顺序（未列出的排在最后，按字母序）。
 * 要改顺序只改这里。
 */
const displayOrder = [
  "uswoo",
  "aura",
  "tsi",
  "celehome",
  "liuming",
  "luminary-career",
  "insurance",
  "express",
  "foundation",
];
export const servicesByDisplay: Service[] = [...services].sort((a, b) => {
  const ia = displayOrder.indexOf(a.slug);
  const ib = displayOrder.indexOf(b.slug);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});
