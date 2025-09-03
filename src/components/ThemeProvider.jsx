import React, { useMemo, useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { createAppTheme } from '../theme'
import { selectAppPreferences, toggleAppPreference } from '../store/slices/settingsSlice'
import { forceDarkModeStyles, removeForceDarkModeStyles } from '../utils/themeHelper'

/**
 * Custom ThemeProvider that uses Redux state to determine theme
 */
const ThemeProvider = ({ children }) => {
  // Get the app preferences from Redux or use default if not available
  const appPreferences = useSelector(state => {
    return state.settings?.app || { darkMode: false };
  })
  
  // Track dark mode from Redux and own state
  const darkMode = appPreferences.darkMode;
  const [internalDarkMode, setInternalDarkMode] = useState(darkMode);
  const dispatch = useDispatch();
  
  // Debug logging
  
  // Sync our internal state with Redux
  useEffect(() => {
    setInternalDarkMode(darkMode);
    
    // Emergency fix - if localStorage has darkMode but Redux doesn't
    try {
      const savedSettings = localStorage.getItem('appSettings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        const storedDarkMode = parsed.app?.darkMode;
        
        // If we have a mismatch, dispatch to fix Redux
        if (storedDarkMode !== darkMode) {
          if (storedDarkMode) {
            dispatch(toggleAppPreference({ key: 'darkMode' }));
          }
        }
      }
    } catch (error) {
    }
  }, [darkMode, dispatch]);
  
  // Create theme based on darkMode setting
  const theme = useMemo(() => createAppTheme(darkMode), [darkMode])
  
  // Apply dark mode class to body for CSS variable support
  useEffect(() => {
    const body = document.body
    const html = document.documentElement
    
    // Define a function to apply dark mode
    const applyDarkMode = () => {
      // Apply to HTML element
      html.setAttribute('data-theme', 'dark')
      html.setAttribute('data-mui-color-scheme', 'dark')
      html.style.colorScheme = 'dark'
      
      // Apply to body
      body.classList.add('dark-mode')
      body.setAttribute('data-theme', 'dark')
      
      // Apply to root element
      const root = document.getElementById('root')
      if (root) {
        root.classList.add('dark-mode')
        root.setAttribute('data-theme', 'dark')
      }
      
      // Force the dark mode styles as a fallback
      forceDarkModeStyles()
    }
    
    // Define a function to remove dark mode
    const removeDarkMode = () => {
      // Remove from HTML element
      html.removeAttribute('data-theme')
      html.removeAttribute('data-mui-color-scheme')
      html.style.colorScheme = 'light'
      
      // Remove from body
      body.classList.remove('dark-mode')
      body.removeAttribute('data-theme')
      
      // Remove from root
      const root = document.getElementById('root')
      if (root) {
        root.classList.remove('dark-mode')
        root.removeAttribute('data-theme')
      }
      
      // Remove the dark mode styles
      removeForceDarkModeStyles()
    }
    
    // Apply appropriate mode
    if (darkMode) {
      applyDarkMode()
      
      // Also apply after a short delay to handle any race conditions
      setTimeout(applyDarkMode, 0)
      setTimeout(applyDarkMode, 100)
      setTimeout(applyDarkMode, 500)
    } else {
      removeDarkMode()
    }
    
    
    // Return cleanup function
    return () => {
      // No cleanup needed
    }
  }, [darkMode]);
  
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      {children}
    </MuiThemeProvider>
  )
}

export default ThemeProvider