export type Lang = 'vi' | 'en';
export type ThemeMode = 'dark' | 'light';

export interface ChapterMeta {
  index: number;
  code: string;
  slug: string;
  shortTitle: string;
  era: string;
}

export interface StatHighlight {
  value: string;
  numericValue?: number;
  decimals?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface StorySectionBlock {
  title: string;
  description: string;
  tags?: string[];
}

export interface ToolkitItem {
  name: string;
  category: 'mobile' | 'backend' | 'ai' | 'craft';
  role: string;
  story: string;
}

export interface PortfolioCopy {
  nav: {
    brand: string;
    brandSub: string;
    chaptersLabel: string;
    chapterDrawerTitle: string;
    chapterDrawerSubtitle: string;
    prevChapter: string;
    nextChapter: string;
    keyboardHint: string;
    themeDark: string;
    themeLight: string;
    switchToEn: string;
    switchToVi: string;
    progressLabel: string;
  };
  chaptersMeta: ChapterMeta[];
  chapter0: {
    kicker: string;
    badge: string;
    name: string;
    role: string;
    headline: string;
    subheadline: string;
    storyLead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    portraitCaptionTitle: string;
    portraitCaptionSub: string;
    stats: StatHighlight[];
  };
  chapter1: {
    kicker: string;
    title: string;
    subtitle: string;
    imageCaption: string;
    storyParagraphs: string[];
    quote: string;
    educationCard: {
      school: string;
      degree: string;
      period: string;
      gpaLabel: string;
      gpaValue: string;
      scholarshipTitle: string;
      scholarshipDetail: string;
    };
    milestones: StorySectionBlock[];
  };
  chapter2: {
    kicker: string;
    title: string;
    subtitle: string;
    badge: string;
    imageCaption: string;
    storyParagraphs: string[];
    quote: string;
    pillars: {
      id: string;
      tabLabel: string;
      heading: string;
      summary: string;
      bullets: string[];
      architectureTags: string[];
    }[];
  };
  chapter3: {
    kicker: string;
    title: string;
    subtitle: string;
    period: string;
    appStoreLabel: string;
    imageCaption: string;
    storyParagraphs: string[];
    quote: string;
    architectureBlocks: StorySectionBlock[];
    collaborationNote: string;
  };
  chapter4: {
    kicker: string;
    title: string;
    subtitle: string;
    period: string;
    imageCaption: string;
    storyParagraphs: string[];
    quote: string;
    projects: {
      id: 'millionaria' | 'aitranslate';
      tabLabel: string;
      badge: string;
      name: string;
      lead: string;
      deepDive: string[];
      highlights: string[];
      stack: string[];
    }[];
  };
  chapter5: {
    kicker: string;
    title: string;
    subtitle: string;
    imageCaption: string;
    storyParagraphs: string[];
    quote: string;
    pillars: StorySectionBlock[];
  };
  chapter6: {
    kicker: string;
    title: string;
    subtitle: string;
    storyLead: string;
    categories: {
      id: 'all' | 'mobile' | 'backend' | 'ai' | 'craft';
      label: string;
    }[];
    items: ToolkitItem[];
  };
  chapter7: {
    kicker: string;
    title: string;
    subtitle: string;
    storyParagraphs: string[];
    momoHighlightTitle: string;
    momoHighlightBody: string;
    contactHeading: string;
    contactCards: {
      id: string;
      label: string;
      value: string;
      href?: string;
      copyable?: boolean;
    }[];
    copiedToast: string;
    replayCta: string;
    githubCta: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Lang, PortfolioCopy> = {
  vi: {
    nav: {
      brand: 'Bảo.dev',
      brandSub: 'Software Engineer Trainee',
      chaptersLabel: 'Mục lục chương',
      chapterDrawerTitle: 'Hành trình 6 chương',
      chapterDrawerSubtitle: 'Cuộn một lần hoặc chọn chương để chuyển ngay.',
      prevChapter: 'Chương trước',
      nextChapter: 'Chương tiếp',
      keyboardHint: 'Cuộn chuột / vuốt hoặc dùng phím ↑ ↓ để chuyển chương',
      themeDark: 'Tối',
      themeLight: 'Sáng',
      switchToEn: 'EN',
      switchToVi: 'VI',
      progressLabel: 'Tiến trình câu chuyện',
    },
    chaptersMeta: [
      {index: 0, code: '00', slug: 'prolog', shortTitle: 'Mở màn', era: 'Đà Nẵng'},
      {index: 1, code: '01', slug: 'khoi-dau', shortTitle: 'Khởi đầu', era: '2022 — 2026'},
      {index: 2, code: '02', slug: 'du-an', shortTitle: 'Dự án thực tế', era: '11Sport · Mebi · Soarig'},
      {index: 3, code: '03', slug: 'ai-workflow', shortTitle: 'AI & n8n', era: 'Quy trình'},
      {index: 4, code: '04', slug: 'bo-cong-cu', shortTitle: 'Bộ công cụ', era: 'Tech Stack'},
      {index: 5, code: '05', slug: 'tiep-theo', shortTitle: 'Tiếp theo', era: 'Định hướng & Liên hệ'},
    ],
    chapter0: {
      kicker: 'CHƯƠNG 00 // MỞ MÀN',
      badge: 'Sẵn sàng gia nhập đội ngũ sản phẩm thật',
      name: 'Nguyễn Ngọc Bảo',
      role: 'Software Engineer Trainee · Flutter, Web & AI Automation',
      headline: 'Tôi không chỉ viết code chạy được — tôi xây những sản phẩm người thật dùng mỗi ngày.',
      subheadline:
        'Từ giảng đường Học viện Hàng không Việt Nam đến hệ thống POS vận hành cho 10 nhân sự, ứng dụng thương mại điện tử phát hành trên App Store và các sản phẩm tích hợp AI tại Soarig Việt Nam.',
      storyLead:
        'Bắt đầu tại Đà Nẵng với mục tiêu đưa code ra khỏi màn hình để giải quyết bài toán thật: từ hệ thống **POS cho 10 nhân sự**, app **Mebi Farm trên App Store** đến ứng dụng **AI đa phương thức** và quy trình tự động hóa **Claude + n8n**.',
      ctaPrimary: 'Bắt đầu câu chuyện',
      ctaSecondary: 'Liên hệ ngay',
      portraitCaptionTitle: 'Nguyễn Ngọc Bảo',
      portraitCaptionSub: 'Phường Sơn Trà, TP. Đà Nẵng · Flutter & Web Engineer',
      stats: [
        {
          value: '7.8',
          numericValue: 7.8,
          decimals: 1,
          label: 'GPA Đại học',
          detail: 'Học bổng kỳ 3 toàn khóa — Học viện Hàng không Việt Nam',
        },
        {
          value: '10',
          numericValue: 10,
          decimals: 0,
          label: 'Nhân sự vận hành mỗi ngày',
          detail: 'Hệ sinh thái POS, Web & CMS Server tự xây dựng cho 11Sport',
        },
        {
          value: 'App Store',
          label: 'Sản phẩm thương mại',
          detail: 'Mebi Farm — Ứng dụng Flutter iOS & Android tại MebiSoft',
        },
        {
          value: 'AI-First',
          label: 'Tư duy phát triển hiện đại',
          detail: 'Claude, n8n workflow & tích hợp STT / TTS / OCR thực chiến',
        },
      ],
    },
    chapter1: {
      kicker: 'CHƯƠNG 01 // KHỞI ĐẦU (2022 — 2026)',
      title: 'Nền tảng học thuật vững chắc và kỷ luật từ những ngày đầu tự xây sản phẩm.',
      subtitle: 'Học viện Hàng không Việt Nam · Cử nhân Công nghệ Thông tin',
      imageCaption: 'Từ Đà Nẵng đến giảng đường CNTT — nơi tư duy hệ thống bắt đầu hình thành.',
      storyParagraphs: [
        'Giai đoạn **2022–2026** tại **Học viện Hàng không Việt Nam** rèn luyện cho tôi nền tảng khoa học máy tính và kỷ luật khi làm việc với hệ thống đòi hỏi độ tin cậy cao.',
        'Đạt **GPA 7.8 / 10** và **học bổng học kỳ 3 toàn khóa**, tôi song song theo đuổi **Flutter & Web** để biến ý tưởng thành sản phẩm đa nền tảng (**iOS, Android, Web**) kết nối **Firebase** và **RESTful API**.',
      ],
      quote:
        '“Học bổng không chỉ là con số ghi trên bảng điểm; đó là minh chứng rằng khi tôi đặt mục tiêu nghiêm túc, tôi có thể duy trì nhịp độ học sâu và bền bỉ qua từng học kỳ.”',
      educationCard: {
        school: 'Học viện Hàng không Việt Nam (Vietnam Aviation Academy)',
        degree: 'Cử nhân Công nghệ Thông tin',
        period: '2022 — 2026',
        gpaLabel: 'Điểm trung bình tích lũy',
        gpaValue: '7.8 / 10',
        scholarshipTitle: 'Học bổng học kỳ 3 toàn khóa',
        scholarshipDetail: 'Ghi nhận thành tích học tập xuất sắc trong nhóm sinh viên các khóa.',
      },
      milestones: [
        {
          title: 'Tư duy kiến trúc đa nền tảng',
          description:
            'Làm chủ Dart & Flutter để chia sẻ logic nghiệp vụ sạch sẽ giữa iOS, Android và Web mà vẫn giữ trải nghiệm mượt mà bản địa.',
          tags: ['Dart', 'Flutter', 'Cross-platform'],
        },
        {
          title: 'Nền tảng Backend & Cloud thực dụng',
          description:
            'Thực hành kết nối Firebase Auth, Firestore, Cloud Functions và thiết kế giao tiếp RESTful API rõ ràng, dễ bảo trì.',
          tags: ['Firebase', 'RESTful API', 'Cloud Functions'],
        },
        {
          title: 'Thói quen nghiên cứu nhanh cùng AI',
          description:
            'Sử dụng AI để so sánh phương án kỹ thuật, đọc tài liệu nhanh hơn và phản biện thiết kế code trước khi triển khai.',
          tags: ['Claude', 'Research', 'Git'],
        },
      ],
    },
    chapter2: {
      kicker: 'CHƯƠNG 02 // SẢN PHẨM THẬT ĐẦU TIÊN',
      title: '11Sport: Khi một dòng code lỗi có thể làm gián đoạn cả ca bán hàng.',
      subtitle: 'Freelance Developer · Hệ thống POS, Web App & CMS Server',
      badge: '10 nhân sự sử dụng hằng ngày',
      imageCaption: 'Hệ sinh thái quản trị bán hàng & nhân sự được thiết kế cho nhịp vận hành thực tế tại 11Sport.',
      storyParagraphs: [
        'Bước ngoặt chuyển từ bài tập lớn sang **sản phẩm vận hành thật**: tự tay xây dựng trọn gói **POS tại quầy, Web App và CMS Server** cho **11Sport**.',
        'Hệ thống phục vụ liên tục **10 nhân sự mỗi ngày** từ bán hàng, **báo cáo doanh thu** đến **quản lý nhân viên** — làm việc trực tiếp 1-1 với khách hàng từ lấy yêu cầu đến bàn giao và hỗ trợ.',
      ],
      quote:
        '“Làm freelance cho 11Sport dạy tôi một bài học không sách vở nào có: người dùng cuối không quan tâm bạn dùng thư viện gì — họ chỉ cần bấm thanh toán nhanh, số doanh thu khớp từng đồng và hệ thống không bao giờ đứng giữa giờ cao điểm.”',
      pillars: [
        {
          id: 'pos-cms',
          tabLabel: 'POS · Web · CMS',
          heading: 'Kiến trúc đồng bộ ba lớp cho vận hành tại quầy và quản trị từ xa',
          summary:
            'Kết nối liền mạch giữa thiết bị bán hàng POS, giao diện Web và CMS Server trung tâm để mọi giao dịch và thay đổi tồn kho/vận hành được cập nhật nhất quán.',
          bullets: [
            'Xây dựng toàn bộ hệ thống quản lý all-in-one: POS bán hàng, Web App quản trị và CMS Server xử lý dữ liệu tập trung.',
            'Thiết kế luồng thao tác gọn, ít bước bấm để 10 nhân sự làm quen nhanh và sử dụng trơn tru mỗi ngày.',
            'Đảm bảo dữ liệu giữa điểm bán và hệ thống quản trị đồng bộ tin cậy, hạn chế sai sót thủ công.',
          ],
          architectureTags: ['POS System', 'Web App', 'CMS Server', 'RESTful API'],
        },
        {
          id: 'revenue',
          tabLabel: 'Doanh thu',
          heading: 'Theo dõi bán hàng và báo cáo doanh thu minh bạch theo thời gian thực',
          summary:
            'Chuyển những sổ sách rời rạc thành hệ thống ghi nhận giao dịch và tổng hợp báo cáo giúp chủ cửa hàng nắm bắt tình hình kinh doanh ngay lập tức.',
          bullets: [
            'Phát triển tính năng ghi nhận đơn hàng, theo dõi dòng tiền và tổng hợp doanh thu chi tiết.',
            'Xây dựng màn hình báo cáo giúp đối chiếu số liệu bán hàng rõ ràng theo ngày và theo hoạt động vận hành.',
            'Giảm thời gian tổng kết cuối ngày cho đội ngũ cửa hàng.',
          ],
          architectureTags: ['Revenue Tracking', 'Sales Reporting', 'CMS Logic'],
        },
        {
          id: 'staff-client',
          tabLabel: 'Nhân sự & Khách',
          heading: 'Quản lý đội ngũ 10 người và đồng hành End-to-End từ yêu cầu đến hỗ trợ',
          summary:
            'Không chỉ code theo bản mô tả sẵn, tôi đóng vai trò cầu nối kỹ thuật — trực tiếp lắng nghe bài toán kinh doanh và biến nó thành phần mềm sống.',
          bullets: [
            'Phát triển phân hệ quản lý nhân sự phục vụ điều hành và theo dõi công việc hằng ngày.',
            'Làm việc trực tiếp với khách hàng từ khâu thu thập yêu cầu (requirements gathering), thiết kế giải pháp đến bàn giao.',
            'Tiếp tục hỗ trợ kỹ thuật (ongoing support), tinh chỉnh dựa trên phản hồi thực tế của nhân viên khi vận hành.',
          ],
          architectureTags: ['Staff Management', 'Requirements', 'Delivery & Support'],
        },
      ],
    },
    chapter3: {
      kicker: 'CHƯƠNG 03 // LÊN APP STORE',
      title: 'Mebi Farm: Đưa sản phẩm thương mại điện tử Flutter chạm tay người dùng iOS & Android.',
      subtitle: 'MebiSoft · Mobile Software Engineer (Flutter)',
      period: '02/2026 — 05/2026',
      appStoreLabel: 'Đã phát hành trên App Store',
      imageCaption: 'Ứng dụng thương mại điện tử Mebi Farm — trải nghiệm mua sắm mượt mà trên cả iOS và Android.',
      storyParagraphs: [
        'Từ **02/2026 — 05/2026** tại **MebiSoft**, tôi phát triển và bảo trì **Mebi Farm** — ứng dụng **Flutter e-commerce (iOS & Android)** phát hành chính thức trên **App Store**.',
        'Phụ trách các màn hình **Catalog, Cart, Checkout**, đồng bộ **Backend API** (sản phẩm, đơn hàng, người dùng) và phối hợp cùng **Design & Backend** để giao hàng đúng hạn.',
      ],
      quote:
        '“Khoảnh khắc thấy ứng dụng mình tham gia xây dựng xuất hiện chính thức trên App Store là lúc tôi hiểu giá trị của sự phối hợp nhịp nhàng giữa Mobile, Design và Backend.”',
      architectureBlocks: [
        {
          title: 'Responsive UI · Catalog, Cart & Checkout',
          description:
            'Xây dựng hệ thống màn hình thương mại điện tử cốt lõi thích ứng tốt trên đa dạng thiết bị iOS và Android: duyệt danh mục sản phẩm, quản lý giỏ hàng và hoàn tất quy trình đặt hàng.',
          tags: ['Flutter', 'iOS & Android', 'Responsive UI'],
        },
        {
          title: 'Đồng bộ dữ liệu thời gian thực qua Backend API',
          description:
            'Tích hợp API đồng bộ thông tin sản phẩm, trạng thái đơn hàng và hồ sơ người dùng, xử lý các trạng thái loading/error cẩn thận để tránh gãy trải nghiệm mua sắm.',
          tags: ['RESTful API', 'Data Sync', 'State Management'],
        },
        {
          title: 'Phối hợp liên phòng ban đúng tiến độ',
          description:
            'Trao đổi trực tiếp với đội Design và Backend xuyên suốt sprint để giải quyết sớm các điểm nghẽn về API contract và chi tiết giao diện trước ngày phát hành.',
          tags: ['Design Collaboration', 'Backend Sync', 'On-schedule Release'],
        },
      ],
      collaborationNote:
        'Kết quả thực tế: Mebi Farm vận hành ổn định trên iOS & Android và được phát hành chính thức trên App Store.',
    },
    chapter4: {
      kicker: 'CHƯƠNG 04 // KHI SẢN PHẨM GẶP AI',
      title: 'Soarig Việt Nam: Từ game trí tuệ thời gian thực đến ứng dụng dịch thuật AI đa phương thức.',
      subtitle: 'Soarig Viet Nam · Flutter & AI Integration Engineer',
      period: '06/2026 — 10/2026',
      imageCaption: 'Hai thái cực sản phẩm tại Soarig Việt Nam: trò chơi Millionaria Quiz và ứng dụng AI Translate xử lý giọng nói — tài liệu.',
      storyParagraphs: [
        'Từ **06/2026 — 10/2026** tại **Soarig Việt Nam**, tôi giải hai bài toán đối lập: game trí tuệ **Millionaria Quiz** và ứng dụng **AI Translate** đa phương thức.',
        'Tích hợp chuỗi **Voice-to-Text → Text-to-Speech → OCR** đa ngôn ngữ, đồng thời **tối ưu hiệu năng xử lý audio/text lớn** và kiểm thử ổn định trước khi release.',
      ],
      quote:
        '“Tích hợp AI vào app mobile không chỉ là gọi một API là xong — phần khó nhất là kiểm soát hiệu năng khi dữ liệu âm thanh và tài liệu phình to trên thiết bị người dùng.”',
      projects: [
        {
          id: 'millionaria',
          tabLabel: 'Millionaria Quiz',
          badge: 'Flutter Game',
          name: 'Millionaria Quiz — Trò chơi hỏi đáp tương tác',
          lead: 'Xây dựng trọn vẹn trải nghiệm game “Ai là triệu phú” trên nền tảng Flutter với độ phản hồi mượt mà và luật chơi chặt chẽ.',
          deepDive: [
            'Thiết kế state machine cho vòng chơi: hiển thị câu hỏi, xác nhận đáp án, chuyển mốc thưởng và xử lý kết thúc phiên chơi không sai sót.',
            'Xây dựng hệ thống câu hỏi có cấu trúc, cơ chế tính điểm chính xác và bảng xếp hạng (Leaderboard) cập nhật kết quả người chơi.',
            'Tối ưu trải nghiệm chuyển cảnh và phản hồi thao tác để giữ nhịp hồi hộp đặc trưng của trò chơi.',
          ],
          highlights: ['Game Logic', 'Question System', 'Scoring Engine', 'Leaderboard'],
          stack: ['Flutter', 'Dart', 'State Architecture'],
        },
        {
          id: 'aitranslate',
          tabLabel: 'AI Translate',
          badge: 'Voice · OCR · TTS',
          name: 'AI Translate — Dịch thuật đa ngôn ngữ Voice → Text → Document',
          lead: 'Ứng dụng AI đa phương thức giúp chuyển giọng nói thành văn bản dịch, đọc lại bằng giọng nói và trích xuất nội dung từ tài liệu quét.',
          deepDive: [
            'Tích hợp đồng bộ ba nhóm API trí tuệ nhân tạo: Voice-to-Text (nhận diện giọng nói), Text-to-Speech (phát âm bản dịch) và OCR / Document-Scan.',
            'Thiết kế luồng chuyển đổi liên hoàn từ giọng nói sang tài liệu có cấu trúc phục vụ nhiều ngôn ngữ.',
            'Tối ưu hiệu năng khi xử lý tệp âm thanh và khối lượng văn bản lớn; thực hiện debug và kiểm thử toàn diện để đảm bảo độ ổn định trước bản phát hành.',
          ],
          highlights: ['Voice-to-Text', 'Text-to-Speech', 'OCR Document Scan', 'Large Data Performance'],
          stack: ['Flutter', 'STT / TTS APIs', 'OCR APIs', 'Performance Tuning'],
        },
      ],
    },
    chapter5: {
      kicker: 'CHƯƠNG 03 // LÀM VIỆC CÙNG AI & TỰ ĐỘNG HÓA',
      title: 'Biến AI thành đồng đội kỹ thuật — từ dòng code đến quy trình tự động hóa.',
      subtitle: 'AI-Assisted Engineering & n8n Automation',
      imageCaption: 'Kết hợp Claude trong phát triển phần mềm và n8n để nối các dịch vụ tự động hóa.',
      storyParagraphs: [
        'AI là đồng đội kỹ thuật mỗi ngày: dùng **Claude** để viết code sạch hơn, review trường hợp biên, debug nhanh và so sánh giải pháp công nghệ.',
        'Kết hợp **n8n + AI** để tự động hóa quy trình lặp lại giữa nhiều dịch vụ, đồng thời tích hợp trực tiếp **STT, TTS, OCR** vào app **Flutter**.',
      ],
      quote:
        '“Kỹ sư giỏi thời đại AI không viết code một mình — họ biết đặt câu hỏi đúng, kiểm chứng chặt chẽ và tự động hóa phần lặp lại để dồn sức cho trải nghiệm sản phẩm.”',
      pillars: [
        {
          title: '01 · AI-Assisted Development',
          description:
            'Sử dụng Claude và công cụ AI hằng ngày để viết mã sạch hơn, tự review các trường hợp biên (edge cases) và khoanh vùng bug nhanh gấp nhiều lần.',
          tags: ['Claude', 'Code Review', 'Fast Debugging'],
        },
        {
          title: '02 · Tự động hóa với n8n & AI',
          description:
            'Xây dựng các luồng workflow bằng n8n kết nối API và tác vụ xử lý thông minh nhằm tự động hóa quy trình lặp lại giữa nhiều dịch vụ.',
          tags: ['n8n', 'Workflow Automation', 'Service Integration'],
        },
        {
          title: '03 · Nghiên cứu & So sánh giải pháp nhanh',
          description:
            'Dùng AI như một cộng sự nghiên cứu: tổng hợp tài liệu công nghệ mới, đối chiếu trade-off kiến trúc và học nhanh những công cụ chưa từng chạm tới.',
          tags: ['Tech Research', 'Solution Trade-offs', 'Rapid Learning'],
        },
        {
          title: '04 · Tích hợp AI vào sản phẩm Flutter',
          description:
            'Không chỉ dùng AI bên ngoài, tôi đã trực tiếp tích hợp Voice-to-Text, Text-to-Speech và OCR vào ứng dụng Flutter chạy thật cho người dùng.',
          tags: ['STT', 'TTS', 'OCR', 'Mobile AI'],
        },
      ],
    },
    chapter6: {
      kicker: 'CHƯƠNG 04 // BỘ CÔNG CỤ KỸ THUẬT',
      title: 'Mỗi công nghệ trong danh sách này đều gắn với một bài toán thật đã từng giải.',
      subtitle: 'Chọn nhóm kỹ năng để xem cách tôi áp dụng vào sản phẩm',
      storyLead:
        'Thay vì liệt kê từ khóa rời rạc, đây là bản đồ công cụ tôi sử dụng xuyên suốt từ lớp giao diện đa nền tảng, tầng dữ liệu Firebase/CMS đến tự động hóa quy trình.',
      categories: [
        {id: 'all', label: 'Tất cả'},
        {id: 'mobile', label: 'Mobile & Web'},
        {id: 'backend', label: 'Backend & Dữ liệu'},
        {id: 'ai', label: 'AI & Tự động hóa'},
        {id: 'craft', label: 'Quy trình & Sản phẩm'},
      ],
      items: [
        {
          name: 'Flutter & Dart',
          category: 'mobile',
          role: 'Ngôn ngữ & Framework chủ lực',
          story:
            'Xây dựng Mebi Farm (iOS & Android trên App Store), Millionaria Quiz và AI Translate. Nắm chắc cấu trúc widget, quản lý state và tối ưu hiệu năng khi xử lý dữ liệu lớn.',
        },
        {
          name: 'iOS, Android & Web',
          category: 'mobile',
          role: 'Nền tảng triển khai đa thiết bị',
          story:
            'Phát triển ứng dụng cross-platform thích ứng nhiều kích thước màn hình từ điện thoại cầm tay đến web app quản trị của hệ thống 11Sport.',
        },
        {
          name: 'Firebase (Auth, Firestore, Cloud Functions)',
          category: 'backend',
          role: 'Backend Serverless & Real-time',
          story:
            'Triển khai xác thực người dùng, lưu trữ dữ liệu thời gian thực và xử lý logic phía server gọn nhẹ bằng Cloud Functions.',
        },
        {
          name: 'CMS & Server-side Systems',
          category: 'backend',
          role: 'Hệ thống quản trị trung tâm',
          story:
            'Thiết kế và vận hành CMS Server cho 11Sport, phục vụ đồng bộ dữ liệu bán hàng, doanh thu và quản lý đội ngũ 10 nhân viên.',
        },
        {
          name: 'RESTful API Integration',
          category: 'backend',
          role: 'Giao tiếp Client — Server',
          story:
            'Tích hợp API đồng bộ sản phẩm, đơn hàng và người dùng tại MebiSoft cũng như các API giọng nói/OCR ở Soarig Việt Nam.',
        },
        {
          name: 'Claude & AI Tools',
          category: 'ai',
          role: 'Phát triển & Nghiên cứu tăng tốc',
          story:
            'Ứng dụng hằng ngày để viết code, review logic, debug và so sánh giải pháp công nghệ với tốc độ học hỏi cao.',
        },
        {
          name: 'n8n Workflows',
          category: 'ai',
          role: 'Tự động hóa dịch vụ',
          story:
            'Thiết kế các workflow kết hợp n8n và AI để tự động hóa công việc lặp lại và kết nối nhiều hệ thống với nhau.',
        },
        {
          name: 'POS System Development & Git',
          category: 'craft',
          role: 'Kỹ thuật sản phẩm & Quản lý mã nguồn',
          story:
            'Xây dựng hệ thống POS dùng hằng ngày tại cửa hàng; sử dụng Git chuẩn mực khi phối hợp cùng đội ngũ Design và Backend.',
        },
      ],
    },
    chapter7: {
      kicker: 'CHƯƠNG 05 // CHƯƠNG TIẾP THEO',
      title: 'Sẵn sàng học hỏi từ các chuyên gia và trưởng thành qua những sản phẩm có hàng triệu điểm chạm.',
      subtitle: 'Khép lại bản tóm tắt quá khứ — mở ra lời mời hợp tác cho chặng đường mới',
      storyParagraphs: [
        'Từ **POS cho 10 nhân sự**, **Mebi Farm trên App Store** đến ứng dụng **AI tại Soarig** — điểm chung là luôn hướng tới **sản phẩm thật, người dùng thật**.',
        'Bước tiếp theo, tôi muốn rèn luyện trong môi trường kỹ thuật tiêu chuẩn cao để học hỏi từ các chuyên gia và tạo giá trị thực tế.',
      ],
      momoHighlightTitle: 'Định hướng mục tiêu',
      momoHighlightBody:
        'Mong muốn gia nhập môi trường kỹ thuật chuyên nghiệp để **học hỏi từ các kỹ sư giàu kinh nghiệm**, nâng cao tiêu chuẩn chất lượng code và trực tiếp **đóng góp vào những sản phẩm thật phục vụ hàng triệu người dùng**.',
      contactHeading: 'Kết nối với Nguyễn Ngọc Bảo',
      contactCards: [
        {
          id: 'email',
          label: 'Email',
          value: 'baonguyendng123@gmail.com',
          href: 'mailto:baonguyendng123@gmail.com',
          copyable: true,
        },
        {
          id: 'phone',
          label: 'Điện thoại',
          value: '0934858724',
          href: 'tel:0934858724',
          copyable: true,
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'github.com/nguynbao',
          href: 'https://github.com/nguynbao',
          copyable: false,
        },
        {
          id: 'location',
          label: 'Địa chỉ',
          value: 'Phường Sơn Trà, TP. Đà Nẵng',
          copyable: false,
        },
      ],
      copiedToast: 'Đã sao chép vào clipboard',
      replayCta: 'Đọc lại từ Chương 00',
      githubCta: 'Mở GitHub (@nguynbao)',
    },
  },
  en: {
    nav: {
      brand: 'Bao.dev',
      brandSub: 'Software Engineer Trainee',
      chaptersLabel: 'Chapters',
      chapterDrawerTitle: 'The 6-Chapter Journey',
      chapterDrawerSubtitle: 'Scroll once or pick any chapter to jump directly.',
      prevChapter: 'Previous',
      nextChapter: 'Next Chapter',
      keyboardHint: 'Scroll once, swipe, or press ↑ ↓ to switch chapters',
      themeDark: 'Dark',
      themeLight: 'Light',
      switchToEn: 'EN',
      switchToVi: 'VI',
      progressLabel: 'Story progress',
    },
    chaptersMeta: [
      {index: 0, code: '00', slug: 'prologue', shortTitle: 'Prologue', era: 'Da Nang'},
      {index: 1, code: '01', slug: 'beginning', shortTitle: 'Beginning', era: '2022 — 2026'},
      {index: 2, code: '02', slug: 'projects', shortTitle: 'Real Projects', era: '11Sport · Mebi · Soarig'},
      {index: 3, code: '03', slug: 'ai-workflow', shortTitle: 'AI & n8n', era: 'Workflow'},
      {index: 4, code: '04', slug: 'toolkit', shortTitle: 'Toolkit', era: 'Tech Stack'},
      {index: 5, code: '05', slug: 'next-chapter', shortTitle: 'Next', era: 'Vision & Contact'},
    ],
    chapter0: {
      kicker: 'CHAPTER 00 // PROLOGUE',
      badge: 'Ready to build real products with high-craft teams',
      name: 'Nguyễn Ngọc Bảo',
      role: 'Software Engineer Trainee · Flutter, Web & AI Automation',
      headline: 'I build real products people rely on every day — not just code that compiles.',
      subheadline:
        'From Vietnam Aviation Academy to an all-in-one POS system used daily by 10 staff, an App Store e-commerce release at MebiSoft, and AI-integrated Flutter products at Soarig Viet Nam.',
      storyLead:
        'Started in Da Nang with one goal—turning code into real-world impact: a **POS system for 10 daily staff**, **Mebi Farm on the App Store**, multimodal **AI apps**, and **Claude + n8n** automation.',
      ctaPrimary: 'Start the Story',
      ctaSecondary: 'Get in Touch',
      portraitCaptionTitle: 'Nguyễn Ngọc Bảo',
      portraitCaptionSub: 'Son Tra Ward, Da Nang City · Flutter & Web Engineer',
      stats: [
        {
          value: '7.8',
          numericValue: 7.8,
          decimals: 1,
          label: 'University GPA',
          detail: '3rd-term scholarship across all cohorts — Vietnam Aviation Academy',
        },
        {
          value: '10',
          numericValue: 10,
          decimals: 0,
          label: 'Daily Active Staff Users',
          detail: 'All-in-one POS, Web & CMS server built independently for 11Sport',
        },
        {
          value: 'App Store',
          label: 'Production Mobile Release',
          detail: 'Mebi Farm — Cross-platform Flutter iOS & Android app at MebiSoft',
        },
        {
          value: 'AI-First',
          label: 'Modern Dev Workflow',
          detail: 'Claude, n8n workflows & production STT / TTS / OCR integration',
        },
      ],
    },
    chapter1: {
      kicker: 'CHAPTER 01 // THE BEGINNING (2022 — 2026)',
      title: 'A disciplined academic foundation paired with an early bias toward shipping.',
      subtitle: 'Vietnam Aviation Academy · Bachelor of Information Technology',
      imageCaption: 'From Da Nang to university labs — where systems thinking took shape.',
      storyParagraphs: [
        'Studying Information Technology at **Vietnam Aviation Academy (2022–2026)** built my foundation in computer science and reliable system design.',
        'With a **7.8 / 10 GPA** and a **3rd-term all-cohort scholarship**, I focused on **Flutter & Web** to ship cross-platform (**iOS, Android, Web**) products backed by **Firebase** and **RESTful APIs**.',
      ],
      quote:
        '“A scholarship is just a milestone on paper; what mattered most was building the habit of learning fast, testing assumptions, and finishing what I start.”',
      educationCard: {
        school: 'Vietnam Aviation Academy',
        degree: 'Bachelor of Information Technology',
        period: '2022 — 2026',
        gpaLabel: 'Cumulative Average Score',
        gpaValue: '7.8 / 10',
        scholarshipTitle: 'Third-Term All-Cohort Scholarship',
        scholarshipDetail: 'Awarded for academic excellence among students across all cohorts.',
      },
      milestones: [
        {
          title: 'Cross-Platform Craft',
          description:
            'Focused on Dart & Flutter to deliver responsive, native-feeling experiences across iOS, Android, and Web.',
          tags: ['Dart', 'Flutter', 'Cross-platform'],
        },
        {
          title: 'Pragmatic Cloud & APIs',
          description:
            'Built end-to-end flows backed by Firebase Auth, Firestore, Cloud Functions, and clean RESTful API contracts.',
          tags: ['Firebase', 'RESTful API', 'Cloud Functions'],
        },
        {
          title: 'AI-Accelerated Learning',
          description:
            'Used AI tools to research unfamiliar frameworks, compare architectural trade-offs, and review code before shipping.',
          tags: ['Claude', 'Research', 'Git'],
        },
      ],
    },
    chapter2: {
      kicker: 'CHAPTER 02 // FIRST REAL PRODUCT',
      title: '11Sport: Where a single bug could stall a busy retail shift.',
      subtitle: 'Freelance Developer · All-in-One POS, Web & CMS Server System',
      badge: 'Used daily by 10 staff',
      imageCaption: 'End-to-end retail operations suite engineered for real daily store workflows at 11Sport.',
      storyParagraphs: [
        'Moving from student projects to full product ownership: I architected an all-in-one **POS, Web App, and CMS Server** for **11Sport**.',
        'Used daily by **10 staff** for sales, **revenue reporting**, and **staff operations**—collaborating directly with the client from discovery to delivery and ongoing support.',
      ],
      quote:
        '“11Sport taught me what real software ownership feels like: end users don’t care about your tech stack—they care that checkout is instant, revenue reports are exact, and the system stays rock-solid during peak hours.”',
      pillars: [
        {
          id: 'pos-cms',
          tabLabel: 'POS · Web · CMS',
          heading: 'Three-part synchronized architecture for counter sales and central control',
          summary:
            'Unified the point-of-sale terminal, web interface, and CMS server so daily store operations stayed consistent and traceable.',
          bullets: [
            'Built an all-in-one management system combining POS, web app, and CMS server.',
            'Designed clear, low-friction workflows adopted daily by 10 staff members.',
            'Maintained reliable synchronization between front-counter transactions and server-side records.',
          ],
          architectureTags: ['POS System', 'Web App', 'CMS Server', 'RESTful API'],
        },
        {
          id: 'revenue',
          tabLabel: 'Revenue',
          heading: 'Transparent sales tracking and business revenue reporting',
          summary:
            'Replaced fragmented manual tracking with structured sales recording and actionable revenue reports for business owners.',
          bullets: [
            'Developed revenue management features to record sales accurately and generate business reports.',
            'Enabled clear daily operational visibility across transactions and revenue totals.',
            'Streamlined end-of-day reconciliation for store staff and management.',
          ],
          architectureTags: ['Revenue Tracking', 'Sales Reporting', 'Server Logic'],
        },
        {
          id: 'staff-client',
          tabLabel: 'Staff & Client',
          heading: 'Empowering 10 staff members with direct end-to-end client collaboration',
          summary:
            'Acted as both engineer and product partner—from initial discovery conversations through deployment and ongoing iteration.',
          bullets: [
            'Built staff management features to coordinate employees and day-to-day store operations.',
            'Partnered directly with the client from requirements gathering to final delivery.',
            'Provided ongoing maintenance and practical improvements driven by real staff feedback.',
          ],
          architectureTags: ['Staff Management', 'Client Discovery', 'Ongoing Support'],
        },
      ],
    },
    chapter3: {
      kicker: 'CHAPTER 03 // SHIPPING TO THE APP STORE',
      title: 'Mebi Farm: Delivering a cross-platform e-commerce experience to real shoppers.',
      subtitle: 'MebiSoft · Flutter Mobile Engineer',
      period: '2/2026 — 5/2026',
      appStoreLabel: 'Live on the App Store',
      imageCaption: 'Mebi Farm — responsive Flutter e-commerce storefront crafted for both iOS and Android.',
      storyParagraphs: [
        'From **2/2026 — 5/2026** at **MebiSoft**, I developed and maintained **Mebi Farm**—a **Flutter e-commerce app (iOS & Android)** shipped to the **App Store**.',
        'Built responsive **Catalog, Cart, and Checkout** flows synced with **Backend APIs**, collaborating closely with **Design & Backend** to ship on schedule.',
      ],
      quote:
        '“Seeing Mebi Farm go live on the App Store showed me how great mobile engineering is a team sport between UI craft, solid backend APIs, and disciplined delivery.”',
      architectureBlocks: [
        {
          title: 'Responsive UI · Catalog, Cart & Checkout',
          description:
            'Crafted responsive Flutter screens across product discovery, shopping cart management, and checkout flows for both iOS and Android form factors.',
          tags: ['Flutter', 'iOS & Android', 'Responsive UI'],
        },
        {
          title: 'Backend API Synchronization',
          description:
            'Integrated RESTful backend APIs to keep product inventory, order states, and user account data synchronized with graceful loading and error handling.',
          tags: ['RESTful API', 'Data Sync', 'E-commerce'],
        },
        {
          title: 'Cross-Team Sprint Execution',
          description:
            'Collaborated closely with Design and Backend teammates to align UI polish with API readiness and deliver the product on schedule.',
          tags: ['Design Sync', 'Backend Alignment', 'App Store Release'],
        },
      ],
      collaborationNote:
        'Outcome: Shipped and maintained Mebi Farm on Flutter (iOS & Android) and published to the App Store on schedule.',
    },
    chapter4: {
      kicker: 'CHAPTER 04 // GAMES, AUDIO & AI AT SCALE',
      title: 'Soarig Viet Nam: From real-time quiz mechanics to multimodal AI translation.',
      subtitle: 'Soarig Viet Nam · Flutter & AI Integration Engineer',
      period: '6/2026 — 10/2026',
      imageCaption: 'Two contrasting product challenges at Soarig Viet Nam: Millionaria Quiz and AI Translate.',
      storyParagraphs: [
        'From **6/2026 — 10/2026** at **Soarig Viet Nam**, I built two distinct products: the **Millionaria Quiz** game and the **AI Translate** multimodal app.',
        'Orchestrated **Voice-to-Text → Text-to-Speech → OCR** pipelines while **optimizing large audio/text performance** and pre-release stability.',
      ],
      quote:
        '“Integrating AI APIs is the easy part; engineering smooth mobile performance when users feed in large audio files and multi-page documents is where real craft lives.”',
      projects: [
        {
          id: 'millionaria',
          tabLabel: 'Millionaria Quiz',
          badge: 'Flutter Game',
          name: 'Millionaria Quiz — Interactive Trivia Experience',
          lead: 'Engineered a "Who Wants to Be a Millionaire" mobile quiz game in Flutter from core rules to competitive rankings.',
          deepDive: [
            'Implemented full game-state logic: question progression, answer validation, prize tiers, and clean round transitions.',
            'Built the structured question system, scoring logic, and player leaderboard.',
            'Kept UI transitions crisp and predictable across fast taps and edge-case interruptions.',
          ],
          highlights: ['Game Logic', 'Question System', 'Scoring Engine', 'Leaderboard'],
          stack: ['Flutter', 'Dart', 'Game State'],
        },
        {
          id: 'aitranslate',
          tabLabel: 'AI Translate',
          badge: 'Voice · OCR · TTS',
          name: 'AI Translate — Multi-Language Voice-to-Text-to-Document',
          lead: 'Multimodal Flutter translation app bridging spoken audio, scanned documents, and synthesized speech across languages.',
          deepDive: [
            'Integrated Voice-to-Text, Text-to-Speech, and OCR/document-scan APIs into a cohesive multi-language workflow.',
            'Built end-to-end voice-to-text-to-document pipelines designed for everyday usability.',
            'Profiled and optimized performance when processing large audio and text payloads, followed by thorough debugging and pre-release stability testing.',
          ],
          highlights: ['Voice-to-Text', 'Text-to-Speech', 'OCR Document Scan', 'Performance Optimization'],
          stack: ['Flutter', 'STT / TTS APIs', 'OCR APIs', 'Stability Testing'],
        },
      ],
    },
    chapter5: {
      kicker: 'CHAPTER 03 // AI & AUTOMATION',
      title: 'Using AI not as a buzzword, but as a daily engineering amplifier.',
      subtitle: 'Claude-Assisted Engineering & n8n Service Automation',
      imageCaption: 'Pairing Claude-assisted coding and research with n8n automation workflows.',
      storyParagraphs: [
        'AI is my daily engineering multiplier: using **Claude** to write cleaner code, stress-test edge cases in review, debug faster, and compare technical trade-offs.',
        'Pairing **n8n + AI** to automate repetitive service workflows, while shipping **STT, TTS, and OCR** directly inside **Flutter** apps.',
      ],
      quote:
        '“Modern engineers compound their impact by automating repetitive glue work with n8n and AI, freeing focus for reliability, speed, and user craft.”',
      pillars: [
        {
          title: '01 · AI-Assisted Development',
          description:
            'Use Claude and AI tools daily to write cleaner code, stress-test edge cases during code review, and isolate bugs faster.',
          tags: ['Claude', 'Code Review', 'Debugging'],
        },
        {
          title: '02 · n8n Workflow Automation',
          description:
            'Design automation pipelines combining n8n and AI to connect third-party services and eliminate repetitive operational tasks.',
          tags: ['n8n', 'Automation', 'Service Glue'],
        },
        {
          title: '03 · Rapid Technical Research',
          description:
            'Leverage AI to survey new technologies, compare implementation approaches objectively, and ramp up quickly on new stacks.',
          tags: ['Tech Research', 'Trade-off Analysis', 'Fast Ramp-up'],
        },
        {
          title: '04 · In-App AI Integration',
          description:
            'Shipped real AI capabilities—Voice-to-Text, Text-to-Speech, and OCR/document scanning—inside production Flutter apps.',
          tags: ['STT', 'TTS', 'OCR', 'Flutter'],
        },
      ],
    },
    chapter6: {
      kicker: 'CHAPTER 04 // THE ENGINEERING TOOLKIT',
      title: 'Every skill here is backed by a real system shipped to real users.',
      subtitle: 'Filter by layer to see how each tool fits into my workflow',
      storyLead:
        'Instead of a static checklist, explore how each language, platform, backend service, and automation tool was applied across 11Sport, MebiSoft, and Soarig Viet Nam.',
      categories: [
        {id: 'all', label: 'All'},
        {id: 'mobile', label: 'Mobile & Web'},
        {id: 'backend', label: 'Backend & Data'},
        {id: 'ai', label: 'AI & Automation'},
        {id: 'craft', label: 'Delivery & Craft'},
      ],
      items: [
        {
          name: 'Flutter & Dart',
          category: 'mobile',
          role: 'Primary Cross-Platform Stack',
          story:
            'Powered Mebi Farm (iOS & Android on App Store), Millionaria Quiz, and AI Translate—with strong attention to responsive UI and large-payload performance.',
        },
        {
          name: 'iOS, Android & Web',
          category: 'mobile',
          role: 'Multi-Platform Delivery',
          story:
            'Built mobile experiences for consumer shoppers and responsive web interfaces for daily retail store operations at 11Sport.',
        },
        {
          name: 'Firebase (Auth, Firestore, Cloud Functions)',
          category: 'backend',
          role: 'Serverless Cloud Backend',
          story:
            'Implemented authentication flows, real-time Firestore data models, and lightweight server-side triggers via Cloud Functions.',
        },
        {
          name: 'CMS & Server-Side Systems',
          category: 'backend',
          role: 'Centralized Operations Backend',
          story:
            'Built the CMS server powering 11Sport’s POS and web app—handling daily revenue tracking, sales reports, and staff operations.',
        },
        {
          name: 'RESTful API',
          category: 'backend',
          role: 'Client-Server Integration',
          story:
            'Integrated backend APIs at MebiSoft to sync products, orders, and user state, plus AI voice and OCR APIs at Soarig Viet Nam.',
        },
        {
          name: 'Claude & AI Tools',
          category: 'ai',
          role: 'AI-Assisted Engineering',
          story:
            'Used daily for coding velocity, thorough review, debugging, and rapid comparison of technical solutions.',
        },
        {
          name: 'n8n Automation',
          category: 'ai',
          role: 'Workflow Orchestration',
          story:
            'Connected services and automated repetitive processes with n8n + AI pipelines.',
        },
        {
          name: 'POS System Development & Git',
          category: 'craft',
          role: 'Production Reliability & Collaboration',
          story:
            'Engineered POS workflows used by 10 staff daily and collaborated smoothly via Git alongside Design and Backend teams.',
        },
      ],
    },
    chapter7: {
      kicker: 'CHAPTER 05 // WHAT’S NEXT',
      title: 'Eager to learn from seasoned experts and grow through high-impact real products.',
      subtitle: 'Closing the retrospective — ready for the next chapter',
      storyParagraphs: [
        'From a **POS system for 10 daily staff** and **Mebi Farm on the App Store** to **multimodal AI at Soarig**, every project focused on **real users**.',
        'Next, I am eager to join a high-bar engineering team to learn from experienced mentors and contribute from day one.',
      ],
      momoHighlightTitle: 'Career Direction',
      momoHighlightBody:
        'Eager to join a high-bar engineering team to **learn from experienced mentors**, raise my craft in architecture and performance, and **build reliable real-world products at scale**.',
      contactHeading: 'Connect with Nguyễn Ngọc Bảo',
      contactCards: [
        {
          id: 'email',
          label: 'Email',
          value: 'baonguyendng123@gmail.com',
          href: 'mailto:baonguyendng123@gmail.com',
          copyable: true,
        },
        {
          id: 'phone',
          label: 'Phone',
          value: '0934858724',
          href: 'tel:0934858724',
          copyable: true,
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'github.com/nguynbao',
          href: 'https://github.com/nguynbao',
          copyable: false,
        },
        {
          id: 'location',
          label: 'Location',
          value: 'Son Tra Ward, Da Nang City',
          copyable: false,
        },
      ],
      copiedToast: 'Copied to clipboard',
      replayCta: 'Replay from Chapter 00',
      githubCta: 'View GitHub (@nguynbao)',
    },
  },
};
