import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;
type Item = { title: Text; desc: Text };

/**
 * 天寄线快递 Skyline Express 详情页文案（中文为初稿，先放进来；英文为参考翻译，待校对）
 * 待确认（来自文案批注）：
 *  - 「便捷取件与打包服务」还没和线下门店联系起来
 *  - 「灵活方案与价格选择」里的拼团方案是否保留
 */
export const express = {
  /**
   * 底色与 TSI 一致（白灰）；品牌色取自天寄线 logo 的黄色。
   * 黄色上白字看不清，所以按钮文字用深色，编号/小标题用深一档的金色。
   */
  theme: {
    accent: "#f2b430",
    onAccent: "#1f1f1f",
    accentText: "#a87600",
    soft: "#f6f6f4",
    soft2: "#ecece9",
    approachBg: "#fdf8ea",
    ctaBg: "#ffffff",
  },
  eyebrow: { en: "Student Luggage & Parcel Shipping", zh: "留学生行李与包裹寄送" } as Text,
  hero: {
    title: {
      en: "It starts with one suitcase. Every journey, made easier.",
      zh: "从一箱行李开始，让每段旅程更轻松。",
    } as Text,
    cta: { en: "Learn More", zh: "了解更多" } as Text,
    body: {
      zh: "天寄线快递是 OSSC Group 旗下专注于留学生行李邮寄与跨境物流服务的品牌，围绕毕业回国、赴美留学、美国境内搬家及日常寄件等需求，提供国际行李、美国境内行李、小包裹及信封寄送服务。",
      en: "Skyline Express is OSSC Group's brand for student luggage and cross-border shipping. Whether you are heading home after graduation, coming to study in the U.S., moving within the U.S. or just sending something, we ship international and domestic luggage, small parcels and envelopes.",
    } as Text,
    body2: {
      zh: "以留学生的实际需求为出发点，天寄线整合专业物流渠道与线下服务资源，通过多对一客服支持、上门取件预约、打包指导及国际清关协助，为客户提供便捷、灵活且具有价格竞争力的寄件方案，让繁琐的行李寄送过程更加省心。",
      en: "Built around what students actually need, we combine professional carriers with in-person service: a dedicated support team, pickup booking, packing guidance and customs help, so shipping your luggage is convenient, flexible and competitively priced.",
    } as Text,
  },
  services: {
    label: { en: "Our Services", zh: "核心业务" } as Text,
    title: {
      en: "From heading home to crossing cities and borders.",
      zh: "从毕业回国，到跨越城市与国界。",
    } as Text,
    body: {
      zh: "天寄线围绕留学生不同阶段的寄送需求，提供覆盖国际与美国境内的多种行李及包裹邮寄服务。",
      en: "We cover international and domestic luggage and parcel shipping for every stage of student life.",
    } as Text,
    items: [
      {
        title: { zh: "回国行李邮寄", en: "Luggage Home to China" },
        desc: {
          zh: "面向毕业回国及长期离美的留学生，提供美国寄往中国的行李邮寄服务。支持不同尺寸的行李箱及纸箱寄送，并根据具体路线提供打包材料、上门取件预约及清关协助，帮助学生更轻松地安排回国行李。",
          en: "For students graduating or leaving the U.S. long term, we ship luggage from the U.S. to China. Suitcases and boxes of different sizes are accepted, with packing materials, pickup booking and customs help depending on the route.",
        },
      },
      {
        title: { zh: "美国境内行李邮寄", en: "Luggage Within the U.S." },
        desc: {
          zh: "针对跨州搬家、转学、宿舍搬迁及其他美国境内行李运输需求，提供覆盖不同地区的行李寄送方案。结合专业物流渠道与取件预约服务，减少长距离搬运行李的不便。",
          en: "For moves across states, school transfers, dorm moves and other domestic needs, with shipping options across regions. Professional carriers and pickup booking save you from hauling luggage long distances.",
        },
      },
      {
        title: { zh: "国际及美国境内小包裹与信封", en: "Small Parcels & Envelopes" },
        desc: {
          zh: "提供国际及美国境内的文件、信封和小包裹寄送服务，满足留学生日常文件寄送、个人物品邮寄及跨地区包裹递送需求，并根据寄送目的地、包裹规格及时效需求匹配合适的运输方案。",
          en: "International and domestic shipping for documents, envelopes and small parcels, matched to your destination, package size and timing.",
        },
      },
    ] as Item[],
  },
  approach: {
    label: { en: "Our Advantages", zh: "服务优势" } as Text,
    title: {
      en: "Simpler shipping, with support at every step.",
      zh: "让寄送更简单，让每一步都有支持。",
    } as Text,
    body: {
      zh: "天寄线不仅关注行李的运输，也重视客户从寄件咨询到最终收件的完整体验，通过专业客服、灵活方案与物流资源，为留学生提供更加便捷、省心的寄件服务。",
      en: "We care about the whole experience, from your first question to delivery, not just the transport. Professional support, flexible options and strong carriers make shipping easy for students.",
    } as Text,
    items: [
      {
        title: { zh: "多对一专属客服支持", en: "A dedicated support team" },
        desc: {
          zh: "采用多对一客服服务模式，结合中美时段客服支持，为客户提供寄件咨询、方案选择、打包指导及物流问题协助。",
          en: "A team, not a single agent, covering both U.S. and China hours, helps with questions, choosing an option, packing and any shipping issues.",
        },
      },
      {
        title: { zh: "便捷取件与打包服务", en: "Easy pickup and packing" },
        desc: {
          zh: "根据寄件路线及服务条件，提供上门取件预约、打包材料支持与专业打包指导，减少客户自行搬运、准备和寄送行李的负担。",
          en: "Depending on the route, we offer pickup booking, packing materials and expert packing guidance, so you carry and prepare less yourself.",
        },
      },
      {
        title: { zh: "专业运输与清关协助", en: "Professional carriers and customs help" },
        desc: {
          zh: "整合包括 FedEx 在内的专业物流运输渠道，提供国际与美国境内寄送服务，并针对适用的跨境业务协助客户了解清关要求、准备相关材料。",
          en: "We work with professional carriers including FedEx for international and domestic shipping, and help you understand customs requirements and prepare documents for cross-border shipments.",
        },
      },
      {
        title: { zh: "灵活方案与价格选择", en: "Flexible options and pricing" },
        desc: {
          zh: "根据寄送目的地、行李数量、尺寸及实际需求，提供不同的寄件选择；部分适用路线支持拼团方案，帮助客户在服务需求与寄送成本之间找到合适的平衡。",
          en: "Options based on destination, number and size of items and your needs; group shipping is available on some routes to help balance service and cost.",
        },
      },
    ] as Item[],
  },
  who: {
    label: { en: "Who We Serve", zh: "服务人群" } as Text,
    title: {
      en: "With you for every departure and arrival.",
      zh: "陪伴留学生活的每一次出发与抵达。",
    } as Text,
    body: {
      zh: "从赴美前的行李准备，到在美生活期间的搬迁寄件，再到毕业回国，天寄线根据不同阶段的实际需求，提供相应的行李与包裹寄送服务。",
      en: "From packing before you come to the U.S., to moving while you are here, to heading home after graduation, we ship what you need at each stage.",
    } as Text,
    items: [
      {
        title: { zh: "毕业回国的留学生", en: "Graduates Heading Home" },
        desc: {
          zh: "面向即将毕业、结束在美学习或计划长期回国的学生，提供回国行李寄送及相关打包、取件和清关协助。",
          en: "For students graduating, finishing their studies or returning home long term: luggage shipping home with packing, pickup and customs help.",
        },
      },
      {
        title: { zh: "在美搬家及跨州迁居的学生", en: "Students Moving Within the U.S." },
        desc: {
          zh: "面向转学、换城市、搬宿舍及其他需要跨地区运输行李的留学生，提供美国境内行李寄送服务。",
          en: "For students transferring schools, changing cities, moving dorms or otherwise moving luggage across regions: domestic luggage shipping.",
        },
      },
      {
        title: { zh: "有日常寄件需求的客户", en: "Everyday Shippers" },
        desc: {
          zh: "面向需要寄送文件、信件、小包裹及个人物品的留学生和其他客户，提供国际及美国境内的包裹寄送选择。",
          en: "For students and others sending documents, letters, small parcels and personal items: international and domestic options.",
        },
      },
    ] as Item[],
  },
  network: {
    label: { en: "Local Presence & Community", zh: "线下服务与校园合作" } as Text,
    title: {
      en: "Rooted in the student community, for easier shipping.",
      zh: "扎根留学生社区，连接更便捷的寄送服务。",
    } as Text,
    body: {
      zh: "天寄线在波士顿、纽约 Long Island City（LIC）及曼哈顿中城等地布局线下服务网点，结合实际门店服务与专业物流运输渠道，为不同地区的留学生提供更加灵活的寄件选择。",
      en: "We have locations in Boston, Long Island City (LIC) and Midtown Manhattan, combining in-store service with professional carriers to give students in different areas more flexible ways to ship.",
    } as Text,
    body2: {
      zh: "同时，天寄线持续服务美国高校留学生群体，并与多所高校学生组织开展过寄件相关合作，深入了解毕业季、搬家季等不同时期的集中寄件需求，为留学生社区提供更贴近实际需要的行李邮寄服务。",
      en: "We have long served international students at U.S. universities and have partnered with student organizations at many schools on shipping, so we understand the rush at graduation and moving season and shape our service around it.",
    } as Text,
  },
  cta: {
    label: { en: "Learn More", zh: "了解更多" } as Text,
    title: {
      en: "Get your luggage to the next stop, easily.",
      zh: "让行李轻松抵达下一站。",
    } as Text,
    body: {
      zh: "了解天寄线的国际行李、美国境内寄件及小包裹邮寄服务，找到适合自己的寄送方案。",
      en: "Explore our international luggage, domestic shipping and small parcel services, and find the option that fits you.",
    } as Text,
    /** 天寄线官网链接待补充 */
    buttons: [
      { url: "", label: { zh: "了解天寄线快递", en: "Explore Skyline Express" } },
    ] as { url: string; label: Text }[],
  },
};
