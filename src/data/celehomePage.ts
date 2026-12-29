import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;
type Item = { title: Text; desc: Text; image?: string };

/** CeleHome Realty 塞拉家品质生活详情页文案（中文为定稿；英文为参考翻译，待校对） */
export const celehome = {
  motion: "web" as const,
  /** 配色取自 CeleHome 品牌素材：暖灰粉底 #ede4df、灰褐色线条（按钮用深一档保证白字可读） */
  theme: { accent: "#8c7160", soft: "#f6f1ee", soft2: "#ede4df", approachBg: "#ede4df", ctaBg: "#ede4df" },
  /** 排版（按设计稿）：核心业务 2×2 卡片、服务理念带编号、服务人群一行四栏、专业资源三张数据卡 */
  servicesLayout: "boxes" as const,
  approachLayout: "numbered" as const,
  /** 服务人群每栏上方一张扁图；各项 image 待补充，留空显示「图片待补充」 */
  whoLayout: "cards" as const,
  eyebrow: { en: "New York Luxury Real Estate", zh: "纽约高端房地产" } as Text,
  mobileEyebrow: { en: "CeleHome Realty", zh: "CeleHome 塞拉家" } as Text,
  hero: {
    title: {
      en: "Rooted in New York, connecting buyers worldwide.",
      zh: "扎根纽约，连接全球优质置业需求。",
    } as Text,
    cta: { en: "Learn More", zh: "了解更多" } as Text,
    body: {
      zh: "CeleHome Realty（塞拉家品质生活）专注纽约高端房地产，为全球购房者、高净值客户及投资者提供房产筛选、购房咨询、交易协助和市场分析，以深厚的曼哈顿经验提供私密、个性化的置业服务。",
      en: "CeleHome Realty specializes in luxury New York real estate. We help buyers worldwide, high-net-worth clients and investors with property search, buying advice, transaction support and market analysis, through private, personal service built on deep Manhattan experience.",
    } as Text,
    mobileTitle: { zh: "扎根纽约，\n连接全球。", en: "New York Roots.\nGlobal Reach." } as Text,
    /** 手机端用的短介绍 */
    mobileBody: {
      zh: "CeleHome Realty（塞拉家品质生活）专注纽约高端房地产，凭借深厚的曼哈顿经验，为海外购房者和投资者提供个性化指导、市场分析和顺畅的交易支持。",
      en: "CeleHome Realty specializes in luxury New York real estate, offering international buyers and investors personalized guidance, market insights, and seamless transaction support backed by deep Manhattan expertise.",
    } as Text,
  },
  services: {
    titleCompact: true,
    mobileStack: true,
    label: { en: "Our Services", zh: "核心业务" } as Text,
    title: {
      en: "From the right home to long-term asset planning.",
      zh: "从品质住宅选择，到长期资产配置。",
    } as Text,
    body: {
      zh: "CeleHome 围绕客户的自住、改善型住房及房地产投资需求，提供涵盖房源筛选、市场分析、购房交易及相关专业信息支持的房地产服务。",
      en: "Whether you are buying to live, upgrading your home or investing, we cover property search, market analysis, the purchase itself and the professional information around it.",
    } as Text,
    items: [
      {
        title: { zh: "高端住宅与品质置业", en: "Luxury Homes" },
        mobileDesc: { zh: "聚焦曼哈顿高端公寓与优质地段住宅，按你的预算、生活方式和购房目标挑选房源。", en: "Manhattan apartments and residences in prime locations, matched to your budget, lifestyle and goals." },
        desc: {
          zh: "聚焦纽约曼哈顿高端公寓、地标住宅及优质地段房产，根据客户的预算、居住需求、生活方式及购房目标，提供个性化房源筛选与置业建议。",
          en: "Luxury Manhattan apartments, landmark residences and homes in prime locations, with listings and advice tailored to your budget, needs, lifestyle and goals.",
        },
      },
      {
        title: { zh: "稀缺房源与非公开房产资源", en: "Rare & Off-Market Properties" },
        mobileDesc: { zh: "依托纽约本土经纪团队和行业资源，寻找稀缺房源，包括部分未公开挂牌的房产。", en: "Rare properties sourced through our local brokers, including some listings not on the public market." },
        desc: {
          zh: "依托纽约本土房地产经纪团队及行业资源，为客户探索具有稀缺性和独特价值的房产，包括部分未在公开市场挂牌的 Off-Market 房源，拓展高端置业的选择范围。",
          en: "Through our local brokerage team and industry network, we find rare and distinctive properties, including some off-market listings, to widen your options.",
        },
      },
      {
        title: { zh: "房地产投资与市场分析", en: "Investment & Market Analysis" },
        mobileDesc: { zh: "结合市场趋势、区域发展和交易数据，帮你评估房产的长期价值与投资风险。", en: "Market trends, neighborhood growth and sales data to help you weigh long-term value and risk." },
        desc: {
          zh: "结合纽约房地产市场趋势、区域发展、房产交易数据及地段价值，为有资产配置需求的客户提供市场分析与购房参考，帮助客户综合评估房产的长期持有价值与投资风险。",
          en: "Market trends, neighborhood development, transaction data and location value, combined into analysis that helps you weigh a property's long-term value and investment risk.",
        },
      },
      {
        title: { zh: "购房流程与交易协助", en: "Buying Process & Transaction Support" },
        mobileDesc: { zh: "从看房、谈判到交割全程协助，并提供纽约购房法律与税务信息参考。", en: "Support from first viewing to negotiation and closing, plus information on New York taxes and rules." },
        desc: {
          zh: "从前期需求沟通、房源筛选、实地看房，到购房谈判及最终交割，为客户提供购房流程指引与交易协助，并提供纽约房地产相关法律、税务及购房政策的信息参考。",
          en: "From first conversations, search and viewings to negotiation and closing, we guide you through each step and share information on New York real estate law, taxes and buying rules.",
        },
      },
    ] as (Item & { mobileDesc?: Text })[],
  },
  approach: {
    label: { en: "Our Approach", zh: "服务理念" } as Text,
    mobileAccordion: true,
    title: {
      en: "More than a home: a view to long-term value.",
      zh: "不止于选择一处住宅，更着眼于长期价值。",
    } as Text,
    body: {
      zh: "CeleHome 相信，房地产不仅承载个人与家庭的生活需求，也是长期资产规划的重要组成部分。通过对纽约本土市场的理解与全球化置业视角，帮助客户在居住品质、地段优势与长期价值之间找到适合自己的选择。",
      en: "Real estate meets a family's everyday needs, and it is also a key part of long-term planning. With local insight and a global perspective, we help you balance quality of living, location and long-term value.",
    } as Text,
    items: [
      {
        title: { zh: "关注稀缺性与地段价值", en: "Rarity and location" },
        desc: {
          zh: "以房产的区位优势、建筑品质、周边生活资源及市场稀缺性为重要参考，关注优质房产在纽约房地产市场中的长期竞争力。",
          en: "We weigh location, build quality, nearby amenities and market rarity to judge how well a property will hold its place in the New York market.",
        },
      },
      {
        title: { zh: "结合生活方式与资产规划", en: "Lifestyle meets asset planning" },
        desc: {
          zh: "从客户的家庭需求、生活习惯、购房预算及长期持有目标出发，将品质居住与房地产资产配置相结合，提供有针对性的置业建议。",
          en: "Starting from your family's needs, habits, budget and holding goals, we bring quality living and asset planning together in focused advice.",
        },
      },
      {
        title: { zh: "个性化服务与客户隐私保护", en: "Personal service and privacy" },
        desc: {
          zh: "重视高端房地产交易中的隐私与服务体验，通过个性化房源匹配、专业沟通及审慎的交易安排，为客户提供注重细节与保密性的置业服务。",
          en: "Luxury transactions call for privacy. Through tailored matching, professional communication and careful deal handling, we deliver detailed, discreet service.",
        },
      },
    ] as Item[],
  },
  who: {
    label: { en: "Who We Serve", zh: "服务人群" } as Text,
    title: {
      en: "From life in New York to a global real estate portfolio.",
      zh: "从纽约品质生活，到全球房地产资产布局。",
    } as Text,
    body: {
      zh: "CeleHome 主要服务有纽约高端住宅购买、家庭置业及房地产投资需求的个人与家庭，根据不同客户的居住目标、资金规划及长期发展需求，提供个性化房地产服务。",
      en: "We serve individuals and families buying luxury homes in New York, buying for their family or investing in real estate, with service shaped around each client's goals, finances and long-term plans.",
    } as Text,
    mobileTiles: true,
    items: [
      {
        title: { zh: "有纽约自住购房需求的个人与家庭", en: "Buyers Making New York Home" },
        image: "/images/celehome-skyline.webp",
        desc: {
          zh: "面向计划在纽约长期居住、工作及生活的客户，根据通勤需求、社区环境、住宅品质及生活配套，提供适合个人与家庭需求的房产选择。",
          en: "For clients planning to live and work in New York long term, with homes chosen around commute, neighborhood, quality and amenities.",
        },
      },
      {
        title: { zh: "有海外置业需求的留学生及家庭", en: "Students and Families Buying Abroad" },
        image: "/images/celehome-students.webp",
        desc: {
          zh: "面向希望为子女在美留学、毕业后发展及长期居住提前安排住房的家庭，提供纽约房地产市场介绍、房源筛选及购房流程指引。",
          en: "For families arranging housing ahead of a child's studies, career and life in the U.S., with a market overview, property search and buying guidance.",
        },
      },
      {
        title: { zh: "有改善型住房需求的客户", en: "Clients Upgrading Their Home" },
        image: "/images/celehome-buyers.webp",
        desc: {
          zh: "面向希望提升居住品质、改善住宅空间或更换优质地段房产的客户，结合其生活方式与家庭需求，提供高端住宅及品质公寓的置业建议。",
          en: "For clients who want more space, better quality or a better location, with advice on luxury homes and apartments that fit their lifestyle and family.",
        },
      },
      {
        title: { zh: "高净值客户及全球房地产投资者", en: "High-Net-Worth Clients and Global Investors" },
        image: "/images/celehome-investors.webp",
        desc: {
          zh: "面向关注纽约核心地段房产、海外资产配置及长期财富规划的客户，提供高端房地产资源、市场分析及投资置业参考。",
          en: "For clients focused on prime New York property, overseas asset allocation and long-term wealth planning, with luxury listings, market analysis and investment insight.",
        },
      },
    ] as Item[],
  },
  network: {
    label: { en: "Professional Network", zh: "专业资源" } as Text,
    title: {
      en: "Deep in the New York market, connected to premium properties.",
      zh: "深耕纽约房地产市场，连接优质房产资源。",
    } as Text,
    body: {
      zh: "CeleHome 依托拥有纽约本土房地产行业经验的专业经纪团队，聚焦曼哈顿核心住宅区域及高端房地产市场，服务范围涉及 Upper East Side、Billionaires’ Row 等具有代表性的高端住宅区域。",
      en: "Our brokerage team has local New York experience and focuses on Manhattan's core residential areas and luxury market, including the Upper East Side and Billionaires’ Row.",
    } as Text,
    body2: {
      zh: "根据品牌官网资料，CeleHome 团队拥有 15 年房地产行业经验，核心房地产经纪团队包括 Kendra、Maggie、Jackson。",
      en: "According to the brand's website, the CeleHome team has 15 years of real estate experience; its core agents are Kendra, Maggie and Jackson.",
    } as Text,
    statsLayout: "photo" as const,
    mobileTitle: { zh: "深耕曼哈顿。", en: "Manhattan expertise." } as Text,
    mobileBody: {
      zh: "本地经纪团队，专注曼哈顿高端住宅市场。",
      en: "A local team focused on Manhattan's luxury homes.",
    } as Text,
    /** 「资历 + 团队 + 区域」左图右文排版（statsLayout: "photo"）用的内容 */
    facts: {
      years: "15",
      yearsUnit: { zh: "年", en: "yrs" } as Text,
      yearsLabel: { zh: "房地产行业经验", en: "in real estate" } as Text,
      headline: {
        zh: "15 年深耕纽约高端房地产，聚焦曼哈顿核心区域。",
        en: "15 years in New York luxury real estate, focused on Manhattan’s core.",
      } as Text,
      image: "/images/celehome-sunset.webp",
      keepTop: true,
      agents: { label: { zh: "核心经纪团队", en: "Core agents" } as Text, items: ["Kendra", "Maggie", "Jackson"] },
      areas: { label: { zh: "重点区域", en: "Focus areas" } as Text, items: ["Upper East Side", "Billionaires’ Row"] },
      experience: {
        label: { zh: "经验", en: "Experience" } as Text,
        value: { zh: "15 年房地产行业经验", en: "15 years in real estate" } as Text,
      },
    },
    /** 数据卡片：最后一张高亮 */
    stats: [
      { value: "15", label: { zh: "年房地产行业经验", en: "Years of real estate experience" } },
      { value: "3", label: { zh: "位核心经纪人：Kendra、Maggie、Jackson", en: "Core agents: Kendra, Maggie and Jackson" } },
      { value: "UES", label: { zh: "Upper East Side 与 Billionaires’ Row 等高端住宅区", en: "Upper East Side, Billionaires’ Row and other luxury areas" } },
    ] as { value: string; label: Text }[],
    note: {
      zh: "结合本土房地产经纪资源、非公开房源渠道、市场交易数据及房地产行业资讯，CeleHome 为全球客户提供从房产选择到交易交割的专业支持，并通过市场报告、购房指南及法律税务相关资讯，帮助客户进一步了解纽约房地产市场。",
      en: "Combining local brokerage resources, off-market channels, transaction data and industry news, we support clients worldwide from choosing a property to closing, and share market reports, buying guides and legal and tax information on the New York market.",
    } as Text,
  },
  cta: {
    label: { en: "Learn More", zh: "了解更多" } as Text,
    title: {
      en: "Discover life in New York, and lasting value.",
      zh: "探索纽约品质生活与长期置业价值。",
    } as Text,
    mobileTitle: { zh: "安家纽约。", en: "Find your home." } as Text,
    body: {
      zh: "了解 CeleHome 的高端住宅资源、个性化置业服务及纽约房地产投资机会，开启属于你的纽约品质生活。",
      en: "Explore CeleHome's luxury homes, personal buying service and New York investment opportunities, and start your life in New York.",
    } as Text,
    /** CeleHome 官网链接待补充 */
    buttons: [
      { url: "", label: { zh: "了解 CeleHome", en: "Explore CeleHome" } },
    ] as { url: string; label: Text }[],
  },
};
