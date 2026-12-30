import type { BrandData } from "@/components/BrandPage";

/** 留明留学详情页文案（来源：旧网整理 PDF；英文为参考翻译，待校对） */
export const luminaryEducation: BrandData = {
  /** 全页只用白色和暖米白两种底色交替：Hero 白、核心业务米白、教育理念白、专业资源米白、CTA 白；蓝色（留明 logo 蓝）只用在小字、图标和按钮 */
  theme: { accent: "#29b6e5", heroBg: "#ffffff", servicesBg: "#f8f6f2", soft: "#ffffff", soft2: "#ecece9", approachBg: "#ffffff", networkBg: "#f8f6f2", ctaBg: "#ffffff" },
  // 按设计稿：核心业务横排列表、教育理念圆角色块、服务人群阶梯卡片、专业资源数字在下
  motion: "web",
  servicesLayout: "icons",
  approachLayout: "panel",
  eyebrow: { en: "U.S. Admissions", zh: "美国升学" },
  hero: {
    cta: { en: "Learn More", zh: "了解更多" },
    body: {
      en: "Luminary Education provides personalized academic planning and admissions counseling for students pursuing education abroad. From school selection to career exploration, its advisors help students turn their interests into long-term opportunities.",
      zh: "留明教育为有志于海外求学的学生提供个性化的学业规划与升学咨询。从择校到生涯探索，顾问帮助学生把兴趣转化为长远的发展机会。",
    },
  },
  services: {
    mobileTiles: true,
    label: { en: "Our Services", zh: "核心业务" },
    title: { en: "From Admissions Planning to Future Growth.", zh: "从升学规划，到未来发展。" },
    body: {
      en: "For every stage of learning and growth, we offer education services that connect academic planning, application guidance and overall skill-building.",
      zh: "围绕不同学习阶段与成长需求，提供贯穿学业规划、申请指导和综合能力培养的教育服务。",
    },
    items: [
      {
        title: { en: "K-12 & Undergraduate Admissions", zh: "中小学及本科升学申请" },
        icon: "school",
        brief: { en: "Personalized planning for U.S. K-12 and undergraduate applications, from school selection and course planning to tests, activities, essays and interview coaching.", zh: "从择校、选课、标化考试到课外活动、文书与面试辅导，为中小学及本科申请提供个性化规划，帮助学生建立清晰的美国升学路径。" },
        points: { en: ["School selection", "Tests", "Essays", "Interviews"], zh: ["择校", "标化", "文书", "面试"] },
        desc: {
          en: "Personalized planning for U.S. K-12 and undergraduate applications: school selection, course planning, standardized tests, activities and competitions, essays, campus visits and interview coaching.",
          zh: "提供美国中小学及本科申请的个性化规划，包括院校选择、学业与选课规划、标化考试准备、课外活动与竞赛规划、申请文书、访校及面试指导，帮助学生建立清晰的升学路径。",
        },
      },
      {
        title: { en: "Transfer & Graduate Admissions", zh: "本科转学与硕博申请" },
        icon: "cap",
        brief: { en: "Support for college transfers, CC to UC, master’s and PhD applications, covering positioning, program analysis, GPA planning, research, essays and interviews.", zh: "面向本科转学、CC 转 UC、硕士及博士申请，提供专业定位、项目分析、课程与 GPA 规划、科研实习提升、文书及面试辅导。" },
        points: { en: ["Positioning", "GPA plan", "Research", "Essays"], zh: ["定位", "GPA 规划", "科研", "文书"] },
        desc: {
          en: "For college transfers, community college to UC (CC to UC), master's and doctoral applications: positioning, program analysis, course and GPA planning, research and internships, essays and interview coaching.",
          zh: "针对本科转学、社区大学转入加州大学（CC 转 UC）、硕士及博士申请，提供专业定位、院校项目分析、课程与 GPA 规划、科研实习背景提升、申请文书及面试辅导。",
        },
      },
      {
        title: { en: "Summer Programs & Academic Enrichment", zh: "夏校与学术背景提升" },
        icon: "book",
        brief: { en: "We match students with summer programs in business, STEM, humanities, computer science and math, and plan competitions and activities that broaden academic horizons.", zh: "根据兴趣、学术能力与申请方向，匹配商科、STEM、人文、计算机、数学等夏校项目，并规划竞赛与课外实践，拓展学术视野。" },
        points: { en: ["Business", "STEM", "Humanities", "Competitions"], zh: ["商科", "STEM", "人文", "竞赛"] },
        desc: {
          en: "We match students to summer programs in business, STEM, humanities, computer science, math and more, and plan competitions, research and activities that broaden academic horizons.",
          zh: "根据学生的兴趣、学术能力及申请方向，匹配商科、STEM、人文、计算机、数学等领域的夏校项目，并提供竞赛、科研及课外实践规划。",
        },
      },
      {
        title: { en: "Career Exploration & Independent Research", zh: "生涯探索与独立科研" },
        icon: "microscope",
        brief: { en: "With industry mentors, major exploration, independent research and hands-on projects, students discover academic and career paths and build practical research skills.", zh: "通过行业导师、专业探索、独立科研与实践项目，帮助学生深入了解学术与职业方向，培养研究能力和实际应用能力。" },
        points: { en: ["Mentors", "Major exploration", "Research"], zh: ["导师", "专业探索", "科研"] },
        desc: {
          en: "Through industry mentors, major exploration, independent research and hands-on projects, students learn about different academic and career fields and build research skills and practical ability.",
          zh: "通过行业导师指导、专业探索、独立科研及实践项目，帮助学生深入了解不同学术与职业领域，培养研究能力、专业认知与实际应用能力。",
        },
      },
    ],
  },
  approach: {
    mobileCentered: true,
    label: { en: "Our Approach", zh: "教育理念" },
    title: { en: "Beyond Admission, Toward Growth.", zh: "不止于录取，更着眼于成长。" },
    body: {
      en: "We believe the most valuable education is not only getting into a dream school, but helping students know themselves, explore what they love and prepare for the future.",
      zh: "真正有价值的教育不仅是进入理想院校，更是帮助学生认识自我、探索热爱，并为未来做好准备。",
    },
    items: [
      {
        title: { en: "Personalized Long-Term Planning", zh: "个性化长期规划" },
        icon: "compass",
        desc: {
          en: "We build academic and admissions paths around each student's interests, abilities and stage of growth.",
          zh: "从学生的兴趣、能力与成长阶段出发，制定适合个人发展的学业与升学路径。",
        },
      },
      {
        title: { en: "A U.S.-Based Professional Team", zh: "美国本土专业团队" },
        icon: "award",
        desc: {
          en: "Advisors and mentors with experience in U.S. college admissions, guidance and academic research provide planning grounded in the American education system.",
          zh: "汇集拥有美国大学招生、升学指导及学术研究经验的专业顾问与导师，提供贴近美国教育体系的规划支持。",
        },
      },
      {
        title: { en: "Admissions Meets Career Development", zh: "升学与职业发展相结合" },
        icon: "rocket",
        desc: {
          en: "Major choice, research, hands-on experience and long-term career direction are connected, helping students build competitiveness that adapts to change.",
          zh: "将专业选择、学术科研、实践经历与长期职业方向相结合，帮助学生建立适应未来变化的综合竞争力。",
        },
      },
    ],
  },
  // 各阶段小标签 tag 与相关服务 chips 按设计稿补充，中文为参考翻译（待校对）
  network: {
    label: { en: "Professional Network", zh: "专业资源" },
    title: { en: "Rooted in the U.S. since 2012.", zh: "2012 年起，扎根美国本土。" },
    body: {
      en: "U.S. schools, academic mentors and industry networks stand behind every plan.",
      zh: "每一份规划，都有美国本土院校、学术导师与行业资源作支撑。",
    },
    statsLayout: "photo",
    mobileBleed: true,
    facts: {
      years: "2012",
      yearsUnit: { en: "", zh: "年" },
      yearsLabel: { en: "Founded in Boston", zh: "创立于美国波士顿" },
      headline: { en: "Rooted in the U.S. since 2012.", zh: "2012 年起，扎根美国本土。" },
      image: "/images/luminary-campus-lawn.webp",
      lines: [
        { icon: "award", text: { en: "Long-time member of NACAC", zh: "美国大学招生咨询协会（NACAC）长期会员" } },
        { icon: "cap", text: { en: "Guidance from K-12 to PhD", zh: "覆盖中小学至博士阶段" } },
        { icon: "microscope", text: { en: "Research support from our Career Development Institute", zh: "生涯发展研究院提供研究支持" } },
      ],
    },
  },
  cta: {
    title: { en: "Explore Your Path to Growth.", zh: "探索属于你的成长路径。" },
    body: {
      en: "Explore Luminary Education’s admissions and academic planning services.",
      zh: "了解留明教育的升学与学业规划服务。",
    },
    buttons: [{ url: "https://phemiaedu.com/", label: { en: "Explore Luminary Education", zh: "了解留明留学" } }],
  },
};
