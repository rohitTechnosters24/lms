import { useSelector } from 'react-redux'
import useSettings from './useSettings'

/**
 * Custom hook for managing theme (dark/light mode)
 * Provides access to theme settings
 */
export const useTheme = () => {
  const { appPreferences } = useSettings()
  const { darkMode } = appPreferences

  return {
    darkMode,
  }
}

export default useTheme
