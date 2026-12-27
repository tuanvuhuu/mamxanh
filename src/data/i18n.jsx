import { createContext, useContext, useEffect, useState } from 'react';

const LANG_KEY = 'mx-lang-v1';

const DICT = {
  vi: {
    // Common
    brandSub: 'Preschool · Lạc Đạo',
    slogan: 'Nơi ươm mầm nhân cách và tài năng.',
    footerRight: 'Hệ thống điều hành & học liệu nội bộ',
    logout: 'Thoát',
    signOut: 'Đăng xuất',
    viewAll: 'Xem tất cả →',
    openTool: 'Mở công cụ →',
    music: 'Nhạc',
    themeOff: 'Tắt hiệu ứng',
    chooseTheme: 'Chọn hiệu ứng nền',
    sproutTitle: 'Ươm mầm lớn khôn',

    // Nav
    nav: {
      home: 'Trang chủ',
      'van-hoa': 'Văn hoá & KPI 2027',
      'chuyen-mon': 'Chuyên môn',
      'quan-ly': 'Quản lý',
      'kho-cong-cu': 'Kho công cụ',
    },

    // Login
    loginEyebrow: 'Cổng điều hành nội bộ',
    loginUser: 'Tên đăng nhập',
    loginUserPh: 'Nhập tên đăng nhập (VD: admin)',
    loginPass: 'Mật khẩu',
    loginPassPh: 'Nhập mật khẩu nội bộ',
    loginRemember: 'Ghi nhớ đăng nhập (7 ngày)',
    loginBtn: 'Đăng nhập hệ thống',
    loginChecking: 'Đang kiểm tra...',
    loginFooter: 'Hệ thống học liệu & điều hành nội bộ Mầm Xanh Preschool',

    // Home
    heroEyebrow: 'Cổng điều hành nội bộ · Lạc Đạo – Hưng Yên',
    heroSlogan: 'Nơi ươm mầm nhân cách & tài năng',
    heroDesc:
      'Toàn bộ kế hoạch năm học, kế hoạch tuần, giáo án chi tiết cho 5 nhóm lớp cùng bộ khung văn hoá – quy trình và công cụ quản lý trường đều mở sẵn để giáo viên và quản lý sử dụng ngay.',
    heroCta1: 'Văn hoá & Quy trình',
    heroCta2: 'Kế hoạch tuần (5 lớp)',
    heroCta3: 'Giáo án chi tiết',
    kpi1Big: '5 nhóm lớp',
    kpi1Sub: 'Dew · Leaf · Cloud · River · Mountain',
    kpi2Big: '9 tháng học',
    kpi2Sub: 'Tháng 9 – Tháng 5 (35 tuần)',
    kpi3Big: '5 vị trí',
    kpi3Sub: 'Quy trình & lịch ngày chuẩn hoá',
    kpi4Big: '100% nội bộ',
    kpi4Sub: 'Mở sẵn toàn bộ, tự lưu trên máy',
    classesEyebrow: 'Hệ thống lớp học Mầm Xanh Preschool',
    classesTitle: 'Lộ trình 5 nhóm lớp · Chọn để xem kế hoạch & giáo án',
    viewPlan: 'Xem kế hoạch →',
    toolsEyebrow: 'Kho tài liệu & công cụ nội bộ',
    toolsTitle: 'Mở ra là dùng ngay',
    filterAll: 'Tất cả',
    filterEdu: 'Chuyên môn',
    filterAdmin: 'Quản trị & Tài chính',
    filterCare: 'Bán trú & Học liệu',

    // Music
    playlistLabel: 'Danh sách phát',
    tracksUnit: 'bài',
    playingNow: 'Đang phát',

    // Curriculum Filter
    step1Class: '1. Chọn nhóm lớp',
    classNamePh: 'Tên lớp riêng (VD: Leaf 2)',
    modeCalendar: 'Chọn theo Lịch',
    modeGrid: 'Theo Tháng & Tuần',
    monthLabel: 'Tháng',
    weekLabel: 'Tuần',
    pickDayHint: 'Bấm vào một ngày bất kỳ để chọn tuần',
    jumpDate: 'Chọn ngày:',
    weeksInMonth: 'Các tuần trong Tháng',
    teachingWeeks: 'tuần giảng dạy',
    weekSchedule: 'Lịch học Tuần',

    // Pages
    khnEyebrow: 'Chuyên môn · Mầm Xanh Preschool',
    khnTitle: 'Kế hoạch giáo dục năm học (9 tháng)',
    khnDesc:
      'Phân phối chủ đề, sự kiện và mục tiêu 5 lĩnh vực phát triển cho đủ 5 nhóm lớp: Dew 1–2, Leaf 1–2, Cloud 1–2, River và Mountain.',
    downloadTpl: 'Tải Template (.xlsx)',
    uploadPlan: 'Upload kế hoạch',
    restoreDefault: 'Khôi phục',
    khtTitle: 'Kế hoạch tuần (5 nhóm lớp)',
    khtDesc:
      'Bấm vào ô bất kỳ trên bảng để chỉnh sửa theo lớp mình; dữ liệu tự động lưu trên trình duyệt.',
    zoom: 'Thu phóng:',
    fullscreen: 'Toàn màn hình',
    printPdf: 'In / PDF',
    suggestBtn: 'Gợi ý',
    close: 'Đóng',
    gaTitle: 'Giáo án chi tiết Thứ 2 – Thứ 6',
    gaDesc:
      'Xem trực tiếp và tải file Word (.doc) cho đủ 5 nhóm lớp: Dew 1–2, Leaf 1–2, Cloud 1–2, River và Mountain.',
    exportWeek: 'Tải Word tuần này',
    exportMonth: 'Tải Word cả tháng',
    printLesson: 'In giáo án',
    vhTitle: 'Bộ khung Văn hoá & Quy trình vận hành',
    vhDesc:
      'Bản sắc văn hoá nhà trường, quy tắc ứng xử, mô tả công việc và lịch một ngày của từng vị trí — dùng để họp đội ngũ, đào tạo và vận hành nhất quán.',
    vhPrint: 'In / Lưu PDF họp đội ngũ',
    qlEyebrow: 'Quản lý & Vận hành · Mầm Xanh Preschool',
    qlTitle: 'Công cụ điều hành trường hằng ngày',
    qlDesc:
      'Bảng tính lương, theo dõi học phí VietQR, điểm hòa vốn, lịch vận hành, hồ sơ và thực đơn bán trú — tất cả mở sẵn và lưu trực tiếp trên trình duyệt.',
    khoEyebrow: 'Kho công cụ & Học liệu · Mầm Xanh Preschool',
    khoTitle: 'Ấn phẩm, phiếu học tập & thẻ Montessori',
    khoDesc:
      'Tất cả mẫu văn bản, giấy khen, chứng nhận, phiếu bài tập, tranh tô màu, tạo hình và thẻ học đều dùng ngay, tự lưu và xuất file mang logo trường.',
    hvEyebrow: 'Quản lý · Tài chính',
    hvTitle: 'Tính điểm hòa vốn trường mầm non',
    hvDesc: 'Ước tính nhanh số trẻ tối thiểu cần tuyển để bù đắp chi phí cố định hằng tháng.',
    blTitle: 'Bảng tính lương tự động',
    hpTitle: 'Theo dõi học phí & Phiếu báo VietQR',
  },
  en: {
    // Common
    brandSub: 'Preschool · Lac Dao',
    slogan: 'Nurturing Character and Talent.',
    footerRight: 'Internal Operations & Learning Portal',
    logout: 'Sign out',
    signOut: 'Sign out',
    viewAll: 'View all →',
    openTool: 'Open tool →',
    music: 'Music',
    themeOff: 'Turn off effects',
    chooseTheme: 'Select Theme',
    sproutTitle: 'Growing Together',

    // Nav
    nav: {
      home: 'Home',
      'van-hoa': 'Culture & KPI 2027',
      'chuyen-mon': 'Curriculum',
      'quan-ly': 'Management',
      'kho-cong-cu': 'Toolkits',
    },

    // Login
    loginEyebrow: 'Internal Operations Portal',
    loginUser: 'Username',
    loginUserPh: 'Enter username (e.g. admin)',
    loginPass: 'Password',
    loginPassPh: 'Enter internal password',
    loginRemember: 'Remember me (7 days)',
    loginBtn: 'Sign in',
    loginChecking: 'Signing in...',
    loginFooter: 'Mam Xanh Preschool Internal Curriculum & Management System',

    // Home
    heroEyebrow: 'Internal Operations Portal · Lac Dao – Hung Yen',
    heroSlogan: 'Nurturing Character & Talent',
    heroDesc:
      'Annual plans, weekly schedules, and daily lesson plans for all 5 class groups along with school culture, SOPs, and management tools — open and ready for teachers & admins.',
    heroCta1: 'Culture & SOPs',
    heroCta2: 'Weekly Plans (5 Classes)',
    heroCta3: 'Lesson Plans',
    kpi1Big: '5 Class Groups',
    kpi1Sub: 'Dew · Leaf · Cloud · River · Mountain',
    kpi2Big: '9 School Months',
    kpi2Sub: 'Sep – May (35 Weeks)',
    kpi3Big: '5 Staff Roles',
    kpi3Sub: 'Standardized SOPs & Daily Schedules',
    kpi4Big: '100% Internal',
    kpi4Sub: 'All tools unlocked, auto-saved locally',
    classesEyebrow: 'Mam Xanh Preschool Class System',
    classesTitle: '5-Class Learning Journey · Select to view plans & lessons',
    viewPlan: 'View weekly plan →',
    toolsEyebrow: 'Internal Documents & Toolkits',
    toolsTitle: 'Ready to Use',
    filterAll: 'All',
    filterEdu: 'Curriculum',
    filterAdmin: 'Admin & Finance',
    filterCare: 'Care & Materials',

    // Music
    playlistLabel: 'Playlist',
    tracksUnit: 'tracks',
    playingNow: 'Playing',

    // Curriculum Filter
    step1Class: '1. Select Class Group',
    classNamePh: 'Custom class name (e.g. Leaf 2)',
    modeCalendar: 'Calendar View',
    modeGrid: 'Month & Week',
    monthLabel: 'Month',
    weekLabel: 'Week',
    pickDayHint: 'Click any date to select its school week',
    jumpDate: 'Jump to date:',
    weeksInMonth: 'Weeks in Month',
    teachingWeeks: 'teaching weeks',
    weekSchedule: 'Weekly Schedule',

    // Pages
    khnEyebrow: 'Curriculum · Mam Xanh Preschool',
    khnTitle: 'Annual Education Plan (9 Months)',
    khnDesc:
      'Monthly themes, events, and 5 developmental domain goals for all 5 class groups: Dew 1–2, Leaf 1–2, Cloud 1–2, River, and Mountain.',
    downloadTpl: 'Download Template (.xlsx)',
    uploadPlan: 'Upload Plan',
    restoreDefault: 'Reset',
    khtTitle: 'Weekly Plan (5 Class Groups)',
    khtDesc:
      'Click any cell to customize for your class; edits are saved automatically in your browser.',
    zoom: 'Zoom:',
    fullscreen: 'Fullscreen',
    printPdf: 'Print / PDF',
    suggestBtn: 'Suggest',
    close: 'Close',
    gaTitle: 'Detailed Lesson Plans (Mon – Fri)',
    gaDesc:
      'View online and export Word (.doc) lesson plans for all 5 class groups: Dew 1–2, Leaf 1–2, Cloud 1–2, River, and Mountain.',
    exportWeek: 'Export Week (.doc)',
    exportMonth: 'Export Month (.doc)',
    printLesson: 'Print Lesson',
    vhTitle: 'School Culture & Operations SOPs',
    vhDesc:
      'School identity, code of conduct, role descriptions, and daily schedules — designed for staff meetings, onboarding, and consistent operations.',
    vhPrint: 'Print / Save PDF',
    qlEyebrow: 'Management & Operations · Mam Xanh Preschool',
    qlTitle: 'Daily School Management Tools',
    qlDesc:
      'Payroll calculator, VietQR tuition tracker, break-even analysis, 12-month operations calendar, checklists, and weekly meal menus.',
    khoEyebrow: 'Toolkits & Materials · Mam Xanh Preschool',
    khoTitle: 'Templates, Worksheets & Montessori Cards',
    khoDesc:
      'Official letterheads, certificates, parent invitations, tracing sheets, coloring pages, and Montessori learning cards with school branding.',
    hvEyebrow: 'Management · Finance',
    hvTitle: 'Preschool Break-Even Calculator',
    hvDesc: 'Quickly estimate the minimum enrollment needed to cover monthly fixed costs.',
    blTitle: 'Automated Payroll Calculator',
    hpTitle: 'Tuition Tracker & VietQR Notices',
  },
};

const LangContext = createContext({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
  t: DICT.vi,
});

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
      document.documentElement.lang = lang;
    } catch {}
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  const t = DICT[lang] || DICT.vi;

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
