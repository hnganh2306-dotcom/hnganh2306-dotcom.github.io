/* =========================================================
   NỘI DUNG PORTFOLIO — chỉ cần sửa file này.
   Mỗi đoạn chữ có dạng { vi: "...", en: "..." }.
   Ảnh đặt trong assets/img/work/ rồi khai báo đường dẫn ở đây.
   ========================================================= */

const SITE = {
  profile: {
    name: "Your Name",
    nameShort: "Your Name",
    role: { vi: "Senior Digital Content Strategist", en: "Senior Digital Content Strategist" },
    location: { vi: "Hồ Chí Minh, Việt Nam", en: "Ho Chi Minh City, Vietnam" },
    availability: { vi: "Nhận dự án từ Q4/2026", en: "Available from Q4 2026" },
    email: "hello@yourname.com",
    phone: "+84 900 000 000",
    photo: "assets/img/portrait.svg",
    cv: "assets/cv.pdf",
    socials: [
      { label: "LinkedIn", url: "https://www.linkedin.com/" },
      { label: "Behance", url: "https://www.behance.net/" },
      { label: "TikTok", url: "https://www.tiktok.com/" },
      { label: "Instagram", url: "https://www.instagram.com/" },
    ],
  },

  hero: {
    // Chữ cực lớn ở đầu trang
    wordmark: "Portfolio",
    // Dùng <em> để in nghiêng + tô màu nhấn
    headline: {
      vi: "Nội dung khiến người ta <em>dừng lướt</em> — và khiến con số <em>đi lên</em>.",
      en: "Content that stops the <em>scroll</em> — and moves the <em>numbers</em>.",
    },
    intro: {
      vi: "7 năm xây dựng chiến lược nội dung, dẫn dắt đội sáng tạo và triển khai chiến dịch đa kênh cho các thương hiệu FMCG, tài chính, lifestyle. Tôi kết nối insight văn hoá với mục tiêu kinh doanh.",
      en: "7 years shaping content strategy, leading creative teams and shipping multi-channel campaigns for FMCG, fintech and lifestyle brands. I connect cultural insight with business outcomes.",
    },
  },

  about: {
    bio: {
      vi: "Tôi là người làm nội dung với tư duy chiến lược: bắt đầu từ insight khán giả, kết thúc bằng con số kinh doanh. Hơn 7 năm qua, tôi dẫn dắt đội ngũ sáng tạo, xây dựng brand voice và vận hành hệ thống nội dung đa kênh cho các thương hiệu FMCG, tài chính và lifestyle.",
      en: "I'm a content lead with a strategist's mindset: I start from audience insight and finish with business results. For 7+ years I've led creative teams, shaped brand voices and run multi-channel content systems for FMCG, fintech and lifestyle brands.",
    },
    bio2: {
      vi: "Thế mạnh của tôi là biến một ý tưởng thành cả hệ sinh thái nội dung — từ big idea, kịch bản video ngắn đến lịch đăng, đo lường và tối ưu.",
      en: "My strength is turning one idea into a whole content ecosystem, from the big idea and short-form scripts to calendars, measurement and optimisation.",
    },
  },

  // Khối "More detail" — 4 cột đánh số
  details: {
    education: [
      { title: { vi: "Cử nhân Quan hệ Công chúng", en: "B.A. in Public Relations" }, meta: "University Name · 2015 — 2019" },
      { title: { vi: "Chứng chỉ Digital Marketing", en: "Digital Marketing Certificate" }, meta: "Google · 2021" },
    ],
    skills: [
      { vi: "Chiến lược nội dung", en: "Content strategy" },
      { vi: "Lên ý tưởng chiến dịch", en: "Campaign ideation" },
      { vi: "Copywriting VI/EN", en: "Copywriting VI/EN" },
      { vi: "Kịch bản video ngắn", en: "Short-form scripting" },
      { vi: "Quản lý đội ngũ", en: "Team management" },
      { vi: "Đo lường & báo cáo", en: "Analytics & reporting" },
    ],
    tools: ["Photoshop", "Illustrator", "CapCut", "Figma", "Canva", "Notion", "Meta Ads", "GA4"],
    languages: [
      { name: { vi: "Tiếng Việt", en: "Vietnamese" }, level: { vi: "Bản ngữ", en: "Native" } },
      { name: { vi: "Tiếng Anh", en: "English" }, level: { vi: "Thành thạo (IELTS 7.5)", en: "Professional (IELTS 7.5)" } },
    ],
  },

  stats: [
    { value: "7+", label: { vi: "Năm kinh nghiệm", en: "Years in content" } },
    { value: "250M+", label: { vi: "Lượt tiếp cận tự nhiên", en: "Organic reach" } },
    { value: "45+", label: { vi: "Chiến dịch đã dẫn dắt", en: "Campaigns led" } },
    { value: "8", label: { vi: "Thành viên đội ngũ quản lý", en: "Team members managed" } },
  ],

  skills: [
    "Content Strategy", "Campaign Concept", "Social-first Storytelling", "Copywriting VI/EN",
    "Short-form Video", "Content Ops", "Brand Voice", "Performance Analytics", "Team Leadership",
  ],

  categories: [
    { id: "all", label: { vi: "Tất cả", en: "All" } },
    { id: "campaign", label: { vi: "Chiến dịch", en: "Campaign" } },
    { id: "social", label: { vi: "Social", en: "Social" } },
    { id: "video", label: { vi: "Video", en: "Video" } },
    { id: "editorial", label: { vi: "Editorial", en: "Editorial" } },
  ],

  // Ảnh chụp màn hình sản phẩm: cover = ảnh đại diện, images = bộ sưu tập trong lightbox
  projects: [
    {
      id: "tet-2026",
      category: "campaign",
      brand: "Lumen Coffee",
      year: "2026",
      title: { vi: "Tết 2026 — “Về Nhà Pha Cà Phê”", en: "Tet 2026 — “Brew It Home”" },
      role: { vi: "Content Lead · Concept & Copy", en: "Content Lead · Concept & Copy" },
      cover: "assets/img/work/p1-1.svg",
      images: ["assets/img/work/p1-1.svg", "assets/img/work/p1-2.svg", "assets/img/work/p1-3.svg"],
      metrics: [
        { value: "32M", label: { vi: "Reach", en: "Reach" } },
        { value: "+48%", label: { vi: "Engagement", en: "Engagement" } },
      ],
      challenge: {
        vi: "Thương hiệu bị lu mờ giữa mùa Tết bão hoà quảng cáo, nhóm khách hàng 18–30 ít gắn bó.",
        en: "The brand was drowned out in a saturated Tet season, with weak affinity among 18–30s.",
      },
      approach: {
        vi: "Xây concept quanh khoảnh khắc pha cà phê cho bố mẹ ngày về quê; 1 hero film, 40+ social asset, UGC challenge trên TikTok.",
        en: "Built the idea around brewing coffee for your parents when you come home; one hero film, 40+ social assets and a TikTok UGC challenge.",
      },
      result: {
        vi: "32M reach, 12K bài UGC, doanh số kênh online tăng 27% so với Tết trước.",
        en: "32M reach, 12K UGC entries, and online sales up 27% vs. the previous Tet.",
      },
      link: "https://example.com/case-study-tet",
    },
    {
      id: "nova-always-on",
      category: "social",
      brand: "Nova Bank",
      year: "2025",
      title: { vi: "Always-on Social: Tài chính cho Gen Z", en: "Always-on Social: Money for Gen Z" },
      role: { vi: "Content Strategist · Quản lý đội 4 người", en: "Content Strategist · Led a team of 4" },
      cover: "assets/img/work/p2-1.svg",
      images: ["assets/img/work/p2-1.svg", "assets/img/work/p2-2.svg", "assets/img/work/p2-3.svg"],
      metrics: [
        { value: "x3.2", label: { vi: "Follower", en: "Followers" } },
        { value: "-35%", label: { vi: "CPA", en: "CPA" } },
      ],
      challenge: {
        vi: "Giọng thương hiệu ngân hàng khô cứng, nội dung không tạo được đối thoại với người trẻ.",
        en: "A stiff banking voice that failed to start conversations with young audiences.",
      },
      approach: {
        vi: "Định nghĩa lại brand voice, xây content pillar & lịch 12 tuần, format meme-giáo dục và series “Lương về đâu?”.",
        en: "Redefined the brand voice, built content pillars and a 12-week calendar, with edu-meme formats and the “Where did my salary go?” series.",
      },
      result: {
        vi: "Follower tăng 3.2 lần trong 6 tháng, CPA mở tài khoản giảm 35%.",
        en: "Followers grew 3.2x in 6 months, and account-opening CPA dropped 35%.",
      },
    },
    {
      id: "kite-ss25",
      category: "video",
      brand: "Kite Studio",
      year: "2025",
      title: { vi: "SS25 Lookbook — Series video ngắn", en: "SS25 Lookbook — Short-form series" },
      role: { vi: "Creative Lead · Kịch bản & Chỉ đạo", en: "Creative Lead · Script & Direction" },
      cover: "assets/img/work/p3-1.svg",
      images: ["assets/img/work/p3-1.svg", "assets/img/work/p3-2.svg"],
      metrics: [
        { value: "18M", label: { vi: "Views", en: "Views" } },
        { value: "62%", label: { vi: "Completion", en: "Completion" } },
      ],
      challenge: {
        vi: "Ra mắt BST mới với ngân sách sản xuất giới hạn nhưng cần phủ nhiều nền tảng.",
        en: "Launching a new collection on a tight production budget that still had to cover several platforms.",
      },
      approach: {
        vi: "Một buổi quay — 24 video dọc, cấu trúc hook 1.5s, đo lường và tối ưu theo từng đợt.",
        en: "One shoot day, 24 vertical cuts, 1.5-second hooks, and optimisation in weekly sprints.",
      },
      result: {
        vi: "18M lượt xem, tỷ lệ xem hết 62%, BST cháy hàng size M sau 9 ngày.",
        en: "18M views, a 62% completion rate, and size M sold out in 9 days.",
      },
      link: "https://example.com/kite-ss25",
    },
    {
      id: "orbit-editorial",
      category: "editorial",
      brand: "Orbit Telecom",
      year: "2024",
      title: { vi: "Orbit Journal — Nền tảng nội dung thương hiệu", en: "Orbit Journal — Branded editorial hub" },
      role: { vi: "Managing Editor", en: "Managing Editor" },
      cover: "assets/img/work/p4-1.svg",
      images: ["assets/img/work/p4-1.svg", "assets/img/work/p4-2.svg"],
      metrics: [
        { value: "1.4M", label: { vi: "Organic sessions/năm", en: "Organic sessions/yr" } },
        { value: "120+", label: { vi: "Bài viết", en: "Articles" } },
      ],
      challenge: {
        vi: "Website phụ thuộc quảng cáo trả phí, gần như không có traffic tự nhiên.",
        en: "The website depended on paid media and had almost no organic traffic.",
      },
      approach: {
        vi: "Xây editorial calendar theo cụm chủ đề SEO, quy trình biên tập 3 lớp, mạng lưới 10 cộng tác viên.",
        en: "Built an SEO topic-cluster calendar, a three-layer editorial workflow and a network of 10 contributors.",
      },
      result: {
        vi: "1.4M phiên tự nhiên/năm, 30 từ khoá top 3 Google.",
        en: "1.4M organic sessions a year and 30 keywords in Google's top 3.",
      },
      link: "https://example.com/orbit-journal",
    },
    {
      id: "saga-launch",
      category: "social",
      brand: "Saga Beauty",
      year: "2024",
      title: { vi: "Ra mắt dòng serum — KOC Program", en: "Serum launch — KOC Program" },
      role: { vi: "Content Lead · KOL/KOC Strategy", en: "Content Lead · KOL/KOC Strategy" },
      cover: "assets/img/work/p5-1.svg",
      images: ["assets/img/work/p5-1.svg", "assets/img/work/p5-2.svg"],
      metrics: [
        { value: "150", label: { vi: "KOC", en: "KOCs" } },
        { value: "4.1x", label: { vi: "ROAS", en: "ROAS" } },
      ],
      challenge: {
        vi: "Sản phẩm mới trong ngành hàng cạnh tranh, người dùng nghi ngờ review quảng cáo.",
        en: "A new product in a crowded category where shoppers distrust paid reviews.",
      },
      approach: {
        vi: "Brief mở cho 150 KOC thử 14 ngày thật, nội dung before/after minh bạch, tái sử dụng làm ads.",
        en: "An open brief for 150 KOCs to run a real 14-day trial, transparent before/after content, repurposed as ads.",
      },
      result: {
        vi: "ROAS 4.1x, sản phẩm vào top 5 serum trên sàn TMĐT trong tháng ra mắt.",
        en: "4.1x ROAS, and the serum entered the marketplace's top 5 in its launch month.",
      },
    },
    {
      id: "foodfest",
      category: "campaign",
      brand: "Saigon Food Fest",
      year: "2023",
      title: { vi: "Saigon Food Fest — Nhận diện & nội dung sự kiện", en: "Saigon Food Fest — Event identity & content" },
      role: { vi: "Content Strategist", en: "Content Strategist" },
      cover: "assets/img/work/p6-1.svg",
      images: ["assets/img/work/p6-1.svg", "assets/img/work/p6-2.svg"],
      metrics: [
        { value: "85K", label: { vi: "Khách tham dự", en: "Attendees" } },
        { value: "9M", label: { vi: "Reach", en: "Reach" } },
      ],
      challenge: {
        vi: "Sự kiện năm đầu tiên, chưa có nhận biết và cộng đồng.",
        en: "A first-year event with no awareness or community to build on.",
      },
      approach: {
        vi: "Chuỗi nội dung “Món này của ai?” kể chuyện chủ quán, countdown 30 ngày, live coverage thời gian thực.",
        en: "A “Whose dish is this?” series telling vendors' stories, a 30-day countdown and real-time live coverage.",
      },
      result: {
        vi: "85K khách tham dự, vượt mục tiêu 40%.",
        en: "85K attendees, 40% above target.",
      },
    },
  ],

  // Các bài viết có link ngoài
  articles: [
    {
      year: "2026", outlet: "Brands Vietnam",
      title: { vi: "Vì sao nội dung “lo-fi” đang đánh bại sản xuất lớn trên TikTok", en: "Why lo-fi content is beating big productions on TikTok" },
      url: "https://example.com/article-1", thumb: "assets/img/work/a1.svg",
    },
    {
      year: "2025", outlet: "Advertising Vietnam",
      title: { vi: "Xây content ops cho đội 8 người: quy trình, công cụ và bài học", en: "Building content ops for an 8-person team: process, tools, lessons" },
      url: "https://example.com/article-2", thumb: "assets/img/work/a2.svg",
    },
    {
      year: "2025", outlet: "Medium",
      title: { vi: "Brand voice không phải là bộ quy tắc — nó là một nhân vật", en: "Brand voice isn't a rulebook — it's a character" },
      url: "https://example.com/article-3", thumb: "assets/img/work/a3.svg",
    },
    {
      year: "2024", outlet: "Orbit Journal",
      title: { vi: "Thế hệ Z và mối quan hệ phức tạp với tiền bạc", en: "Gen Z and their complicated relationship with money" },
      url: "https://example.com/article-4", thumb: "assets/img/work/a4.svg",
    },
    {
      year: "2023", outlet: "LinkedIn",
      title: { vi: "Đo lường content: bỏ vanity metrics, nhìn vào điều gì?", en: "Measuring content: beyond vanity metrics" },
      url: "https://example.com/article-5", thumb: "assets/img/work/a5.svg",
    },
  ],

  experience: [
    {
      period: "2024 — Now",
      company: "Northstar Creative Agency",
      role: { vi: "Head of Content", en: "Head of Content" },
      scope: { vi: "Đội 8 người · 6 khách hàng retainer · Ngân sách nội dung ~$1.2M/năm", en: "Team of 8 · 6 retainer clients · ~$1.2M/yr content budget" },
      points: [
        { vi: "Xây dựng khung chiến lược nội dung dùng chung cho toàn agency.", en: "Built the agency-wide content strategy framework." },
        { vi: "Giữ chân 100% khách hàng retainer, mở rộng 2 hợp đồng lớn.", en: "Retained 100% of retainer clients and expanded 2 major accounts." },
      ],
    },
    {
      period: "2022 — 2024",
      company: "Nova Bank",
      role: { vi: "Senior Content Lead", en: "Senior Content Lead" },
      scope: { vi: "Đội 4 người · Social, Web, CRM", en: "Team of 4 · Social, Web, CRM" },
      points: [
        { vi: "Tái định vị brand voice cho phân khúc khách hàng trẻ.", en: "Repositioned the brand voice for younger customers." },
        { vi: "Giảm 35% CPA qua nội dung tự nhiên và creative testing.", en: "Cut CPA by 35% through organic content and creative testing." },
      ],
    },
    {
      period: "2020 — 2022",
      company: "Lumen Coffee",
      role: { vi: "Content Strategist", en: "Content Strategist" },
      scope: { vi: "Chiến dịch mùa vụ · Social-first", en: "Seasonal campaigns · Social-first" },
      points: [
        { vi: "Dẫn dắt 12 chiến dịch mùa vụ, trong đó 3 chiến dịch đạt giải trong ngành.", en: "Led 12 seasonal campaigns, 3 of which won industry awards." },
      ],
    },
    {
      period: "2019 — 2020",
      company: "Orbit Media",
      role: { vi: "Content Specialist", en: "Content Specialist" },
      scope: { vi: "Editorial · SEO", en: "Editorial · SEO" },
      points: [
        { vi: "Viết và biên tập 200+ bài viết, xây quy trình SEO nội bộ.", en: "Wrote and edited 200+ articles and set up the in-house SEO workflow." },
      ],
    },
  ],

  capabilities: [
    {
      title: { vi: "Chiến lược nội dung", en: "Content Strategy" },
      desc: { vi: "Audience insight, content pillar, kiến trúc kênh và lộ trình theo mục tiêu kinh doanh.", en: "Audience insight, content pillars, channel architecture and roadmaps tied to business goals." },
      tools: ["Research", "Pillars", "Roadmap"],
    },
    {
      title: { vi: "Ý tưởng & Copywriting", en: "Concept & Copywriting" },
      desc: { vi: "Big idea chiến dịch, kịch bản video ngắn, copy song ngữ VI/EN chuẩn brand voice.", en: "Campaign big ideas, short-form scripts and on-voice bilingual VI/EN copy." },
      tools: ["Big idea", "Scripts", "VI / EN"],
    },
    {
      title: { vi: "Content Ops", en: "Content Ops" },
      desc: { vi: "Quy trình sản xuất, duyệt, lịch nội dung và hệ thống hoá để scale đội ngũ.", en: "Production, approvals, calendars, and the systems that let a team scale." },
      tools: ["Notion", "Asana", "Airtable"],
    },
    {
      title: { vi: "Lãnh đạo đội ngũ", en: "Team Leadership" },
      desc: { vi: "Tuyển dụng, coaching, feedback sáng tạo và làm việc với C-level, agency đối tác.", en: "Hiring, coaching, creative feedback, and working with C-level stakeholders and partner agencies." },
      tools: ["Hiring", "Coaching", "Stakeholders"],
    },
    {
      title: { vi: "Đo lường & Tối ưu", en: "Analytics & Optimisation" },
      desc: { vi: "Thiết lập KPI, dashboard, A/B test creative và báo cáo ra insight hành động.", en: "KPI frameworks, dashboards, creative A/B tests and reporting that leads to action." },
      tools: ["GA4", "Looker Studio", "Meta/TikTok Ads"],
    },
    {
      title: { vi: "Sản xuất đa định dạng", en: "Multi-format Production" },
      desc: { vi: "Video dọc, carousel, key visual, bài PR, newsletter — làm việc sát với designer & editor.", en: "Vertical video, carousels, key visuals, PR and newsletters, working closely with designers and editors." },
      tools: ["CapCut", "Figma", "Canva"],
    },
  ],

  clients: ["Lumen Coffee", "Nova Bank", "Kite Studio", "Orbit Telecom", "Saga Beauty", "Saigon Food Fest", "Northstar"],

  // Chữ cố định trên giao diện
  ui: {
    skip: { vi: "Bỏ qua tới nội dung", en: "Skip to content" },
    navAbout: { vi: "Giới thiệu", en: "About" },
    navWork: { vi: "Dự án", en: "Work" },
    aboutLabel: { vi: "Giới thiệu", en: "About" },
    aboutTitle: { vi: "Về <em>tôi</em>", en: "About <em>me</em>" },
    detailTitle: { vi: "Thông tin <em>chi tiết</em>", en: "More <em>detail</em>" },
    education: { vi: "Học vấn", en: "Education" },
    skills: { vi: "Kỹ năng", en: "Skills" },
    tools: { vi: "Công cụ", en: "Tools" },
    languages: { vi: "Ngôn ngữ", en: "Languages" },
    readArticle: { vi: "Đọc bài", en: "Read" },
    navWriting: { vi: "Bài viết", en: "Writing" },
    navExperience: { vi: "Kinh nghiệm", en: "Experience" },
    navContact: { vi: "Liên hệ", en: "Contact" },
    letsTalk: { vi: "Trò chuyện", en: "Let's talk" },
    ctaWork: { vi: "Xem dự án", en: "View work" },
    ctaCv: { vi: "Tải CV", en: "Download CV" },
    workLabel: { vi: "Dự án tiêu biểu", en: "Selected Work" },
    workTitle: { vi: "Những dự án <em>tạo ra khác biệt</em>", en: "Work that <em>made a dent</em>" },
    writingLabel: { vi: "Bài viết", en: "Writing" },
    writingTitle: { vi: "Suy nghĩ, <em>viết ra</em>", en: "Thinking, <em>out loud</em>" },
    expLabel: { vi: "Kinh nghiệm", en: "Experience" },
    expTitle: { vi: "Hành trình <em>đến nay</em>", en: "The road <em>so far</em>" },
    capLabel: { vi: "Năng lực", en: "Capabilities" },
    capTitle: { vi: "Tôi có thể <em>giúp gì</em>", en: "How I can <em>help</em>" },
    clientsLabel: { vi: "Thương hiệu đã đồng hành", en: "Brands I've worked with" },
    contactLabel: { vi: "Liên hệ", en: "Contact" },
    contactTitle: { vi: "Cùng làm điều gì đó <em>đáng để chia sẻ</em>.", en: "Let's make something <em>worth sharing</em>." },
    viewCase: { vi: "Xem case study", en: "View case" },
    visitLink: { vi: "Xem bản gốc", en: "View live" },
    challenge: { vi: "Thách thức", en: "Challenge" },
    approach: { vi: "Giải pháp", en: "Approach" },
    result: { vi: "Kết quả", en: "Result" },
    footerNote: { vi: "Thiết kế & xây dựng với sự tỉ mỉ", en: "Designed & built with care" },
    backTop: { vi: "Lên đầu trang ↑", en: "Back to top ↑" },
  },
};
