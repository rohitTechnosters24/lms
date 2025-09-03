import { useSelector, useDispatch } from 'react-redux'
import {
  selectNotificationSettings,
  selectAppPreferences,
  selectPrivacySettings,
  selectDataSettings,
  toggleNotification,
  updateAppPreference,
  toggleAppPreference,
  updatePrivacySetting,
  togglePrivacySetting,
  updateDataSetting,
  toggleDataSetting,
  resetSettings,
} from '../store/slices/settingsSlice'

/**
 * Custom hook for managing application settings
 * Provides access to all settings and actions to update them
 */
export const useSettings = () => {
  const dispatch = useDispatch()
  const notificationSettings = useSelector(selectNotificationSettings)
  const appPreferences = useSelector(selectAppPreferences)
  const privacySettings = useSelector(selectPrivacySettings)
  const dataSettings = useSelector(selectDataSettings)

  // Notification settings handlers
  const handleToggleNotification = (key) => {
    dispatch(toggleNotification({ key }))
  }

  // App preferences handlers
  const handleUpdateAppPreference = (key, value) => {
    dispatch(updateAppPreference({ key, value }))
  }

  const handleToggleAppPreference = (key) => {
    dispatch(toggleAppPreference({ key }))
  }

  // Privacy settings handlers
  const handleUpdatePrivacySetting = (key, value) => {
    dispatch(updatePrivacySetting({ key, value }))
  }

  const handleTogglePrivacySetting = (key) => {
    dispatch(togglePrivacySetting({ key }))
  }

  // Data management handlers
  const handleUpdateDataSetting = (key, value) => {
    dispatch(updateDataSetting({ key, value }))
  }

  const handleToggleDataSetting = (key) => {
    dispatch(toggleDataSetting({ key }))
  }

  // Reset all settings to default
  const handleResetSettings = () => {
    dispatch(resetSettings())
  }

  return {
    // Settings state
    notificationSettings,
    appPreferences,
    privacySettings,
    dataSettings,
    
    // Notification handlers
    handleToggleNotification,
    
    // App preference handlers
    handleUpdateAppPreference,
    handleToggleAppPreference,
    
    // Privacy settings handlers
    handleUpdatePrivacySetting,
    handleTogglePrivacySetting,
    
    // Data management handlers
    handleUpdateDataSetting,
    handleToggleDataSetting,
    
    // Reset function
    handleResetSettings,
  }
}

export default useSettings

