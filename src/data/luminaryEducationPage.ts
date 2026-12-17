import type { BrandData } from "@/components/BrandPage";

/** 留明留学详情页文案（来源：旧网整理 PDF；英文为参考翻译，待校对） */
export const luminaryEducation: BrandData = {
  /** Hero、教育理念色块、专业资源用极浅蓝；核心业务、服务人群、CTA 白底；主色为留明 logo 蓝 */
  theme: { accent: "#29b6e5", heroBg: "#f3f9fd", soft: "#ffffff", soft2: "#ecece9", approachBg: "#f3f9fd", networkBg: "#f3f9fd", ctaBg: "#ffffff" },
  // 按设计稿：核心业务横排列表、教育理念圆角色块、服务人群阶梯卡片、专业资源数字在下
  servicesLayout: "rows",
  approachLayout: "panel",
  whoLayout: "stairs",
  eyebrow: { en: "U.S. Education & Admissions Planning", zh: "美国教育与升学规划" },
  hero: {
    title: { en: "Planning Every Possibility, With the Long View.", zh: "以长远目光，规划每一种可能。" },
    cta: { en: "Learn More", zh: "了解更多" },
    body: {
      en: "Founded in Boston in 2012, Luminary Education is OSSC Group's brand for U.S. education and admissions planning, offering personalized guidance from K-12 through undergraduate, master's and doctoral studies.",
      zh: "留明教育于 2012 年创立于美国波士顿，是 OSSC Group 旗下专注于美国教育与升学规划的专业品牌，提供覆盖中小学、本科、硕士及博士阶段的个性化升学指导服务。",
    },
    body2: {
      en: "Guided by a Life Coaching philosophy of long-term growth, we care about more than admissions results: exploring interests, building academic strength and preparing for future careers. With systematic planning, U.S.-based education resources and professional mentors, we help students find the direction that fits them and build lasting competitiveness.",
      zh: "秉持 Life Coaching 长期成长理念，留明教育不仅关注学生的升学结果，更重视兴趣探索、学术能力培养与未来职业发展。通过系统性的升学规划、美国本土教育资源及专业导师指导，帮助学生找到适合自己的成长方向，建立面向未来的长期竞争力。",
    },
  },
  services: {
    label: { en: "Our Services", zh: "核心业务" },
    title: { en: "From Admissions Planning to Future Growth.", zh: "从升学规划，到未来发展。" },
    body: {
      en: "For every stage of learning and growth, we offer education services that connect academic planning, application guidance and overall skill-building.",
      zh: "围绕不同学习阶段与成长需求，提供贯穿学业规划、申请指导和综合能力培养的教育服务。",
    },
    items: [
      {
        title: { en: "K-12 & Undergraduate Admissions", zh: "中小学及本科升学申请" },
        desc: {
          en: "Personalized planning for U.S. K-12 and undergraduate applications: school selection, course planning, standardized tests, activities and competitions, essays, campus visits and interview coaching.",
          zh: "提供美国中小学及本科申请的个性化规划，包括院校选择、学业与选课规划、标化考试准备、课外活动与竞赛规划、申请文书、访校及面试指导，帮助学生建立清晰的升学路径。",
        },
      },
      {
        title: { en: "Transfer & Graduate Admissions", zh: "本科转学与硕博申请" },
        desc: {
          en: "For college transfers, community college to UC (CC to UC), master's and doctoral applications: positioning, program analysis, course and GPA planning, research and internships, essays and interview coaching.",
          zh: "针对本科转学、社区大学转入加州大学（CC 转 UC）、硕士及博士申请，提供专业定位、院校项目分析、课程与 GPA 规划、科研实习背景提升、申请文书及面试辅导。",
        },
      },
      {
        title: { en: "Summer Programs & Academic Enrichment", zh: "夏校与学术背景提升" },
        desc: {
          en: "We match students to summer programs in business, STEM, humanities, computer science, math and more, and plan competitions, research and activities that broaden academic horizons.",
          zh: "根据学生的兴趣、学术能力及申请方向，匹配商科、STEM、人文、计算机、数学等领域的夏校项目，并提供竞赛、科研及课外实践规划。",
        },
      },
      {
        title: { en: "Career Exploration & Independent Research", zh: "生涯探索与独立科研" },
        desc: {
          en: "Through industry mentors, major exploration, independent research and hands-on projects, students learn about different academic and career fields and build research skills and practical ability.",
          zh: "通过行业导师指导、专业探索、独立科研及实践项目，帮助学生深入了解不同学术与职业领域，培养研究能力、专业认知与实际应用能力。",
        },
      },
    ],
  },
  approach: {
    label: { en: "Our Approach", zh: "教育理念" },
    title: { en: "Beyond Admission, Toward Growth.", zh: "不止于录取，更着眼于成长。" },
    body: {
      en: "We believe the most valuable education is not only getting into a dream school, but helping students know themselves, explore what they love and prepare for the future.",
      zh: "真正有价值的教育不仅是进入理想院校，更是帮助学生认识自我、探索热爱，并为未来做好准备。",
    },
    items: [
      {
        title: { en: "Personalized Long-Term Planning", zh: "个性化长期规划" },
        desc: {
          en: "We build academic and admissions paths around each student's interests, abilities and stage of growth.",
          zh: "从学生的兴趣、能力与成长阶段出发，制定适合个人发展的学业与升学路径。",
        },
      },
      {
        title: { en: "A U.S.-Based Professional Team", zh: "美国本土专业团队" },
        desc: {
          en: "Advisors and mentors with experience in U.S. college admissions, guidance and academic research provide planning grounded in the American education system.",
          zh: "汇集拥有美国大学招生、升学指导及学术研究经验的专业顾问与导师，提供贴近美国教育体系的规划支持。",
        },
      },
      {
        title: { en: "Admissions Meets Career Development", zh: "升学与职业发展相结合" },
        desc: {
          en: "Major choice, research, hands-on experience and long-term career direction are connected, helping students build competitiveness that adapts to change.",
          zh: "将专业选择、学术科研、实践经历与长期职业方向相结合，帮助学生建立适应未来变化的综合竞争力。",
        },
      },
    ],
  },
  // 各阶段小标签 tag 与相关服务 chips 按设计稿补充，中文为参考翻译（待校对）
  who: {
    label: { en: "Who We Serve", zh: "服务人群" },
    title: { en: "With You at Every Stage of Learning.", zh: "陪伴不同阶段的求学与成长。" },
    body: {
      en: "From early planning in K-12 to undergraduate and graduate applications, we tailor guidance to each student's age, academic background and goals.",
      zh: "从中小学的早期规划，到本科及研究生阶段的深造申请，根据不同年龄、学术背景与发展目标，提供个性化的升学与成长指导。",
    },
    items: [
      {
        tag: { en: "K-12", zh: "中小学" },
        chips: [{ en: "Admissions", zh: "升学申请" }, { en: "Summer & Enrichment", zh: "夏校与背景提升" }],
        title: { en: "K-12 Students & Families", zh: "中小学生及家庭" },
        desc: {
          en: "For students and families planning to enter U.S. K-12 schools: school applications, academic planning, standardized test prep, activities and long-term guidance.",
          zh: "面向计划进入美国中小学的学生及家庭，提供学校申请、学业规划、标化考试准备、课外活动安排及长期升学指导。",
        },
      },
      {
        tag: { en: "High School", zh: "高中" },
        chips: [{ en: "Admissions", zh: "升学申请" }, { en: "Summer & Enrichment", zh: "夏校与背景提升" }, { en: "Career & Research", zh: "生涯与科研" }],
        title: { en: "High School Students & Undergraduate Applicants", zh: "高中生及本科申请者" },
        desc: {
          en: "For students applying to U.S. colleges: major exploration, school selection, summer programs and research planning, enrichment and application guidance.",
          zh: "面向准备申请美国大学的学生，提供专业探索、院校选择、夏校与科研规划、背景提升及本科申请指导。",
        },
      },
      {
        tag: { en: "Undergraduate", zh: "本科" },
        chips: [{ en: "Transfer & Grad", zh: "转学与硕博" }, { en: "Summer & Enrichment", zh: "夏校与背景提升" }, { en: "Career & Research", zh: "生涯与科研" }],
        title: { en: "Current Undergraduates & Transfer Students", zh: "本科在读及转学学生" },
        desc: {
          en: "For students who want to refine their academic path, transfer, or plan further study: course planning, major changes, CC to UC, research and internships, and early graduate-application prep.",
          zh: "面向希望优化学业路径、申请本科转学或规划未来深造方向的学生，提供课程规划、专业调整、CC 转 UC、科研实习及研究生申请前期准备。",
        },
      },
      {
        tag: { en: "Master's & PhD", zh: "硕博" },
        chips: [{ en: "Transfer & Grad", zh: "转学与硕博" }, { en: "Career & Research", zh: "生涯与科研" }],
        title: { en: "Master's & Doctoral Applicants", zh: "硕士及博士申请者" },
        desc: {
          en: "For graduates and current students pursuing further study: positioning, program analysis, academic enrichment, research planning and graduate application support.",
          zh: "面向计划继续深造的本科毕业生及在读学生，提供专业定位、院校项目分析、学术背景提升、科研规划及研究生申请支持。",
        },
      },
    ],
  },
  network: {
    label: { en: "Professional Network", zh: "专业资源" },
    title: { en: "Rooted in the U.S., Connected to Quality Education Resources.", zh: "立足美国本土，连接优质教育资源。" },
    body: {
      en: "As a long-time member of the National Association for College Admission Counseling (NACAC), Luminary Education stays engaged with the college admissions community and keeps up with admissions policies, trends and developments in education.",
      zh: "作为美国大学招生咨询协会（NACAC）的长期会员，留明教育持续参与美国大学招生领域的专业交流，了解院校招生政策、录取趋势及教育发展动态。",
    },
    body2: {
      en: "Backed by U.S. schools, academic mentors and industry networks, along with research support from our Career Development Institute, we connect admissions planning with major, industry and career research to offer more forward-looking guidance.",
      zh: "依托美国本土院校、学术导师及行业资源网络，以及旗下生涯发展研究院的研究支持，留明教育将升学规划与专业、行业及职业发展研究相结合，为学生提供更具前瞻性的成长指导。",
    },
    statsLayout: "below",
    stats: [
      { value: "2012", label: { en: "Founded in Boston", zh: "创立于美国波士顿" } },
      { value: "K–PhD", label: { en: "From K-12 to doctoral studies", zh: "覆盖中小学至博士阶段" } },
      { value: "NACAC", label: { en: "Long-time member", zh: "长期会员" } },
    ],
  },
  cta: {
    title: { en: "Explore Your Path to Growth.", zh: "探索属于你的成长路径。" },
    body: {
      en: "Learn about Luminary Education's personalized admissions planning and academic development services.",
      zh: "了解留明教育的个性化升学规划与学术发展服务。",
    },
    buttons: [{ url: "", label: { en: "Explore Luminary Education", zh: "了解留明留学" } }],
  },
};
