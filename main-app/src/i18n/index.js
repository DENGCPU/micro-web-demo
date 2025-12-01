// AIGC START
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import zhTranslations from './locales/zh.json';
import enTranslations from './locales/en.json';

i18n
  .use(LanguageDetector) // 检测浏览器语言
  .use(initReactI18next) // 初始化 react-i18next
  .init({
    resources: {
      zh: {
        translation: zhTranslations,
      },
      en: {
        translation: enTranslations,
      },
    },
    fallbackLng: 'zh', // 默认语言
    lng: localStorage.getItem('i18nextLng') || 'zh', // 从 localStorage 读取语言设置
    interpolation: {
      escapeValue: false, // React 已经转义了
    },
    detection: {
      // 语言检测配置
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
// AIGC END

