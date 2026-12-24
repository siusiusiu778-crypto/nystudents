import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;

export type Post = {
  slug: string;
  img: string;
  title: Text;
  excerpt: Text;
  tags: Text[];
  author: Text;
  date: Text;
  read: Text;
};

/*
 * News & Stories 文章列表。目前均为占位内容（待补充真实文章），
 * 第一条是头图大卡片，其余在 "Featured posts" 里显示。
 * 新增文章：复制一个条目，换图和文字即可。
 */
const author: Text = { zh: "OSSC 团队", en: "OSSC Team" };

export const posts: Post[] = [
  {
    slug: "first-year-guide",
    img: "/images/news-first-year.webp",
    title: {
      zh: "纽约留学第一年：从落地到安顿，我们帮你理清每一步",
      en: "Your first year in New York: from landing to feeling at home",
    },
    excerpt: {
      zh: "住房、保险、看病、寄东西……新生最常遇到的问题一次讲清楚。",
      en: "Housing, insurance, healthcare, shipping — the questions new students ask most.",
    },
    tags: [
      { zh: "留学指南", en: "Guide" },
      { zh: "新生", en: "New students" },
      { zh: "纽约", en: "New York" },
    ],
    author,
    date: { zh: "2026年11月", en: "Nov 2026" },
    read: { zh: "5 分钟阅读", en: "5 min read" },
  },
  {
    slug: "renting",
    img: "/images/news-renting.webp",
    title: {
      zh: "在纽约租房，签约前一定要看的 6 件事",
      en: "Renting in New York: 6 things to check before you sign",
    },
    excerpt: {
      zh: "从中介费到担保人，避开常见的租房坑。",
      en: "From broker fees to guarantors, avoid the common pitfalls.",
    },
    tags: [{ zh: "生活", en: "Lifestyle" }],
    author,
    date: { zh: "2026年11月", en: "Nov 2026" },
    read: { zh: "4 分钟阅读", en: "4 min read" },
  },
  {
    slug: "dental",
    img: "/images/news-dental.webp",
    title: {
      zh: "留学生看牙指南：保险、预约和常见项目",
      en: "A student's guide to dental care in the U.S.",
    },
    excerpt: {
      zh: "第一次在美国看牙，需要提前知道什么。",
      en: "What to know before your first dental visit in the U.S.",
    },
    tags: [{ zh: "健康", en: "Health" }],
    author,
    date: { zh: "2026年10月", en: "Oct 2026" },
    read: { zh: "3 分钟阅读", en: "3 min read" },
  },
  {
    slug: "community",
    img: "/images/news-community.webp",
    title: {
      zh: "留学生社群活动回顾：在异乡找到自己的圈子",
      en: "Community recap: finding your people far from home",
    },
    excerpt: {
      zh: "来自同学们的真实故事与活动瞬间。",
      en: "Real stories and moments from our student community.",
    },
    tags: [{ zh: "故事", en: "Stories" }],
    author,
    date: { zh: "2026年10月", en: "Oct 2026" },
    read: { zh: "3 分钟阅读", en: "3 min read" },
  },
  {
    slug: "shipping",
    img: "/images/news-shipping.webp",
    title: {
      zh: "寄行李回国还是留在纽约？暑假前的打包与寄送清单",
      en: "Ship it home or store it here? A pre-summer packing checklist",
    },
    excerpt: {
      zh: "行李怎么寄最省钱、哪些东西不能寄，一篇讲清楚。",
      en: "The cheapest ways to ship, and what you can't send.",
    },
    tags: [{ zh: "生活", en: "Lifestyle" },
      { zh: "寄送", en: "Shipping" }],
    author,
    date: { zh: "2026年9月", en: "Sep 2026" },
    read: { zh: "4 分钟阅读", en: "4 min read" },
  },
  {
    slug: "career-prep",
    img: "/images/news-career.webp",
    title: {
      zh: "毕业前一年，留学生求职该做的 5 件事",
      en: "5 things to do a year before graduation to prepare for your job search",
    },
    excerpt: {
      zh: "简历、实习、OPT 时间线，我们的职业顾问怎么建议。",
      en: "Resume, internships, and the OPT timeline — advice from our career coaches.",
    },
    tags: [{ zh: "求职", en: "Career" },
      { zh: "OPT", en: "OPT" }],
    author,
    date: { zh: "2026年9月", en: "Sep 2026" },
    read: { zh: "6 分钟阅读", en: "6 min read" },
  },
  {
    slug: "campus-life",
    img: "/images/news-campus.webp",
    title: {
      zh: "开学季：纽约各大校区周边吃住行速览",
      en: "Back to school: a quick guide to life around NYC campuses",
    },
    excerpt: {
      zh: "从宿舍到地铁，一张图看懂各校区周边。",
      en: "From dorms to subway lines, a quick look around each campus.",
    },
    tags: [{ zh: "留学指南", en: "Guide" },
      { zh: "新生", en: "New students" }],
    author,
    date: { zh: "2026年8月", en: "Aug 2026" },
    read: { zh: "5 分钟阅读", en: "5 min read" },
  },
  {
    slug: "skincare",
    img: "/images/news-skincare.webp",
    title: {
      zh: "换季皮肤状态不稳定？医美顾问的护肤小建议",
      en: "Seasonal skin acting up? Simple tips from an aesthetics advisor",
    },
    excerpt: {
      zh: "学业压力大、作息乱，皮肤也会受影响。",
      en: "Stress and irregular sleep show up on your skin too.",
    },
    tags: [{ zh: "健康", en: "Health" }],
    author,
    date: { zh: "2026年8月", en: "Aug 2026" },
    read: { zh: "3 分钟阅读", en: "3 min read" },
  },
  {
    slug: "event-recap",
    img: "/images/news-event.webp",
    title: {
      zh: "迎新活动回顾：200 位新同学在纽约见面了",
      en: "Welcome event recap: 200 new students meet in New York",
    },
    excerpt: {
      zh: "现场照片、同学分享和下一场活动预告。",
      en: "Photos, student voices, and a preview of what's next.",
    },
    tags: [{ zh: "故事", en: "Stories" },
      { zh: "活动", en: "Events" }],
    author,
    date: { zh: "2026年8月", en: "Aug 2026" },
    read: { zh: "3 分钟阅读", en: "3 min read" },
  },
];

export const newsLabels = {
  home: { zh: "首页", en: "Home" } as Text,
  headline: { zh: "头条", en: "Top story" } as Text,
  readMore: { zh: "阅读全文", en: "Read more" } as Text,
  help: { zh: "需要帮忙？", en: "Need a hand?" } as Text,
  learnMore: { zh: "了解服务", en: "See the service" } as Text,
  contact: { zh: "联系我们", en: "Contact us" } as Text,
  more: { zh: "更多文章", en: "More posts" } as Text,
  featured: { zh: "精选文章", en: "Featured posts" } as Text,
  viewAll: { zh: "查看全部", en: "View all posts" } as Text,
  note: {
    zh: "以上为示例内容，真实文章待补充。",
    en: "Sample content shown — real articles coming soon.",
  } as Text,
};
