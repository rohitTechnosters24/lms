import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material';
import { useLanguage } from '../contexts/LanguageContext';

const AppPreferences = () => {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();
  
  // Initialize state from localStorage if available
  const [preferences, setPreferences] = useState({
    darkMode: false,
    soundEffects: false,
    language: 'en',
    dateFormat: 'DD/MM/YYYY',
    timezone: 'Asia/Kolkata (IST)'
  });

  // Load preferences on mount
  useEffect(() => {
    const loadPreferences = () => {
      try {
        // Try to load from localStorage
        const savedSettings = localStorage.getItem('appSettings');
        if (savedSettings) {
          const parsedSettings = JSON.parse(savedSettings);
          
          // Update our local state with saved preferences
          setPreferences(prev => ({
            ...prev,
            darkMode: parsedSettings.darkMode || false,
            soundEffects: parsedSettings.soundEffects || false,
            dateFormat: parsedSettings.dateFormat || 'DD/MM/YYYY',
            timezone: parsedSettings.timezone || 'Asia/Kolkata (IST)'
          }));
        }
        
        // Get current language from i18n
        const currentLang = i18n.language || localStorage.getItem('language') || 'en';
        setPreferences(prev => ({...prev, language: currentLang}));
        
        // Apply dark mode if needed
        if (parsedSettings?.darkMode) {
          document.documentElement.classList.add('dark-mode');
          document.body.classList.add('dark-mode');
        }
      } catch (error) {
        console.error('Error loading preferences:', error);
      }
    };
    
    loadPreferences();
  }, []);

  // Handle preference changes
  const handlePreferenceChange = (key, value) => {
    const newPreferences = { ...preferences, [key]: value };
    setPreferences(newPreferences);
    
    // Save to localStorage
    try {
      const savedSettings = localStorage.getItem('appSettings');
      let settingsObj = savedSettings ? JSON.parse(savedSettings) : {};
      settingsObj = { ...settingsObj, [key]: value };
      localStorage.setItem('appSettings', JSON.stringify(settingsObj));
      
      // Special handling for language
      if (key === 'language') {
        changeLanguage(value);
      }
      
      // Special handling for dark mode
      if (key === 'darkMode') {
        if (value) {
          document.documentElement.classList.add('dark-mode');
          document.body.classList.add('dark-mode');
        } else {
          document.documentElement.classList.remove('dark-mode');
          document.body.classList.remove('dark-mode');
        }
      }
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  };

  return (
    <Card elevation={0} variant="outlined">
      <CardContent>
        <Box mb={2}>
          <Typography variant="h6" gutterBottom>
            {t('settings.appearance')}
          </Typography>
          
          <FormControlLabel
            control={
              <Switch
                checked={preferences.darkMode}
                onChange={(e) => handlePreferenceChange('darkMode', e.target.checked)}
                color="primary"
              />
            }
            label={t('settings.darkMode')}
          />
          
          <FormControlLabel
            control={
              <Switch
                checked={preferences.soundEffects}
                onChange={(e) => handlePreferenceChange('soundEffects', e.target.checked)}
                color="primary"
              />
            }
            label={t('common.soundEffects') || "Sound Effects"}
          />
        </Box>
        
        <Box mb={2}>
          <FormControl fullWidth size="small" margin="normal">
            <InputLabel id="language-select-label">{t('settings.language')}</InputLabel>
            <Select
              labelId="language-select-label"
              value={currentLanguage}
              onChange={(e) => handlePreferenceChange('language', e.target.value)}
              label={t('settings.language')}
            >
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="hi">हिंदी (Hindi)</MenuItem>
              <MenuItem value="es">Español (Spanish)</MenuItem>
              <MenuItem value="fr">Français (French)</MenuItem>
            </Select>
          </FormControl>
        </Box>
        
        <Box mb={2}>
          <FormControl fullWidth size="small" margin="normal">
            <InputLabel id="date-format-label">Date Format</InputLabel>
            <Select
              labelId="date-format-label"
              value={preferences.dateFormat}
              onChange={(e) => handlePreferenceChange('dateFormat', e.target.value)}
              label="Date Format"
            >
              <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
              <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
              <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
            </Select>
          </FormControl>
        </Box>
        
        <Box mb={2}>
          <FormControl fullWidth size="small" margin="normal">
            <InputLabel id="timezone-label">Timezone</InputLabel>
            <Select
              labelId="timezone-label"
              value={preferences.timezone}
              onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
              label="Timezone"
            >
              <MenuItem value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</MenuItem>
              <MenuItem value="UTC">UTC</MenuItem>
              <MenuItem value="America/New_York (EST)">America/New_York (EST)</MenuItem>
              <MenuItem value="Europe/London (GMT)">Europe/London (GMT)</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AppPreferences;