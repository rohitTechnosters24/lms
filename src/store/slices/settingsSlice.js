import { createSlice } from '@reduxjs/toolkit'

// Load settings from localStorage if available
const loadSettings = () => {
  try {
    const savedSettings = localStorage.getItem('appSettings')
    if (savedSettings) {
      return JSON.parse(savedSettings)
    }
  } catch (error) {
    console.error('Failed to load settings from localStorage:', error)
  }
  return null
}

// Initial state with default settings
const initialState = loadSettings() || {
  notifications: {
    email: true,
    sms: true,
    push: true,
    systemUpdates: true,
    batchActivities: true,
    taskUpdates: true,
    testReminders: true,
  },
  app: {
    darkMode: false,
    soundEffects: true,
    language: 'हिंदी',
    dateFormat: 'DD/MM/YYYY',
    timezone: 'Asia/Kolkata',
  },
  privacy: {
    profileVisibility: 'public',
    showEmail: true,
    showPhone: false,
    activityTracking: true,
  },
  data: {
    automaticBackup: false,
    retentionPeriod: '6 Months',
  },
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // Toggle notification settings
    toggleNotification: (state, action) => {
      const { key } = action.payload
      state.notifications[key] = !state.notifications[key]
      // Save to localStorage
      localStorage.setItem('appSettings', JSON.stringify(state))
    },

    // Update app preferences
    updateAppPreference: (state, action) => {
      const { key, value } = action.payload
      state.app[key] = value
      // Save to localStorage
      localStorage.setItem('appSettings', JSON.stringify(state))
    },

    // Toggle app preferences that are boolean
    toggleAppPreference: (state, action) => {
      const { key } = action.payload
      state.app[key] = !state.app[key]
      
      // Extra check for dark mode - log it
      if (key === 'darkMode') {
        console.log(`Dark mode toggled to: ${state.app.darkMode}`);
      }
      
      // Explicitly ensure the state has the correct value before saving
      if (key === 'darkMode' && state.app.darkMode === undefined) {
        console.warn('Dark mode value was undefined, setting default');
        state.app.darkMode = true; // Force it to true if undefined
      }
      
      // Save to localStorage
      try {
        localStorage.setItem('appSettings', JSON.stringify(state));
        console.log(`Settings saved to localStorage. ${key}:`, state.app[key]);
        
        // Double check storage
        const savedData = localStorage.getItem('appSettings');
        const parsedData = JSON.parse(savedData);
        console.log('Verified storage contains:', parsedData.app[key]);
      } catch (error) {
        console.error('Error saving settings to localStorage:', error);
      }
    },

    // Update privacy settings
    updatePrivacySetting: (state, action) => {
      const { key, value } = action.payload
      state.privacy[key] = value
      // Save to localStorage
      localStorage.setItem('appSettings', JSON.stringify(state))
    },

    // Toggle privacy settings that are boolean
    togglePrivacySetting: (state, action) => {
      const { key } = action.payload
      state.privacy[key] = !state.privacy[key]
      // Save to localStorage
      localStorage.setItem('appSettings', JSON.stringify(state))
    },

    // Update data management settings
    updateDataSetting: (state, action) => {
      const { key, value } = action.payload
      state.data[key] = value
      // Save to localStorage
      localStorage.setItem('appSettings', JSON.stringify(state))
    },

    // Toggle data management settings that are boolean
    toggleDataSetting: (state, action) => {
      const { key } = action.payload
      state.data[key] = !state.data[key]
      // Save to localStorage
      localStorage.setItem('appSettings', JSON.stringify(state))
    },

    // Reset all settings to default
    resetSettings: (state) => {
      // Reset to initial default values
      state.notifications = {
        email: true,
        sms: true,
        push: true,
        systemUpdates: true,
        batchActivities: true,
        taskUpdates: true,
        testReminders: true,
      }
      state.app = {
        darkMode: false,
        soundEffects: true,
        language: 'हिंदी',
        dateFormat: 'DD/MM/YYYY',
        timezone: 'Asia/Kolkata',
      }
      state.privacy = {
        profileVisibility: 'public',
        showEmail: true,
        showPhone: false,
        activityTracking: true,
      }
      state.data = {
        automaticBackup: false,
        retentionPeriod: '6 Months',
      }
      // Save to localStorage
      localStorage.setItem('appSettings', JSON.stringify(state))
    },
  },
})

// Export actions
export const {
  toggleNotification,
  updateAppPreference,
  toggleAppPreference,
  updatePrivacySetting,
  togglePrivacySetting,
  updateDataSetting,
  toggleDataSetting,
  resetSettings,
} = settingsSlice.actions

// Export selectors
export const selectNotificationSettings = (state) => state.settings.notifications
export const selectAppPreferences = (state) => state.settings.app
export const selectPrivacySettings = (state) => state.settings.privacy
export const selectDataSettings = (state) => state.settings.data
export const selectAllSettings = (state) => state.settings

export default settingsSlice.reducer
