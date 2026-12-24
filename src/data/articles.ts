import type { Locale } from "@/lib/i18n";

/*
 * News 文章正文，slug 对应 news.ts 里的条目。
 * 版式：导语 → 段落 → 一句重点引文 → 配图 → 段落。
 * 两篇活动回顾是草稿框架：没有真实素材，不编造经历和引语，标「待补充」处请换成真实内容。
 * 政策类内容（租房、OPT）按 2026 年 12 月的公开信息撰写，上线前请业务同事复核。
 */
type Text = Record<Locale, string>;

export type Article = {
  lead: Text;
  before: Text[];
  quote: Text;
  image: string;
  after: Text[];
  note?: Text;
  /** 文末导流的业务线 slug（services.ts） */
  service: string;
};

const t = (en: string, zh: string): Text => ({ en, zh });

export const articles: Record<string, Article> = {
  "first-year-guide": {
    service: "uswoo",
    image: "/images/story-washington-square.webp",
    lead: t(
      "Moving to New York is a lot at once. The trick is not to solve everything in week one, but to take it in order.",
      "搬到纽约，一下子要处理的事很多。诀窍不是第一周全部解决，而是按顺序来。",
    ),
    before: [
      t(
        "Before you fly, check that your passport, visa and I-20 are valid and keep them in your hand luggage. Arrange somewhere to stay, know how you'll get there from the airport, and bring your vaccination records, because your school may ask for them.",
        "出发前，确认护照、签证和 I-20 有效，随身携带，不要托运。先订好住处，想好从机场怎么过去；疫苗接种记录也带上，学校可能会要。",
      ),
      t(
        "In your first week, check in with the international student office and get a U.S. phone number, since most banks and apps will ask for one. With your passport, I-20 and proof of address you can open a bank account. Then learn your route to campus — you can ride the subway by tapping a contactless card or phone.",
        "第一周，先到国际学生办公室报到，办一张美国手机卡，开户和注册 App 基本都要用。带上护照、I-20 和住址证明就可以去银行开户。再熟悉一下去学校的路线，地铁可以直接刷非接触银行卡或手机。",
      ),
    ],
    quote: t("Take it one week at a time. You don't have to figure out New York in a day.", "一周一周来，不用一天就弄懂纽约。"),
    after: [
      t(
        "During the first month, read your health insurance plan closely: what it covers, which doctors are in network and when the waiver deadline falls. If you take an on-campus job, ask your international office how to apply for a Social Security number, and keep your lease, receipts and immigration documents together.",
        "第一个月，认真看一遍自己的医保：保什么、哪些医生在网络内、豁免（waiver）什么时候截止。如果拿到校内工作，向国际学生办公室询问如何申请 SSN；租约、收据和身份文件集中保管。",
      ),
      t(
        "One last thing. Government agencies don't ask for payment by gift card, wire transfer or cryptocurrency. If a caller says your status is in trouble and asks for money, hang up and contact your school.",
        "最后提醒一点：政府机构不会要求你用礼品卡、电汇或加密货币付款。如果来电说你身份有问题并要钱，直接挂断，联系学校核实。",
      ),
    ],
  },
  renting: {
    service: "uswoo",
    image: "/images/showcase-home.webp",
    lead: t(
      "A New York lease is a serious commitment, usually a year long, and most of the surprises are avoidable if you know where to look.",
      "纽约的租约一般一年起。知道该看哪里，大部分坑都能避开。",
    ),
    before: [
      t(
        "Start with the money. Under New York City's FARE Act, in effect since June 2025, you can't be charged a fee for a broker the landlord hired; if you hire your own, you pay them. In most New York rentals the security deposit is capped at one month's rent and the application fee at $20.",
        "先看钱。纽约市 FARE Act 自 2025 年 6 月生效，房东聘请的中介不能向租客收中介费；你自己请的中介，费用由你付。大多数租房，押金最多一个月房租，申请费最多 20 美元。",
      ),
      t(
        "Then think about approval. Many landlords look for annual income of around 40 times the monthly rent. If you have no U.S. income or credit history, ask early whether they accept a guarantor company or extra documents.",
        "再看能不能通过审核。很多房东要求年收入约为月租的 40 倍。如果没有美国收入和信用记录，要提早问是否接受担保公司或补充材料。",
      ),
    ],
    quote: t("Never wire money for an apartment you haven't seen.", "没看过的房子，绝不先汇钱。"),
    after: [
      t(
        "See the place in person or on a live video tour. Run the taps, check the heat and windows, test your phone signal and look for signs of pests or leaks. Be wary of prices far below the market, pressure to pay before viewing, and requests for gift cards, and confirm who actually owns or manages the unit.",
        "实地看房，或者实时视频看房。开水龙头、看暖气和窗户、试手机信号，留意虫害和漏水痕迹。价格远低于市场、不看房就催付款、要求礼品卡付款，都要警惕；核实房东或管理公司到底是谁。",
      ),
      t(
        "Finally, read the lease from start to finish: the dates, the rent, which utilities you pay, and the rules on subletting and leaving early.",
        "最后，把租约从头到尾读一遍：起止日期、租金、哪些水电网费自付，以及转租和提前退租的规定。",
      ),
    ],
    note: t("General information, not legal advice. Rules can differ by building type — check current city and state guidance.", "以上为一般信息，不构成法律意见。不同房屋类型规定可能不同，请以市、州最新规定为准。"),
  },
  dental: {
    service: "tsi",
    image: "/images/showcase-tsi.webp",
    lead: t(
      "Dental care in the U.S. is often billed separately from medical care. A little preparation saves money and surprises.",
      "在美国，看牙通常和看病分开计费。提前做点功课，能省钱也少踩坑。",
    ),
    before: [
      t(
        "Check your insurance first. Many student health plans don't include adult dental, so you may need a separate plan. Look at the annual maximum, any waiting period and which dentists are in network.",
        "先查保险。很多学生医保不含成人牙科，可能需要单独买牙科保险。注意看年度赔付上限、等待期和网络内牙医。",
      ),
      t(
        "When you book, say whether it's your first visit and whether you have pain or swelling. Bring your ID, insurance card, a list of medications and any recent X-rays.",
        "预约时说明是否首次就诊、有没有疼痛或肿胀。就诊时带上证件、保险卡、用药清单和近期牙片。",
      ),
    ],
    quote: t("Ask for a written estimate before any treatment begins.", "开始治疗前，先要一份书面费用预估。"),
    after: [
      t(
        "A first visit usually means an exam, X-rays and a cleaning. From there your dentist may suggest fillings, root canal treatment and crowns, or a look at your wisdom teeth.",
        "第一次就诊一般是检查、拍片和洗牙。之后牙医可能建议补牙、根管治疗和牙冠，或评估智齿。",
      ),
      t(
        "Some things shouldn't wait. Facial swelling, fever with tooth pain or a knocked-out tooth need prompt care, and if you have trouble breathing or swallowing, call 911.",
        "有些情况不能拖：面部肿胀、牙痛伴发烧、牙齿被撞掉，要尽快就医。如果呼吸或吞咽困难，请拨打 911。",
      ),
    ],
  },
  community: {
    service: "foundation",
    image: "/images/showcase-party.webp",
    lead: t(
      "Far from home, a few familiar faces change everything. This recap will share moments from our student community.",
      "离家很远，认识几个熟悉的人会很不一样。这篇回顾将记录学生社群的活动瞬间。",
    ),
    before: [
      t("[To be added: what the event was, when and where it happened, and how many people came.]", "【待补充：活动内容、时间、地点和参加人数】"),
      t("[To be added: the moments worth remembering, and quotes from students who agreed to be featured.]", "【待补充：值得记录的瞬间，以及经同学本人同意后引用的分享】"),
    ],
    quote: t("Go to the same kind of event more than once. Familiarity is how friendships start.", "同一类活动多去几次，熟了才容易交朋友。"),
    after: [
      t(
        "If you're new, join one school club and one city-wide group in your first month. Volunteering to help is often the easiest way to start a conversation.",
        "刚来的话，第一个月加入一个学校社团和一个跨校社群。主动当志愿者，往往是最容易开口的方式。",
      ),
    ],
  },
  shipping: {
    service: "express",
    image: "/images/showcase-moving.webp",
    lead: t(
      "Before summer, everything you own falls into three piles: take it, ship it or store it. Decide early, because movers and storage fill up at the end of term.",
      "暑假前，手里的东西分成三类：随身带走、寄走、寄存。尽早决定，学期末搬运和仓储都很紧张。",
    ),
    before: [
      t(
        "If you're coming back in the fall, storing bedding, kitchenware and books usually beats shipping them home and buying again. Ship the things you won't need here any more.",
        "秋季还回来的话，被褥、厨具和书寄存通常比寄回国再买划算。确定以后用不上的，再寄走。",
      ),
      t(
        "Some things don't belong in a box. Keep loose lithium batteries and power banks with you on the plane, leave out aerosols, flammables and most liquids, and check the rules before sending food, plants or medication.",
        "有些东西不能进箱子。锂电池和充电宝随身带上飞机；喷雾、易燃品和大部分液体不要装；食品、植物和药品寄前先查规定。",
      ),
    ],
    quote: t("Your passport, I-20 and diplomas travel with you, never in a shipment.", "护照、I-20 和学历证明永远随身带，不要寄。"),
    after: [
      t(
        "Pack in sturdy boxes, label each one with your name and phone number, and photograph what goes inside. Before you pay, ask about insurance, customs duties and delivery time.",
        "用结实的纸箱，每箱写上姓名和电话，给箱内物品拍照。付款前问清保价、关税和时效。",
      ),
    ],
  },
  "career-prep": {
    service: "luminary-career",
    image: "/images/career-hero.jpg",
    lead: t(
      "The year before graduation goes fast. It helps to put your job search and your work authorization on the same calendar.",
      "毕业前一年过得很快。让求职和工作身份按同一张时间表推进，会从容很多。",
    ),
    before: [
      t(
        "Begin with a one-page resume that leads with results rather than duties, and adjust it for each role. Some industries recruit almost a year ahead, so check your target companies' deadlines early in the fall.",
        "先准备一页简历，写成果而不只是职责，并按岗位调整。有些行业提前近一年招人，秋季开学就查清目标公司的截止日期。",
      ),
      t(
        "Experience counts in many forms: internships, on-campus jobs and real projects. Just ask your DSO about CPT before accepting any off-campus work.",
        "经历有很多种：实习、校内工作、实际项目都算。接受校外工作前，记得先向 DSO 确认 CPT。",
      ),
    ],
    quote: t("Talk to alumni about their work first, not about a job.", "联系校友时，先请教对方的工作，而不是直接要内推。"),
    after: [
      t(
        "Then plan your OPT. You can generally apply for post-completion OPT from 90 days before your program ends to 60 days after, and within 30 days of your DSO's recommendation. Processing takes time, so file early.",
        "然后规划 OPT。毕业后 OPT 一般可在项目结束前 90 天至结束后 60 天内递交，且须在 DSO 推荐后 30 天内。审理需要时间，尽早递交。",
      ),
    ],
    note: t("F-1 rules were under legal challenge in 2026 and may change. Confirm current deadlines with your DSO or USCIS before acting.", "2026 年 F-1 相关新规仍有诉讼，规定可能变化。行动前请向 DSO 或 USCIS 确认最新期限。"),
  },
  "campus-life": {
    service: "uswoo",
    image: "/images/showcase-campus.webp",
    lead: t(
      "Where you study shapes where you eat, live and commute. Here's a quick look around three New York campuses.",
      "在哪里上学，决定了你在哪儿吃、住和通勤。快速看看纽约三个校区周边。",
    ),
    before: [
      t(
        "Around NYU at Washington Square, Greenwich Village is lively and easy to walk, with plenty of food and higher rents. West 4 St and 8 St are handy subway stops.",
        "纽约大学所在的华盛顿广场一带属于格林威治村，热闹、步行方便、餐厅多，房租偏高。West 4 St 和 8 St 地铁站很方便。",
      ),
      t(
        "Columbia sits in Morningside Heights, a quieter, residential neighborhood reached by the 1 train at 116 St. Many students look further north for lower rents.",
        "哥伦比亚大学在晨边高地，更安静、居住氛围浓，乘 1 号线到 116 St。很多同学也会往北找便宜一些的房子。",
      ),
    ],
    quote: t("Try the commute at the hour you'd actually travel.", "按你实际出门的时间，走一遍通勤路线。"),
    after: [
      t(
        "Baruch is near Gramercy in central Manhattan, with the 6 train at 23 St close by, and many students commute in from Queens or Brooklyn. Wherever you choose, walk the route home at night before you sign.",
        "Baruch 学院在曼哈顿中心的 Gramercy 附近，6 号线 23 St 站很近，很多同学从皇后区或布鲁克林通勤。无论选哪里，签约前先在晚上走一遍回家的路。",
      ),
    ],
  },
  skincare: {
    service: "aura",
    image: "/images/showcase-aura.webp",
    lead: t(
      "A new climate, late nights and exam stress can all show up on your skin. Start with the basics before adding anything new.",
      "换了气候、熬夜、考试压力，都可能反映在皮肤上。先把基础做好，再考虑加别的。",
    ),
    before: [
      t(
        "A gentle cleanser, a moisturizer and daily sunscreen cover most of what you need. Introduce one new product at a time and patch-test it first, so you know what your skin is reacting to.",
        "温和洁面、保湿和每天防晒，基本就够了。一次只加一个新产品，先小范围试用，这样才知道皮肤在对什么起反应。",
      ),
      t(
        "New York winters are hard on skin. With the heating on, moisturize more often and keep showers warm rather than hot. Regular sleep and balanced meals won't fix everything, but they help.",
        "纽约的冬天对皮肤不太友好。开着暖气时加强保湿，洗澡水温热就好，别太烫。规律睡眠和均衡饮食不能解决所有问题，但有帮助。",
      ),
    ],
    quote: t("When in doubt, do less.", "拿不准的时候，就少做一点。"),
    after: [
      t(
        "Painful or persistent breakouts, rashes or sudden changes are worth a visit to a licensed dermatologist. Before any aesthetic treatment, ask who performs it, what the risks are and what recovery looks like.",
        "反复或疼痛的痘痘、皮疹、突然变化，建议看有执照的皮肤科医生。做医美项目前，问清操作人员资质、风险和恢复期。",
      ),
    ],
  },
  "event-recap": {
    service: "foundation",
    image: "/images/showcase-event.jpg",
    lead: t(
      "A new term means new faces. This recap will cover our welcome event for incoming students.",
      "新学期，新面孔。这篇回顾将记录迎新活动。",
    ),
    before: [
      t("[To be added: the date, venue, confirmed attendance and how the evening went.]", "【待补充：日期、场地、实际到场人数和活动流程】"),
      t("[To be added: real event photos and quotes used with permission.]", "【待补充：现场实拍照片、经授权的同学分享】"),
    ],
    quote: t("[To be added: one line from a student who was there.]", "【待补充：一位到场同学的一句话】"),
    after: [t("[To be added: the next event's date and how to sign up.]", "【待补充：下一场活动时间和报名方式】")],
  },
};
