import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;
type Item = { title: Text; desc: Text };

/**
 * OSSCINS 途美保险详情页文案（中文为定稿；英文为参考翻译，待校对）
 * 定稿备注：对外只讲两类产品（F-1 在校生 / F-1 OPT 医疗保险）。UHC 只按「医疗网络」表述，
 * 承保及理赔主体以各计划文件为准。可申请豁免的学校名单、节省金额、服务人数待业务方核实后再补充。
 */
export const insurance = {
  /** 主色沿用 OSSCINS 品牌的长春花蓝；底色（含 Hero）统一用极浅的薰衣草紫，理念区和 CTA 深一档 */
  theme: { accent: "#5a64d8", soft: "#f8f8fe", soft2: "#f2f2fd", approachBg: "#f2f2fd", ctaBg: "#f2f2fd", whoBg: "#f0f0fc" },
  /** 排版（按设计稿）：核心业务两类产品对比表 → 学校保险豁免四步 → 服务人群时间轴（实心胶囊标签，纯色浅紫底） → 服务理念勾选卡片 */
  servicesLayout: "compare" as const,
  approachLayout: "checks" as const,
  whoLayout: "timeline" as const,
  whoTagPill: true,
  whoFirst: true,
  eyebrow: { en: "Student Health Insurance", zh: "留学生医疗保险" } as Text,
  hero: {
    title: {
      en: "Health coverage for your studies and OPT in the U.S.",
      zh: "为在美留学和 OPT 阶段安排医疗保障。",
    } as Text,
    cta: { en: "Learn More", zh: "了解更多" } as Text,
    body: {
      zh: "途美保险是 OSSC Group 留学生服务体系中的医疗保险业务，主要面向 F-1 全日制在校生及处于 F-1 OPT 阶段的毕业生，提供医疗保险计划选择与投保指引。",
      en: "OSSCINS is the health insurance service within OSSC Group's student services. We help full-time F-1 students and graduates on F-1 OPT choose a plan and enroll.",
    } as Text,
    body2: {
      zh: "从入学时考虑是否替换学校保险，到毕业后重新安排医疗保障，途美保险帮助学生了解适用的计划、费用和办理流程，并在投保后提供电子保险卡下载、网络内医生查询等使用指引。",
      en: "From deciding whether to replace your school insurance when you enroll, to arranging new coverage after graduation, we help you understand the plans, costs and steps that apply. After you enroll, we show you how to download your e-card and find in-network doctors.",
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
    label: { en: "School Waiver", zh: "学校保险豁免" } as Text,
    title: { en: "Replacing school insurance, in four steps.", zh: "替换学校保险，分四步。" } as Text,
    body: {
      en: "If your school allows outside insurance, this is the order things happen in.",
      zh: "如果学校允许使用校外保险，流程按以下顺序进行。",
    } as Text,
    items: [
      {
        title: { en: "You compare", zh: "了解与比较" },
        desc: { en: "We explain your school's waiver requirements, deadlines and steps.", zh: "我们讲清学校豁免的申请要求、截止日期和提交步骤。" },
      },
      {
        title: { en: "You enroll", zh: "自行投保" },
        desc: { en: "Through the insurance website.", zh: "通过保险业务官网自行投保。" },
      },
      {
        title: { en: "You submit", zh: "提交豁免" },
        desc: { en: "The waiver in your school's system.", zh: "在学校系统提交豁免申请。" },
      },
      {
        title: { en: "School decides", zh: "学校审核" },
        desc: { en: "The school decides the result.", zh: "申请结果由学校审核决定。" },
      },
    ] as Item[],
  },
  approach: {
    label: { en: "Our Approach", zh: "服务理念" } as Text,
    title: {
      en: "Check eligibility and coverage first, then decide how to buy.",
      zh: "先看资格和保障，再决定怎么买。",
    } as Text,
    body: {
      zh: "保险是否适合，取决于学生当前的身份、学校要求和实际就医需求。途美保险帮助学生把购买前需要确认的问题逐项弄清楚。",
      en: "Whether a plan fits depends on your current status, your school's requirements and your actual medical needs. We help you work through every question to settle before you buy.",
    } as Text,
    items: [
      {
        title: { zh: "按身份确认适用计划", en: "Match the plan to your status" },
        desc: {
          zh: "先区分 F-1 全日制在校与 F-1 OPT 阶段，再查看对应计划的申请条件、保障范围和费用。",
          en: "First confirm whether you are a full-time F-1 student or on F-1 OPT, then review the eligibility, coverage and cost of the matching plan.",
        },
      },
      {
        title: { zh: "把学校要求和费用一起看", en: "Weigh school requirements and cost together" },
        desc: {
          zh: "考虑申请学校保险豁免时，先核对学校是否接受校外保险、计划是否符合要求，再比较校内保险和校外计划的费用。实际可节省的金额会因学校和所选计划而异。",
          en: "Before applying for a waiver, check whether your school accepts outside insurance and whether the plan meets its requirements, then compare the cost of school insurance with the outside plan. Actual savings vary by school and plan.",
        },
      },
      {
        title: { zh: "用中文讲清保险条款和就医流程", en: "Policy terms and care, explained in Chinese" },
        desc: {
          zh: "从怎么看保单，到如何下载保险卡、查询网络内医生，途美保险提供中文说明，方便学生在需要就医时找到对应的信息和入口。",
          en: "From reading your policy to downloading your insurance card and finding in-network doctors, we explain it in Chinese, so you know where to go when you need care.",
        },
      },
    ] as Item[],
  },
  who: {
    label: { en: "Who We Serve", zh: "服务人群" } as Text,
    title: {
      en: "From choosing insurance at enrollment to staying covered after graduation.",
      zh: "从入学选保险，到毕业后衔接保障。",
    } as Text,
    body: {
      zh: "途美保险主要服务 F-1 在校生和 OPT 人群，覆盖首次投保、比较学校保险及毕业后重新安排保障等需求。",
      en: "We mainly serve F-1 students and people on OPT: first-time enrollment, comparing against school insurance, and arranging new coverage after graduation.",
    } as Text,
    items: [
      {
        tag: { en: "Arrive", zh: "入学" },
        title: { zh: "即将赴美的 F-1 新生", en: "Incoming F-1 Students" },
        desc: {
          zh: "面向入学前后需要安排医疗保险的新生，帮助他们了解学校的保险要求、可选计划及办理时间。",
          en: "For new students who need to arrange health insurance around enrollment: your school's requirements, available plans and timing.",
        },
      },
      {
        tag: { en: "In school", zh: "在校" },
        title: { zh: "希望申请学校保险豁免的 F-1 在校生", en: "F-1 Students Seeking a Waiver" },
        desc: {
          zh: "面向所在学校允许申请校外保险豁免、希望比较保障和费用的全日制学生，提供计划查看与 Waiver 申请指引。",
          en: "For full-time students whose schools allow outside insurance waivers and who want to compare coverage and cost, with plan review and waiver guidance.",
        },
      },
      {
        tag: { en: "Graduating", zh: "毕业前" },
        title: { zh: "即将毕业并计划进入 OPT 的学生", en: "Students About to Start OPT" },
        desc: {
          zh: "面向正在确认校内保险何时结束、准备安排毕业后医疗保障的学生，帮助他们了解 OPT 计划的资格条件与可选生效日期。",
          en: "For students checking when school insurance ends and planning coverage after graduation: OPT plan eligibility and available effective dates.",
        },
      },
      {
        tag: { en: "On OPT", zh: "OPT 阶段" },
        title: { zh: "已处于 F-1 OPT 阶段的毕业生", en: "Graduates Already on F-1 OPT" },
        desc: {
          zh: "面向有投保或续保需求的 OPT 人群，提供计划选择、购买流程及投保后的使用指引。",
          en: "For OPT graduates who need to enroll or renew: plan selection, the purchase process and guidance on using your coverage.",
        },
      },
    ] as (Item & { tag: Text })[],
  },
  network: {
    label: { en: "Professional Network", zh: "专业资源" } as Text,
    title: {
      en: "Find doctors and facilities through the medical network.",
      zh: "通过医疗网络查询医生与就医机构。",
    } as Text,
    body: {
      zh: "相关医疗保险计划使用 UnitedHealthcare（UHC）医疗网络。投保后，学生可通过计划提供的查询入口查找网络内医生和医疗机构。具体网络与保障范围以所选计划文件为准。",
      en: "These plans use the UnitedHealthcare (UHC) medical network. After you enroll, use the plan's search tool to find in-network doctors and facilities. The exact network and coverage are set by your plan documents.",
    } as Text,
    body2: {
      zh: "途美保险提供中文咨询与流程指引，协助学生查看计划文件、了解学校保险豁免步骤，并在投保后找到保险卡、医疗网络查询和理赔申请入口。",
      en: "We offer consultation and step-by-step guidance in Chinese: reviewing plan documents, understanding the school waiver steps, and, after you enroll, finding your insurance card, the network search and where to file a claim.",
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
