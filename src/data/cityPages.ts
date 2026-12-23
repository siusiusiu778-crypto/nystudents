/**
 * 四个城市详情页的文案与图片（版式见 src/components/CityPage.tsx）。目前是模版：标题为通用文案，
 * 标「待补充 / To be added」的内容需要各城市提供后替换。
 */
type Text = { zh: string; en: string };
type Item = { title: Text; desc: Text };
type Head = { label: Text; title: Text; body: Text };

export type CityPageData = {
  image: string;
  eyebrow: Text;
  hero: { title: Text; body: Text; cta: Text };
  services: Head & { items: (Item & { image: string })[] };
  why: Head & { items: Item[] };
  who: Head & { image: string; items: Item[] };
  contact: { label: Text; title: Text; cta: Text; items: Item[] };
};

const todo = (zh: string, en: string): Text => ({
  zh: `（待补充）${zh}`,
  en: `(To be added) ${en}`,
});

type CityConfig = {
  city: Text;
  /** Hero 整屏大图（用横版、宽度 1600px 以上） */
  image: string;
  /** 四张服务卡片的图，依次对应：社群活动、租房安家、学业与求职、抵达与生活 */
  cards: [string, string, string, string];
  /** “适合谁”左侧的图 */
  whoImage: string;
};

function cityPage({ city, image, cards, whoImage }: CityConfig): CityPageData {
  return {
    image,
    eyebrow: { en: "City Community", zh: "城市社区" },
    hero: {
      title: { en: `Student life in ${city.en},\nbetter together.`, zh: `在${city.zh}，\n一起好好生活。` },
      cta: { en: "What We Offer", zh: "本地服务" },
      body: todo(`${city.zh}站点的简介：成立时间、服务对象与主要内容。`, `An introduction to our ${city.en} community: when it started, who it serves and what it does.`),
    },
    services: {
      label: { en: "What We Offer", zh: "本地服务" },
      title: { en: `Support for every part of life in ${city.en}.`, zh: `覆盖${city.zh}留学生活的方方面面。` },
      body: todo("本地服务的整体介绍。", "An overview of the local services."),
      items: [
        { title: { en: "Community Events", zh: "社群活动" }, image: cards[0], desc: todo("本地聚会、节日活动和社群的介绍。", "Local meetups, seasonal events and student groups.") },
        { title: { en: "Housing and Settling In", zh: "租房安家" }, image: cards[1], desc: todo("本地租房区域、看房和入住支持。", "Neighborhoods, apartment search and move-in support.") },
        { title: { en: "Study and Career", zh: "学业与求职" }, image: cards[2], desc: todo("本地院校、讲座、实习和求职活动。", "Local schools, talks, internships and career events.") },
        { title: { en: "Arrival and Daily Life", zh: "抵达与生活" }, image: cards[3], desc: todo("接机、行李、保险等日常服务。", "Airport pickup, luggage, insurance and daily needs.") },
      ],
    },
    why: {
      label: { en: "Why Join", zh: "为什么加入" },
      title: { en: "A local circle you can count on.", zh: "身边有一个靠得住的圈子。" },
      body: todo("一两句话说明本地社群的特点。", "A sentence or two about what makes this community different."),
      items: [
        { title: { en: "Belonging", zh: "归属" }, desc: todo("新同学如何融入。", "How newcomers find their place.") },
        { title: { en: "Local Know-how", zh: "本地经验" }, desc: todo("学长学姐与本地信息。", "Advice from people who know the city.") },
        { title: { en: "Opportunities", zh: "机会" }, desc: todo("活动、实习与志愿机会。", "Events, internships and volunteering.") },
      ],
    },
    who: {
      image: whoImage,
      label: { en: "Who It’s For", zh: "适合谁" },
      title: { en: "Wherever you are in your journey.", zh: "无论你处在哪个阶段。" },
      body: todo("本地站点主要服务的人群。", "The people this community mainly serves."),
      items: [
        { title: { en: "Incoming Students", zh: "准留学生" }, desc: todo("行前准备与落地适应。", "Preparing to move and settling in.") },
        { title: { en: "Current Students", zh: "在读学生" }, desc: todo("学习、生活与社交。", "Study, daily life and friendships.") },
        { title: { en: "Recent Graduates", zh: "毕业生" }, desc: todo("求职、身份与城市生活。", "Job search and life after graduation.") },
        { title: { en: "Parents", zh: "学生家长" }, desc: todo("了解孩子在当地的生活与支持。", "Understanding the support available to your student.") },
      ],
    },
    contact: {
      label: { en: "Get in Touch", zh: "联系本地团队" },
      title: { en: `Join us in ${city.en}.`, zh: `加入${city.zh}社群。` },
      cta: { en: "Contact Us", zh: "联系我们" },
      items: [
        { title: { en: "Office", zh: "办公地点" }, desc: todo("地址与开放时间。", "Address and opening hours.") },
        { title: { en: "Community Chat", zh: "社群与微信" }, desc: todo("微信号、群二维码或公众号。", "WeChat ID, group QR code or official account.") },
        { title: { en: "Partners", zh: "本地合作" }, desc: todo("合作院校、社团与商家。", "Partner schools, student groups and businesses.") },
      ],
    },
  };
}

const configs: Record<string, CityConfig> = {
  ny: {
    city: { zh: "纽约", en: "New York" },
    image: "/images/story-washington-square.webp",
    cards: ["/images/biz-community.webp", "/images/celehome-students.webp", "/images/biz-education.webp", "/images/foundation-pickup.webp"],
    whoImage: "/images/showcase-campus.webp",
  },
  boston: {
    city: { zh: "波士顿", en: "Boston" },
    image: "/images/net2-boston.webp",
    cards: ["/images/foundation-forum.webp", "/images/uswoo-neighborhood.webp", "/images/luminary-campus-lawn.webp", "/images/uswoo-movein.webp"],
    whoImage: "/images/foundation-hero.webp",
  },
  california: {
    city: { zh: "加州", en: "California" },
    image: "/images/net2-la.webp",
    cards: ["/images/foundation-exchange.webp", "/images/showcase-home.webp", "/images/foundation-forum.webp", "/images/showcase-moving.webp"],
    whoImage: "/images/showcase-party.webp",
  },
  uk: {
    city: { zh: "英国", en: "the UK" },
    image: "/images/net2-uk.webp",
    cards: ["/images/biz-community.webp", "/images/biz-realestate.webp", "/images/biz-education.webp", "/images/express-packing-table.webp"],
    whoImage: "/images/showcase-event.jpg",
  },
};

export function getCityPage(slug: string) {
  const c = configs[slug];
  return c && cityPage(c);
}
