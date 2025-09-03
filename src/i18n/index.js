import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import language files
import translationEN from './locales/en.json';
import translationHI from './locales/hi.json';
import translationES from './locales/es.json';
import translationFR from './locales/fr.json';

// the translations
const resources = {
  en: {
    translation: translationEN
  },
  hi: {
    translation: translationHI
  },
  es: {
    translation: translationES
  },
  fr: {
    translation: translationFR
  }
};

// Simple function to get the saved language
const getSavedLanguage = () => {
  try {
    // First try the direct language setting
    const directLang = localStorage.getItem('language');
    if (directLang) return directLang;
    
    // Then try from app settings
    const appSettings = localStorage.getItem('appSettings');
    if (appSettings) {
      const parsed = JSON.parse(appSettings);
      if (parsed.language) return parsed.language;
    }
    
    // Default to English
    return 'en';
  } catch (e) {
    console.error('Error getting saved language:', e);
    return 'en';
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getSavedLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    react: {
      useSuspense: false,
    }
  });

// Add a global language change function for direct access
window.changeLanguage = (lang) => {
  i18n.changeLanguage(lang);
  localStorage.setItem('language', lang);
  
  // Also update in app settings
  try {
    const appSettings = localStorage.getItem('appSettings');
    if (appSettings) {
      const parsed = JSON.parse(appSettings);
      parsed.language = lang;
      localStorage.setItem('appSettings', JSON.stringify(parsed));
    }
  } catch (e) {
    console.error('Error updating language in app settings:', e);
  }
  
  console.log(`Language changed to ${lang}`);
};

export default i18n;