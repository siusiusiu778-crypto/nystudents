import type { BrandData } from "@/components/BrandPage";

/** 北美留学生基金会详情页文案（来源：Overseas_Students_Foundation_Website_Copy_CN_EN.docx） */
export const foundation: BrandData = {
  /** 主题色取自原基金会网站 overseasstudentsfoundation.org 的 logo 浅蓝；只用在小字、图标、线条和按钮，底色用极浅灰 */
  theme: { accent: "#97c5e2", accentText: "#3a7ca5", onAccent: "#16324a", heroBg: "#f7f8f9", soft: "#ffffff", soft2: "#eceef0", approachBg: "#f7f8f9", networkBg: "#f7f8f9", ctaBg: "#ffffff", gridLine: "#d5e7f2" },
  servicesLayout: "staggered",
  approachLayout: "panel",
  eyebrow: { en: "Community & Impact", zh: "公益与影响" },
  hero: {
    cta: { en: "Our Programs", zh: "公益项目" },
    body: {
      en: "Founded in 2019, the Overseas Students Foundation supports international students across North America through community initiatives, leadership development, and cross-cultural exchange. We help students build meaningful connections and thrive abroad.",
      zh: "北美留学生基金会成立于 2019 年，通过社区公益项目、领导力培养和跨文化交流支持北美各地的国际学生，帮助他们建立有意义的联结，在海外更好地成长。",
    },
  },
  services: {
    label: { en: "Our Programs", zh: "核心公益项目" },
    title: { en: "Helping students thrive.", zh: "从留学生活，到青年成长。" },
    titleCompact: true,
    mobilePhotos: true,
    body: {
      en: "We organize and support community initiatives that address the everyday needs and long-term aspirations of international students.",
      zh: "基金会围绕留学生在海外学习、生活及个人发展中的需求，开展和支持多元化的公益项目。",
    },
    items: [
      {
        title: { en: "International Student Support", zh: "留学生公益服务" },
        image: "/images/foundation-pickup.webp",
        brief: { en: "Free airport pickups, student events and public service help international students feel supported as they settle in.", zh: "通过免费接机、留学生日及各类公益活动，为留学生提供生活支持与关怀，帮助他们更好地适应海外学习与生活。" },
        desc: {
          en: "Through free airport pickups, student community events, and public service initiatives, we help international students feel supported as they adjust to life abroad.",
          zh: "通过免费接机、留学生日及各类公益活动，为海外留学生提供生活支持与关怀，帮助学生更好地适应海外学习与生活环境。",
        },
      },
      {
        title: { en: "Youth Leadership Development", zh: "青年领导力培养" },
        image: "/images/foundation-forum.webp",
        brief: { en: "Planned youth forums, professional exchanges and leadership learning help students think independently and take an active role.", zh: "通过青年论坛、行业交流及领导力学习活动，帮助学生拓展国际视野，培养独立思考与社会责任意识。" },
        desc: {
          en: "We encourage young people to broaden their perspectives, think independently, and take an active role in their communities through initiatives such as planned youth forums, professional exchanges, and leadership learning opportunities.",
          zh: "关注青年留学生的领导力与综合能力发展，通过规划青年论坛、行业交流及领导力学习活动，帮助学生拓展国际视野、培养独立思考与社会责任意识。",
        },
      },
      {
        title: { en: "Personal Growth and Career Exploration", zh: "个人成长与职业探索" },
        image: "/images/biz-education.webp",
        brief: { en: "We care about students’ well-being and careers, encouraging them to explore and discover what they can do.", zh: "关注留学生的身心健康、个人成长及未来职业发展，鼓励青年学生探索不同的发展方向，发掘自身潜力。" },
        desc: {
          en: "We care about students’ well-being, personal growth, and future careers, encouraging them to explore their interests and discover what they are capable of.",
          zh: "关注留学生的身心健康、个人成长及未来职业发展，鼓励青年学生探索不同的发展方向，发掘自身潜力。",
        },
      },
      {
        title: { en: "Community Service and Cultural Exchange", zh: "公益活动与文化交流" },
        image: "/images/foundation-exchange.webp",
        brief: { en: "We support student-led projects, charity initiatives and cross-cultural exchanges that help students give back.", zh: "支持留学生公益活动、慈善文化项目及跨文化交流，鼓励青年学生参与社会实践，促进理解与交流。" },
        desc: {
          en: "We support student-led community initiatives, charitable cultural projects, and cross-cultural exchanges that encourage young people to contribute to society and learn from different perspectives.",
          zh: "支持留学生公益活动、慈善文化项目及跨文化交流活动，鼓励青年学生积极参与社会实践，促进不同文化背景下的理解与交流。",
        },
      },
    ],
  },
  approach: {
    label: { en: "Our Approach", zh: "公益理念" },
    title: { en: "We believe growth begins with care and connection.", zh: "以关怀陪伴成长，以行动创造价值。" },
    mobileCards: true,
    body: {
      en: "Studying abroad is about more than academics. It is a time to discover who you are, see the world from new perspectives, and learn how to make a difference.",
      zh: "基金会相信，留学不仅是一段学术经历，也是青年学生认识自我、拓展视野和建立社会责任感的重要阶段。",
    },
    items: [
      {
        icon: "bulb",
        mobileDesc: { en: "A welcoming community where international students have the support to thrive.", zh: "建立友善的留学生社区，让每个人都有成长的支持与机会。" },
        title: { en: "Vision", zh: "愿景" },
        desc: {
          en: "A welcoming international student community where young people have the support and opportunities to thrive, both individually and together.",
          zh: "推动北美留学生群体的个人成长与组织发展，为青年学生创造健康、充实且富有意义的海外求学经历。",
        },
      },
      {
        icon: "rocket",
        mobileDesc: { en: "Supporting students through community service, leadership and cultural exchange.", zh: "通过公益服务、领导力培养和文化交流，支持青年留学生发展。" },
        title: { en: "Mission", zh: "使命" },
        desc: {
          en: "To support international students across North America through community service, youth leadership development, and cultural exchange, while encouraging them to give back to their communities.",
          zh: "通过公益服务、领导力培养及国际文化交流，支持北美青年留学生的发展，鼓励学生积极参与社会公益事业，为社会创造积极价值。",
        },
      },
      {
        icon: "gem",
        mobileDesc: { en: "Compassion, connection and responsibility guide everything we do.", zh: "以关怀、陪伴与责任为核心，支持每一位留学生的成长。" },
        title: { en: "Values", zh: "价值观" },
        desc: {
          en: "Compassion, connection, and social responsibility guide our work. Every student deserves to feel supported throughout their journey abroad.",
          zh: "以关怀、陪伴与责任为核心，让每一位海外留学生在成长过程中感受到来自社区的支持与温暖。",
        },
      },
    ],
  },
  who: {
    label: { en: "Who We Support", zh: "服务人群" },
    title: { en: "Here for students at every stage of their journey.", zh: "陪伴留学生的每一个成长阶段。" },
    mobileGrid: true,
    body: {
      en: "We serve international students across North America, with attention to their learning, life and personal development at different stages.",
      zh: "基金会面向北美留学生群体，关注不同阶段的学习、生活与个人发展需求。",
    },
    items: [
      {
        icon: "plane",
        mobileTitle: { en: "Preparing to study", zh: "即将赴美" },
        mobileDesc: { en: "Safety, settling in and belonging.", zh: "安全、适应与归属感。" },
        title: { en: "Students Preparing to Study in the U.S.", zh: "即将赴美的留学生" },
        desc: {
          en: "Students getting ready to begin life abroad, with a focus on safety, settling in, and finding a sense of belonging.",
          zh: "面向即将开启海外求学生活的学生，关注初到美国时的生活适应、安全及社区融入需求。",
        },
      },
      {
        icon: "school",
        mobileTitle: { en: "In North America", zh: "北美在读" },
        mobileDesc: { en: "Campus life, growth and well-being.", zh: "校园生活、成长与身心健康。" },
        title: { en: "International Students in North America", zh: "北美在读留学生" },
        desc: {
          en: "Students navigating campus life, personal growth, well-being, and new social experiences.",
          zh: "面向正在海外学习的学生，关注其身心健康、校园生活、社会交流与个人成长。",
        },
      },
      {
        icon: "flag",
        mobileTitle: { en: "Student leaders", zh: "学生领袖" },
        mobileDesc: { en: "Community service and leadership.", zh: "公益服务与领导力。" },
        title: { en: "Student Leaders and Organizations", zh: "青年学生领袖及学生组织" },
        desc: {
          en: "Young leaders and student groups interested in community service, leadership development, and cross-cultural exchange.",
          zh: "面向具有领导力发展意愿的青年学生及留学生组织，支持其开展公益项目、参与社会实践及跨文化交流。",
        },
      },
      {
        icon: "compass",
        mobileTitle: { en: "Next steps", zh: "探索下一步" },
        mobileDesc: { en: "Careers and life after studies.", zh: "职业方向与毕业后的发展。" },
        title: { en: "Students Exploring Their Next Steps", zh: "面临职业发展与人生转型的留学生" },
        desc: {
          en: "Young people considering career paths and life after their studies, looking to broaden their perspectives and explore new possibilities.",
          zh: "面向正在探索未来职业方向及个人发展路径的青年留学生，鼓励其拓展行业认知与社会视野。",
        },
      },
    ],
  },
  network: {
    label: { en: "Our Council and Community Network", zh: "理事会与社会资源" },
    title: { en: "Connecting Expertise with the Next Generation.", zh: "连接跨领域资源，支持下一代成长。" },
    body: {
      en: "Our council brings together leaders across industries to support international students through education, community service, and cross-cultural exchange.",
      zh: "理事会汇聚各行业领军人士，通过教育、公益服务和跨文化交流支持国际学生。",
    },
    statsLayout: "photo",
    mobileBleed: true,
    mobileGrid: true,
    facts: {
      years: "2012",
      yearsUnit: { en: "", zh: "年" },
      yearsLabel: { en: "Working with students since", zh: "开始关注在美留学生" },
      headline: { en: "Connecting Expertise with the Next Generation.", zh: "连接跨领域资源，支持下一代成长。" },
      image: "/images/foundation-council-day.webp",
      lines: [
        { icon: "flag", mobileTitle: { en: "Student events", zh: "大型活动" }, mobileDesc: { en: "New York, Boston and California", zh: "纽约、波士顿及加州" }, text: { en: "Large-scale student events in New York, Boston and California", zh: "在纽约、波士顿及加州组织大型留学生活动" } },
        { icon: "heart", mobileTitle: { en: "Student support", zh: "公益支持" }, mobileDesc: { en: "Initiatives and airport pickups", zh: "公益活动与免费接机" }, text: { en: "Hundreds of student initiatives supported, plus free airport pickups", zh: "支持上百场留学生公益活动，并开展免费接机服务" } },
        { icon: "award", mobileTitle: { en: "Charity concert", zh: "公益音乐会" }, mobileDesc: { en: "Nana Ouyang in Boston", zh: "欧阳娜娜波士顿专场" }, text: { en: "Supported Nana Ouyang’s 10th anniversary charity concert in Boston", zh: "支持欧阳娜娜波士顿十周年公益音乐会" } },
        { icon: "compass", mobileTitle: { en: "U.S.-China", zh: "中美交流" }, mobileDesc: { en: "NCUSCR and Committee of 100 events", zh: "美中关系全国委员会及百人会活动" }, text: { en: "Joined events by the National Committee on U.S.-China Relations and the Committee of 100", zh: "参与美中关系全国委员会年度活动及美国华人百人会三十周年庆典" } },
      ],
    },
  },
  cta: {
    title: { en: "A more connected journey starts here.", zh: "让每一份成长，都有爱与支持。" },
    body: {
      en: "Discover our community initiatives, approach to youth development, and events.",
      zh: "了解北美留学生基金会的公益项目、青年发展理念及社区活动。",
    },
    buttons: [{ url: "https://www.overseasstudentsfoundation.org/", label: { en: "Learn More About the Foundation", zh: "了解北美留学生基金会" } }],
  },
};
