import React from 'react'
import { IconButton, Tooltip } from '@mui/material'
import { Brightness4 as DarkModeIcon, Brightness7 as LightModeIcon } from '@mui/icons-material'
import useSettings from '../hooks/useSettings'

/**
 * Dark Mode Toggle component
 * Can be placed anywhere in the application
 */
const DarkModeToggle = ({ size = 'medium', tooltip = true }) => {
  const { appPreferences, handleToggleAppPreference } = useSettings()
  const { darkMode } = appPreferences

  const handleToggle = () => {
    handleToggleAppPreference('darkMode')
  }

  const button = (
    <IconButton 
      onClick={handleToggle} 
      color="inherit" 
      size={size}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  )

  if (tooltip) {
    return (
      <Tooltip title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
        {button}
      </Tooltip>
    )
  }

  return button
}

export default DarkModeToggle

