/* =========================================================
   NỘI DUNG PORTFOLIO — chỉ cần sửa file này.
   Mỗi đoạn chữ có dạng { vi: "...", en: "..." }.
   Ảnh đặt trong assets/img/work/ rồi khai báo đường dẫn ở đây.
   ========================================================= */

const SITE = {
  profile: {
    name: "Ha Ngoc Anh (Amelia)",
    nameShort: "Amelia",
    role: { vi: "Digital Content Editor · Social Media", en: "Digital Content Editor · Social Media" },
    location: { vi: "TP. Hồ Chí Minh, Việt Nam", en: "Ho Chi Minh City, Vietnam" },
    availability: { vi: "Sẵn sàng cho cơ hội mới", en: "Open to new opportunities" },
    email: "hnganh2306@gmail.com",
    phone: "0933 900 748",
    photo: "assets/img/portrait.jpg",
    cv: "assets/cv.pdf",
    // Thêm link mạng xã hội, ví dụ: { label: "LinkedIn", url: "https://www.linkedin.com/in/..." }
    socials: [],
  },

  hero: {
    // Chữ cực lớn ở đầu trang
    wordmark: "Portfolio",
    // Dùng <em> để in nghiêng + tô màu nhấn
    headline: {
      vi: "Kể câu chuyện thương hiệu bằng <em>nội dung</em> — và chứng minh bằng <em>con số</em>.",
      en: "Telling brand stories through <em>content</em> — and proving them with <em>numbers</em>.",
    },
    intro: {
      vi: "Người làm marketing & truyền thông với kinh nghiệm thực chiến về Content Marketing và Social Media. Thế mạnh: storytelling, lập kế hoạch nội dung, social campaign và phân tích hiệu quả — trải dài từ luxury, beauty, fashion đến B2B.",
      en: "Marketing and communications professional with hands-on experience in content marketing and social media. Strong in storytelling, content planning, social campaigns and performance analysis, across luxury, beauty, fashion and B2B.",
    },
  },

  about: {
    bio: {
      vi: "Tôi là Hà Ngọc Anh (Amelia), hiện là Digital Content Editor & Social Media Executive tại WOWEEKEND Magazine và WJE Magazine. Tôi viết, biên tập và phân phối nội dung cho các thương hiệu trang sức, đồng hồ cao cấp, beauty và lifestyle.",
      en: "I'm Ha Ngoc Anh (Amelia), currently Digital Content Editor & Social Media Executive at WOWEEKEND Magazine and WJE Magazine. I write, edit and distribute content for luxury jewelry and watch, beauty and lifestyle brands.",
    },
    bio2: {
      vi: "Tôi yêu việc xây dựng câu chuyện thương hiệu qua những nội dung sáng tạo và lấy khán giả làm trung tâm, từ bài viết chuẩn SEO, bài đăng social, video ngắn cho đến newsletter và quảng cáo trả phí, rồi dùng dữ liệu để tối ưu từng bước.",
      en: "I love building brand stories through creative, audience-first content, from SEO articles, social posts and short videos to newsletters and paid social, and I use data to improve every step.",
    },
  },

  // Khối "More detail": các cột đánh số. type: "list" | "bullets" | "tools"
  details: [
    {
      title: { vi: "Học vấn", en: "Education" },
      type: "list",
      items: [
        {
          title: { vi: "ĐH Khoa học Xã hội & Nhân văn, ĐHQG-HCM", en: "University of Social Sciences and Humanities, VNU-HCM" },
          meta: { vi: "Văn hoá học · Chuyên ngành Văn hoá Truyền thông · 2022 — 2026", en: "Culturology · Major: Media Culture · 2022 — 2026" },
        },
      ],
    },
    {
      title: { vi: "Kỹ năng chuyên môn", en: "Professional skills" },
      type: "bullets",
      items: [
        { vi: "Content Marketing & Social Media", en: "Content Marketing & Social Media" },
        { vi: "Lập kế hoạch nội dung & viết SEO", en: "Content Planning & SEO Writing" },
        { vi: "Phân tích hiệu quả social", en: "Social Performance Analysis" },
        { vi: "Nghiên cứu thị trường & đối thủ", en: "Market & Competitor Research" },
      ],
    },
    {
      title: { vi: "Kỹ năng mềm", en: "Soft skills" },
      type: "bullets",
      items: [
        { vi: "Storytelling & tư duy sáng tạo", en: "Storytelling & Creative Thinking" },
        { vi: "Giao tiếp & phối hợp", en: "Communication & Collaboration" },
        { vi: "Quản lý thời gian & tổ chức", en: "Time Management & Organization" },
        { vi: "Thích nghi & học nhanh", en: "Adaptability & Fast Learning" },
        { vi: "Tư duy chiến lược & thuyết trình", en: "Strategic Thinking & Presentation" },
      ],
    },
    {
      title: { vi: "Công cụ", en: "Tools" },
      type: "tools",
      items: ["Canva", "Photoshop", "WordPress", "Google Workspace"],
    },
  ],

  stats: [
    { value: "290+", label: { vi: "Bài viết đã xuất bản", en: "Articles published" } },
    { value: "5.5M+", label: { vi: "Lượt xem trên social WJE", en: "Views on WJE social" } },
    { value: "17K+", label: { vi: "Follower mới cho WJE", en: "New followers for WJE" } },
    { value: "3", label: { vi: "Tạp chí đã làm nội dung", en: "Magazines written for" } },
  ],

  skills: [
    "Content Marketing", "Social Media", "SEO Writing", "Content Planning", "Storytelling",
    "Paid Social", "Performance Analysis", "Luxury · Beauty · Fashion", "Newsletter",
  ],

  categories: [
    { id: "all", label: { vi: "Tất cả", en: "All" } },
    { id: "editorial", label: { vi: "Editorial & SEO", en: "Editorial & SEO" } },
    { id: "social", label: { vi: "Social", en: "Social" } },
    { id: "ads", label: { vi: "Quảng cáo", en: "Paid Social" } },
    { id: "newsletter", label: { vi: "Newsletter", en: "Newsletter" } },
    { id: "event", label: { vi: "Sự kiện", en: "Events" } },
  ],

  // Ảnh chụp màn hình sản phẩm: cover = ảnh đại diện, images = bộ sưu tập trong lightbox.
  // Ảnh hiện tại là placeholder — thay bằng ảnh chụp thật trong assets/img/work/.
  projects: [
    {
      id: "wje-seo",
      category: "editorial",
      brand: "WJE Magazine",
      year: "2025 — Now",
      title: { vi: "WJE Magazine — Biên tập & SEO trang sức, đồng hồ cao cấp", en: "WJE Magazine — Luxury jewelry & watch editorial, SEO" },
      role: { vi: "Digital Content Editor", en: "Digital Content Editor" },
      cover: "assets/img/work/wje-seo.svg",
      images: ["assets/img/work/wje-seo.svg"],
      metrics: [
        { value: "160+", label: { vi: "Bài viết chuẩn SEO", en: "SEO articles" } },
      ],
      challenge: {
        vi: "Website tạp chí chuyên về trang sức, đồng hồ cao cấp và câu chuyện thương hiệu cần nguồn bài đều đặn, đúng chất luxury và có thứ hạng tìm kiếm.",
        en: "A magazine website covering luxury jewelry, watches and brand stories needed a steady flow of articles that read as luxury and rank in search.",
      },
      approach: {
        vi: "Viết và tối ưu SEO cho bài về trang sức, đồng hồ và câu chuyện thương hiệu; xây kế hoạch nội dung theo quý và đề xuất góc bài bắt trend dựa trên diễn biến thị trường luxury.",
        en: "Wrote and SEO-optimized articles on jewelry, watches and brand stories; built quarterly content plans and pitched on-trend angles based on luxury market updates.",
      },
      result: {
        vi: "Hơn 160 bài viết được xuất bản trên website WJE Magazine.",
        en: "160+ articles published on the WJE Magazine website.",
      },
    },
    {
      id: "wje-social",
      category: "social",
      brand: "WOWEEKEND · WJE",
      year: "2025 — Now",
      title: { vi: "WJE & WOWEEKEND — Phát triển kênh social", en: "WJE & WOWEEKEND — Growing the social channels" },
      role: { vi: "Social Media Executive", en: "Social Media Executive" },
      cover: "assets/img/work/wje-social.svg",
      images: ["assets/img/work/wje-social.svg"],
      metrics: [
        { value: "5.5M+", label: { vi: "Lượt xem", en: "Views" } },
        { value: "17K+", label: { vi: "Follower mới", en: "New followers" } },
      ],
      challenge: {
        vi: "Hai tạp chí với hai giọng thương hiệu riêng cần nội dung social nhất quán, đủ hấp dẫn để tăng độ phủ và lượng theo dõi.",
        en: "Two magazines with distinct brand voices needed consistent social content that was engaging enough to grow reach and followers.",
      },
      approach: {
        vi: "Sản xuất nội dung social theo đúng brand voice từng tạp chí; tự thiết kế bài đăng và dựng video; theo dõi số liệu để điều chỉnh nội dung.",
        en: "Produced social content in each magazine's brand voice, designed posts and edited videos myself, and tracked performance to refine the content.",
      },
      result: {
        vi: "Kênh social của WJE đạt hơn 5,5 triệu lượt xem và hơn 17 nghìn follower mới.",
        en: "WJE's social channel reached 5.5M+ views and gained 17K+ new followers.",
      },
    },
    {
      id: "paid-social",
      category: "ads",
      brand: "WOWEEKEND · WJE",
      year: "2025 — Now",
      title: { vi: "Quảng cáo social & tối ưu hiệu quả", en: "Paid social & performance optimisation" },
      role: { vi: "Social Media Executive", en: "Social Media Executive" },
      cover: "assets/img/work/paid-social.svg",
      images: ["assets/img/work/paid-social.svg"],
      metrics: [],
      challenge: {
        vi: "Cần khuếch đại nội dung tốt nhất tới đúng nhóm khán giả quan tâm đến luxury và lifestyle.",
        en: "The best content needed amplifying to audiences interested in luxury and lifestyle.",
      },
      approach: {
        vi: "Thiết lập và theo dõi các chiến dịch quảng cáo trả phí trên social; phân tích hiệu quả để tối ưu nội dung và phân bổ.",
        en: "Set up and monitored paid social campaigns, and analysed performance to optimise content and spend.",
      },
    },
    {
      id: "style-republik",
      category: "editorial",
      brand: "Style Republik",
      year: "2025",
      title: { vi: "Style Republik — Editorial beauty, lifestyle & fashion", en: "Style Republik — Beauty, lifestyle & fashion editorial" },
      role: { vi: "Beauty & Lifestyle Content Editor", en: "Beauty & Lifestyle Content Editor" },
      cover: "assets/img/work/style-republik.svg",
      images: ["assets/img/work/style-republik.svg"],
      metrics: [
        { value: "130+", label: { vi: "Bài viết", en: "Articles" } },
      ],
      challenge: {
        vi: "Tạp chí thời trang cần nội dung chuyên sâu, cập nhật xu hướng và đáp ứng cả bài PR cho thương hiệu đối tác.",
        en: "A fashion magazine needed in-depth, on-trend content that also covered branded PR for partner brands.",
      },
      approach: {
        vi: "Nghiên cứu và viết báo cáo xu hướng, phân tích kinh doanh và bài PR thương hiệu; duy trì quan hệ với agency PR và nhãn hàng; tham dự sự kiện ra mắt, họp báo để tìm sản phẩm và góc bài mới.",
        en: "Researched and wrote trend reports, business analysis and branded PR content; maintained relationships with PR agencies and brands; attended launches and press events to source products and story angles.",
      },
      result: {
        vi: "Hơn 130 bài viết gồm báo cáo xu hướng, phân tích kinh doanh và bài PR thương hiệu.",
        en: "130+ articles across trend reports, business analysis and branded PR.",
      },
    },
    {
      id: "ebasia",
      category: "newsletter",
      brand: "EBAsia",
      year: "2024 — 2025",
      title: { vi: "EBAsia — Newsletter phúc lợi nhân sự & social B2B", en: "EBAsia — Employee benefits newsletter & B2B social" },
      role: { vi: "Digital Marketing Intern", en: "Digital Marketing Intern" },
      cover: "assets/img/work/ebasia.svg",
      images: ["assets/img/work/ebasia.svg"],
      metrics: [
        { value: "12.8K", label: { vi: "Lượt xem tự nhiên (Facebook)", en: "Organic views (Facebook)" } },
        { value: "+21.1%", label: { vi: "Impressions LinkedIn", en: "LinkedIn impressions" } },
      ],
      challenge: {
        vi: "Tiếp cận nhóm khán giả HR và chủ doanh nghiệp, một nhóm B2B khó tính, với chủ đề phúc lợi nhân viên tại châu Á.",
        en: "Reaching a demanding B2B audience of HR leaders and business owners with employee-benefits content for Asia.",
      },
      approach: {
        vi: "Viết newsletter hằng tuần và nội dung social; nghiên cứu xu hướng ngành và nội dung đối thủ để chọn chủ đề; quản lý các trang WordPress, gồm bộ hướng dẫn phúc lợi nhân viên theo từng quốc gia châu Á.",
        en: "Wrote a weekly newsletter and social content; researched industry trends and competitor content to choose topics; managed WordPress pages, including the Asia employee-benefits country guides.",
      },
      result: {
        vi: "12,8 nghìn lượt xem tự nhiên trên Facebook và 3.002 lượt hiển thị tự nhiên trên LinkedIn (tăng 21,1%).",
        en: "12.8K organic views on Facebook and 3,002 organic impressions on LinkedIn (+21.1%).",
      },
    },
    {
      id: "demad",
      category: "social",
      brand: "DEMAD Agency",
      year: "2024",
      title: { vi: "DEMAD — Nội dung social đa ngành hàng", en: "DEMAD — Social content across industries" },
      role: { vi: "Freelance Content Writer", en: "Freelance Content Writer" },
      cover: "assets/img/work/demad.svg",
      images: ["assets/img/work/demad.svg"],
      metrics: [
        { value: "5", label: { vi: "Ngành hàng", en: "Industries" } },
      ],
      challenge: {
        vi: "Mỗi khách hàng của agency một ngành, một giọng điệu: spa & làm đẹp, ô tô, đồng phục y tế, quà tặng doanh nghiệp và F&B.",
        en: "Every agency client had its own industry and voice: spa & beauty, automotive, medical apparel, corporate gifting and F&B.",
      },
      approach: {
        vi: "Viết nội dung social bám sát tone of voice từng thương hiệu và brief hình ảnh cho designer.",
        en: "Wrote social content in each brand's tone of voice and briefed designers on the visuals.",
      },
    },
    {
      id: "sr-events",
      category: "event",
      brand: "SR Fashion Business School",
      year: "2025",
      title: { vi: "SR Fashion Business School — Sự kiện & nội dung hình ảnh", en: "SR Fashion Business School — Events & visual coverage" },
      role: { vi: "Event Supporter", en: "Event Supporter" },
      cover: "assets/img/work/sr-events.svg",
      images: ["assets/img/work/sr-events.svg"],
      metrics: [],
      challenge: {
        vi: "Các show thời trang và sự kiện của trường cần vận hành trơn tru và có nội dung đăng tải kịp thời.",
        en: "Fashion shows and school events needed smooth operations and timely content for social channels.",
      },
      approach: {
        vi: "Điều phối vận hành tại sự kiện; chụp và dựng ảnh, video sự kiện cho các kênh social.",
        en: "Coordinated on-site operations, and shot and edited event photos and videos for social channels.",
      },
    },
  ],

  // Bài viết có link ngoài, hiển thị dạng thẻ. Mục này tự ẩn khi danh sách trống.
  // Ví dụ: { year: "2025", outlet: "WJE Magazine", title: { vi: "...", en: "..." }, url: "https://...", thumb: "assets/img/work/bai-1.jpg" }
  articles: [],

  experience: [
    {
      period: { vi: "10/2025 — Nay", en: "Oct 2025 — Present" },
      company: "Hoang Gia Phan · WOWEEKEND & WJE Magazine",
      roles: [
        {
          title: { vi: "Digital Content Editor", en: "Digital Content Editor" },
          points: [
            { vi: "Viết và tối ưu SEO hơn 160 bài về trang sức, đồng hồ cao cấp và câu chuyện thương hiệu.", en: "Wrote and SEO-optimized 160+ articles on luxury jewelry, watches and brand stories." },
            { vi: "Lập kế hoạch nội dung theo quý, đề xuất góc bài bắt trend thị trường luxury.", en: "Built quarterly content plans and pitched on-trend angles from the luxury market." },
          ],
        },
        {
          title: { vi: "Social Media Executive", en: "Social Media Executive" },
          points: [
            { vi: "Kênh social WJE đạt hơn 5,5 triệu lượt xem và hơn 17 nghìn follower mới.", en: "WJE's social channel reached 5.5M+ views and 17K+ new followers." },
            { vi: "Thiết kế bài đăng, dựng video; chạy và theo dõi quảng cáo social; phân tích hiệu quả.", en: "Designed posts and edited videos; ran and monitored paid social; analysed performance." },
          ],
        },
      ],
    },
    {
      period: { vi: "04/2025 — 11/2025", en: "Apr 2025 — Nov 2025" },
      company: "STYRE GROUP · Style Republik & SR Fashion Business School",
      roles: [
        {
          title: { vi: "Beauty & Lifestyle Content Editor", en: "Beauty & Lifestyle Content Editor" },
          points: [
            { vi: "Hơn 130 bài viết: báo cáo xu hướng, phân tích kinh doanh, bài PR thương hiệu.", en: "130+ articles: trend reports, business analysis and branded PR." },
            { vi: "Duy trì quan hệ với agency PR và nhãn hàng; tham dự sự kiện ra mắt, họp báo.", en: "Maintained PR agency and brand relationships; attended launches and press events." },
          ],
        },
        {
          title: { vi: "Event Supporter · Teaching Assistant", en: "Event Supporter · Teaching Assistant" },
          points: [
            { vi: "Điều phối show thời trang, sự kiện; chụp và dựng ảnh, video cho social.", en: "Coordinated fashion shows and events; shot and edited photos and videos for social." },
            { vi: "Chuẩn bị tài liệu lớp học, theo dõi chuyên cần và học viên.", en: "Prepared class materials, tracked attendance and followed up with students." },
          ],
        },
      ],
    },
    {
      period: { vi: "12/2024 — 03/2025", en: "Dec 2024 — Mar 2025" },
      company: "EBAsia by Tenzing Pacific Services",
      roles: [
        {
          title: { vi: "Digital Marketing Intern", en: "Digital Marketing Intern" },
          points: [
            { vi: "Newsletter hằng tuần và nội dung social cho HR và chủ doanh nghiệp: 12,8 nghìn lượt xem tự nhiên trên Facebook, 3.002 lượt hiển thị LinkedIn (+21,1%).", en: "Weekly newsletter and social content for HR and business owners: 12.8K organic Facebook views, 3,002 LinkedIn impressions (+21.1%)." },
            { vi: "Quản lý trang WordPress, gồm bộ hướng dẫn phúc lợi nhân viên theo quốc gia châu Á.", en: "Managed WordPress pages, including the Asia employee-benefits country guides." },
          ],
        },
      ],
    },
    {
      period: { vi: "01/2024 — 03/2024", en: "Jan 2024 — Mar 2024" },
      company: "DEMAD Agency",
      roles: [
        {
          title: { vi: "Freelance Content Writer", en: "Freelance Content Writer" },
          points: [
            { vi: "Nội dung social cho spa & làm đẹp, ô tô, đồng phục y tế, quà tặng doanh nghiệp và F&B.", en: "Social content for spa & beauty, automotive, medical apparel, corporate gifting and F&B." },
            { vi: "Bám sát tone of voice từng thương hiệu và brief hình ảnh cho designer.", en: "Matched each brand's tone of voice and briefed designers on visuals." },
          ],
        },
      ],
    },
  ],

  capabilities: [
    {
      title: { vi: "Content Marketing & Social", en: "Content Marketing & Social" },
      desc: { vi: "Sản xuất nội dung social theo brand voice, từ bài đăng, carousel đến video ngắn, để tăng độ phủ và follower.", en: "Social content in the brand's voice, from posts and carousels to short video, built to grow reach and followers." },
      tools: ["Facebook", "Instagram", "TikTok", "LinkedIn"],
    },
    {
      title: { vi: "Editorial & SEO Writing", en: "Editorial & SEO Writing" },
      desc: { vi: "Bài viết chuyên sâu, chuẩn SEO về luxury, beauty, fashion; báo cáo xu hướng và bài PR thương hiệu.", en: "In-depth, SEO-ready articles on luxury, beauty and fashion; trend reports and branded PR." },
      tools: ["SEO", "WordPress", "PR"],
    },
    {
      title: { vi: "Lập kế hoạch nội dung", en: "Content Planning" },
      desc: { vi: "Kế hoạch nội dung theo quý, lịch đăng và đề xuất góc bài dựa trên diễn biến thị trường.", en: "Quarterly content plans, calendars and story angles drawn from market movements." },
      tools: ["Content calendar", "Google Workspace"],
    },
    {
      title: { vi: "Quảng cáo & Phân tích", en: "Paid Social & Analytics" },
      desc: { vi: "Thiết lập, theo dõi quảng cáo social và dùng số liệu hiệu quả để tối ưu nội dung.", en: "Setting up and monitoring paid social, and using performance data to optimise content." },
      tools: ["Paid social", "Reporting"],
    },
    {
      title: { vi: "Nghiên cứu thị trường", en: "Market & Competitor Research" },
      desc: { vi: "Theo dõi xu hướng ngành và nội dung đối thủ để định hướng chủ đề newsletter và social.", en: "Tracking industry trends and competitor content to steer newsletter and social topics." },
      tools: ["Trends", "Benchmarking"],
    },
    {
      title: { vi: "Hình ảnh & Video", en: "Visual & Video" },
      desc: { vi: "Tự thiết kế bài đăng, chụp và dựng ảnh, video sự kiện; brief hình ảnh cho designer.", en: "Designing posts, shooting and editing event photos and video, and briefing designers." },
      tools: ["Canva", "Photoshop"],
    },
  ],

  clients: ["WJE Magazine", "WOWEEKEND", "Style Republik", "SR Fashion Business School", "EBAsia", "DEMAD Agency"],

  // Chữ cố định trên giao diện
  ui: {
    skip: { vi: "Bỏ qua tới nội dung", en: "Skip to content" },
    navAbout: { vi: "Giới thiệu", en: "About" },
    navWork: { vi: "Dự án", en: "Work" },
    navWriting: { vi: "Bài viết", en: "Writing" },
    navExperience: { vi: "Kinh nghiệm", en: "Experience" },
    navContact: { vi: "Liên hệ", en: "Contact" },
    aboutLabel: { vi: "Giới thiệu", en: "About" },
    aboutTitle: { vi: "Về <em>tôi</em>", en: "About <em>me</em>" },
    detailTitle: { vi: "Thông tin <em>chi tiết</em>", en: "More <em>detail</em>" },
    readArticle: { vi: "Đọc bài", en: "Read" },
    letsTalk: { vi: "Liên hệ", en: "Let's talk" },
    ctaWork: { vi: "Xem dự án", en: "View work" },
    ctaCv: { vi: "Tải CV", en: "Download CV" },
    workLabel: { vi: "Dự án tiêu biểu", en: "Selected Work" },
    workTitle: { vi: "Dự án <em>tiêu biểu</em>", en: "Selected <em>work</em>" },
    writingLabel: { vi: "Bài viết", en: "Writing" },
    writingTitle: { vi: "Bài viết <em>đã đăng</em>", en: "Published <em>stories</em>" },
    expLabel: { vi: "Kinh nghiệm", en: "Experience" },
    expTitle: { vi: "Hành trình <em>đến nay</em>", en: "The road <em>so far</em>" },
    capLabel: { vi: "Năng lực", en: "Capabilities" },
    capTitle: { vi: "Tôi có thể <em>giúp gì</em>", en: "How I can <em>help</em>" },
    clientsLabel: { vi: "Thương hiệu & tạp chí đã đồng hành", en: "Brands & magazines I've worked with" },
    contactLabel: { vi: "Liên hệ", en: "Contact" },
    contactTitle: { vi: "Cùng kể một câu chuyện <em>đáng để chia sẻ</em>.", en: "Let's tell a story <em>worth sharing</em>." },
    viewCase: { vi: "Xem case study", en: "View case" },
    visitLink: { vi: "Xem bản gốc", en: "View live" },
    challenge: { vi: "Bối cảnh", en: "Context" },
    approach: { vi: "Tôi đã làm", en: "What I did" },
    result: { vi: "Kết quả", en: "Result" },
    footerNote: { vi: "Thiết kế & xây dựng với sự tỉ mỉ", en: "Designed & built with care" },
    backTop: { vi: "Lên đầu trang ↑", en: "Back to top ↑" },
  },
};
