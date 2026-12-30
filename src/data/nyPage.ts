type Text = { zh: string; en: string };
type Icon = "home" | "box" | "health" | "cap" | "briefcase" | "chat" | "compass" | "shield" | "globe";
type Head = { label: Text; title: Text };

export type CityEditorial = {
  eyebrow: Text;
  heroImage: string;
  hero: { title: Text; body: Text; cta: Text };
  intro: Text[];
  services: Head & { items: { title: Text; icon: Icon; brief: Text; desc: Text }[] };
  approach: Head & { body: Text; items: { title: Text; image: string; tag: Text; short: Text; desc: Text }[] };
  audience: Head & { items: { title: Text; desc: Text; icon: Icon; mobileTitle: Text; mobileDesc: Text }[] };
  network: Head & { image: string; imagePosition: string; body: Text[]; brands: { name: string; slug: string }[] };
  cta: { title: Text; body: Text; button: Text; contact: Text };
  /** since、highlight 是个别城市独有的板块（目前只有波士顿），不填就不显示 */
  since?: { year: string; caption: Text };
  highlight?: { label: Text; title: Text; body: Text; tags: (Text & { short?: Text })[]; image: string };
};

/** 纽约页文案（来源：NYStudents_Website_Copy_CN_EN (1).docx），版式见 src/components/CityEditorialPage.tsx */
export const nyPage: CityEditorial = {
  "eyebrow": {
    "zh": "品牌介绍",
    "en": "About Us"
  },
  "heroImage": "/images/ny-hero-campus-walk.webp",
  "hero": {
    "title": {
      "zh": "在纽约，\n活出自己的精彩。",
      "en": "Make New York Your Own."
    },
    "body": {
      "zh": "为国际学生提供城市生活资讯、实用服务及社交资源。",
      "en": "Practical services, city guides, and a community beyond campus."
    },
    "cta": {
      "zh": "核心服务",
      "en": "Our Services"
    }
  },
  "intro": [
    {
      "zh": "纽约留学生网是 OSSC Group 的本地学生服务平台。自2014年拓展至纽约以来，我们为大纽约地区的国际学生提供城市资讯、实用服务及社交资源。",
      "en": "New York Students is OSSC Group’s local platform for international students in Greater New York. Since 2014, we have connected students with practical services, city guides, and a community beyond campus."
    },
    {
      "zh": "从曼哈顿到布鲁克林和皇后区，我们帮助学生找到住所、安顿生活，并通过文化活动、留学生社群及职业发展资源拓展视野与人脉。",
      "en": "From Manhattan to Brooklyn and Queens, we help students find a place to live and settle in, then meet new people through cultural events, student communities, and career resources."
    }
  ],
  "services": {
    "label": {
      "zh": "核心服务",
      "en": "Our Services"
    },
    "title": {
      "zh": "把纽约生活过得更尽兴。",
      "en": "More ways to experience the city."
    },
    "items": [
      {
        "title": {
          "zh": "纽约探索与城市社交",
          "en": "City Life and Social Events"
        },
        "icon": "chat",
        "brief": {
          "zh": "发现纽约最新资讯、餐厅、美术馆、周末去处和本地商家优惠。通过迎新活动、中秋游轮等社交活动，认识来自不同背景的新朋友。",
          "en": "Discover local news, dining, art, weekend destinations, and student discounts. Meet new people at welcome events, Mid-Autumn Festival cruises, and other community gatherings."
        },
        "desc": {
          "zh": "发现纽约最新资讯、餐厅、美术馆、周末去处和本地商家优惠。通过迎新活动、中秋游轮等社交活动，认识来自不同背景的新朋友。",
          "en": "Discover local news, dining, art, weekend destinations, and student discounts. Meet new people at welcome events, Mid-Autumn Festival cruises, and other community gatherings."
        }
      },
      {
        "title": {
          "zh": "住房与城市安家",
          "en": "Housing and Getting Settled"
        },
        "icon": "home",
        "brief": {
          "zh": "借助美窝房产 USWOO，了解纽约租房、买房、不同街区和室友匹配等服务，同时获取接机、送机与新生生活指南。",
          "en": "Explore rentals, home-buying resources, neighborhoods, and roommate matching through USWOO Realty, along with airport transportation and arrival guides."
        },
        "desc": {
          "zh": "借助美窝房产 USWOO，了解纽约租房、买房、不同街区和室友匹配等服务，同时获取接机、送机与新生生活指南。",
          "en": "Explore rentals, home-buying resources, neighborhoods, and roommate matching through USWOO Realty, along with airport transportation and arrival guides."
        }
      },
      {
        "title": {
          "zh": "职场探索与职业发展",
          "en": "Career Exploration"
        },
        "icon": "briefcase",
        "brief": {
          "zh": "通过留明·求职 Luminary Career，获取行业导师指导、职业规划、简历与面试辅导，以及实习和全职求职支持。",
          "en": "Connect with Luminary Career for industry mentorship, career planning, résumé and interview coaching, and internship and full-time job search support."
        },
        "desc": {
          "zh": "通过留明·求职 Luminary Career，获取行业导师指导、职业规划、简历与面试辅导，以及实习和全职求职支持。",
          "en": "Connect with Luminary Career for industry mentorship, career planning, résumé and interview coaching, and internship and full-time job search support."
        }
      },
      {
        "title": {
          "zh": "日常生活服务",
          "en": "Everyday Essentials"
        },
        "icon": "box",
        "brief": {
          "zh": "连接家具、行李快递、交通出行及法律咨询等资源，方便学生安排在纽约的日常生活。",
          "en": "Find resources for furniture, luggage shipping, transportation, and legal consultation as you navigate daily life in New York."
        },
        "desc": {
          "zh": "连接家具、行李快递、交通出行及法律咨询等资源，方便学生安排在纽约的日常生活。",
          "en": "Find resources for furniture, luggage shipping, transportation, and legal consultation as you navigate daily life in New York."
        }
      },
      {
        "title": {
          "zh": "升学与学业规划",
          "en": "Education and Academic Planning"
        },
        "icon": "cap",
        "brief": {
          "zh": "通过留明·留学 Luminary Education，了解院校申请、学术规划和背景提升等服务，为进一步深造做好准备。",
          "en": "Explore academic planning, admissions guidance, and enrichment opportunities through Luminary Education as you prepare for further study."
        },
        "desc": {
          "zh": "通过留明·留学 Luminary Education，了解院校申请、学术规划和背景提升等服务，为进一步深造做好准备。",
          "en": "Explore academic planning, admissions guidance, and enrichment opportunities through Luminary Education as you prepare for further study."
        }
      },
      {
        "title": {
          "zh": "健康与医疗资源",
          "en": "Health and Wellness Resources"
        },
        "icon": "health",
        "brief": {
          "zh": "通过途美保险 OSSCINS 及 The Smile Institute 等专业品牌，了解医疗保险与牙科服务资源。",
          "en": "Discover health insurance options through OSSCINS and dental care resources through The Smile Institute."
        },
        "desc": {
          "zh": "通过途美保险 OSSCINS 及 The Smile Institute 等专业品牌，了解医疗保险与牙科服务资源。",
          "en": "Discover health insurance options through OSSCINS and dental care resources through The Smile Institute."
        }
      }
    ]
  },
  "approach": {
    "label": {
      "zh": "服务理念",
      "en": "Our Approach"
    },
    "title": {
      "zh": "不只是适应纽约，更是融入纽约。",
      "en": "More than getting settled. Getting to know New York."
    },
    "body": {
      "zh": "纽约的魅力在于它提供了无数种生活可能。我们希望让留学生更容易走出校园，了解这座城市，并找到适合自己的节奏。",
      "en": "New York offers countless ways to build a life. We help international students step beyond campus, discover the city, and find a rhythm that feels right for them."
    },
    "items": [
      {
        "title": {
          "zh": "提供真正实用的城市资讯",
          "en": "Local Information That Matters"
        },
        "image": "/images/ny-local-expertise.webp",
        "tag": { "zh": "资讯", "en": "Information" },
        "short": { "zh": "从租房选区到出行、美食和周末去处，让城市生活更好上手。", "en": "From neighborhoods and transit to food and weekend plans, city life made easier." },
        "desc": {
          "zh": "从租房选区到出行、餐饮与周末活动，提供贴近纽约学生生活的资讯，让每一次探索都更有方向。",
          "en": "From choosing a neighborhood to getting around, finding good food, and planning a weekend, our guides make city life easier to navigate."
        }
      },
      {
        "title": {
          "zh": "让社交连接自然发生",
          "en": "Connections That Happen Naturally"
        },
        "image": "/images/ny-community.webp",
        "tag": { "zh": "社交", "en": "Connections" },
        "short": { "zh": "通过城市活动和学生社群，认识新朋友，交流不同的文化。", "en": "Meet new people and share cultures through our events and student communities." },
        "desc": {
          "zh": "通过城市活动与学生社群，创造认识新朋友、交流不同文化和拓展社交圈的机会。",
          "en": "Our events and communities bring students together to meet new people, share experiences, and discover different cultures."
        }
      },
      {
        "title": {
          "zh": "把城市机会转化为个人成长",
          "en": "Make the Most of New York’s Opportunities"
        },
        "image": "/images/ny-students-first.webp",
        "tag": { "zh": "机会", "en": "Opportunities" },
        "short": { "zh": "连接升学、求职和日常生活资源，抓住纽约的更多机会。", "en": "Education, career, and everyday resources to help you make the most of the city." },
        "desc": {
          "zh": "连接升学、职业发展及日常生活的专业资源，支持学生利用纽约丰富的学习与职业机会。",
          "en": "We connect students with education, career, and everyday resources so they can take advantage of what the city has to offer."
        }
      }
    ]
  },
  "audience": {
    "label": {
      "zh": "服务人群",
      "en": "Who We Support"
    },
    "title": {
      "zh": "在纽约求学，也在纽约成长。",
      "en": "Study here. Live here. Grow here."
    },
    "items": [
      {
        "title": {
          "zh": "初到纽约的国际学生",
          "en": "Students New to New York"
        },
        "icon": "home",
        "mobileTitle": { "zh": "初到纽约", "en": "New to New York" },
        "mobileDesc": { "zh": "找房、出行、开启校园生活。", "en": "Housing, transit, and campus life." },
        "desc": {
          "zh": "正在选择住所、熟悉交通、准备开启校园生活的新生及家庭。",
          "en": "Incoming international students and families preparing to find housing, get around, and begin campus life."
        }
      },
      {
        "title": {
          "zh": "希望探索纽约的在读学生",
          "en": "Students Exploring the City"
        },
        "icon": "compass",
        "mobileTitle": { "zh": "探索城市", "en": "City explorers" },
        "mobileDesc": { "zh": "街区、美食与本地活动。", "en": "Neighborhoods, dining, and events." },
        "desc": {
          "zh": "想了解不同街区、本地文化、餐饮活动及生活资源的学生。",
          "en": "Students looking for neighborhood guides, local culture, dining, events, and practical resources."
        }
      },
      {
        "title": {
          "zh": "准备进入职场的年轻人",
          "en": "Young Professionals in the Making"
        },
        "icon": "briefcase",
        "mobileTitle": { "zh": "准备入职场", "en": "Future professionals" },
        "mobileDesc": { "zh": "行业、实习与全职工作。", "en": "Internships and full-time careers." },
        "desc": {
          "zh": "希望积累实习经验、拓展行业认知或寻找全职工作的学生及毕业生。",
          "en": "Students and recent graduates exploring industries, internships, and full-time careers."
        }
      },
      {
        "title": {
          "zh": "热爱城市生活的留学生社群",
          "en": "A City-Minded Student Community"
        },
        "icon": "chat",
        "mobileTitle": { "zh": "城市社群", "en": "Student community" },
        "mobileDesc": { "zh": "认识新朋友，丰富课余。", "en": "New friends and life outside class." },
        "desc": {
          "zh": "希望认识新朋友、体验城市文化并丰富课余生活的国际学生。",
          "en": "International students looking to meet new people, enjoy local culture, and make the most of their time outside class."
        }
      }
    ]
  },
  "network": {
    "label": {
      "zh": "本地与品牌资源",
      "en": "Our Local and Professional Network"
    },
    "title": {
      "zh": "在纽约建立联系，把握更多机会。",
      "en": "Local connections. More possibilities."
    },
    "image": "/images/ny-network-meeting.webp",
    "imagePosition": "50% 72%",
    "body": [
      {
        "zh": "纽约留学生网连接 OSSC Group 旗下美窝房产、留明教育、留明求职、途美保险及 The Smile Institute 等专业品牌，为不同生活与发展需求提供资源入口。",
        "en": "Through OSSC Group, New York Students connects students with USWOO Realty, Luminary Education, Luminary Career, OSSCINS, and The Smile Institute for specialized support."
      },
      {
        "zh": "我们与本地学生社群、商家及教育领域机构建立联系，将纽约的城市生活资源与学业、职业发展支持结合起来。",
        "en": "Our connections with student communities, local businesses, and education organizations bring the city’s everyday opportunities closer to international students."
      }
    ],
    "brands": [
      {
        "name": "USWOO Realty",
        "slug": "uswoo"
      },
      {
        "name": "Luminary Education",
        "slug": "liuming"
      },
      {
        "name": "Luminary Career",
        "slug": "luminary-career"
      },
      {
        "name": "OSSCINS",
        "slug": "insurance"
      },
      {
        "name": "The Smile Institute",
        "slug": "tsi"
      }
    ]
  },
  "cta": {
    "title": {
      "zh": "纽约不只是一座求学的城市。",
      "en": "New York is yours to explore."
    },
    "body": {
      "zh": "发现城市生活指南、学生服务与社群活动，探索属于你的纽约。",
      "en": "Discover city guides, student services, and community events."
    },
    "button": {
      "zh": "探索纽约生活",
      "en": "Explore New York"
    },
    "contact": {
      "zh": "联系我们",
      "en": "Contact Us"
    }
  }
};
