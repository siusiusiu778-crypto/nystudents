import type { BrandData } from "@/components/BrandPage";

/** 留明求职详情页文案（来源：旧网整理 PDF；英文为参考翻译，待校对） */
export const luminaryCareer: BrandData = {
  // 主色为留明 logo 蓝。Hero、服务人群、专业资源极浅蓝底；核心业务、服务理念、CTA 白底
  theme: { accent: "#29b6e5", soft: "#f3f9fd", soft2: "#ecece9", whoBg: "#f3f9fd", approachBg: "#ffffff", ctaBg: "#ffffff" },
  servicesLayout: "checklist",
  whoLayout: "timeline",
  whoFirst: true,
  motion: "web" as const,
  approachLayout: "numbered",
  eyebrow: { en: "U.S. Career Services", zh: "美国职业发展" },
  hero: {
    cta: { en: "Learn More", zh: "了解更多" },
    body: {
      en: "Luminary Career is OSSC Group’s career development brand, helping international students pursue U.S. internships and full-time roles through personalized coaching, industry mentorship, and employer connections.",
      zh: "留明求职是 OSSC Group 旗下的职业发展品牌，通过个性化辅导、行业导师指导与企业资源对接，帮助国际学生争取美国实习与全职工作机会。",
    },
  },
  services: {
    label: { en: "Our Services", zh: "核心业务" },
    title: { en: "From Finding Your Direction to Your First Step Into Work.", zh: "从职业定位，到迈出职场第一步。" },
    mobileTitle: { en: "From Direction to Your First Job.", zh: "从职业定位到第一份工作。" },
    titleCompact: true,
    /* 手机端合并成三张短卡片 */
    mobileCompact: [
      { title: { en: "Career Planning", zh: "职业规划" }, desc: { en: "Find the right industries and roles, and build your job search plan.", zh: "明确适合的行业与岗位，制定求职计划。" } },
      { title: { en: "Materials & Interviews", zh: "材料与面试" }, desc: { en: "Resumes, cover letters, 1-on-1 coaching and mock interviews.", zh: "简历、求职信、一对一辅导与模拟面试。" } },
      { title: { en: "Jobs & Referrals", zh: "岗位与内推" }, desc: { en: "Job screening, application guidance and mentor referrals.", zh: "职位筛选、申请指导与导师内推。" } },
    ],
    body: {
      en: "Whatever stage you are at, we offer one-stop support across job search planning, application materials, coaching and job opportunities.",
      zh: "围绕学生不同阶段的职业发展需求，提供涵盖求职规划、申请材料优化、专业辅导及岗位资源支持的一站式求职服务。",
    },
    items: [
      {
        title: { en: "Positioning & Career Planning", zh: "求职定位与职业规划" },
        points: {
          en: ["Industry and role assessment", "Personalized job search route", "Application strategy", "Background-building plan"],
          zh: ["行业与岗位方向评估", "个性化求职路线", "申请策略", "背景提升计划"],
        },
        desc: {
          en: "We assess suitable industries and roles based on your major, strengths and goals, then build a personalized job search route, application strategy and background-building plan.",
          zh: "根据专业背景、个人能力及职业目标，评估适合的行业与岗位方向，制定个性化求职路线、申请策略及背景提升计划，帮助学生明确职业定位与发展路径。",
        },
      },
      {
        title: { en: "Resume & Application Materials", zh: "简历与求职材料优化" },
        points: {
          en: ["Resume reviews in Chinese and English", "Resumes tailored to target companies", "Cover letters and LinkedIn", "Thank-you letters"],
          zh: ["中英文简历修改", "针对目标企业的定制化简历", "Cover Letter 与 LinkedIn", "Thank-you Letter"],
        },
        desc: {
          en: "Resume reviews in Chinese and English, resumes tailored to target companies, and guidance on cover letters, LinkedIn and thank-you letters, so your experience and strengths stand out.",
          zh: "提供中英文简历修改、针对目标企业的定制化简历优化，以及 Cover Letter、LinkedIn、Thank-you Letter 等材料指导，更有效地展示个人经历、专业技能与竞争优势。",
        },
      },
      {
        title: { en: "1-on-1 Coaching & Interview Prep", zh: "一对一求职辅导与面试准备" },
        points: {
          en: ["One-on-one coaching", "Role and industry analysis", "Mock interviews", "Salary negotiation and pre-employment training"],
          zh: ["一对一求职辅导", "岗位与行业分析", "Mock Interview 模拟面试", "薪酬谈判与职前培训"],
        },
        desc: {
          en: "With industry mentors, we offer one-on-one coaching, role and industry analysis, interview training, mock interviews, salary negotiation and pre-employment training.",
          zh: "结合行业导师的专业经验，提供一对一求职辅导、岗位与行业分析、面试技巧训练、Mock Interview、薪酬谈判及职前培训。",
        },
      },
      {
        title: { en: "Job Matching & Resources", zh: "岗位匹配与求职资源支持" },
        points: {
          en: ["Job screening and application lists", "Application guidance", "Mentor referral opportunities", "Career news, industry talks, employer events"],
          zh: ["职位筛选与岗位投递列表", "申请指导", "行业导师内推机会", "职业资讯、行业讲座与企业交流"],
        },
        desc: {
          en: "Job screening, application lists, application guidance and mentor referral opportunities, plus career news, industry talks and employer events to understand hiring trends.",
          zh: "提供职位筛选、岗位投递列表、申请指导及行业导师内推机会，并结合职业发展资讯、行业讲座及企业交流资源，帮助学生了解招聘趋势、拓展职业视野。",
        },
      },
    ],
  },
  approach: {
    mobileIconCards: true,
    label: { en: "Our Approach", zh: "服务理念" },
    title: { en: "Beyond the Job Search, Toward Career Growth.", zh: "不止于求职，更着眼于职业成长。" },
    body: {
      en: "We believe a career is about more than landing a job. It is about finding the right direction and building the skills and competitiveness that keep growing.",
      zh: "职业发展的关键不仅在于获得一份工作，更在于找到适合自己的方向，并建立能够持续发展的专业能力与职业竞争力。",
    },
    items: [
      {
        icon: "compass",
        mobileTitle: { en: "Personalized planning", zh: "个性化规划" },
        mobileDesc: { en: "A job search strategy built on your major and goals.", zh: "根据专业、兴趣和目标制定求职策略。" },
        title: { en: "Personalized Career Planning", zh: "个性化职业规划" },
        desc: {
          en: "We start from your major, interests, skills and goals to build a targeted strategy and help you explore the industries and paths that suit you.",
          zh: "从学生的专业背景、个人兴趣、技能水平和职业目标出发，制定有针对性的求职策略，帮助学生探索适合自己的行业与发展方向。",
        },
      },
      {
        icon: "user",
        mobileTitle: { en: "U.S. industry mentors", zh: "美国行业导师" },
        mobileDesc: { en: "Coaching and interview training for real hiring needs.", zh: "贴近招聘需求的辅导与面试训练。" },
        title: { en: "U.S.-Based Industry Mentors", zh: "美国本土行业导师支持" },
        desc: {
          en: "Mentors and employer resources from the U.S. job market provide coaching, interview training and skills support that match real hiring needs.",
          zh: "结合美国本土行业导师及企业资源，提供贴近实际招聘需求的求职辅导、面试训练和职业技能支持，帮助学生更好地了解美国职场。",
        },
      },
      {
        icon: "rocket",
        mobileTitle: { en: "Real opportunities", zh: "对接实际机会" },
        mobileDesc: { en: "Support from resumes to applications and referrals.", zh: "简历、面试到投递和内推的支持。" },
        title: { en: "Preparation Meets Real Opportunity", zh: "求职准备与实际机会相结合" },
        desc: {
          en: "Positioning, resumes and interview prep are paired with job screening, applications and referral support, turning preparation into action and building lasting career skills.",
          zh: "将职业定位、简历优化、面试准备与岗位筛选、投递及内推机会支持相结合，帮助学生将求职准备转化为实际行动，并积累长期职业发展所需的能力。",
        },
      },
    ],
  },
  who: {
    label: { en: "Who We Serve", zh: "服务人群" },
    title: { en: "With You, From Campus to Career.", zh: "陪伴从校园到职场的每一步。" },
    body: {
      en: "From career exploration and internship prep as an undergraduate, to graduate-level job searches and full-time applications after graduation, we tailor support to your academic background and goals.",
      zh: "从大学阶段的职业探索与实习准备，到研究生阶段的专业求职及毕业后的全职申请，我们根据不同的学术背景、专业方向和职业目标，提供个性化支持。",
    },
    items: [
      {
        tag: { en: "Explore", zh: "探索阶段" },
        title: { en: "Undergraduates Exploring Careers", zh: "职业探索阶段的本科生" },
        desc: {
          en: "Understand the U.S. job market early, with career positioning, resume prep, skill building and internship planning.",
          zh: "提前了解美国就业市场，提供职业定位、简历准备、技能提升及实习规划。",
        },
      },
      {
        tag: { en: "Apply", zh: "申请阶段" },
        title: { en: "Undergraduates Applying for Internships & Jobs", zh: "实习与全职申请阶段的本科生" },
        desc: {
          en: "Summer internships, campus recruiting and graduation jobs, with role planning, application materials and interview coaching.",
          zh: "面向暑期实习、校园招聘及毕业全职，提供岗位规划、材料优化与面试辅导。",
        },
      },
      {
        tag: { en: "Graduate school", zh: "研究生阶段" },
        title: { en: "Graduate Students", zh: "在读研究生" },
        desc: {
          en: "Turn graduate training into U.S. internships and full-time roles, with role matching, coaching and application support.",
          zh: "结合研究生专业背景寻找实习及全职，提供岗位匹配、求职辅导与申请支持。",
        },
      },
      {
        tag: { en: "After graduation", zh: "毕业后" },
        title: { en: "Recent Graduates & Early-Stage Job Seekers", zh: "应届毕业生及毕业初期求职者" },
        desc: {
          en: "Full-time U.S. job applications, including on OPT, with strategy, job screening and interview polish.",
          zh: "面向 OPT 等毕业后求职阶段，提供策略调整、岗位筛选与面试优化。",
        },
      },
    ],
  },
  network: {
    label: { en: "Professional Network", zh: "专业资源" },
    title: { en: "Connected Across U.S. Industries.", zh: "链接美国多元行业。" },
    body: {
      en: "Our network of employers and industry mentors spans tech, finance, consulting, marketing, and biotech, helping students navigate the U.S. job market and prepare for internships and full-time roles.",
      zh: "我们的企业与行业导师网络覆盖科技、金融、咨询、市场及生物领域，帮助学生了解美国就业市场，为实习与全职求职做好准备。",
    },
    industries: {
      label: { en: "Industries", zh: "服务行业" },
      items: [
        { en: "Tech", zh: "科技" },
        { en: "Finance", zh: "金融" },
        { en: "Consulting", zh: "咨询" },
        { en: "Marketing", zh: "市场" },
        { en: "Biotech", zh: "生物" },
      ],
    },
    namesLabel: { en: "Hiring partners include", zh: "合作招聘企业包括" },
    // 左图右 logo 墙。logo 文件待补充：放到 public/images/logos/ 后填 src，未填时显示企业名
    logoWall: {
      image: "/images/showcase-event.jpg",
      imageAlt: { en: "A student reviewing documents at a desk", zh: "学生在桌前查看资料" },
      logos: [
        { name: "Google" },
        { name: "Microsoft" },
        { name: "Amazon" },
        { name: "Meta" },
        { name: "JPMorgan" },
        { name: "Goldman Sachs" },
        { name: "Deloitte" },
        { name: "BCG" },
      ],
    },
  },
  cta: {
    title: { en: "Start Your Career Journey.", zh: "开启属于你的职业发展之路。" },
    body: {
      en: "Learn about Luminary Career's personalized career planning, professional coaching and U.S. career resources.",
      zh: "了解留明求职的个性化职业规划、专业求职辅导与美国本土职业资源支持。",
    },
    buttons: [{ url: "https://phemiaedu.com/", label: { en: "Explore Luminary Career", zh: "了解留明求职" } }],
  },
};
