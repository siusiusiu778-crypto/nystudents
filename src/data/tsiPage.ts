import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;
type Item = { title: Text; desc: Text };

/** TSI 牙科诊所详情页文案（来源：旧网整理 PDF；英文为参考翻译，待校对） */
export const tsi = {
  /** 主色取自 TSI logo 的两种蓝：#289dd2（深，仅用于按钮/序号/小标签）；底色用中性浅灰 */
  approachLayout: "columns" as const,
  whoLayout: "split" as const,
  whoImage: "/images/tsi-who.webp",
  theme: { accent: "#289dd2", soft: "#f6f6f4", soft2: "#ecece9", approachBg: "#f2f7fa", ctaBg: "#ffffff" },
  eyebrow: { en: "Dental Care · Boston & New York", zh: "牙科诊所 · 波士顿与纽约" } as Text,
  hero: {
    title: { en: "Your smile, explained in your language.", zh: "你的牙齿，用你的语言讲清楚。" } as Text,
    cta: { en: "Learn More", zh: "了解更多" } as Text,
    body: {
      zh: "The Smile Institute（TSI 牙科）是 OSSC Group 旗下的牙科品牌，在波士顿 Brookline（2019 年）和纽约曼哈顿（2022 年）设有诊所。全科牙医与专科医生共同接诊，全程中英文沟通，让您在治疗开始前，就清楚治疗方案、保险与费用。",
      en: "The Smile Institute (TSI) is part of OSSC Group, with clinics in Brookline, Boston (2019) and Manhattan (2022). General dentists and specialists work side by side, in Chinese and English, so you understand your options, insurance and costs before treatment begins.",
    } as Text,
    mobileTitle: { zh: "你的笑容，\n我们的热爱。", en: "Your Smile.\nOur Passion." } as Text,
    mobileBody: {
      zh: "The Smile Institute 在波士顿和纽约提供全面的牙科服务，从全科牙科到专科治疗。多学科团队提供个性化诊疗，让您的笑容更健康、更自信。",
      en: "The Smile Institute offers comprehensive dental care in Boston and New York, from general dentistry to specialized treatments. Its multidisciplinary team provides personalized care for healthier, more confident smiles.",
    } as Text,
  },
  services: {
    label: { en: "Our Services", zh: "核心业务" } as Text,
    title: { en: "From Everyday Care to Orthodontics and Oral Surgery.", zh: "从日常口腔护理，到正畸与口腔外科。" } as Text,
    mobileList: true,
    body: {
      zh: "TSI 为儿童和成人提供牙科服务，涵盖预防护理、牙齿修复、牙齿矫正及口腔外科治疗。医生会结合面诊和检查结果，与患者讨论适合的治疗方案。",
      en: "We care for children and adults, from preventive visits to restorative work, orthodontics and oral surgery. After your exam, your doctor walks you through the plan that fits you best.",
    } as Text,
    items: [
      {
        title: { zh: "口腔检查与预防护理", en: "Exams & Preventive Care" },
        desc: {
          zh: "提供口腔检查、洗牙等常规服务，帮助患者了解牙齿和牙龈状况。全科牙医也提供儿童牙科检查、涂氟、窝沟封闭及早期正畸评估。",
          en: "Routine exams and cleanings to check your teeth and gums. General dentists also offer pediatric exams, fluoride, sealants and early orthodontic evaluation.",
        },
        mobileDesc: { zh: "检查、洗牙，以及儿童涂氟和窝沟封闭。", en: "Exams, cleanings, and pediatric care like fluoride and sealants." },
      },
      {
        title: { zh: "全科牙科与牙齿修复", en: "General & Restorative Dentistry" },
        desc: {
          zh: "提供补牙、根管治疗、牙冠、牙贴面及活动假牙等服务，并可咨询牙齿美白。医生会根据牙齿状况说明适合的修复或治疗方式。",
          en: "Fillings, root canals, crowns, veneers and removable dentures, plus whitening consultations. Your dentist explains which treatment suits your teeth.",
        },
        mobileDesc: { zh: "补牙、根管、牙冠、贴面和活动假牙。", en: "Fillings, root canals, crowns, veneers and dentures." },
      },
      {
        title: { zh: "隐适美与传统正畸", en: "Invisalign & Traditional Braces" },
        desc: {
          zh: "提供 Invisalign 隐适美透明牙套及传统固定托槽矫正。医生会评估牙齿排列与咬合情况，说明不同矫正方式的适用条件和治疗步骤。",
          en: "Invisalign clear aligners and traditional fixed braces. Your doctor assesses alignment and bite, and explains when each option applies.",
        },
        mobileDesc: { zh: "隐适美透明牙套和传统固定托槽矫正。", en: "Clear aligners or fixed braces, matched to your bite." },
      },
      {
        title: { zh: "口腔外科与种植牙", en: "Oral Surgery & Implants" },
        desc: {
          zh: "提供智齿及其他牙齿拔除、种植牙等服务。医生会在检查后说明是否需要治疗，以及后续的治疗和复诊安排。",
          en: "Wisdom tooth and other extractions, and dental implants. After an exam, your doctor explains whether treatment is needed and what follow-up looks like.",
        },
        mobileDesc: { zh: "智齿及其他拔牙、种植牙。", en: "Wisdom tooth removal, extractions and dental implants." },
      },
    ] as (Item & { mobileDesc?: Text })[],
  },
  approach: {
    label: { en: "Our Approach", zh: "服务理念" } as Text,
    title: { en: "Know Your Options Before You Decide.", zh: "先了解治疗选项，再决定怎么治。" } as Text,
    mobileStack: true,
    body: {
      zh: "从第一次咨询到确定治疗方案，TSI 会与患者沟通检查结果、可选方案、保险保障及费用，让患者在开始治疗前清楚接下来有哪些安排。",
      en: "From your first consultation to your final plan, we go over your exam results, your options, your insurance coverage and the costs, so you know exactly what to expect before treatment begins.",
    } as Text,
    items: [
      {
        title: { zh: "中英文沟通与预约支持", en: "Chinese & English Support" },
        desc: {
          zh: "纽约和波士顿诊所均提供中英文沟通支持。患者可通过电话或微信小助手咨询和预约，面诊时也可获得中文协助，方便描述症状和讨论治疗细节。",
          en: "Both clinics offer Chinese and English support. Book by phone or through our WeChat assistant, and get Chinese-language help during your visit to describe symptoms and talk through treatment.",
        },
        mobileDesc: { zh: "可通过电话或微信小助手预约，面诊时有中文协助，方便描述症状、讨论治疗细节。", en: "Book by phone or WeChat, and get Chinese-language help during your visit to talk through symptoms and treatment." },
      },
      {
        title: { zh: "面诊前核验牙科保险", en: "Insurance Check Before Your Visit" },
        desc: {
          zh: "TSI 与多种 PPO 牙科保险计划合作。患者可在面诊前联系诊所，核验自己的计划是否在合作网络内，并了解相关保障。具体自付费用会结合治疗方案与保险条款评估。",
          en: "We work with many PPO dental plans. Contact the clinic before your visit to check whether your plan is in network. Your out-of-pocket cost depends on your treatment plan and policy terms.",
        },
        mobileDesc: { zh: "我们与多种 PPO 牙科保险合作。来之前可先联系诊所，核验你的计划是否在网络内。", en: "We work with many PPO dental plans. Contact us before your visit to check whether yours is in network." },
      },
      {
        title: { zh: "自费与会员储蓄计划", en: "Self-Pay & Membership Savings Plan" },
        desc: {
          zh: "没有牙科保险的患者可咨询诊所的会员储蓄计划，了解适用项目和费用。会员计划与牙科保险分别使用，具体治疗费用在面诊后根据方案确认。",
          en: "Patients without dental insurance can ask about the membership savings plan. It is used separately from insurance, and final costs are confirmed after your consultation.",
        },
        mobileDesc: { zh: "没有牙科保险？可以咨询会员储蓄计划，具体费用在面诊后根据治疗方案确认。", en: "No dental insurance? Ask about our membership savings plan. Final costs are confirmed after your consultation." },
      },
    ] as (Item & { mobileDesc?: Text })[],
  },
  who: {
    label: { en: "Who We Serve", zh: "服务人群" } as Text,
    title: { en: "From Your First Visit Abroad to Your Whole Family's Care.", zh: "从留学期间的第一次看牙，到全家的日常护理。" } as Text,
    mobilePills: true,
    body: {
      zh: "患者可以根据自己的需要预约检查、咨询矫正方案，或在出现牙痛、牙齿破损等情况时联系诊所安排面诊。",
      en: "Book a check-up, ask about alignment options, or call the clinic if you have a toothache or a broken tooth.",
    } as Text,
    items: [
      {
        title: { zh: "在美留学生", en: "International Students" },
        desc: {
          zh: "为希望在留学期间继续定期洗牙、检查，或需要在美国首次安排牙科就诊的学生提供服务。没有牙科保险的学生可先了解自费和会员储蓄计划。",
          en: "For students who want regular cleanings and exams, or need a first dental visit in the U.S. Students without insurance can ask about self-pay and the membership plan.",
        },
      },
      {
        title: { zh: "有中文就诊需求的个人与家庭", en: "Chinese-Speaking Individuals & Families" },
        desc: {
          zh: "为希望用中文咨询预约、描述症状或了解治疗方案的患者提供沟通支持，也可协助患者了解牙科保险与费用安排。",
          en: "Support for booking, describing symptoms and understanding treatment in Chinese, plus help with dental insurance and costs.",
        },
      },
      {
        title: { zh: "有儿童牙科需求的家庭", en: "Families with Children" },
        desc: {
          zh: "为儿童提供常规牙科检查、涂氟、窝沟封闭及补牙等服务。家长也可就孩子换牙期间的牙齿排列问题咨询早期正畸评估。",
          en: "Routine exams, fluoride, sealants and fillings for children. Parents can also ask about early orthodontic evaluation during the baby-tooth transition.",
        },
      },
      {
        title: { zh: "有牙齿治疗或矫正需求的患者", en: "Patients Needing Treatment or Alignment" },
        desc: {
          zh: "为出现牙痛、牙齿破损或缺失，以及希望改善牙齿排列、咬合或外观的患者提供面诊，并根据检查结果讨论修复、正畸或口腔外科方案。",
          en: "Consultations for toothache, broken or missing teeth, or anyone wanting to improve alignment, bite or appearance, with options discussed after an exam.",
        },
      },
    ] as Item[],
  },
  network: {
    label: { en: "Professional Network", zh: "专业资源" } as Text,
    title: { en: "One doctor team in Boston and New York, from general care to Invisalign.", zh: "波士顿与纽约，同一支医生团队，从全科到隐适美。" } as Text,
    body: {
      zh: "TSI 的医生团队涵盖全科牙科、正畸、口腔外科及牙周专科。Dr. Liang Yang 在两地接诊；根据诊所资料，杨医生获 Invisalign Diamond 级别认证，并为其他牙医提供隐适美技术培训。",
      en: "Our doctors cover general dentistry, orthodontics, oral surgery and periodontics. Dr. Liang Yang sees patients at both clinics and, according to clinic materials, holds Invisalign Diamond-level certification and trains other dentists in Invisalign.",
    } as Text,
    quoteLayout: true,
    statsLayout: "inline" as const,
    mobileBlock: true,
    /** 数据格：数字 + 说明 */
    stats: [
      { value: "~2,000", label: { zh: "累计隐适美治疗案例", en: "Invisalign cases treated" } },
      { value: "~1,500", label: { zh: "已完成治疗的案例", en: "Cases completed" } },
    ] as { value: string; label: Text }[],
  },
  cta: {
    label: { en: "Learn More", zh: "了解更多" } as Text,
    title: { en: "Choose a Clinic. Book Your Visit.", zh: "选择门诊，安排下一次牙科就诊。" } as Text,
    body: {
      zh: "联系波士顿 Brookline 或纽约曼哈顿诊所，了解接诊项目、保险与会员计划，或预约面诊。",
      en: "Contact our Brookline or Manhattan clinic to ask about treatments, insurance and membership plans, or to book a consultation.",
    } as Text,
    mobile: { action: { zh: "预约就诊", en: "Book your visit" } },
    /** 两家诊所的预约/联系链接，待补充 */
    buttons: [
      { url: "", label: { zh: "联系波士顿诊所", en: "Contact Boston Clinic" } },
      { url: "", label: { zh: "联系纽约诊所", en: "Contact New York Clinic" } },
    ] as { url: string; label: Text }[],
  },
};
