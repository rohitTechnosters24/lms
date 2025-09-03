import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Create the language context
const LanguageContext = createContext();

// Language provider component
export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation();
  
  // Get initial language from localStorage or use default
  const getInitialLanguage = () => {
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage || 'en';
  };
  
  const [currentLanguage, setCurrentLanguage] = useState(getInitialLanguage());

  // Change language function
  const changeLanguage = (lang) => {
    // Update state
    setCurrentLanguage(lang);
    
    // Update i18n instance
    i18n.changeLanguage(lang);
    
    // Save to localStorage
    localStorage.setItem('language', lang);
    
    // Update HTML lang attribute for accessibility
    document.documentElement.setAttribute('lang', lang);
    
    // Also update app settings in localStorage
    try {
      const appSettings = JSON.parse(localStorage.getItem('appSettings') || '{}');
      appSettings.language = lang;
      localStorage.setItem('appSettings', JSON.stringify(appSettings));
    } catch (error) {
      console.error('Error updating app settings:', error);
    }
  };

  // Initialize language on component mount
  useEffect(() => {
    const savedLanguage = getInitialLanguage();
    changeLanguage(savedLanguage);
  }, []);

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;