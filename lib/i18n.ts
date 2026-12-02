export type Language = "en" | "km" | "zh";

interface Translations {
  [key: string]: {
    en: string;
    km: string;
    zh: string;
  };
}

const translations: Translations = {
  // Common
  "common.back": { en: "Back", km: "ត្រឡប់ក្រោយ", zh: "返回" },
  "common.menu": { en: "Menu", km: "ម៉ឺនុយ", zh: "菜单" },
  "common.close": { en: "Close", km: "បិទ", zh: "关闭" },
  "common.theme": { en: "Toggle dark mode", km: "ប្ដូរពណ៌ងងឹត", zh: "切换深色模式" },
  "common.language": { en: "Language", km: "ភាសា", zh: "语言" },
  "common.backToTop": { en: "Back to top", km: "ត្រឡប់ទៅខាងលើ", zh: "返回顶部" },

  // Navbar
  "nav.home": { en: "Home", km: "ទំព័រដើម", zh: "首页" },
  "nav.projects": { en: "Projects", km: "គម្រោង", zh: "项目" },
  "nav.skills": { en: "Skills", km: "ជំនាញ", zh: "技能" },
  "nav.github": { en: "GitHub", km: "GitHub", zh: "GitHub" },
  "nav.personalProjects": { en: "Projects", km: "គម្រោង", zh: "项目" },
  "nav.workExperience": { en: "Experience", km: "បទពិសោធន៍", zh: "经验" },
  "nav.myInfo": { en: "Let's Review my info", km: "តោះមើលព័ត៌មានរបស់ខ្ញុំ", zh: "查看我的信息" },
  "nav.experiences": { en: "Experiences", km: "បទពិសោធន៍", zh: "经验" },
  "nav.about": { en: "About Me", km: "អំពីខ្ញុំ", zh: "关于我" },
  "nav.contact": { en: "Contact", km: "ទំនាក់ទំនង", zh: "联系" },
  "nav.blog": { en: "Blog", km: "ប្លក់", zh: "博客" },
  "nav.readMore": { en: "Read More", km: "អានបន្ថែម", zh: "阅读更多" },

  // Hero
  "hero.greeting": { en: "Hi, I'm", km: "សួស្តី ខ្ញុំឈ្មោះ", zh: "你好，我是" },
  "hero.role": {
    en: "Software Developer & Creative Thinker",
    km: "អ្នកអភិវឌ្ឍកម្មវិធី និង អ្នកគិតប្រកបដោយការច្នៃប្រឌិត",
    zh: "软件开发者 & 创意思考者",
  },
  "hero.cta": {
    en: "View My Work",
    km: "មើលការងាររបស់ខ្ញុំ",
    zh: "查看我的作品",
  },

  // Projects
  "projects.title": {
    en: "Personal Projects",
    km: "គម្រោងផ្ទាល់ខ្លួន",
    zh: "个人项目",
  },
  "projects.code": { en: "Code", km: "កូដ", zh: "代码" },
  "projects.demo": { en: "Live Demo", km: "សាកល្បង", zh: "在线演示" },
  "projects.seeMore": { en: "See More", km: "មើលបន្ថែម", zh: "查看更多" },

  // Skills
  "skills.title": {
    en: "Skills & Technologies",
    km: "ជំនាញ និង បច្ចេកវិទ្យា",
    zh: "技能与技术",
  },
  "skills.subtitle": {
    en: "The tools and technologies I build with",
    km: "ឧបករណ៍ និងបច្ចេកវិទ្យាដែលខ្ញុំប្រើ",
    zh: "我所使用的工具与技术",
  },
  "skills.learn": {
    en: "Learn",
    km: "សិក្សា",
    zh: "了解",
  },
  "skills.seeMore": {
    en: "See More",
    km: "មើលបន្ថែម",
    zh: "查看更多",
  },
  "skills.all": {
    en: "All Skills & Technologies",
    km: "ជំនាញ និង បច្ចេកវិទ្យាទាំងអស់",
    zh: "所有技能与技术",
  },
  "skills.frontend": {
    en: "Frontend",
    km: "ផ្នែកខាងមុខ",
    zh: "前端",
  },
  "skills.backend": {
    en: "Backend",
    km: "ផ្នែកខាងក្រោយ",
    zh: "后端",
  },
  "skills.tools": {
    en: "Tools",
    km: "ឧបករណ៍",
    zh: "工具",
  },

  // Hero
  "hero.available": {
    en: "Available for Work",
    km: "អាចទទួលការងារ",
    zh: "可接受工作机会",
  },
  "hero.location": {
    en: "Phnom Penh, Cambodia",
    km: "ភ្នំពេញ កម្ពុជា",
    zh: "柬埔寨金边",
  },
  "hero.roleTitle": {
    en: "Web Development",
    km: "ការអភិវឌ្ឍវេបសាយ",
    zh: "网页开发",
  },
  "hero.rolesEyebrow": { en: "What I do", km: "អ្វីដែលខ្ញុំធ្វើ", zh: "我的工作" },
  "hero.skillsEyebrow": { en: "Tech stack", km: "បច្ចេកវិទ្យាដែលប្រើ", zh: "技术栈" },
  "hero.skillsMore": { en: "more skills", km: "ជំនាញទៀត", zh: "项更多技能" },
  "hero.view": { en: "view", km: "ការមើល", zh: "次浏览" },
  "hero.views": { en: "views", km: "ការមើល", zh: "次浏览" },
  "hero.viewsTitle": {
    en: "Times this portfolio has been viewed",
    km: "ចំនួនដងដែលផតហ្វូលីយ៉ូនេះត្រូវបានមើល",
    zh: "本作品集被浏览的次数",
  },
  "hero.viewCv": { en: "View my CV", km: "មើល CV របស់ខ្ញុំ", zh: "查看我的简历" },
  "cv.eyebrow": { en: "Curriculum Vitae", km: "ប្រវត្តិរូបសង្ខេប", zh: "个人简历" },
  "cv.title": { en: "Koeuk KOS — Junior Full-Stack Developer", km: "គឿក កស់ — អ្នកអភិវឌ្ឍ Full-Stack កម្រិតដំបូង", zh: "Koeuk KOS — 初级全栈开发者" },
  "cv.download": { en: "Download PDF", km: "ទាញយក PDF", zh: "下载 PDF" },
  "cv.openTab": { en: "Open in new tab", km: "បើកក្នុងផ្ទាំងថ្មី", zh: "在新标签页打开" },
  "cv.close": { en: "Close", km: "បិទ", zh: "关闭" },
  "hero.roles.mobile": { en: "Mobile Developer", km: "អ្នកអភិវឌ្ឍកម្មវិធីទូរសព្ទ", zh: "移动开发者" },
  "hero.roles.webDesign": { en: "Web Design", km: "រចនាវេបសាយ", zh: "网页设计" },
  "hero.roles.frontend": { en: "Frontend Developer", km: "អ្នកអភិវឌ្ឍ Frontend", zh: "前端开发者" },
  "hero.roles.backend": { en: "Backend Developer", km: "អ្នកអភិវឌ្ឍ Backend", zh: "后端开发者" },
  "hero.roles.fullstack": { en: "Junior Full-Stack Developer", km: "អ្នកអភិវឌ្ឍ Full-Stack កម្រិតដំបូង", zh: "初级全栈开发者" },
  "hero.blurb": {
    en: "I'm a software developer with over a year of experience building web applications using Laravel and Vue.js. I enjoy creating systems that are easy to use and work well, and I'm always trying to improve my skills and learn new technologies.",
    km: "ខ្ញុំជាអ្នកអភិវឌ្ឍកម្មវិធី មានបទពិសោធន៍ជាងមួយឆ្នាំក្នុងការបង្កើតកម្មវិធីវេបសាយដោយប្រើ Laravel និង Vue.js។ ខ្ញុំចូលចិត្តបង្កើតប្រព័ន្ធដែលងាយស្រួលប្រើ និងដំណើរការល្អ ហើយខ្ញុំតែងតែព្យាយាមអភិវឌ្ឍជំនាញ និងរៀនបច្ចេកវិទ្យាថ្មីៗ។",
    zh: "我是一名软件开发者，拥有一年多使用 Laravel 和 Vue.js 构建网页应用的经验。我喜欢创建易用且运行良好的系统，并一直努力提升技能、学习新技术。",
  },

  // Work Experience
  "workExperience.title": {
    en: "Work Experience",
    km: "បទពិសោធន៍ការងារ",
    zh: "工作经验",
  },
  "workExperience.start": { en: "START", km: "ចាប់ផ្តើម", zh: "开始" },
  "workExperience.present": { en: "PRESENT", km: "បច្ចុប្បន្ន", zh: "至今" },
  "workExperience.opsMobileInternship.role": {
    en: "OPS Mobile Developer (Frontend)",
    km: "Mobile Developer នៅ OPS (Frontend)",
    zh: "OPS 移动开发者 (Frontend)",
  },
  "workExperience.opsMobileInternship.period": {
    en: "Oct 2026 - Present",
    km: "តុលា 2026 - បច្ចុប្បន្ន",
    zh: "2026年10月 - 至今",
  },
  "workExperience.opsMobileInternship.description": {
    en: "Mobile developer intern at OPS, building mobile app features with the team.",
    km: "កម្មសិក្សាផ្នែក Mobile Developer នៅ OPS ដោយបង្កើតមុខងារកម្មវិធីទូរស័ព្ទជាមួយក្រុម។",
    zh: "在 OPS 担任移动开发实习生，与团队一起开发移动应用功能。",
  },
  "workExperience.internship.role": {
    en: "IT Solution Digital - Web Developer Intern (Frontend)",
    km: "IT Solution Digital - កម្មសិក្សាការី Web Developer (Frontend)",
    zh: "IT Solution Digital - Web开发实习生 (Frontend)",
  },
  "workExperience.internship.period": {
    en: "Aug 2024 - Dec 2024",
    km: "សីហា 2024 - ធ្នូ 2024",
    zh: "2024年8月 - 2024年12月",
  },
  "workExperience.internship.description": {
    en: "Frontend intern. Built UI pages and reusable components with Vue.js and Tailwind CSS, turned designs into responsive layouts that work on mobile and desktop, connected screens to backend APIs, and fixed UI bugs while learning the team's Git workflow.",
    km: "កម្មសិក្សាផ្នែក Frontend។ បង្កើតទំព័រ UI និង components ដែលប្រើឡើងវិញបាន ដោយប្រើ Vue.js និង Tailwind CSS បំលែងការរចនាទៅជា layout ដែល responsive សម្រាប់ទូរស័ព្ទ និងកុំព្យូទ័រ ភ្ជាប់ទំព័រទៅនឹង backend APIs និងជួសជុលបញ្ហា UI ព្រមទាំងរៀនលំហូរការងារ Git របស់ក្រុម។",
    zh: "前端实习生。使用 Vue.js 和 Tailwind CSS 构建 UI 页面和可复用组件，将设计稿实现为适配手机和桌面的响应式布局，对接后端 API，修复界面问题，并学习团队的 Git 工作流程。",
  },
  "workExperience.staff.role": {
    en: "VehaBooking - Full-Stack Developer (Backend + Frontend)",
    km: "VehaBooking - Full-Stack Developer (Backend + Frontend)",
    zh: "VehaBooking - 全栈开发工程师 (Backend + Frontend)",
  },
  "workExperience.staff.period": {
    en: "Dec 2024 - Aug 2026",
    km: "ធ្នូ 2024 - សីហា 2026",
    zh: "2024年12月 - 2026年8月",
  },
  "workExperience.staff.description": {
    en: "Full-stack developer on VehaBooking, Innovation Lab's travel booking platform. I build the vendor portal (Nuxt 3, shadcn-vue, Tailwind CSS) where vendors manage tours, event tickets, transport timetables, fleet, bookings and reviews, and made it mobile-first so it also runs as a Telegram Mini App. On the Laravel and Vue admin I built dashboard analytics, review replies and login security.",
    km: "អ្នកអភិវឌ្ឍ Full-stack លើ VehaBooking ដែលជាវេទិកាកក់ការធ្វើដំណើររបស់ Innovation Lab។ ខ្ញុំបង្កើត vendor portal (Nuxt 3, shadcn-vue, Tailwind CSS) ដែលអ្នកលក់គ្រប់គ្រងដំណើរកម្សាន្ត សំបុត្រព្រឹត្តិការណ៍ កាលវិភាគដឹកជញ្ជូន យានយន្ត ការកក់ និងការវាយតម្លៃ ហើយរចនាឱ្យប្រើលើទូរស័ព្ទជាចម្បង និងដំណើរការជា Telegram Mini App ផងដែរ។ នៅលើផ្ទាំងគ្រប់គ្រង Laravel និង Vue ខ្ញុំបានបង្កើតការវិភាគលើ dashboard ការឆ្លើយតបការវាយតម្លៃ និងសុវត្ថិភាពការចូលប្រើ។",
    zh: "在 Innovation Lab 的旅游预订平台 VehaBooking 担任全栈开发。负责开发供应商门户（Nuxt 3、shadcn-vue、Tailwind CSS），供应商可在其中管理旅游产品、活动门票、交通时刻表、车队、订单和评价，并以移动端优先设计，同时可作为 Telegram 小程序（Mini App）运行。在 Laravel 和 Vue 管理后台中，开发了仪表板数据分析、评价回复和登录安全功能。",
  },
  "workExperience.view": {
    en: "View",
    km: "មើល",
    zh: "查看",
  },
  "skills.backHome": {
    en: "Back to Home",
    km: "ត្រឡប់ទំព័រដើម",
    zh: "返回首页",
  },

  // Experience
  "experience.title": {
    en: "Personal Projects",
    km: "គម្រោងផ្ទាល់ខ្លួន",
    zh: "个人项目",
  },
  "experience.1.role": {
    en: "Build simple UI YouTube",
    km: "ការកសាង UI YouTube ធម្មតា",
    zh: "构建简单的 YouTube UI",
  },
  "experience.1.company": {
    en: "Java & Oracle Developer",
    km: "អ្នកបង្កើត Java & Oracle",
    zh: "Java & Oracle 开发者",
  },
  "experience.1.web_interface.title": {
    en: "🌐 Web Interface (User/Creator)",
    km: "🌐 ផ្ទាំងបណ្តាញ (អ្នកប្រើប្រាស់/អ្នកបង្កើត)",
    zh: "🌐 Web 界面（用户/创作者）",
  },
  "experience.1.web_interface.discovery.label": {
    en: "1. Discovery & Viewing",
    km: "1. ស្វែងរក និង កម្សាន្ត",
    zh: "1. 发现与观看",
  },
  "experience.1.web_interface.discovery.period": {
    en: "WEB MODULE",
    km: "ផ្នែក Web",
    zh: "WEB 模块",
  },
  "experience.1.web_interface.discovery.subheading": {
    en: "Content Delivery Network",
    km: "បណ្តាញចែកចាយមាតិកា",
    zh: "内容分发网络",
  },
  "experience.1.web_interface.discovery.homepage": {
    en: "Homepage: Browse a 4-column grid of videos with thumbnails, durations, and view counts.",
    km: "ទំព័រដើម: មើលវីដេអូជាក្រឡាចត្រង្គ៤ជួរ ជាមួយនឹងរូបភាពតំណាង រយៈពេល និងចំនួនអ្នកមើល។",
    zh: "首页：浏览4列视频网格，包含缩略图、时长和观看次数。",
  },
  "experience.1.web_interface.discovery.search": {
    en: "Search: Filter videos by keywords in titles and descriptions.",
    km: "ស្វែងរក: ត្រងវីដេអូតាមពាក្យគន្លឹះនៅក្នុងចំណងជើងនិងការពិពណ៌នា។",
    zh: "搜索：按标题和描述中的关键字过滤视频。",
  },
  "experience.1.web_interface.discovery.watch_page": {
    en: "Watch Page: Play videos, toggle Likes/Dislikes, and share video URLs to the clipboard.",
    km: "ទំព័រមើល: លេងវីដេអូ, ចូលចិត្ត/មិនចូលចិត្ត, និងចែករំលែកតំណបណ្ដាញទៅក្ដារតម្បៀតខ្ទាស់។",
    zh: "观看页面：播放视频，切换喜欢/不喜欢，并将视频URL分享到剪贴板。",
  },
  "experience.1.web_interface.discovery.subscriptions": {
    en: "Subscriptions: Follow channels to see their latest uploads in a dedicated feed.",
    km: "ការជាវ: តាមដានប៉ុស្តិ៍នានាដើម្បីមើលការបង្ហោះចុងក្រោយរបស់ពួកគេនៅក្នុងផ្ទាំងបញ្ជីពិសេស។",
    zh: "订阅：关注频道以在专用动态中查看他们的最新上传。",
  },
  "experience.1.web_interface.discovery.history": {
    en: "History: View watch history organized by date (Today, Yesterday, etc.) and clear it if needed.",
    km: "ប្រវត្តិ: មើលប្រវត្តិមើលរៀបចំតាមកាលបរិច្ឆេទ (ថ្ងៃនេះ ម្សិលមិញ ល។) និងអាចលុបបាន។",
    zh: "历史记录：按日期（今天、昨天等）查看观看历史记录，并在需要时清除。",
  },

  "experience.1.web_interface.interaction.label": {
    en: "2. Social Interaction",
    km: "2. ទំនាក់ទំនងសង្គម",
    zh: "2. 社交互动",
  },
  "experience.1.web_interface.interaction.period": {
    en: "SOCIAL",
    km: "សង្គម",
    zh: "社交",
  },
  "experience.1.web_interface.interaction.subheading": {
    en: "Community Engagement",
    km: "ការចូលរួមរបស់សហគមន៍",
    zh: "社区参与",
  },
  "experience.1.web_interface.interaction.comments": {
    en: "Comments: Post new comments, reply to existing ones, sort by 'Top' or 'Newest,' and like comments.",
    km: "មតិយោបល់: បង្ហោះមតិយោបល់ថ្មី, ឆ្លើយតប, តម្រៀបតាម 'កំពូល' ឬ 'ថ្មីបំផុត', និងចូលចិត្តមតិយោបល់។",
    zh: "评论：发布新评论，回复现有评论，按“热门”或“最新”排序，以及点赞评论。",
  },
  "experience.1.web_interface.interaction.channel_pages": {
    en: "Channel Pages: Visit any creator's public profile to see their banner, stats, and all uploaded videos.",
    km: "ទំព័រប៉ុស្តិ៍: ចូលទៅកាន់ប្រវត្តិរូបសាធារណៈរបស់អ្នកបង្កើតដើម្បីមើលបដា, ស្ថិតិ និងវីដេអូទាំងអស់។",
    zh: "频道页面：访问任何创作者的公开个人资料以查看其横幅、统计数据和所有上传的视频。",
  },

  "experience.1.web_interface.creator_tools.label": {
    en: "3. Creator Tools (YouTube Studio)",
    km: "3. ឧបករណ៍អ្នកបង្កើត",
    zh: "3. 创作者工具",
  },
  "experience.1.web_interface.creator_tools.period": {
    en: "TOOLS",
    km: "ឧបករណ៍",
    zh: "工具",
  },
  "experience.1.web_interface.creator_tools.subheading": {
    en: "Video Management System",
    km: "ប្រព័ន្ធគ្រប់គ្រងវីដេអូ",
    zh: "视频管理系统",
  },
  "experience.1.web_interface.creator_tools.upload_video": {
    en: "Upload Video: Upload .mp4 files and thumbnails. Creators can set Title, Description, Category, Tags, and Privacy.",
    km: "បង្ហោះវីដេអូ: បង្ហោះឯកសារ .mp4 និងរូបថត (Oracle BFILEs)។ អ្នកបង្កើតអាចកំណត់ចំណងជើង, ការពិពណ៌នា, ប្រភេទ និងឯកជនភាព។",
    zh: "上传视频：上传 .mp4 文件和缩略图。可以设置标题、描述、类别、标签和隐私。",
  },
  "experience.1.web_interface.creator_tools.management": {
    en: "Management: A 'Studio' view to edit video details, delete uploads, or filter videos by status.",
    km: "ការគ្រប់គ្រង: ទិដ្ឋភាព 'Studio' ដើម្បីកែសម្រួលព័ត៌មានលម្អិត, លុប, ឬត្រងវីដេអូតាមស្ថានភាព។",
    zh: "管理：提供“工作室”视图以编辑视频详细信息、删除上传的视频或按状态过滤视频。",
  },
  "experience.1.web_interface.creator_tools.analytics": {
    en: "Analytics: A dashboard showing Total Views, Watch Time, Subscriber growth, and Revenue charts.",
    km: "ការវិភាគ: តារាងបង្ហាញចំនួនមើលសរុប, ពេលវេលាមើល, រង្វាស់អ្នកជាវ, និងប្រាក់ចំណូល។",
    zh: "分析：显示总观看次数、观看时间、订阅者增长和收入图表的仪表板。",
  },
  "experience.1.web_interface.creator_tools.channel_customization": {
    en: "Channel Customization: Update personal channel branding and info.",
    km: "ការរៀបចំប៉ុស្តិ៍: ធ្វើបច្ចុប្បន្នភាពស្លាកយីហោនិងព័ត៌មានប៉ុស្តិ៍ផ្ទាល់ខ្លួន។",
    zh: "频道定制：更新个人频道品牌信息。",
  },

  "experience.1.admin_interface.title": {
    en: "🛡️ Admin Interface",
    km: "🛡️ ផ្ទាំងគ្រប់គ្រង",
    zh: "🛡️ 管理界面",
  },
  "experience.1.admin_interface.overview.label": {
    en: "1. Platform Overview (Dashboard)",
    km: "1. ទិដ្ឋភាពប្រព័ន្ធទូទៅ",
    zh: "1. 平台概述",
  },
  "experience.1.admin_interface.overview.period": {
    en: "ADMIN",
    km: "អ្នកគ្រប់គ្រង",
    zh: "管理员",
  },
  "experience.1.admin_interface.overview.subheading": {
    en: "Core System Management",
    km: "ការគ្រប់គ្រងប្រព័ន្ធស្នូល",
    zh: "核心系统管理",
  },
  "experience.1.admin_interface.overview.global_stats": {
    en: "Global Stats: Real-time counts of total users, videos, views, channels, and comments.",
    km: "ស្ថិតិសកល: រាប់ចំនួនអ្នកប្រើប្រាស់ វីដេអូ អ្នកមើល ប៉ុស្តិ៍ និងមតិយោបល់ក្នុងពេលជាក់ស្តែង។",
    zh: "全局统计：实时汇总总用户数、视频数、观看次数、频道数和评论数。",
  },
  "experience.1.admin_interface.overview.visual_analytics": {
    en: "Visual Analytics: Pie and bar charts showing User distribution, Video categories, Engagement, and Privacy.",
    km: "តារាងវិភាគ: តារាងផៃនិងរបារបង្ហាញការចែកចាយអ្នកប្រើប្រាស់ ប្រភេទវីដេអូ និងការចូលរួម។",
    zh: "可视化分析：饼图和条形图显示用户分布、视频分类、互动和隐私情况。",
  },

  "experience.1.admin_interface.user_management.label": {
    en: "2. User Management",
    km: "2. គ្រប់គ្រងអ្នកប្រើប្រាស់",
    zh: "2. 用户管理",
  },
  "experience.1.admin_interface.user_management.period": {
    en: "USERS",
    km: "អ្នកប្រើប្រាស់",
    zh: "用户",
  },
  "experience.1.admin_interface.user_management.subheading": {
    en: "Full Access Control",
    km: "គ្រប់គ្រងការចូលប្រើប្រាស់ពេញលេញ",
    zh: "全面访问控制",
  },
  "experience.1.admin_interface.user_management.user_crud": {
    en: "Full CRUD: Create, View, Edit, and Delete users.",
    km: "CRUD ពេញលេញ: បង្កើត មើល កែសម្រួល និងលុបអ្នកប្រើប្រាស់។",
    zh: "完全 CRUD：创建、查看、编辑和删除用户。",
  },
  "experience.1.admin_interface.user_management.access_control": {
    en: "Access Control: Activate or Deactivate accounts. Deactivated users cannot log in.",
    km: "គ្រប់គ្រងសិទ្ធិ: បើក ឬ បិទគណនី។ អ្នកប្រើប្រាស់ដែលត្រូវបានបិទមិនអាចចូលបានទេ។",
    zh: "访问控制：激活或停用账户。停用的用户无法登录Web界面。",
  },
  "experience.1.admin_interface.user_management.role_management": {
    en: "Role Management: Assign roles like USER, MODERATOR, or ADMIN.",
    km: "ការគ្រប់គ្រងតួនាទី: ផ្ដល់តួនាទីដូចជា USER, MODERATOR, ឬ ADMIN។",
    zh: "角色管理：分配角色，如 USER、MODERATOR 或 ADMIN。",
  },

  "experience.1.admin_interface.content_moderation.label": {
    en: "3. Content Moderation & Management",
    km: "3. គ្រប់គ្រងមាតិកានិងត្រួតពិនិត្យ",
    zh: "3. 内容审核与管理",
  },
  "experience.1.admin_interface.content_moderation.period": {
    en: "MODERATION",
    km: "ការត្រួតពិនិត្យ",
    zh: "审核",
  },
  "experience.1.admin_interface.content_moderation.subheading": {
    en: "Security & Moderation",
    km: "សុវត្ថិភាព និង ការត្រួតពិនិត្យ",
    zh: "安全与审核",
  },
  "experience.1.admin_interface.content_moderation.video_crud": {
    en: "Video CRUD: Add videos manually, edit metadata, or delete content across the platform.",
    km: "CRUD វីដេអូ: បន្ថែមវីដេអូដោយដៃ, កែសម្រួល, ឬលុបមាតិកានៅទូទាំងប្រព័ន្ធ។",
    zh: "视频 CRUD：管理员可以手动添加视频、编辑任何视频的元数据或删除全平台内容。",
  },
  "experience.1.admin_interface.content_moderation.upload_queue": {
    en: "Upload Queue: A 'Manage Uploads' section to Approve or Reject videos before they become public.",
    km: "បញ្ជីបង្ហោះ: ផ្នែក 'គ្រប់គ្រងបង្ហោះ' ដើម្បីអនុម័តឬបដិសេធវីដេអូមុនពេលវាក្លាយជាសាធារណៈ។",
    zh: "上传队列：专用的“管理上传”部分，管理员可以在视频公开前批准或拒绝。",
  },
  "experience.1.admin_interface.content_moderation.metadata_control": {
    en: "Metadata Control: Manage the system's video categories, tags, and comments.",
    km: "គ្រប់គ្រងទិន្នន័យ: គ្រប់គ្រងប្រភេទវីដេអូ ស្លាក និងមតិយោបល់នៃប្រព័ន្ធ។",
    zh: "元数据控制：管理系统的视频类别、标签和评论。",
  },

  "experience.1.admin_interface.system_features.label": {
    en: "4. System Features",
    km: "4. មុខងារប្រព័ន្ធ",
    zh: "4. 系统功能",
  },
  "experience.1.admin_interface.system_features.period": {
    en: "SYSTEM",
    km: "ប្រព័ន្ធ",
    zh: "系统",
  },
  "experience.1.admin_interface.system_features.subheading": {
    en: "Platform Configuration",
    km: "ការរៀបចំប្រព័ន្ធ",
    zh: "平台配置",
  },
  "experience.1.admin_interface.system_features.theme_toggle": {
    en: "Theme Toggle: Switch the admin UI between Dark Mode and Light Mode.",
    km: "បិទបើកស្បែក: ប្តូរផ្ទាំងគ្រប់គ្រងរវាងរបៀបងងឹត និង របៀបភ្លឺ។",
    zh: "主题切换：在深色模式和浅色模式之间切换整个管理 UI。",
  },
  "experience.1.admin_interface.system_features.interface_switching": {
    en: "Interface Switching: A quick-access button to jump back to the User interface.",
    km: "ប្តូរផ្ទាំង: ប៊ូតុងចូលរហ័សដើម្បីត្រលប់ទៅផ្ទាំងអ្នកប្រើប្រាស់វិញ។",
    zh: "界面切换：快速访问按钮，可跳回用户界面。",
  },

  "experience.1.key_differences.title": {
    en: "Key Differences",
    km: "ភាពខុសគ្នាសំខាន់ៗ",
    zh: "主要区别",
  },
  "experience.1.key_differences.feature.title": {
    en: "Feature",
    km: "មុខងារ",
    zh: "功能",
  },
  "experience.1.key_differences.web.title": {
    en: "Web (User)",
    km: "Web (អ្នកប្រើប្រាស់)",
    zh: "Web（用户）",
  },
  "experience.1.key_differences.admin.title": {
    en: "Admin",
    km: "អ្នកគ្រប់គ្រង",
    zh: "管理员",
  },

  "experience.1.key_differences.video_management.feature": {
    en: "Video Management",
    km: "ការគ្រប់គ្រងវីដេអូ",
    zh: "视频管理",
  },
  "experience.1.key_differences.video_management.web": {
    en: "Only their own videos",
    km: "មានសិទ្ធិតែវីដេអូរបស់ពួកគេផ្ទាល់",
    zh: "仅限他们自己的视频",
  },
  "experience.1.key_differences.video_management.admin": {
    en: "All videos on the platform",
    km: "វីដេអូទាំងអស់នៅលើប្រព័ន្ធ",
    zh: "平台上的所有视频",
  },

  "experience.1.key_differences.user_management.feature": {
    en: "User Management",
    km: "គ្រប់គ្រងអ្នកប្រើប្រាស់",
    zh: "用户管理",
  },
  "experience.1.key_differences.user_management.web": {
    en: "Profile editing only",
    km: "កែសម្រួលប្រវត្តិរូបប៉ុណ្ណោះ",
    zh: "仅限编辑个人资料",
  },
  "experience.1.key_differences.user_management.admin": {
    en: "Full control over all accounts",
    km: "គ្រប់គ្រងគណនីទាំងអស់ពេញលេញ",
    zh: "完全控制所有帐户",
  },

  "experience.1.key_differences.moderation.feature": {
    en: "Moderation",
    km: "ការត្រួតពិនិត្យ",
    zh: "审核",
  },
  "experience.1.key_differences.moderation.web": {
    en: "Report/Comment",
    km: "រាយការណ៍/មតិយោបល់",
    zh: "举报/评论",
  },
  "experience.1.key_differences.moderation.admin": {
    en: "Approve/Reject uploads",
    km: "អនុម័ត/បដិសេធការបង្ហោះ",
    zh: "批准/拒绝上传",
  },

  "experience.1.key_differences.target_audience.feature": {
    en: "Target Audience",
    km: "ទស្សនិកជនគោលដៅ",
    zh: "目标受众",
  },
  "experience.1.key_differences.target_audience.web": {
    en: "Viewers & Creators",
    km: "អ្នកទស្សនា & អ្នកបង្កើត",
    zh: "观众和创作者",
  },
  "experience.1.key_differences.target_audience.admin": {
    en: "Platform Operators",
    km: "អ្នកប្រតិបត្តិការប្រព័ន្ធ",
    zh: "平台运营商",
  },
  "experience.1.description": {
    en: "Developed a desktop-based YouTube interface using Java Swing for the frontend and Oracle SQL for the database management. Focused on creating a robust, high-performance user experience with direct JDBC integration.",
    km: "បានបង្កើតចំណុចប្រទាក់ YouTube ដែលផ្អែកលើ desktop ដោយប្រើ Java Swing សម្រាប់ frontend និង Oracle SQL សម្រាប់ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ។ ផ្តោតលើការបង្កើតបទពិសោធន៍អ្នកប្រើប្រាស់ដែលរឹងមាំ និងមានប្រសិទ្ធភាពខ្ពស់ ជាមួយនឹងការតភ្ជាប់ JDBC ផ្ទាល់។",
    zh: "使用 Java Swing 开发桌面端 YouTube 界面，并采用 Oracle SQL 进行数据库管理。专注于创建稳健、高性能的用户体验，实现直接的 JDBC 集成。",
  },
  "experience.2.role": {
    en: "Login & Register with Google",
    km: "ចូលប្រើ និងចុះឈ្មោះជាមួយ Google",
    zh: "使用 Google 登录和注册",
  },
  "experience.2.company": {
    en: "Frontend Developer",
    km: "អ្នកបង្កើត Frontend",
    zh: "前端开发工程师",
  },
  "experience.2.description": {
    en: "The primary purpose of LaravelLogin_register is to serve as a robust Authentication Boilerplate (or starter kit) for a modern web application.",
    km: "គោលបំណងចម្បងនៃ LaravelLogin_register គឺដើម្បីបម្រើជាឧបករណ៍ផ្ទៀងផ្ទាត់រឹងមាំ (ឬកញ្ចប់ចាប់ផ្តើម) សម្រាប់កម្មវិធីវេបទំនើប។",
    zh: "LaravelLogin_register 的主要目的是作为现代 Web 应用程序的强大身份验证样板（或入门套件）。",
  },
  "experience.2.purpose_section.title": {
    en: "1. The Purpose",
    km: "1. គោលបំណង",
    zh: "1. 目的",
  },
  "experience.2.purpose_section.core_purpose.label": {
    en: "Core Purpose",
    km: "គោលបំណងចម្បង",
    zh: "核心目的",
  },
  "experience.2.purpose_section.core_purpose.standard_login": {
    en: "A fully functional standard login and registration system.",
    km: "ប្រព័ន្ធចូលប្រើ និងចុះឈ្មោះធម្មតាដែលដំណើរការពេញលេញ។",
    zh: "功能齐全的标准登录和注册系统。",
  },
  "experience.2.purpose_section.core_purpose.sso_integration": {
    en: "Seamless Single Sign-On (SSO) integration linking a user to their Google, Facebook, and Apple accounts.",
    km: "ការរួមបញ្ចូល Single Sign-On (SSO) យ៉ាងរលូនដែលភ្ជាប់អ្នកប្រើប្រាស់ទៅគណនី Google, Facebook និង Apple របស់ពួកគេ។",
    zh: "无缝的单点登录 (SSO) 集成，将用户链接到他们的 Google、Facebook 和 Apple 帐户。",
  },
  "experience.2.purpose_section.core_purpose.dashboard_profile": {
    en: "A dashboard and user profile management page where users can update their details and passwords securely.",
    km: "ផ្ទាំងគ្រប់គ្រង និងទំព័រគ្រប់គ្រងប្រវត្តិរូបអ្នកប្រើប្រាស់ដែលអ្នកប្រើប្រាស់អាចធ្វើបច្ចុប្បន្នភាពព័ត៌មានលម្អិត និងពាក្យសម្ងាត់របស់ពួកគេដោយសុវត្ថិភាព។",
    zh: "仪表板和用户个人资料管理页面，用户可以在其中安全地更新其详细信息和密码。",
  },

  "experience.2.tech_section.title": {
    en: "🛠 2. Programs and Technologies Used",
    km: "🛠 2. កម្មវិធី និងបច្ចេកវិទ្យាដែលបានប្រើ",
    zh: "🛠 2. 使用的程序和技术",
  },
  "experience.2.tech_section.stack.label": {
    en: "VILT Stack",
    km: "បច្ចេកវិទ្យា VILT Stack",
    zh: "VILT 技术栈",
  },
  "experience.2.tech_section.stack.backend": {
    en: "Backend / Core Engine: Laravel 12 (PHP 8.2+). Laravel handles all business logic, database queries, routing, middleware security, and session management.",
    km: "ខ្នងបង្អែក / ម៉ាស៊ីនស្នូល: Laravel 12 (PHP 8.2+)។ Laravel ដោះស្រាយតក្កវិទ្យាអាជីវកម្ម សំណួរមូលដ្ឋានទិន្នន័យ ផ្លូវ សុវត្ថិភាព middleware និងការគ្រប់គ្រងសម័យប្រជុំ។",
    zh: "后端/核心引擎：Laravel 12 (PHP 8.2+)。Laravel 处理所有业务逻辑、数据库查询、路由、中间件安全和会话管理。",
  },
  "experience.2.tech_section.stack.frontend": {
    en: "Frontend UI: Vue.js 3 (JavaScript). Vue handles all the interactive visual elements (components, pages, forms).",
    km: "UI ផ្នែកខាងមុខ: Vue.js 3 (JavaScript)។ Vue គ្រប់គ្រងកម្មវិធីអន្តរកម្មដែលអាចមើលឃើញទាំងអស់ (សមាសភាគ ទំព័រ ទម្រង់)។",
    zh: "前端 UI：Vue.js 3（JavaScript）。Vue 处理所有交互式视觉元素（组件、页面、表单）。",
  },
  "experience.2.tech_section.stack.inertia": {
    en: "The Bridge: Inertia.js. Inertia acts as the 'glue' between Laravel and Vue. It allows you to build a Single-Page Application (SPA) without needing to configure complex, separate REST APIs.",
    km: "ស្ពានភ្ជាប់: Inertia.js ជា 'កាវ' រវាង Laravel និង Vue។ វាអនុញ្ញាតឱ្យអ្នកបង្កើតកម្មវិធី Single-Page (SPA) មួយដោយមិនចាំបាច់មាន REST APIs ដាច់ដោយឡែកដ៏ស្មុគស្មាញ។",
    zh: "桥梁：Inertia.js 充当 Laravel 和 Vue 之间的“粘合剂”。它允许您构建单页应用程序 (SPA)，而无需配置复杂的独立 REST API。",
  },
  "experience.2.tech_section.stack.styling": {
    en: "Styling: Tailwind CSS 4.0. A utility-first CSS framework used to design the user interface without writing custom CSS files.",
    km: "ការរចនា: Tailwind CSS 4.0។ ជា framework CSS សម្រាប់រចនាចំណុចប្រទាក់អ្នកប្រើប្រាស់ដោយមិនសរសេរឯកសារ CSS ផ្ទាល់ខ្លួន។",
    zh: "样式：Tailwind CSS 4.0。用于设计用户界面的实用优先 CSS 框架，无需编写自定义 CSS 文件。",
  },
  "experience.2.tech_section.stack.auth_pkg": {
    en: "Authentication Package: Laravel Socialite. Makes social OAuth integrations (Google, Facebook, Apple) incredibly simple and secure.",
    km: "កញ្ចប់ផ្ទៀងផ្ទាត់: Laravel Socialite ធ្វើឱ្យការរួមបញ្ចូលសង្គម OAuth ងាយស្រួល និងមានសុវត្ថិភាព។",
    zh: "身份验证包：Laravel Socialite。使社交 OAuth 集成不仅简单而且非常安全。",
  },
  "experience.2.tech_section.stack.bundler": {
    en: "Bundler: Vite. Responsible for compiling and hot-reloading your Vue components and Tailwind styles during development.",
    km: "Bundler: Vite។ ទទួលខុសត្រូវក្នុងការចងក្រង និងផ្ទុកឡើងវិញសមាសភាគ Vue របស់អ្នកកំឡុងពេលអភិវឌ្ឍ។",
    zh: "打包工具：Vite。负责在开发过程中编译和热重载 Vue 组件和 Tailwind 样式。",
  },

  "experience.2.workflow_section.title": {
    en: "🔄 3. Application Workflow",
    km: "🔄 3. លំហូរការងាររបស់កម្មវិធី",
    zh: "🔄 3. 应用程序工作流程",
  },
  "experience.2.workflow_section.guest_auth.label": {
    en: "Guest Access & Authentication",
    km: "ការចូលប្រើរបស់អ្នកទស្សនា និងផ្ទៀងផ្ទាត់",
    zh: "访客访问和身份验证",
  },
  "experience.2.workflow_section.guest_auth.standard_choice": {
    en: "Choice of Login (Standard): A user submits their email and password. The LoginController validates it and creates a session.",
    km: "ជម្រើសចូលប្រើ (ធម្មតា): អ្នកប្រើប្រាស់បញ្ជូនអ៊ីមែល និងពាក្យសម្ងាត់។ LoginController ផ្ទៀងផ្ទាត់ និងបង្កើតសម័យថ្មី។",
    zh: "登录选择（标准）：用户提交其邮箱和密码。LoginController 对其进行验证并创建会话。",
  },
  "experience.2.workflow_section.guest_auth.social_choice": {
    en: "Social Login: A user clicks 'Sign in with Google'. The GoogleController calls Socialite to redirect the user to Google's permission screen.",
    km: "ការចូលប្រើតាមប្រព័ន្ធសង្គម: ចុច 'ចូលប្រើជាមួយ Google'។ GoogleController ហៅ Socialite ទៅទំព័រអនុញ្ញាតរបស់ Google។",
    zh: "社交登录：用户点击“使用 Google 登录”。GoogleController 调起 Socialite 重定向到谷歌权限界面。",
  },
  "experience.2.workflow_section.guest_auth.social_callback": {
    en: "Callback: The app reads the user's Google ID. If it's a new user, it saves their info and logs them in automatically.",
    km: "កម្មវិធីអាន Google ID របស់អ្នកប្រើប្រាស់។ ប្រសិនបើថ្មី វារក្សាទុកព័ត៌មាន និងឱ្យពួកគេចូលដោយស្វ័យប្រវត្តិ។",
    zh: "回调：应用程序读取用户的 Google ID。如果是新用户，则自动生成用户保存并登录。",
  },
  "experience.2.workflow_section.auth_state.label": {
    en: "Authenticated State",
    km: "រដ្ឋដែលបានផ្ទៀងផ្ទាត់",
    zh: "已验证状态",
  },
  "experience.2.workflow_section.auth_state.dashboard": {
    en: "Dashboard: User is redirected to /dashboard. Protected by auth middleware, only logged-in users can reach it.",
    km: "ផ្ទាំងគ្រប់គ្រង: បញ្ជូនទៅកាន់ /dashboard ការពារដោយ auth middleware មានតែអ្នកចូលទើបអាចមើលបាន។",
    zh: "仪表板：重定向到受到 auth 中间件保护的 /dashboard。唯有登录用户才可访问。",
  },
  "experience.2.workflow_section.auth_state.profile_management": {
    en: "Profile Management: Navigate to /profile to update standard info (fullname, username) and change password securely.",
    km: "គ្រប់គ្រងប្រវត្តិរូប: ចូលទៅកាន់ /profile ដើម្បីធ្វើបច្ចុប្បន្នភាពព័ត៌មាន និងប្តូរពាក្យសម្ងាត់ដោយសុវត្ថិភាព។",
    zh: "资料管理：导航到 /profile 以更新标准信息（姓名、用户名）并安全更改密码。",
  },
  "experience.2.workflow_section.auth_state.logout": {
    en: "Logout: Triggers a POST request to /logout, destroying the secure session and sending user back to login page.",
    km: "ចាកចេញ: កេះស្នើសុំ POST ទៅកាន់ /logout លុបសម័យ និងបញ្ជូនអ្នកប្រើប្រាស់ត្រឡប់ទៅទំព័រចូលប្រើវិញ។",
    zh: "注销：触发对 /logout 的 POST 请求，销毁安全会话并返回登录页面。",
  },
  "experience.3.role": {
    en: "Hotel Booking",
    km: "ការកក់សណ្ឋាគារ",
    zh: "酒店预订",
  },
  "experience.3.company": {
    en: "Hotel Booking",
    km: "ការកក់សណ្ឋាគារ",
    zh: "酒店预订",
  },
  "experience.3.description": {
    en: "A full-featured hotel booking and management platform with guest browsing, room availability, payment processing, coupon system, reviews, and a complete admin dashboard with analytics and reports.",
    km: "វេទិកាកក់សណ្ឋាគារពេញលក្ខណៈ ជាមួយការរុករកសម្រាប់ភ្ញៀវ ការពិនិត្យបន្ទប់ទំនេរ ការទូទាត់ ប្រព័ន្ធគូប៉ុង ការវាយតម្លៃ និងផ្ទាំងគ្រប់គ្រងរដ្ឋបាលពេញលេញ។",
    zh: "功能齐全的酒店预订和管理平台，具有客户浏览、房间可用性、支付处理、优惠券系统、评论和完整的管理仪表板。",
  },
  "experience.4.role": {
    en: "POS Retail",
    km: "POS Retail",
    zh: "POS Retail",
  },
  "experience.4.company": {
    en: "Offline-first Point of Sale",
    km: "ប្រព័ន្ធលក់ដែលដំណើរការដោយគ្មានអ៊ីនធឺណិត",
    zh: "离线优先的销售点系统",
  },
  "experience.4.description": {
    en: "An offline-first point-of-sale and back-office for a Cambodian retail shop. Riel-native pricing, pack sizes sold as one product, customer debt tabs, a public QR menu, and per-store stock.",
    km: "ប្រព័ន្ធលក់ និងគ្រប់គ្រងហាងលក់រាយនៅកម្ពុជា ដែលដំណើរការបានទោះគ្មានអ៊ីនធឺណិត។ តម្លៃជាប្រាក់រៀល ទំហំកញ្ចប់ (កំប៉ុង/កេស) ក្នុងផលិតផលតែមួយ បញ្ជីជំពាក់របស់អតិថិជន ម៉ឺនុយ QR សាធារណៈ និងស្តុកតាមហាងនីមួយៗ។",
    zh: "面向柬埔寨零售店的离线优先销售点与后台系统。支持瑞尔本币定价、包装规格（罐/六连包/整箱）作为同一商品销售、客户赊账、公开二维码菜单以及按门店管理库存。",
  },
  "experience.demo.title": { en: "Demo account", km: "គណនីសាកល្បង", zh: "演示账号" },
  "experience.demo.note": {
    en: "Open the live demo and log in with this account to test the app and look around every page.",
    km: "បើក Live Demo ហើយចូលប្រើដោយគណនីនេះ ដើម្បីសាកល្បងកម្មវិធី និងមើលគ្រប់ទំព័រ។",
    zh: "打开在线演示，使用此账号登录即可体验应用并浏览所有页面。",
  },
  "experience.demo.email": { en: "Email", km: "អ៊ីមែល", zh: "邮箱" },
  "experience.demo.password": { en: "Password", km: "ពាក្យសម្ងាត់", zh: "密码" },
  "experience.demo.copy": { en: "Copy", km: "ចម្លង", zh: "复制" },
  "experience.demo.copied": { en: "Copied", km: "បានចម្លង", zh: "已复制" },
  "experience.demo.open": { en: "Open live demo", km: "បើក Live Demo", zh: "打开在线演示" },
  "experience.5.role": {
    en: "Spendlog",
    km: "Spendlog",
    zh: "Spendlog",
  },
  "experience.5.company": {
    en: "Personal Expense Tracker",
    km: "កម្មវិធីតាមដានការចំណាយផ្ទាល់ខ្លួន",
    zh: "个人记账应用",
  },
  "experience.5.description": {
    en: "A personal finance tracker for expenses, income, budgets, savings and debts. One Laravel API behind three clients: a Vue web app, a Flutter app and a React Native (Expo) app, with dual USD/riel currency, recurring entries, reports exported to PDF/XLSX/CSV, and English and Khmer throughout.",
    km: "កម្មវិធីគ្រប់គ្រងហិរញ្ញវត្ថុផ្ទាល់ខ្លួន សម្រាប់ការចំណាយ ចំណូល ថវិកា ការសន្សំ និងបំណុល។ API Laravel តែមួយសម្រាប់កម្មវិធីបី៖ កម្មវិធីវេប Vue កម្មវិធី Flutter និងកម្មវិធី React Native (Expo) ជាមួយរូបិយប័ណ្ណពីរ (ដុល្លារ/រៀល) ប្រតិបត្តិការដដែលៗ របាយការណ៍នាំចេញជា PDF/XLSX/CSV និងភាសាអង់គ្លេស និងខ្មែរ។",
    zh: "管理支出、收入、预算、储蓄和借款的个人理财应用。一个 Laravel API 同时支撑三个客户端：Vue 网页端、Flutter 应用和 React Native (Expo) 应用，支持美元/瑞尔双币种、定期记账、报表导出为 PDF/XLSX/CSV，并全面支持英文和高棉文。",
  },
  "experience.6.role": {
    en: "Mini Shop",
    km: "Mini Shop",
    zh: "Mini Shop",
  },
  "experience.6.company": {
    en: "Static Luxury E-Commerce",
    km: "ហាងទំនិញអេឡិចត្រូនិកបែបប្រណិត",
    zh: "静态奢华电商平台",
  },
  "experience.6.description": {
    en: "An editorial minimalist luxury e-commerce web application featuring high-fashion catalog curation, 5-image hero lookbook slideshow, multi-currency conversion (USD, EUR, GBP, JPY, CHF), multi-attribute filtering, interactive quick-view modal, slide-over bag drawer with voucher codes, and a simulated checkout flow with credit card visualizer. Built with React 19, Vite, and 100% client-side static array data.",
    km: "កម្មវិធីវេបសាយពាណិជ្ជកម្មអេឡិចត្រូនិចបែបប្រណិត និងសាមញ្ញ ដែលមានការជ្រើសរើសសម្លៀកបំពាក់ទាន់សម័យ ការបញ្ចាំងរូបភាព Hero ៥ សន្លឹក ការប្តូររូបិយប័ណ្ណច្រើនប្រភេទ តម្រងស្វែងរកផលិតផល ផ្ទាំង Quick-view អន្តរកម្ម កាតាបទិញទំនិញដែលមានកូដបញ្ចុះតម្លៃ និងដំណើរការទូទាត់ប្រាក់សាកល្បងជាមួយកាតឥណទាន។ បង្កើតឡើងដោយ React 19 និងទិន្នន័យ static ដោយមិនពឹងផ្អែកលើ backend។",
    zh: "基于 React 19 和纯前端静态数据构建的编辑风极简奢华电商应用。具备 5 图轮播 Hero Lookbook、多币种实时换算、多维度商品筛选、商品快速预览弹窗、支持优惠券的侧边购物车，以及带信用卡实时预览的结账流程。",
  },
  "experience.6.editorial_ui.title": {
    en: "Editorial & Discovery Interface",
    km: "ចំណុចប្រទាក់បែបវិចារណកថា និងការរុករក",
    zh: "社论风格与发现界面",
  },
  "experience.6.editorial_ui.lookbook_hero.label": {
    en: "Editorial Lookbook & Hero Slideshow",
    km: "Lookbook បែបវិចារណកថា និងការបញ្ចាំងស្លាយ Hero",
    zh: "社论 Lookbook 与 Hero 轮播",
  },
  "experience.6.editorial_ui.lookbook_hero.hero_slideshow": {
    en: "5-slide luxury editorial carousel featuring curated seasonal looks with smooth transitions and auto-play controls",
    km: "ស្លាយបង្ហាញម៉ូដសម្លៀកបំពាក់បែបប្រណិតចំនួន ៥ សន្លឹក ជាមួយចលនាផ្លាស់ប្តូរយ៉ាងរលូន និងការគ្រប់គ្រងស្វ័យប្រវត្តិ",
    zh: "精选季度造型的 5 张奢华社论轮播图，配备平滑过渡效果与自动播放控制",
  },
  "experience.6.editorial_ui.lookbook_hero.rotating_ticker": {
    en: "Glassmorphic header with animated global announcement ticker and real-time live search across garments",
    km: "របារក្បាលទំព័របែប Glassmorphic ជាមួយអក្សររត់ជូនដំណឹងជាសកល និងការស្វែងរកទំនិញផ្ទាល់",
    zh: "毛玻璃质感导航栏，包含动态全局通告滚动栏及全商品实时搜索",
  },
  "experience.6.editorial_ui.lookbook_hero.fluid_typography": {
    en: "Refined Cormorant Garamond editorial serif paired with clean Inter sans-serif typography for high-fashion elegance",
    km: "ពុម្ពអក្សរ Cormorant Garamond ដ៏ប្រណិត រួមផ្សំជាមួយ Inter យ៉ាងស្អាតបាតសម្រាប់ភាពទាក់ទាញ",
    zh: "采用优雅的 Cormorant Garamond 衬线字体搭配现代简约的 Inter 无衬线体",
  },
  "experience.6.editorial_ui.catalog_discovery.label": {
    en: "Curated Catalog & Precision Filtering",
    km: "កាតាឡុកទំនិញ និងតម្រងស្វែងរកជាក់លាក់",
    zh: "精选商品目录与精准筛选",
  },
  "experience.6.editorial_ui.catalog_discovery.category_filtering": {
    en: "Multi-category tabs (Outerwear, Knitwear, Tailoring, Essentials, Dresses, Accessories) with real-time counters",
    km: "ផ្ទាំងបែងចែកប្រភេទផលិតផល (អាវក្រៅ អាវរងា សម្លៀកបំពាក់កាត់ដេរ គ្រឿងបន្ថែម) ជាមួយចំនួនទំនិញផ្ទាល់",
    zh: "多品类切换标签（外套、针织、定制正装、基础款、连衣裙、配饰）及实时数量统计",
  },
  "experience.6.editorial_ui.catalog_discovery.material_chips": {
    en: "Material and craft chips for filtering garments by Mongolian Cashmere, Italian Wool, Mulberry Silk, and more",
    km: "ស្លាកជ្រើសរើសប្រភេទសាច់ក្រណាត់ ដូចជា រោមចៀមម៉ុងហ្គោលី រោមចៀមអ៊ីតាលី និងសូត្រធម្មជាតិ",
    zh: "材质与工艺标签，可按蒙古羊绒、双面意大利羊毛、桑蚕丝等面料筛选",
  },
  "experience.6.editorial_ui.catalog_discovery.sorting_engine": {
    en: "Dynamic sorting by curated editorial ranking, price ascending/descending, and archival special offers",
    km: "ការតម្រៀបតាមការណែនាំពិសេស តម្លៃពីទាបទៅខ្ពស់/ខ្ពស់ទៅទាប និងការផ្តល់ជូនពិសេស",
    zh: "支持按编辑精选、价格升序/降序以及特别归档折扣灵活排序",
  },
  "experience.6.commerce_flow.title": {
    en: "Commerce Flow & Client State",
    km: "ដំណើរការទិញទំនិញ និងការរក្សាទុកទិន្នន័យ",
    zh: "电商购物流程与本地状态管理",
  },
  "experience.6.commerce_flow.interactive_shopping.label": {
    en: "Slide-Over Bag & Multi-Currency Engine",
    km: "កាតាបទិញទំនិញចំហៀង និងប្រព័ន្ធប្តូររូបិយប័ណ្ណ",
    zh: "侧边抽屉购物车与多币种引擎",
  },
  "experience.6.commerce_flow.interactive_shopping.multi_currency": {
    en: "Instant multi-currency conversion across USD ($), EUR (€), GBP (£), JPY (¥), and CHF with locale formatting",
    km: "ការប្តូររូបិយប័ណ្ណភ្លាមៗរវាង USD, EUR, GBP, JPY និង CHF ជាមួយទម្រង់រូបិយប័ណ្ណត្រឹមត្រូវតាមតំបន់",
    zh: "支持美元 ($)、欧元 (€)、英镑 (£)、日元 (¥) 及瑞士法郎 (CHF) 的实时汇率转换与本地化金额格式",
  },
  "experience.6.commerce_flow.interactive_shopping.free_shipping_meter": {
    en: "Interactive free shipping progress bar incentivizing increased basket size with celebration unlock state",
    km: "របារវាស់កម្រិតការដឹកជញ្ជូនឥតគិតថ្លៃ ដែលលើកទឹកចិត្តឱ្យទិញបន្ថែមជាមួយចលនាអបអរសាទរ",
    zh: "动态包邮进度条，鼓励增加购物件数并在达标后呈现解锁动效",
  },
  "experience.6.commerce_flow.interactive_shopping.voucher_system": {
    en: "Promo voucher code verification with one-click test voucher chips (MINIMAL10, SUMMER20, etc.)",
    km: "ការផ្ទៀងផ្ទាត់កូដបញ្ចុះតម្លៃ ជាមួយប៊ូតុងសាកល្បងចុចម្តងបាន (MINIMAL10, SUMMER20)",
    zh: "优惠券码验证系统，提供一键快捷测试优惠券（MINIMAL10、SUMMER20 等）",
  },
  "experience.6.commerce_flow.checkout_simulation.label": {
    en: "Simulated Checkout & State Persistence",
    km: "ការទូទាត់ប្រាក់សាកល្បង និងការរក្សាទុកទិន្នន័យក្នុង Browser",
    zh: "极速模拟结账与本地持久化",
  },
  "experience.6.commerce_flow.checkout_simulation.quickview_modal": {
    en: "High-resolution quick-view modal with multi-angle photography, size stock availability, and review submission",
    km: "ផ្ទាំង Quick-view កម្រិតច្បាស់ ជាមួយរូបថតច្រើនមុំ ការជ្រើសរើសទំហំ និងទម្រង់សរសេរការវាយតម្លៃ",
    zh: "高清快速预览模态框，包含多视角图库、尺码库存状态及用户评价提交表单",
  },
  "experience.6.commerce_flow.checkout_simulation.card_visualizer": {
    en: "Checkout modal with auto-fill demo button, live credit card preview visualizer, and order receipt generation",
    km: "ផ្ទាំងទូទាត់ប្រាក់ជាមួយប៊ូតុងបំពេញព័ត៌មានស្វ័យប្រវត្តិ ការបង្ហាញរូបរាងកាតឥណទានផ្ទាល់ និងបង្កាន់ដៃវិក្កយបត្រ",
    zh: "结账弹窗配备一键自动填充演示信息、实时双面信用卡视觉动效及生成订单收据",
  },
  "experience.6.commerce_flow.checkout_simulation.localstorage_persistence": {
    en: "Complete client-side persistence for cart items, wishlist, currency preferences, and submitted reviews in localStorage",
    km: "រក្សាទុកទំនិញក្នុងកាតាប បញ្ជីចង់បាន រូបិយប័ណ្ណ និងការវាយតម្លៃក្នុង localStorage មិនបាត់បង់ពេល Refresh",
    zh: "购物车、心愿单、货币偏好与新增评价均通过 localStorage 实现纯前端持久化存储",
  },

  // About
  "about.title": { en: "About Me", km: "អំពីខ្ញុំ", zh: "关于我" },
  "about.bio": {
    en: "Passionate software developer with expertise in modern JavaScript frameworks. I specialize in building beautiful, responsive websites and applications that solve real-world problems. With a focus on clean code and exceptional user experiences, I bring ideas to life through technology.",
    km: "អ្នកអភិវឌ្ឍកម្មវិធីដែលមានចំណង់ចំណូលចិត្តជាមួយនឹងជំនាញក្នុង JavaScript frameworks ទំនើប។ ខ្ញុំមានជំនាញក្នុងការបង្កើតវេបសាយ និងកម្មវិធីដ៏ស្រស់ស្អាត ឆ្លើយតបបានល្អ ដែលដោះស្រាយបញ្ហាក្នុងពិភពពិត។",
    zh: "热情的软件开发者，精通现代JavaScript框架。我专注于构建美观、响应式的网站和应用程序，解决现实世界的问题。注重简洁的代码和卓越的用户体验，通过技术将想法变为现实。",
  },
  "about.keySkills": { en: "Key Skills", km: "ជំនាញសំខាន់ៗ", zh: "核心技能" },
  "about.downloadResume": {
    en: "Download Resume",
    km: "ទាញយក Resume",
    zh: "下载简历",
  },

  // About badges
  "badge.frontend": {
    en: "Frontend Development",
    km: "បង្កើត Frontend",
    zh: "前端开发",
  },
  "badge.responsive": {
    en: "Responsive Design",
    km: "រចនា Responsive",
    zh: "响应式设计",
  },
  "badge.typescript": { en: "TypeScript", km: "TypeScript", zh: "TypeScript" },
  "badge.frameworks": {
    en: "Modern Frameworks",
    km: "Frameworks ទំនើប",
    zh: "现代框架",
  },
  "badge.uiux": { en: "UI/UX Design", km: "រចនា UI/UX", zh: "UI/UX设计" },
  "badge.problemSolving": {
    en: "Problem Solving",
    km: "ដោះស្រាយបញ្ហា",
    zh: "问题解决",
  },

  // Contact
  "contact.title": { en: "Get In Touch", km: "ទាក់ទងមកខ្ញុំ", zh: "联系我" },
  "contact.subtitle": {
    en: "Let's Connect",
    km: "តោះភ្ជាប់ទំនាក់ទំនង",
    zh: "让我们联系",
  },
  "contact.description": {
    en: "I'm always open to new opportunities and collaborations. Feel free to reach out if you'd like to work together!",
    km: "ខ្ញុំតែងតែបើកចំហរចំពោះឱកាស និងការសហការថ្មីៗ។ សូមទាក់ទងមកខ្ញុំប្រសិនបើអ្នកចង់ធ្វើការជាមួយគ្នា!",
    zh: "我始终欢迎新的机会和合作。如果您想与我合作，请随时联系！",
  },
  "contact.name": { en: "Your Name", km: "ឈ្មោះរបស់អ្នក", zh: "您的姓名" },
  "contact.email": { en: "Your Email", km: "អ៊ីមែលរបស់អ្នក", zh: "您的邮箱" },
  "contact.message": { en: "Your Message", km: "សារររបស់អ្នក", zh: "您的留言" },
  "contact.send": { en: "Send Message", km: "ផ្ញើសារ", zh: "发送消息" },
  "contact.success": {
    en: "Message sent successfully!",
    km: "សារត្រូវបានផ្ញើដោយជោគជ័យ!",
    zh: "消息发送成功！",
  },
  "contact.error": {
    en: "Something went wrong. Please try again.",
    km: "មានបញ្ហា។ សូមព្យាយាមម្តងទៀត។",
    zh: "出错了，请重试。",
  },

  // Blog
  "blog.title": { en: "Blog", km: "ប្លក់", zh: "博客" },
  "blog.readMore": { en: "Read More", km: "អានបន្ថែម", zh: "阅读更多" },
  "blog.subtitle": {
    en: "Thoughts, tutorials, and insights about web development",
    km: "គំនិត ការបង្រៀន និងការយល់ដឹងអំពីការអភិវឌ្ឍន៍វេប",
    zh: "关于网页开发的想法、教程和见解",
  },
  "blog.comingSoon": {
    en: "Blog posts coming soon...",
    km: "អត្ថបទប្លក់នឹងមកដល់ឆាប់ៗ...",
    zh: "博客文章即将推出...",
  },
  "blog.tab.all": { en: "All", km: "ទាំងអស់", zh: "全部" },
  "blog.tab.laravel": { en: "Laravel", km: "Laravel", zh: "Laravel" },
  "blog.tab.vue": { en: "Vue", km: "Vue", zh: "Vue" },
  "blog.tab.typescript": {
    en: "TypeScript",
    km: "TypeScript",
    zh: "TypeScript",
  },
  "blog.tab.laravelVue": {
    en: "Laravel & Vue",
    km: "Laravel & Vue",
    zh: "Laravel & Vue",
  },
  "blog.tab.interview": { en: "Interview", km: "សំភាសន៍", zh: "面试" },
  "blog.tab.database": { en: "Database", km: "មូលដ្ឋានទិន្នន័យ", zh: "数据库" },
  "blog.tab.frontend": { en: "Frontend", km: "ផ្នែកខាងមុខ", zh: "前端" },
  "blog.tab.tools": { en: "Tools", km: "ឧបករណ៍", zh: "工具" },
  "blog.tab.html": { en: "HTML", km: "HTML", zh: "HTML" },
  "blog.tab.css": { en: "CSS", km: "CSS", zh: "CSS" },
  "blog.tab.javascript": { en: "JavaScript", km: "JavaScript", zh: "JavaScript" },
  "blog.noResults": {
    en: "No posts found for this filter.",
    km: "រកមិនឃើញអត្ថបទសម្រាប់តម្រងនេះទេ។",
    zh: "未找到此筛选条件的文章。",
  },
  "blog.backToBlog": {
    en: "Back to Blog",
    km: "ត្រឡប់ទៅប្លក់",
    zh: "返回博客",
  },
  "readMore.back": {
    en: "Back to Read More",
    km: "ត្រឡប់ទៅអានបន្ថែម",
    zh: "返回阅读更多",
  },
  "blog.summary": { en: "Summary", km: "សេចក្តីសង្ខេប", zh: "总结" },

  // Footer
  "footer.rights": {
    en: "All rights reserved.",
    km: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    zh: "版权所有。",
  },
  "footer.built": {
    en: "Built with Next.js, React & Tailwind CSS",
    km: "បង្កើតដោយ Next.js, React & Tailwind CSS",
    zh: "使用 Next.js, React & Tailwind CSS 构建",
  },
  "footer.ctaEyebrow": { en: "Get in touch", km: "ទាក់ទងមកខ្ញុំ", zh: "联系我" },
  "footer.ctaTitle": {
    en: "Have a project in mind? Let's build it together.",
    km: "មានគម្រោងក្នុងចិត្តមែនទេ? តោះបង្កើតវាជាមួយគ្នា។",
    zh: "有项目想法吗？让我们一起实现它。",
  },
  "footer.email": { en: "Send an email", km: "ផ្ញើអ៊ីមែល", zh: "发送邮件" },
  "footer.telegram": { en: "Message on Telegram", km: "ផ្ញើសារតាម Telegram", zh: "Telegram 联系" },
  "hero.basedIn": { en: "Based in", km: "រស់នៅ", zh: "所在地" },
  "hero.localTime": { en: "Local time", km: "ម៉ោងក្នុងស្រុក", zh: "当地时间" },
  "hero.status": { en: "Status", km: "ស្ថានភាព", zh: "状态" },

  // Project descriptions
  "project.ecommerce.title": {
    en: "E-Commerce Platform",
    km: "វេទិកាអេឡិចត្រូនិក",
    zh: "电商平台",
  },
  "project.ecommerce.desc": {
    en: "Full-stack e-commerce solution with secure payment integration, inventory management, and modern shopping experience",
    km: "ដំណោះស្រាយអេឡិចត្រូនិកពេញលេញជាមួយនឹងការបង់ប្រាក់សុវត្ថិភាព ការគ្រប់គ្រងស្តុក និងបទពិសោធន៍ទិញទំនិញទំនើប",
    zh: "全栈电商解决方案，包含安全支付集成、库存管理和现代购物体验",
  },
  "project.taskapp.title": {
    en: "Task Management App",
    km: "កម្មវិធីគ្រប់គ្រងភារកិច្ច",
    zh: "任务管理应用",
  },
  "project.taskapp.desc": {
    en: "Collaborative task manager with real-time updates, drag-and-drop functionality, and team collaboration features",
    km: "កម្មវិធីគ្រប់គ្រងភារកិច្ចសហការជាមួយនឹងការធ្វើបច្ចុប្បន្នភាពភ្លាមៗ មុខងារអូសដាក់ និងមុខងារសហការក្រុម",
    zh: "协作任务管理器，具有实时更新、拖放功能和团队协作功能",
  },
  "project.portfolio.title": {
    en: "Portfolio Website",
    km: "វេបសាយ Portfolio",
    zh: "作品集网站",
  },
  "project.portfolio.desc": {
    en: "Clean and modern portfolio showcasing projects with smooth animations and responsive design",
    km: "Portfolio ស្អាត និងទំនើប បង្ហាញគម្រោងជាមួយនឹងចលនារលូន និងការរចនា responsive",
    zh: "简洁现代的作品集，展示项目，具有流畅动画和响应式设计",
  },
  "project.weather.title": {
    en: "Weather Dashboard",
    km: "ផ្ទាំងព័ត៌មានអាកាសធាតុ",
    zh: "天气仪表板",
  },
  "project.weather.desc": {
    en: "Real-time weather application with beautiful visualizations, forecasts, and location-based services",
    km: "កម្មវិធីអាកាសធាតុពេលវេលាពិត ជាមួយនឹងការបង្ហាញស្រស់ស្អាត ការព្យាករណ៍ និងសេវាកម្មផ្អែកលើទីតាំង",
    zh: "实时天气应用，具有精美可视化、天气预报和基于位置的服务",
  },
  "project.social.title": {
    en: "Social Media App",
    km: "កម្មវិធីបណ្តាញសង្គម",
    zh: "社交媒体应用",
  },
  "project.social.desc": {
    en: "Modern social platform with real-time messaging, post sharing, and user interactions",
    km: "វេទិកាសង្គមទំនើប ជាមួយនឹងការផ្ញើសារភ្លាមៗ ការចែករំលែកប្រកាស និងអន្តរកម្មអ្នកប្រើប្រាស់",
    zh: "现代社交平台，具有实时消息、帖子分享和用户互动功能",
  },
  "project.blog.title": {
    en: "Blog Platform",
    km: "វេទិកាប្លក់",
    zh: "博客平台",
  },
  "project.blog.desc": {
    en: "Content management system with markdown support, SEO optimization, and admin dashboard",
    km: "ប្រព័ន្ធគ្រប់គ្រងខ្លឹមសារ ជាមួយនឹងការគាំទ្រ markdown ការធ្វើឱ្យប្រសើរ SEO និងផ្ទាំងគ្រប់គ្រង",
    zh: "内容管理系统，支持Markdown、SEO优化和管理员仪表板",
  },
  "project.fitness.title": {
    en: "Fitness Tracker",
    km: "កម្មវិធីតាមដានសុខភាព",
    zh: "健身追踪器",
  },
  "project.fitness.desc": {
    en: "Health and fitness app with workout tracking, progress charts, and personalized plans",
    km: "កម្មវិធីសុខភាព និងកាយសម្បទា ជាមួយនឹងការតាមដានលំហាត់ប្រាណ តារាងវឌ្ឍនភាព និងផែនការផ្ទាល់ខ្លួន",
    zh: "健康健身应用，具有锻炼追踪、进度图表和个性化计划",
  },
  "hotel.integrations": {
    en: "Integrations",
    km: "ការរួមបញ្ចូល",
    zh: "集成",
  },
};

export const LANG_STORAGE_KEY = "lang";

export const languages: { code: Language; name: string; flag: string }[] = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "km", name: "ខ្មែរ", flag: "🇰🇭" },
  // { code: "zh", name: "中文", flag: "🇨🇳" },
];

export const isLanguage = (value: unknown): value is Language =>
  value === "en" || value === "km" || value === "zh";

/** Looks a key up for one language, falling back to English, then to the key itself. */
export const translate = (lang: Language, key: string): string => {
  const translation = translations[key];
  if (!translation) return key;
  return translation[lang] || translation.en || key;
};
