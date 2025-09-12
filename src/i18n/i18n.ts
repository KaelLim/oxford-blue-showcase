import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Simple static translations instead of CSV loading
const resources = {
  zh: {
    translation: {
      nav: {
        about: '關於我',
        activities: '學術活動',
        videos: '演講影片',
        publications: '出版著作',
        contact: '聯絡資訊',
        contactMe: '聯絡我',
        backHome: '返回首頁'
      },
      hero: {
        tagline: '學者 · 作家 · 教育家',
        name: '何日生 博士',
        position: '慈濟大學副教授 · 慈濟基金會副執行長',
        research: '專研宗教社會學、利他主義與社會創新',
        knowDr: '認識何博士',
        worksResearch: '著作與研究',
        scrollDown: '向下瀏覽',
        stats: {
          books: '學術著作',
          experience: '年研究經驗',
          lectures: '國際演講',
          oxford: '牛津大學博士'
        }
      },
      about: {
        title: '關於我',
        subtitle: 'Academic Profile & Background',
        intro1: '融合東西方哲學思維，致力於宗教與人文的學術研究',
        intro2: '何日生博士長期投入慈善志業與學術研究的結合，以實踐驗證理論，以理論指導實踐，開創獨特的學術視野與社會影響力',
        fullBio: '完整簡歷',
        academicWorks: '學術著作'
      },
      events: {
        title: '學術活動',
        subtitle: '最新學術活動與講座資訊',
        featured: '精選活動',
        upcoming: '即將舉行',
        register: '報名',
        registerNow: '立即報名',
        registrationClosed: '報名已截止',
        free: '免費',
        available: '可報名',
        eventFull: '已額滿'
      },
      pub: {
        title: '出版著作',
        subtitle: 'Publications & Academic Works',
        categoriesTitle: '研究領域分類',
        featured: '重點著作',
        complete: '完整著作列表'
      },
      contact: {
        title: '聯絡資訊',
        getInTouch: '歡迎與我聯繫',
        email: '電子信箱',
        phone: '電話',
        address: '地址',
        office: '辦公時間'
      },
      common: {
        loading: '載入中...',
        error: '發生錯誤',
        close: '關閉',
        cancel: '取消',
        submit: '提交',
        confirm: '確認'
      }
    }
  },
  en: {
    translation: {
      nav: {
        about: 'About Me',
        activities: 'Academic Activities',
        videos: 'Lecture Videos',
        publications: 'Publications',
        contact: 'Contact Info',
        contactMe: 'Contact Me',
        backHome: 'Back to Home'
      },
      hero: {
        tagline: 'Scholar · Author · Educator',
        name: 'Dr. Rey-Sheng Her',
        position: 'Associate Professor at Tzu Chi University · Deputy CEO of Tzu Chi Foundation',
        research: 'Specializing in Religious Sociology, Altruism and Social Innovation',
        knowDr: 'Get to Know Dr. Her',
        worksResearch: 'Works & Research',
        scrollDown: 'Scroll Down',
        stats: {
          books: 'Academic Works',
          experience: 'Years of Research Experience',
          lectures: 'International Lectures',
          oxford: 'Oxford PhD'
        }
      },
      about: {
        title: 'About Me',
        subtitle: 'Academic Profile & Background',
        intro1: 'Integrating Eastern and Western philosophical thinking for academic research in religion and humanities',
        intro2: 'Dr. Her has long been committed to combining charitable endeavors with academic research, using practice to verify theory and theory to guide practice, creating a unique academic perspective and social impact',
        fullBio: 'Full Biography',
        academicWorks: 'Academic Works'
      },
      events: {
        title: 'Academic Activities',
        subtitle: 'Latest Academic Activities and Lecture Information',
        featured: 'Featured Events',
        upcoming: 'Upcoming',
        register: 'Register',
        registerNow: 'Register Now',
        registrationClosed: 'Registration Closed',
        free: 'Free',
        available: 'Available',
        eventFull: 'Event Full'
      },
      pub: {
        title: 'Publications',
        subtitle: 'Publications & Academic Works',
        categoriesTitle: 'Research Categories',
        featured: 'Featured Work',
        complete: 'Complete Publications'
      },
      contact: {
        title: 'Contact Information',
        getInTouch: 'Get In Touch',
        email: 'Email',
        phone: 'Phone',
        address: 'Address',
        office: 'Office Hours'
      },
      common: {
        loading: 'Loading...',
        error: 'Error occurred',
        close: 'Close',
        cancel: 'Cancel',
        submit: 'Submit',
        confirm: 'Confirm'
      }
    }
  }
};

// Get saved language safely
const getSavedLanguage = () => {
  try {
    return localStorage.getItem('preferredLanguage') || 'zh';
  } catch {
    return 'zh';
  }
};

i18n
  .use(initReactI18next)
  .init({
    lng: getSavedLanguage(),
    fallbackLng: 'zh',
    resources,
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    }
  });

// Listen for language changes and save to localStorage
i18n.on('languageChanged', (lng) => {
  try {
    localStorage.setItem('preferredLanguage', lng);
  } catch (error) {
    console.warn('Cannot save language preference:', error);
  }
});

export default i18n;