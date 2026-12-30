import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'vi' | 'en';

// Vietnamese-first dictionary. English is optional (Settings > Ngôn ngữ).
const dict = {
  // nav / shell
  home: { vi: 'Trang chủ', en: 'Home' },
  discover: { vi: 'Khám phá', en: 'Discover' },
  library: { vi: 'Thư viện', en: 'Library' },
  community: { vi: 'Cộng đồng', en: 'Community' },
  profile: { vi: 'Hồ sơ', en: 'Profile' },
   "ambient.mixer": {
    vi: "Bộ trộn âm thanh",
    en: "Ambient Mixer",
  },
  admin: { vi: 'Quản trị', en: 'Admin' },
  premium: { vi: 'Premium', en: 'Premium' },
  settings: { vi: 'Cài đặt', en: 'Settings' },
  back: { vi: 'Quay lại', en: 'Back' },
  search: { vi: 'Tìm kiếm truyện, tác giả…', en: 'Search stories, authors…' },
  notifications: { vi: 'Thông báo', en: 'Notifications' },

  // home
  greetingMorning: { vi: 'Chào buổi sáng', en: 'Good morning' },
  greetingAfternoon: { vi: 'Chào buổi chiều', en: 'Good afternoon' },
  greetingEvening: { vi: 'Chào buổi tối', en: 'Good evening' },
  greetingLate: { vi: 'Đêm khuya rồi còn đọc à?', en: 'Late night reading?' },
  continueReading: { vi: 'Đọc tiếp', en: 'Continue Reading' },
  recommended: { vi: 'Đề xuất cho bạn', en: 'Recommended' },
  categories: { vi: 'Thể loại', en: 'Categories' },
  newBooks: { vi: 'Truyện mới', en: 'New Books' },
  trending: { vi: 'Thịnh hành', en: 'Trending' },
  howFeeling: { vi: 'Hôm nay bạn cảm thấy thế nào?', en: 'How are you feeling today?' },
  startReading: { vi: 'Bắt đầu đọc', en: 'Start Reading' },
  continue: { vi: 'Tiếp tục', en: 'Continue' },
  minLeft: { vi: 'phút còn lại', en: 'min left' },
  read: { vi: 'Đọc', en: 'Read' },
  listen: { vi: 'Nghe', en: 'Listen' },
  stories: { vi: 'truyện', en: 'stories' },

  // book page
  about: { vi: 'Giới thiệu', en: 'About' },
  moreInfo: { vi: 'Thông tin thêm', en: 'More info' },
  save: { vi: 'Lưu', en: 'Save' },
  saved: { vi: 'Đã lưu', en: 'Saved' },
  like: { vi: 'Thích', en: 'Like' },
  mood: { vi: 'Tâm trạng', en: 'Mood' },
  category: { vi: 'Thể loại', en: 'Category' },
  minutes: { vi: 'phút', en: 'minutes' },
  interactive: { vi: 'Tương tác', en: 'Interactive' },
  rate: { vi: 'Đánh giá', en: 'Rate' },
  yourRating: { vi: 'Đánh giá của bạn', en: 'Your rating' },
  reviews: { vi: 'Nhận xét', en: 'Reviews' },
  writeReview: { vi: 'Viết nhận xét…', en: 'Write a review…' },
  send: { vi: 'Gửi', en: 'Send' },

  // reader
  chapter: { vi: 'Đoạn', en: 'Paragraph' },
  contents: { vi: 'Mục lục', en: 'Contents' },
  searchInStory: { vi: 'Tìm trong truyện…', en: 'Search inside…' },
  noMatches: { vi: 'Không tìm thấy kết quả.', en: 'No matches found.' },
  zenMode: { vi: 'Tập trung', en: 'Zen' },
  autoScroll: { vi: 'Tự cuộn', en: 'Auto' },
  fullscreen: { vi: 'Toàn màn hình', en: 'Fullscreen' },
  bookmark: { vi: 'Dấu trang', en: 'Bookmark' },
  highlight: { vi: 'Đánh dấu', en: 'Highlight' },
  copy: { vi: 'Sao chép', en: 'Copy' },
  finished: { vi: 'Hoàn thành', en: 'Finished' },
  markFinished: { vi: 'Đánh dấu đã đọc xong', en: 'Mark as finished' },
  voice: { vi: 'Giọng đọc', en: 'Voice' },
  preview: { vi: 'Nghe thử', en: 'Preview' },
  readingSettings: { vi: 'Cài đặt đọc', en: 'Reading settings' },
  speed: { vi: 'Tốc độ', en: 'Speed' },
  sleepTimer: { vi: 'Hẹn giờ dừng', en: 'Sleep timer' },
  font: { vi: 'Font chữ', en: 'Font' },
  fontSize: { vi: 'Cỡ chữ', en: 'Font size' },
  lineSpacing: { vi: 'Khoảng cách dòng', en: 'Line spacing' },
  theme: { vi: 'Giao diện', en: 'Theme' },
  light: { vi: 'Sáng', en: 'Light' },
  dark: { vi: 'Tối', en: 'Dark' },
  serifFont: { vi: 'Times New Roman (sách)', en: 'Times New Roman (book)' },
  sansFont: { vi: 'Arial (dễ đọc)', en: 'Arial (clean)' },
  voiceUnavailable: { vi: 'Giọng đọc tạm thời không khả dụng.', en: 'Voice temporarily unavailable.' },
  retry: { vi: 'Thử lại', en: 'Retry' },
  loading: { vi: 'Đang tải…', en: 'Loading…' },
  shortcuts: { vi: 'Phím tắt', en: 'Shortcuts' },
  switchAnytime: { vi: 'Chuyển sang Nghe bất cứ lúc nào — nhấn để nghe tiếp từ đoạn này.', en: 'Switch to Listen anytime — narration picks up here.' },

shortcutPlayPause: {
  vi: 'Phát / tạm dừng giọng đọc',
  en: 'Play / pause narration',
},
shortcutNext: {
  vi: 'Đoạn tiếp theo',
  en: 'Next paragraph',
},
shortcutPrev: {
  vi: 'Đoạn trước',
  en: 'Previous paragraph',
},
shortcutSwitch: {
  vi: 'Chuyển Đọc / Nghe',
  en: 'Switch Read / Listen',
},
shortcutBookmark: {
  vi: 'Đánh dấu đoạn này',
  en: 'Bookmark this paragraph',
},
shortcutZen: {
  vi: 'Chế độ tập trung',
  en: 'Zen mode',
},
shortcutContents: {
  vi: 'Mục lục & tìm kiếm',
  en: 'Contents & search',
},
shortcutHelp: {
  vi: 'Hiển thị trợ giúp',
  en: 'Show this help',
},
shortcutClose: {
  vi: 'Đóng bảng điều khiển',
  en: 'Close panels',

},
  
  // player
  ambient: { vi: 'Âm thanh nền', en: 'Ambient sound' },
  mixer: { vi: 'Trộn âm thanh', en: 'Mixer' },
  sleep: { vi: 'Hẹn giờ', en: 'Timer' },

  // settings groups
  giaoDien: { vi: 'Giao diện', en: 'Appearance' },
  docSach: { vi: 'Đọc sách', en: 'Reading' },
  giongDoc: { vi: 'Giọng đọc', en: 'Narration' },
  amThanh: { vi: 'Âm thanh', en: 'Sound' },
  taiKhoan: { vi: 'Tài khoản', en: 'Account' },
  ngonNgu: { vi: 'Ngôn ngữ', en: 'Language' },
  vietnamese: { vi: 'Tiếng Việt', en: 'Vietnamese' },
  english: { vi: 'Tiếng Anh', en: 'English' },
  displayName: { vi: 'Tên hiển thị', en: 'Display name' },
  save2: { vi: 'Lưu thay đổi', en: 'Save changes' },
  premiumMember: { vi: 'Thành viên Premium', en: 'Premium member' },
  upgrade: { vi: 'Nâng cấp Premium', en: 'Upgrade Premium' },

  // library / discover
  collections: { vi: 'Bộ sưu tập', en: 'Collections' },
  bookmarks: { vi: 'Dấu trang', en: 'Bookmarks' },
  upload: { vi: 'Đăng truyện', en: 'Upload story' },
  filters: { vi: 'Bộ lọc', en: 'Filters' },
  sortBy: { vi: 'Sắp xếp', en: 'Sort' },
  all: { vi: 'Tất cả', en: 'All' },
  free: { vi: 'Miễn phí', en: 'Free' },

  // misc
  level: { vi: 'Cấp', en: 'Level' },
  xp: { vi: 'XP', en: 'XP' },
  coins: { vi: 'Xu', en: 'Coins' },
  streak: { vi: 'Chuỗi ngày', en: 'Streak' },
  dailyGoal: { vi: 'Mục tiêu hôm nay', en: 'Daily goal' },
  achievements: { vi: 'Thành tựu', en: 'Achievements' },
  stats: { vi: 'Thống kê', en: 'Stats' },
  rewardShop: { vi: 'Cửa hàng phần thưởng', en: 'Reward shop' },
  seasonPass: { vi: 'Vé mùa', en: 'Season pass' },
  challenges: { vi: 'Thử thách hôm nay', en: 'Daily challenges' },
  previewMode: { vi: 'Chế độ xem trước: dữ liệu chỉ lưu trong phiên này.', en: 'Preview mode: changes last for this session only.' },
  close: { vi: 'Đóng', en: 'Close' },
  done: { vi: 'Xong', en: 'Done' },
  cancel: { vi: 'Huỷ', en: 'Cancel' },
} as const;

export type TKey = keyof typeof dict;

export function t(key: TKey, lang: Lang): string {
  return dict[key][lang];
}

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LanguageContext = createContext<LangCtx>({ lang: 'vi', setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('rb_lang') === 'en' ? 'en' : 'vi'));
  useEffect(() => {
    localStorage.setItem('rb_lang', lang);
    document.documentElement.lang = lang === 'vi' ? 'vi-VN' : 'en';
  }, [lang]);
  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}
