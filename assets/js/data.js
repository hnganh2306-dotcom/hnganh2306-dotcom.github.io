/* =========================================================
   NỘI DUNG PORTFOLIO - chỉ cần sửa file này (và articles.js cho danh sách bài viết).
   Mỗi đoạn chữ có dạng { vi: "...", en: "..." }.
   Quy ước: dùng dấu gạch ngang thường "-" (không dùng "—" hay "–").
   ========================================================= */

const SITE = {
  profile: {
    name: "Ha Ngoc Anh (Amelia)",
    displayName: "Hà Ngọc Anh",
    nickname: "Amelia",
    nameShort: "Amelia",
    role: { vi: "Social Media Executive · Digital Content Editor", en: "Social Media Executive · Digital Content Editor" },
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
    // Dùng <em> để in nghiêng + tô màu nhấn
    headline: {
      vi: "Kể câu chuyện thương hiệu bằng <em>nội dung</em>, chứng minh bằng <em>con số</em>.",
      en: "Telling brand stories through <em>content</em>, proving them with <em>numbers</em>.",
    },
    intro: {
      vi: "Content Marketing & Social Media cho luxury, beauty, lifestyle và B2B: storytelling, lập kế hoạch nội dung, phân tích hiệu quả và phối hợp liên phòng ban.",
      en: "Content marketing and social media for luxury, beauty, lifestyle and B2B: storytelling, content planning, performance analysis and cross-functional coordination.",
    },
  },

  // Ô số liệu nổi bật: số chạy tăng khi cuộn tới, bấm vào mở trang chi tiết.
  highlights: [
    { value: "18.4M+", label: { vi: "Lượt xem social WOWEEKEND & WJE", en: "Social views, WOWEEKEND & WJE" }, href: "work.html?w=wje&g=wje-social", size: "lg" },
    { value: "29K+", label: { vi: "Follower mới trên 2 kênh", en: "New followers across 2 channels" }, href: "work.html?w=wje&g=wje-social" },
    { value: "290+", label: { vi: "Bài viết đã xuất bản", en: "Articles published" }, href: "work.html?type=editorial" },
    { value: "20", label: { vi: "Bài PR & project thương hiệu", en: "Branded PR & project stories" }, href: "work.html?type=pr", size: "lg" },
    { value: "12.8K", label: { vi: "Lượt xem tự nhiên, newsletter B2B", en: "Organic views, B2B newsletter" }, href: "work.html?w=ebasia" },
    { value: "6", label: { vi: "Thương hiệu, 5 ngành hàng", en: "Brands across 5 industries" }, href: "work.html?w=demad" },
  ],

  about: {
    bio: {
      vi: "Tôi là Hà Ngọc Anh (Amelia), hiện là Social Media Executive & Digital Content Editor tại WOWEEKEND Magazine và WJE Magazine, làm nội dung cho du lịch, hospitality, lifestyle và trang sức, đồng hồ cao cấp.",
      en: "I'm Ha Ngoc Anh (Amelia), currently Social Media Executive & Digital Content Editor at WOWEEKEND Magazine and WJE Magazine, creating content for travel, hospitality, lifestyle and luxury jewelry and watches.",
    },
    bio2: {
      vi: "Trước đó tôi viết hơn 130 bài beauty, lifestyle và PR thương hiệu cho Style Republik, làm newsletter B2B cho EBAsia và nội dung social đa ngành tại DEMAD.",
      en: "Before that I wrote 130+ beauty, lifestyle and branded PR stories for Style Republik, a B2B newsletter for EBAsia and multi-industry social content at DEMAD.",
    },
  },

  // Khối thông tin chi tiết. type: "list" | "bullets"
  details: [
    {
      title: { vi: "Học vấn", en: "Education" },
      type: "list",
      items: [
        {
          title: { vi: "ĐH Khoa học Xã hội & Nhân văn, ĐHQG-HCM", en: "University of Social Sciences and Humanities, VNU-HCM" },
          meta: { vi: "Văn hoá học · Chuyên ngành Văn hoá Truyền thông · 2022 - 2026", en: "Culturology · Major: Media Culture · 2022 - 2026" },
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
  ],

  // Công cụ có logo. icon = file trong assets/img/tools/<icon>.svg (null = huy hiệu chữ), color = màu thương hiệu khi rê chuột.
  tools: [
    {
      label: { vi: "Thiết kế & video", en: "Design & video" },
      items: [
        { name: "Canva", icon: "canva", color: "#00C4CC" },
        { name: "Photoshop", icon: "adobephotoshop", color: "#31A8FF" },
        { name: "CapCut", icon: null, badge: "Cc", color: "#25F4EE" },
      ],
    },
    {
      label: { vi: "AI", en: "AI" },
      items: [
        { name: "ChatGPT", icon: "openai", color: "#10A37F" },
        { name: "Gemini", icon: "googlegemini", color: "#8E75B2" },
      ],
    },
    {
      label: { vi: "Website & làm việc", en: "Web & workspace" },
      items: [
        { name: "WordPress", icon: "wordpress", color: "#21759B" },
        { name: "Google Docs", icon: "googledocs", color: "#4285F4" },
        { name: "Google Sheets", icon: "googlesheets", color: "#34A853" },
        { name: "Google Drive", icon: "googledrive", color: "#4285F4" },
      ],
    },
    {
      label: { vi: "Nền tảng & quảng cáo", en: "Platforms & ads" },
      items: [
        { name: "Meta Business", icon: "meta", color: "#0467DF" },
        { name: "Facebook", icon: "facebook", color: "#0866FF" },
        { name: "Instagram", icon: "instagram", color: "#FF0069" },
        { name: "TikTok", icon: "tiktok", color: null },
        { name: "LinkedIn", icon: "linkedin", color: "#0A66C2" },
      ],
    },
  ],

  skills: [
    "Content Marketing", "Social Media", "SEO Writing", "Content Planning", "Storytelling",
    "Paid Social", "Performance Analysis", "Luxury · Beauty · Fashion", "Newsletter",
  ],

  /* ---------- KINH NGHIỆM & DỰ ÁN ----------
     Phân tầng: nơi làm việc (works) → nhóm nội dung (groups) → bài viết / ảnh.
     Trang chủ hiện thẻ tóm tắt; bấm vào mở work.html?w=<id> (mỗi nhóm là một tab, &g=<id nhóm>).
     type của nhóm dùng cho trang tổng hợp theo loại: work.html?type=<id loại>.
     kind: "articles" = lấy bài từ articles.js theo id nhóm (ARTICLES[source], trường g),
           "posts" = bộ ảnh (mở lightbox), "social" = số liệu kênh + link kênh. */
  contentTypes: [
    { id: "editorial", label: { vi: "Editorial & SEO", en: "Editorial & SEO" } },
    { id: "pr", label: { vi: "PR & Branded", en: "PR & Branded" } },
    { id: "social", label: { vi: "Social", en: "Social" } },
    { id: "newsletter", label: { vi: "Newsletter & B2B", en: "Newsletter & B2B" } },
    { id: "event", label: { vi: "Sự kiện", en: "Events" } },
  ],

  works: [
    {
      id: "wje",
      name: "WOWEEKEND · WJE Magazine",
      org: "Hoang Gia Phan",
      period: { vi: "10/2025 - Nay", en: "Oct 2025 - Present" },
      visual: "mosaic", // lưới 4 ảnh từ các bài nổi bật
      summary: {
        vi: "Làm social cho WOWEEKEND (du lịch, hospitality, lifestyle) và WJE (trang sức, đồng hồ cao cấp) theo giọng riêng của từng thương hiệu; viết và tối ưu SEO cho website WJE Magazine.",
        en: "Social content for WOWEEKEND (travel, hospitality, lifestyle) and WJE (luxury jewelry and watches), each in its own voice; writing and SEO for the WJE Magazine website.",
      },
      roles: [
        {
          title: "Social Media Executive",
          points: [
            { vi: "WOWEEKEND hơn 12,9 triệu lượt xem, 12 nghìn follower mới; WJE hơn 5,5 triệu lượt xem, 17 nghìn follower mới.", en: "WOWEEKEND 12.9M+ views and 12K+ new followers; WJE 5.5M+ views and 17K+ new followers." },
            { vi: "Thiết kế bài đăng, dựng video; chạy và theo dõi quảng cáo social; phân tích hiệu quả.", en: "Designed posts and edited videos; ran and monitored paid social; analysed performance." },
          ],
        },
        {
          title: "Digital Content Editor",
          points: [
            { vi: "Viết và tối ưu SEO hơn 160 bài về trang sức, đồng hồ cao cấp và câu chuyện thương hiệu.", en: "Wrote and SEO-optimized 160+ articles on luxury jewelry, watches and brand stories." },
            { vi: "Lập kế hoạch nội dung theo quý; chăm sóc khách hàng mảng hospitality & thời trang.", en: "Built quarterly content plans; managed client relationships in hospitality and fashion." },
          ],
        },
      ],
      metrics: [
        { value: "18.4M+", label: { vi: "Lượt xem social", en: "Social views" } },
        { value: "29K+", label: { vi: "Follower mới", en: "New followers" } },
        { value: "160+", label: { vi: "Bài viết chuẩn SEO", en: "SEO articles" } },
      ],
      groups: [
        {
          id: "wje-social", type: "social", kind: "social",
          title: { vi: "Social media", en: "Social media" },
          sub: { vi: "WOWEEKEND & WJE", en: "WOWEEKEND & WJE" },
          desc: {
            vi: "Sản xuất nội dung, thiết kế bài đăng, dựng video; thiết lập và theo dõi quảng cáo trả phí; phân tích hiệu quả để tối ưu nội dung.",
            en: "Content production, post design and video editing; setting up and monitoring paid social; analysing performance to optimise content.",
          },
          channels: [
            {
              brand: "WOWEEKEND", note: { vi: "Du lịch, hospitality, lifestyle", en: "Travel, hospitality, lifestyle" },
              metrics: [
                { value: "12.9M+", label: { vi: "Lượt xem", en: "Views" } },
                { value: "12K+", label: { vi: "Follower mới", en: "New followers" } },
              ],
              links: [
                { label: "Website", url: "https://wowweekend.vn/" },
                { label: "Instagram", url: "https://www.instagram.com/wowweekend/" },
                { label: "Facebook", url: "https://www.facebook.com/WOWWEEKEND/" },
              ],
            },
            {
              brand: "WJE Magazine", note: { vi: "Trang sức & đồng hồ cao cấp", en: "Luxury jewelry & watches" },
              metrics: [
                { value: "5.5M+", label: { vi: "Lượt xem", en: "Views" } },
                { value: "17K+", label: { vi: "Follower mới", en: "New followers" } },
              ],
              links: [
                { label: "Website", url: "https://jewelry.wowweekend.vn/" },
                { label: "Instagram", url: "https://www.instagram.com/wjemagazine/" },
                { label: "Facebook", url: "https://www.facebook.com/wjemagazine" },
              ],
            },
          ],
          // CHỖ TRỐNG: số liệu tăng trưởng social theo thời gian (sẽ bổ sung).
          // Ví dụ: { value: "+320%", label: { vi: "Lượt xem WJE · 10/2025 → 9/2026", en: "..." } }
          growth: [],
        },
        {
          id: "wje-watches", type: "editorial", kind: "articles", source: "wje",
          title: { vi: "Watches", en: "Watches" }, sub: { vi: "Đồng hồ cao cấp", en: "Fine watchmaking" },
          desc: { vi: "Tin ra mắt, triển lãm và câu chuyện chế tác từ Rolex, Vacheron Constantin, Franck Muller…", en: "Launches, exhibitions and craft stories from Rolex, Vacheron Constantin, Franck Muller and more." },
        },
        {
          id: "wje-spotlight", type: "editorial", kind: "articles", source: "wje",
          title: { vi: "Spotlight", en: "Spotlight" }, sub: { vi: "Thảm đỏ & biểu tượng", en: "Red carpets & icons" },
          desc: { vi: "Trang sức trên thảm đỏ, sàn diễn Haute Couture và tủ trang sức của các biểu tượng như Elizabeth Taylor, Audrey Hepburn.", en: "Jewelry on red carpets and couture runways, and the collections of icons like Elizabeth Taylor and Audrey Hepburn." },
        },
        {
          id: "wje-style", type: "editorial", kind: "articles", source: "wje",
          title: { vi: "Style", en: "Style" }, sub: { vi: "Xu hướng & phối đồ", en: "Trends & styling" },
          desc: { vi: "Xu hướng trang sức theo mùa, gợi ý phối đồ và quà tặng.", en: "Seasonal jewelry trends, styling tips and gift guides." },
        },
        {
          id: "wje-news", type: "editorial", kind: "articles", source: "wje",
          title: { vi: "Newsbox & Brands", en: "Newsbox & Brands" }, sub: { vi: "Tin tức & câu chuyện thương hiệu", en: "News & brand stories" },
          desc: { vi: "Tin ra mắt bộ sưu tập, đại sứ thương hiệu, đấu giá và di sản của các nhà kim hoàn.", en: "Collection launches, brand ambassadors, auctions and the heritage of jewelry houses." },
        },
        {
          id: "wje-insight", type: "editorial", kind: "articles", source: "wje",
          title: { vi: "Interview & Jewelry 101", en: "Interview & Jewelry 101" }, sub: { vi: "Phỏng vấn & kiến thức", en: "Interviews & explainers" },
          desc: { vi: "Phỏng vấn chuyên gia và bài kiến thức nền tảng về đá quý, kim cương, lịch sử kim hoàn.", en: "Expert interviews and explainers on gemstones, diamonds and jewelry history." },
        },
        {
          // Bài PR / nội dung khách hàng trên WJE: đổi g của bài trong articles.js thành "wje-pr". Nhóm tự ẩn khi trống.
          id: "wje-pr", type: "pr", kind: "articles", source: "wje",
          title: { vi: "PR & khách hàng", en: "PR & clients" }, sub: { vi: "Bài hợp tác thương hiệu", en: "Brand partnerships" },
          desc: { vi: "Bài viết hợp tác với thương hiệu và khách hàng.", en: "Stories produced with brands and clients." },
        },
      ],
    },
    {
      id: "sr",
      name: "Style Republik",
      org: "STYRE GROUP · SR Fashion Business School",
      period: { vi: "04/2025 - 11/2025", en: "Apr 2025 - Nov 2025" },
      visual: "assets/img/work/sr/digital-cover.jpg",
      link: "https://stylerepublik.vn/",
      summary: {
        vi: "Nội dung chuyên sâu về beauty, lifestyle và thời trang: báo cáo xu hướng, phân tích kinh doanh, bài PR thương hiệu và project cho đối tác.",
        en: "In-depth beauty, lifestyle and fashion content: trend reports, business analysis, branded PR and partner projects.",
      },
      roles: [
        {
          title: "Beauty & Lifestyle Content Editor",
          points: [
            { vi: "Hơn 130 bài viết: báo cáo xu hướng, phân tích kinh doanh, bài PR thương hiệu.", en: "130+ articles: trend reports, business analysis and branded PR." },
            { vi: "Duy trì quan hệ với agency PR và nhãn hàng; tham dự sự kiện ra mắt, họp báo.", en: "Maintained PR agency and brand relationships; attended launches and press events." },
          ],
        },
        {
          title: "Event Supporter",
          points: [
            { vi: "Điều phối show thời trang, sự kiện của trường; chụp và dựng ảnh, video cho social.", en: "Coordinated fashion shows and school events; shot and edited photos and video for social." },
          ],
        },
        {
          title: "Teaching Assistant",
          points: [
            { vi: "Chuẩn bị tài liệu lớp học, theo dõi chuyên cần và học viên.", en: "Prepared class materials, tracked attendance and followed up with students." },
          ],
        },
      ],
      metrics: [
        { value: "130+", label: { vi: "Bài viết", en: "Articles" } },
        { value: "20", label: { vi: "Bài PR & project", en: "PR & project stories" } },
        { value: "5", label: { vi: "Chuyên mục", en: "Sections" } },
      ],
      groups: [
        {
          id: "sr-pr", type: "pr", kind: "articles", source: "sr",
          title: { vi: "PR content", en: "PR content" }, sub: { vi: "Nhà mốt & mỹ phẩm cao cấp", en: "Luxury fashion & beauty houses" },
          desc: { vi: "Bài PR cho Dior, CHANEL Beauty, FENDI, Gucci, Sulwhasoo, AVEDA…: đúng thông điệp nhãn hàng nhưng vẫn giữ giọng biên tập của tạp chí.", en: "PR stories for Dior, CHANEL Beauty, FENDI, Gucci, Sulwhasoo, AVEDA and more: on-message for the brand, in the magazine's editorial voice." },
        },
        {
          id: "sr-pinalina", type: "pr", kind: "articles", source: "sr",
          title: { vi: "Project Faslink", en: "Project Faslink" }, sub: { vi: "Mặc “Thơm” × PINALINA™", en: "Mặc “Thơm” × PINALINA™" },
          desc: { vi: "Chuỗi 6 bài ra mắt vải sợi dứa PINALINA™: từ phế phẩm nông nghiệp, ruộng dứa, ready-to-wear, triển lãm đa giác quan, recap sự kiện đến mô hình Đổi Mới Sáng Tạo Mở.", en: "A 6-part series launching PINALINA™ pineapple fabric: from farm waste and the fields to ready-to-wear, a multi-sensory exhibition, the event recap and the Open Innovation model." },
        },
        {
          id: "sr-lp9", type: "event", kind: "articles", source: "sr",
          title: { vi: "Local Pride 9", en: "Local Pride 9" }, sub: { vi: "Show thời trang SR Celebrating", en: "SR Celebrating fashion show" },
          desc: { vi: "Nội dung trước show (giữ dáng của model, makeup chống flashback, đếm ngược khách mời) và recap sau show (makeup, tóc, diện mạo nổi bật).", en: "Pre-show content (model fitness, anti-flashback makeup, guest countdown) and post-show recaps (makeup, hair, standout looks)." },
        },
        {
          id: "sr-feature", type: "editorial", kind: "articles", source: "sr",
          title: { vi: "Digital Cover & chuyên đề", en: "Digital Cover & features" }, sub: { vi: "Chu Trăng, Genderless, 30/4", en: "Chu Trăng, Genderless, April 30" },
          desc: { vi: "Digital Cover tháng 8 (Chu Trăng), chuỗi Genderless nhân Tháng Tự hào và chuỗi bài 50 năm thống nhất (30/4).", en: "The August Digital Cover (Chu Trăng), the Genderless series for Pride Month and the 50-years-of-reunification series (April 30)." },
        },
        {
          id: "sr-business", type: "editorial", kind: "articles", source: "sr",
          title: { vi: "The Business", en: "The Business" }, sub: { vi: "Phân tích kinh doanh", en: "Business analysis" },
          desc: { vi: "Phân tích thị trường, thương vụ và chiến lược của các tập đoàn làm đẹp, xa xỉ.", en: "Market analysis, deals and strategy across beauty and luxury groups." },
        },
        {
          id: "sr-picks", type: "editorial", kind: "articles", source: "sr",
          title: { vi: "Editor's Pick", en: "Editor's Pick" }, sub: { vi: "Tuyển chọn sản phẩm", en: "Product edits" },
          desc: { vi: "Tuyển chọn sản phẩm theo mùa và theo chủ đề.", en: "Seasonal and themed product edits." },
        },
        {
          id: "sr-beauty", type: "editorial", kind: "articles", source: "sr",
          title: { vi: "The Beauty", en: "The Beauty" }, sub: { vi: "Xu hướng làm đẹp", en: "Beauty trends" },
          desc: { vi: "Xu hướng makeup, tóc, skincare, nước hoa và tin ngành làm đẹp.", en: "Makeup, hair, skincare and fragrance trends, plus beauty industry news." },
        },
        {
          id: "sr-living", type: "editorial", kind: "articles", source: "sr",
          title: { vi: "The Living & World", en: "The Living & World" }, sub: { vi: "Lifestyle, văn hoá", en: "Lifestyle & culture" },
          desc: { vi: "Điện ảnh, nghệ thuật, địa điểm, sự kiện văn hoá và thời trang thế giới.", en: "Film, art, places to go, cultural events and global fashion moments." },
        },
      ],
    },
    {
      id: "ebasia",
      name: "EBAsia",
      org: "Tenzing Pacific Services",
      period: { vi: "12/2024 - 03/2025", en: "Dec 2024 - Mar 2025" },
      visual: "assets/img/work/ebasia/cover.jpg",
      link: "https://www.eb-asia.com/",
      summary: {
        vi: "Newsletter phúc lợi nhân viên hằng tuần và nội dung social cho HR và chủ doanh nghiệp; quản lý website WordPress.",
        en: "A weekly employee-benefits newsletter and social content for HR and business owners; WordPress website management.",
      },
      roles: [
        {
          title: "Digital Marketing Intern",
          points: [
            { vi: "Newsletter và social cho HR và chủ doanh nghiệp: 12,8 nghìn lượt xem tự nhiên trên Facebook, 3.002 lượt hiển thị LinkedIn (+21,1%).", en: "Newsletter and social for HR and business owners: 12.8K organic Facebook views, 3,002 LinkedIn impressions (+21.1%)." },
            { vi: "Quản lý trang WordPress, gồm bộ Country Guides phúc lợi nhân viên châu Á; nghiên cứu xu hướng và đối thủ.", en: "Managed WordPress pages including the Asia employee-benefits Country Guides; researched trends and competitors." },
          ],
        },
      ],
      metrics: [
        { value: "12.8K", label: { vi: "Lượt xem tự nhiên (Facebook)", en: "Organic views (Facebook)" } },
        { value: "+21.1%", label: { vi: "Impressions LinkedIn", en: "LinkedIn impressions" } },
      ],
      groups: [
        {
          id: "eb-newsletter", type: "newsletter", kind: "posts",
          title: { vi: "LinkedIn Newsletter", en: "LinkedIn Newsletter" }, sub: { vi: "Hằng tuần", en: "Weekly" },
          desc: { vi: "Newsletter hằng tuần cho khán giả HR và chủ doanh nghiệp.", en: "A weekly newsletter for HR leaders and business owners." },
          images: [
            { src: "assets/img/work/ebasia/outlook.jpg", caption: "2025 Employee Benefits Outlook" },
            { src: "assets/img/work/ebasia/eap.jpg", caption: "Unlocking the Power of EAPs with MantraCare" },
            { src: "assets/img/work/ebasia/life-insurance.jpg", caption: "Your Life Insurance Why: Family, Legacy, Business" },
          ],
        },
        {
          id: "eb-web", type: "editorial", kind: "posts",
          title: { vi: "Website", en: "Website" }, sub: { vi: "Country Guides", en: "Country Guides" },
          desc: { vi: "Quản lý trang WordPress, gồm bộ hướng dẫn phúc lợi nhân viên cho 9 quốc gia châu Á.", en: "WordPress pages, including employee-benefits guides for 9 Asian countries." },
          link: "https://www.eb-asia.com/",
          images: [{ src: "assets/img/work/ebasia/country-guides.jpg", caption: "Employee Benefits Country Guides" }],
        },
      ],
    },
    {
      id: "demad",
      name: "DEMAD Agency",
      org: "Freelance",
      period: { vi: "01/2024 - 03/2024", en: "Jan 2024 - Mar 2024" },
      visual: "assets/img/work/demad/cover.jpg",
      summary: {
        vi: "Nội dung social cho khách hàng của agency ở nhiều ngành hàng, bám sát tone of voice từng thương hiệu.",
        en: "Social content for agency clients across industries, matched to each brand's tone of voice.",
      },
      roles: [
        {
          title: "Freelance Content Writer",
          points: [
            { vi: "Nội dung social cho spa & làm đẹp, ô tô, đồng phục y tế, quà tặng doanh nghiệp và F&B.", en: "Social content for spa & beauty, automotive, medical apparel, corporate gifting and F&B." },
            { vi: "Bám sát tone of voice từng thương hiệu và brief hình ảnh cho designer.", en: "Matched each brand's tone of voice and briefed designers on visuals." },
          ],
        },
      ],
      metrics: [
        { value: "6", label: { vi: "Thương hiệu", en: "Brands" } },
        { value: "5", label: { vi: "Ngành hàng", en: "Industries" } },
      ],
      groups: [
        {
          id: "demad-social", type: "social", kind: "posts",
          title: { vi: "Bài đăng Facebook", en: "Facebook posts" }, sub: { vi: "6 thương hiệu", en: "6 brands" },
          desc: { vi: "CHAII Food & Wine, Hải sản Ken (F&B) · Mỹ Như Beauty Spa · ZKar (phụ kiện ô tô) · The KIM (đồng phục y tế) · Beli Home (quà tặng doanh nghiệp).", en: "CHAII Food & Wine, Hai San Ken (F&B) · My Nhu Beauty Spa · ZKar (car accessories) · The KIM (medical apparel) · Beli Home (corporate gifting)." },
          images: [
            { src: "assets/img/work/demad/chaii-4.jpg", caption: "CHAII Food & Wine" },
            { src: "assets/img/work/demad/chaii-3.jpg", caption: "CHAII Food & Wine" },
            { src: "assets/img/work/demad/mynhu-2.jpg", caption: "Mỹ Như Beauty Spa" },
            { src: "assets/img/work/demad/mynhu-1.jpg", caption: "Mỹ Như Beauty Spa" },
            { src: "assets/img/work/demad/zkar-2.jpg", caption: "ZKar" },
            { src: "assets/img/work/demad/zkar-3.jpg", caption: "ZKar" },
            { src: "assets/img/work/demad/belihome-2.jpg", caption: "Beli Home" },
            { src: "assets/img/work/demad/belihome-1.jpg", caption: "Beli Home" },
            { src: "assets/img/work/demad/thekim-1.jpg", caption: "The KIM" },
            { src: "assets/img/work/demad/thekim-2.jpg", caption: "The KIM" },
            { src: "assets/img/work/demad/hsken-1.jpg", caption: "Hải sản Ken" },
            { src: "assets/img/work/demad/hsken-2.jpg", caption: "Hải sản Ken" },
          ],
        },
      ],
    },
  ],

  capabilities: [
    {
      title: { vi: "Content Marketing & Social", en: "Content Marketing & Social" },
      desc: { vi: "Nội dung social theo brand voice, từ bài đăng, carousel đến video ngắn, để tăng độ phủ và follower.", en: "Social content in the brand's voice, from posts and carousels to short video, built to grow reach and followers." },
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
      tools: ["Meta Ads", "Reporting"],
    },
    {
      title: { vi: "Nghiên cứu & Quan hệ đối tác", en: "Research & Partnerships" },
      desc: { vi: "Theo dõi xu hướng ngành và đối thủ; làm việc với agency PR, nhãn hàng và khách hàng hospitality, thời trang.", en: "Tracking industry trends and competitors; working with PR agencies, brands and hospitality and fashion clients." },
      tools: ["Trends", "Benchmarking", "Client care"],
    },
    {
      title: { vi: "Hình ảnh & Video", en: "Visual & Video" },
      desc: { vi: "Tự thiết kế bài đăng, chụp và dựng ảnh, video; brief hình ảnh cho designer.", en: "Designing posts, shooting and editing photos and video, and briefing designers." },
      tools: ["Canva", "Photoshop", "CapCut"],
    },
  ],

  clients: ["WOWEEKEND", "WJE Magazine", "Style Republik", "SR Fashion Business School", "EBAsia", "DEMAD Agency"],

  // Chữ cố định trên giao diện
  ui: {
    skip: { vi: "Bỏ qua tới nội dung", en: "Skip to content" },
    navAbout: { vi: "Giới thiệu", en: "About" },
    navWork: { vi: "Kinh nghiệm & dự án", en: "Experience & work" },
    navCaps: { vi: "Năng lực", en: "Capabilities" },
    navContact: { vi: "Liên hệ", en: "Contact" },
    themeToggle: { vi: "Đổi giao diện sáng/tối", en: "Toggle light/dark theme" },
    letsTalk: { vi: "Liên hệ", en: "Let's talk" },
    ctaWork: { vi: "Xem dự án", en: "View work" },
    ctaCv: { vi: "Tải CV", en: "Download CV" },
    copy: { vi: "Sao chép", en: "Copy" },
    copied: { vi: "Đã chép!", en: "Copied!" },
    call: { vi: "Gọi", en: "Call" },
    email: { vi: "Email", en: "Email" },
    phone: { vi: "Điện thoại", en: "Phone" },
    basedIn: { vi: "Địa điểm", en: "Based in" },
    highlightsLabel: { vi: "Con số nổi bật", en: "Highlights" },
    highlightsTitle: { vi: "Kết quả <em>đo được</em>", en: "Results <em>in numbers</em>" },
    aboutLabel: { vi: "Giới thiệu", en: "About" },
    aboutTitle: { vi: "Về <em>tôi</em>", en: "About <em>me</em>" },
    toolsTitle: { vi: "Công cụ <em>tôi dùng</em>", en: "Tools <em>I use</em>" },
    workLabel: { vi: "Kinh nghiệm & dự án", en: "Experience & work" },
    workTitle: { vi: "Hành trình <em>& dự án</em>", en: "Journey <em>& work</em>" },
    browseByType: { vi: "Xem theo loại nội dung", en: "Browse by content type" },
    viewDetail: { vi: "Xem chi tiết", en: "View details" },
    groupsLabel: { vi: "Nhóm nội dung", en: "Content groups" },
    allWork: { vi: "Tất cả kinh nghiệm", en: "All experience" },
    typeIntro: { vi: "Tổng hợp từ {c} nơi làm việc · {n} mục", en: "Collected from {c} workplaces · {n} items" },
    searchPlaceholder: { vi: "Tìm bài trong nhóm này…", en: "Search this group…" },
    noResults: { vi: "Không tìm thấy bài phù hợp.", en: "No matching articles." },
    readArticle: { vi: "Đọc bài", en: "Read" },
    showMore: { vi: "Xem thêm {n} bài", en: "Show {n} more" },
    articles: { vi: "bài", en: "articles" },
    images: { vi: "ảnh", en: "images" },
    visitSite: { vi: "Website", en: "Website" },
    visitLink: { vi: "Xem bản gốc", en: "View live" },
    growthTitle: { vi: "Tăng trưởng theo thời gian", en: "Growth over time" },
    growthPending: { vi: "Số liệu tăng trưởng chi tiết sẽ được cập nhật.", en: "Detailed growth figures coming soon." },
    prevWork: { vi: "Trước", en: "Previous" },
    nextWork: { vi: "Tiếp theo", en: "Next" },
    capLabel: { vi: "Năng lực", en: "Capabilities" },
    capTitle: { vi: "Tôi có thể <em>giúp gì</em>", en: "How I can <em>help</em>" },
    clientsLabel: { vi: "Thương hiệu & tạp chí đã đồng hành", en: "Brands & magazines I've worked with" },
    contactLabel: { vi: "Liên hệ", en: "Contact" },
    contactTitle: { vi: "Cùng kể một câu chuyện <em>đáng để chia sẻ</em>.", en: "Let's tell a story <em>worth sharing</em>." },
    footerNote: { vi: "Thiết kế & xây dựng với sự tỉ mỉ", en: "Designed & built with care" },
    backTop: { vi: "Lên đầu trang ↑", en: "Back to top ↑" },
  },
};
