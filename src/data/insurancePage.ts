import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;
type Item = { title: Text; desc: Text };

/**
 * OSSCINS 途美保险详情页文案（中文为定稿；英文为参考翻译，待校对）
 * 定稿备注：对外只讲两类产品（F-1 在校生 / F-1 OPT 医疗保险）。UHC 只按「医疗网络」表述，
 * 承保及理赔主体以各计划文件为准。可申请豁免的学校名单、节省金额、服务人数待业务方核实后再补充。
 */
export const insurance = {
  /** 主色沿用 OSSCINS 品牌的长春花蓝，只用在小字、按钮和细线上；大面积底色用米白和白，与留明页一致 */
  theme: { accent: "#5a64d8", heroBg: "#f8f6f2", soft: "#ffffff", soft2: "#ecece9", approachBg: "#f8f6f2", networkBg: "#f8f6f2", whoBg: "#f8f6f2", ctaBg: "#ffffff" },
  /** 排版（按设计稿）：核心业务两类产品对比表 → 学校保险豁免四步 → 服务人群（左图右手风琴） → 服务理念勾选卡片 */
  servicesLayout: "compare" as const,
  approachLayout: "checks" as const,
  whoLayout: "accordion" as const,
  whoImage: "/images/insurance-application.webp",
  whoFirst: true,
  motion: "web" as const,
  eyebrow: { en: "Student Health Insurance", zh: "留学生医疗保险" } as Text,
  hero: {
    cta: { en: "Learn More", zh: "了解更多" } as Text,
    body: {
      zh: "途美保险（OSSCINS）是 OSSC Group 旗下医疗保险服务，帮助在美国际学生与 OPT 毕业生找到合适的保障、顺利完成投保，并安心使用医疗服务。",
      en: "OSSCINS is OSSC Group’s health insurance service, helping international students and OPT graduates in the U.S. find suitable coverage, navigate enrollment and access healthcare with confidence.",
    } as Text,
  },
  services: {
    label: { en: "Our Services", zh: "核心业务" } as Text,
    title: {
      en: "Health insurance for your status, in school and after graduation.",
      zh: "在校和毕业后，按身份选择医疗保险。",
    } as Text,
    body: {
      zh: "途美保险提供 F-1 在校生医疗保险和 F-1 OPT 医疗保险两类产品，并围绕投保前后的实际问题提供办理指引。",
      en: "We offer two kinds of plans, F-1 Student Health Insurance and F-1 OPT Health Insurance, with practical guidance before and after you enroll.",
    } as Text,
    /** 对比表：内容由下方各项说明拆分而来（英文为参考翻译，待校对） */
    compare: {
      columns: [
        { zh: "F-1 在校生医疗保险", en: "F-1 Student Health Insurance" },
        { zh: "F-1 OPT 医疗保险", en: "F-1 OPT Health Insurance" },
      ] as [Text, Text],
      shortColumns: [
        { zh: "F-1 在校生", en: "F-1 Student" },
        { zh: "F-1 OPT", en: "F-1 OPT" },
      ] as [Text, Text],
      rows: [
        {
          label: { zh: "适用人群", en: "Who it's for" },
          cells: [
            { zh: "符合计划资格的 F-1 全日制在校生", en: "Full-time F-1 students who meet the plan's eligibility" },
            { zh: "处于 F-1 OPT 阶段、符合计划资格的毕业生", en: "Eligible graduates on F-1 OPT" },
          ],
        },
        {
          label: { zh: "先确认", en: "Check first" },
          cells: [
            { zh: "学校是否允许用校外保险申请豁免，以及学校当期要求", en: "Whether your school allows outside insurance for a waiver, and its current requirements" },
            { zh: "校内保险何时结束", en: "When your school insurance ends" },
          ],
        },
        {
          label: { zh: "比较", en: "Compare" },
          cells: [
            { zh: "计划的保障与费用，对照学校保险", en: "The plan's coverage and cost against school insurance" },
            { zh: "费用、保障范围及生效日期", en: "Cost, coverage and effective dates" },
          ],
        },
        {
          label: { zh: "然后", en: "Then" },
          cells: [
            { zh: "通过保险业务官网投保，再在学校系统提交豁免申请", en: "Enroll online, then submit the waiver in your school's system" },
            { zh: "选择需要的生效日期投保", en: "Enroll with the effective date you need" },
          ],
        },
        {
          label: { zh: "投保后", en: "After you enroll" },
          cells: [
            { zh: "电子保险卡、网络内医生查询、续保、理赔问题", en: "E-card, in-network doctors, renewals, claim questions" },
            { zh: "电子保险卡、网络内医生查询、续保、理赔问题", en: "E-card, in-network doctors, renewals, claim questions" },
          ],
        },
      ] as { label: Text; cells: [Text, Text] }[],
    },
    items: [
      {
        title: { zh: "F-1 在校生医疗保险", en: "F-1 Student Health Insurance" },
        desc: {
          zh: "面向符合计划资格的 F-1 全日制在校生。对于允许使用校外保险申请豁免的学校，学生可以根据学校当期要求，对照计划的保障与费用，再决定是否申请替换学校保险。",
          en: "For full-time F-1 students who meet the plan's eligibility. If your school allows outside insurance for a waiver, compare the plan's coverage and cost against your school's current requirements before deciding whether to replace school insurance.",
        },
      },
      {
        title: { zh: "F-1 OPT 医疗保险", en: "F-1 OPT Health Insurance" },
        desc: {
          zh: "面向处于 F-1 OPT 阶段、符合计划资格的毕业生。学生可根据自己的保障需求和预算，查看适用计划的费用、保障范围及生效日期。",
          en: "For eligible graduates on F-1 OPT. Review the cost, coverage and effective dates of the plans that apply, based on your coverage needs and budget.",
        },
      },
      {
        title: { zh: "学校保险豁免与投保指引", en: "School Waiver & Enrollment Guidance" },
        desc: {
          zh: "协助学生了解学校保险豁免（Waiver）的申请要求、截止日期和提交步骤。学生通过保险业务官网自行投保，并在学校系统提交豁免申请。申请结果由学校审核决定。",
          en: "We explain the requirements, deadlines and steps for a school insurance waiver. You enroll through the insurance website and submit the waiver in your school's system; the school decides the result.",
        },
      },
      {
        title: { zh: "投保后使用指引", en: "Help After You Enroll" },
        desc: {
          zh: "提供电子保险卡下载、网络内医生查询及续保指引。遇到医疗账单或理赔申请问题，途美保险可协助理解保单信息和申请流程，理赔结果由保险方按条款审核。",
          en: "E-card download, in-network doctor search and renewal guidance. For medical bills or claim questions, we help you understand your policy and the claim process; the insurer reviews claims under the policy terms.",
        },
      },
    ] as Item[],
  },
  /** 学校保险豁免四步（内容来自「学校保险豁免与投保指引」，英文为参考翻译，待校对） */
  steps: {
    mobileStacked: true,
    label: { en: "School Waiver", zh: "学校保险豁免" } as Text,
    title: { en: "Waive your school insurance in four steps.", zh: "四步豁免学校保险。" } as Text,
    body: {
      en: "If your school accepts outside coverage, here’s how it works.",
      zh: "如果学校接受校外保险，流程如下。",
    } as Text,
    items: [
      {
        title: { en: "Compare plans", zh: "比较方案" },
        desc: { en: "We walk you through your school’s requirements and deadlines. Then weigh a plan’s coverage and cost against your school insurance.", zh: "讲清学校的豁免要求和截止日期，再把校外方案的保障与费用和学校保险作比较。" },
      },
      {
        title: { en: "Enroll online", zh: "在线投保" },
        desc: { en: "Sign up for your plan on the insurer’s website. Once you’re enrolled, you can download your e-card.", zh: "在保险官网完成投保。投保后即可下载电子保险卡。" },
      },
      {
        title: { en: "Submit your waiver", zh: "提交豁免" },
        desc: { en: "File the request through your school’s online portal. Be sure to send it in before the deadline.", zh: "在学校系统里提交豁免申请，注意赶在截止日期之前。" },
      },
      {
        title: { en: "Get a decision", zh: "等待结果" },
        desc: { en: "Your school reviews the request and confirms the result. The final decision rests with the school.", zh: "学校审核申请并确认结果，是否通过以学校决定为准。" },
      },
    ] as Item[],
  },
  approach: {
    mobileList: true,
    label: { en: "Our Approach", zh: "服务理念" } as Text,
    title: { en: "Check your coverage before you buy.", zh: "先看清保障，再购买。" } as Text,
    body: {
      zh: "哪款保险合适，取决于你的身份、学校要求和就医需求。我们帮你逐项确认。",
      en: "The right plan depends on your status, your school’s rules and your medical needs. We help you check each one.",
    } as Text,
    items: [
      {
        title: { zh: "按身份确认适用计划", en: "Match the plan to your status" },
        icon: "user",
        mobileTitle: { zh: "按身份选计划", en: "Right plan for your status" },
        mobileDesc: { zh: "F-1 在校或 OPT。", en: "F-1 student or OPT." },
        desc: {
          zh: "先区分 F-1 全日制在校与 F-1 OPT 阶段，再查看对应计划的申请条件、保障范围和费用。",
          en: "First confirm whether you are a full-time F-1 student or on F-1 OPT, then review the eligibility, coverage and cost of the matching plan.",
        },
      },
      {
        title: { zh: "把学校要求和费用一起看", en: "Weigh school requirements and cost together" },
        icon: "scale",
        mobileTitle: { zh: "学校要求和费用", en: "School rules and cost" },
        mobileDesc: { zh: "先确认豁免，再比较。", en: "Check the waiver, then compare." },
        desc: {
          zh: "考虑申请学校保险豁免时，先核对学校是否接受校外保险、计划是否符合要求，再比较校内保险和校外计划的费用。实际可节省的金额会因学校和所选计划而异。",
          en: "Before applying for a waiver, check whether your school accepts outside insurance and whether the plan meets its requirements, then compare the cost of school insurance with the outside plan. Actual savings vary by school and plan.",
        },
      },
      {
        title: { zh: "用中文讲清保险条款和就医流程", en: "Policy terms and care, explained in Chinese" },
        icon: "chat",
        mobileTitle: { zh: "中文讲清楚", en: "Explained in Chinese" },
        mobileDesc: { zh: "保单、保险卡和医生。", en: "Policy, insurance card and doctors." },
        desc: {
          zh: "从怎么看保单，到如何下载保险卡、查询网络内医生，途美保险提供中文说明，方便学生在需要就医时找到对应的信息和入口。",
          en: "From reading your policy to downloading your insurance card and finding in-network doctors, we explain it in Chinese, so you know where to go when you need care.",
        },
      },
    ] as (Item & { icon: "user" | "scale" | "chat"; mobileTitle: Text; mobileDesc: Text })[],
  },
  who: {
    label: { en: "Who We Serve", zh: "服务人群" } as Text,
    title: { en: "Covered in school and after.", zh: "在校到毕业，保障不断档。" } as Text,
    body: { en: "For F-1 students and people on OPT.", zh: "主要服务 F-1 在校生和 OPT 人群。" } as Text,
    items: [
      {
        tag: { en: "Arrive", zh: "入学" },
        title: { zh: "即将赴美的 F-1 新生", en: "Incoming F-1 Students" },
        desc: {
          zh: "面向入学前后需要安排保险的新生：了解学校要求、可选计划和办理时间。",
          en: "New to the U.S.? Learn your school’s requirements, the available plans and when to enroll.",
        },
      },
      {
        tag: { en: "In school", zh: "在校" },
        title: { zh: "希望申请学校保险豁免的 F-1 在校生", en: "F-1 Students Seeking a Waiver" },
        desc: {
          zh: "学校允许豁免时，比较校外计划与学校保险的保障和费用，并获得申请指引。",
          en: "If your school allows waivers, compare coverage and cost with your school plan and get help applying.",
        },
      },
      {
        tag: { en: "Graduating", zh: "毕业前" },
        title: { zh: "即将毕业并计划进入 OPT 的学生", en: "Students About to Start OPT" },
        desc: {
          zh: "确认校内保险何时结束，提前了解 OPT 计划的资格条件和可选生效日期。",
          en: "Check when your school insurance ends, then plan ahead with OPT plan eligibility and effective dates.",
        },
      },
      {
        tag: { en: "On OPT", zh: "OPT 阶段" },
        title: { zh: "已处于 F-1 OPT 阶段的毕业生", en: "Graduates Already on F-1 OPT" },
        desc: {
          zh: "需要投保或续保时，协助选择计划、完成购买，并了解如何使用保障。",
          en: "Enroll or renew with help choosing a plan, completing the purchase and using your coverage.",
        },
      },
    ] as (Item & { tag: Text })[],
  },
  network: {
    label: { en: "Professional Network", zh: "专业资源" } as Text,
    title: { en: "Find care, with help when you need it.", zh: "方便就医，需要时有人帮。" } as Text,
    cardTitles: [
      { en: "The UHC medical network", zh: "UHC 医疗网络" },
      { en: "Guidance in Chinese", zh: "中文指引" },
      { en: "Preventive care", zh: "预防保健" },
    ] as Text[],
    body: {
      zh: "用计划的查询工具查找网络内医生和机构，保障范围以计划文件为准。",
      en: "Use your plan’s search tool to find in-network doctors. Coverage is set by your plan documents.",
    } as Text,
    body2: {
      zh: "用中文带你看懂计划文件、办理学校豁免，并了解理赔在哪里提交。",
      en: "Help in Chinese with plan documents, school waivers and where to file a claim.",
    } as Text,
    // 第三卡参考 pcinsuranceus.com 2019 年方案页的「预防保健与疫苗」；是否仍全额赔付待业务方核实，措辞保持保守
    body3: {
      zh: "常规体检和 CDC 推荐的疫苗可能在保障范围内，预约前请对照计划文件。",
      en: "Checkups and CDC-recommended vaccines may be covered. Check your plan documents before you book.",
    } as Text,
  },
  cta: {
    label: { en: "Learn More", zh: "了解更多" } as Text,
    title: {
      en: "Find the health plan for your current status.",
      zh: "查看适合你当前身份的医疗保险计划。",
    } as Text,
    body: {
      zh: "了解 F-1 在校生和 OPT 医疗保险的申请条件、保障范围与费用。如需替换学校保险，可先咨询学校当期的豁免要求。",
      en: "See the eligibility, coverage and cost of F-1 student and OPT health insurance. If you plan to replace your school insurance, check your school's current waiver requirements first.",
    } as Text,
    /** 途美保险官网链接待补充 */
    buttons: [
      { url: "", label: { zh: "了解途美保险", en: "Explore OSSCINS" } },
    ] as { url: string; label: Text }[],
  },
};
