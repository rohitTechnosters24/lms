import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Switch,
  FormControlLabel,
  FormGroup,
  Divider,
  Button,
  TextField,
  MenuItem,
} from '@mui/material'
import AppPreferences from '../../components/AppPreferences'
import {
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Palette as PaletteIcon,
  Language as LanguageIcon,
  Storage as StorageIcon,
  Download as DownloadIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { toast } from 'react-toastify'

const Settings = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const { t, i18n } = useTranslation()

  // Settings State - exactly matching the structure in the screenshot
  const [settings, setSettings] = useState({
    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    
    // Notification Types
    notificationTypes: {
      systemUpdates: true,
      batchActivities: true,
      taskUpdates: false,
      testReminders: false,
    },
    
    // App Preferences
    darkMode: false,
    soundEffects: false,
    language: 'en',
    dateFormat: 'YYYY-MM-DD',
    timezone: 'Asia/Kolkata (IST)',
    
    // Security/Privacy
    profileVisibility: 'public',
    showEmailInProfile: true,
    showPhoneInProfile: false,
    activityTracking: false,
    
    // Data Management
    automaticBackup: true,
    dataRetentionPeriod: 'twelveMonths',
    howLongToKeepData: '12 months',
    exportMyData: null,
  })

  // Load settings on component mount
  useEffect(() => {
    const loadSettings = () => {
      try {
        const savedSettings = localStorage.getItem('appSettings');
        if (savedSettings) {
          const parsedSettings = JSON.parse(savedSettings);
          setSettings(prev => ({...prev, ...parsedSettings}));
        }
        
        // Set current language from i18n
        const currentLang = i18n.language || 'en';
        setSettings(prev => ({...prev, language: currentLang}));
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    };
    
    loadSettings();
  }, []);

  const handleSettingChange = (key, value) => {
    // Handle nested settings like notificationTypes.systemUpdates
    if (key.includes('.')) {
      const [parentKey, childKey] = key.split('.');
      const newSettings = { 
        ...settings, 
        [parentKey]: { 
          ...settings[parentKey], 
          [childKey]: value 
        } 
      };
      setSettings(newSettings);
      localStorage.setItem('appSettings', JSON.stringify(newSettings));
    } else {
      // Handle top-level settings
      const newSettings = { ...settings, [key]: value };
      setSettings(newSettings);
      localStorage.setItem('appSettings', JSON.stringify(newSettings));
      
      // Special handling for language change
      if (key === 'language') {
        // Use the global function for changing language
        i18n.changeLanguage(value);
        localStorage.setItem('language', value); 
        
        // Wait a bit to show success message in the new language
        setTimeout(() => {
          toast.success('Language changed successfully');
        }, 300);
        
        // Update HTML lang attribute for accessibility
        document.documentElement.setAttribute('lang', value);
      }
    }
  }

  const handleExportData = () => {
    try {
      // Create a data blob
      const exportData = {
        user: user,
        settings: settings,
        exportDate: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      // Create download link
      const link = document.createElement('a');
      link.href = url;
      link.download = `user-settings-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success('Settings exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export settings');
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
        Settings
      </Typography>

      <Grid container spacing={3}>
        {/* Notifications Card */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <NotificationsIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Notifications</Typography>
              </Box>
              
              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.emailNotifications}
                      onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Email Notifications"
                />
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.smsNotifications}
                      onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="SMS Notifications"
                />
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.pushNotifications}
                      onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Push Notifications"
                />
              </FormGroup>
              
              <Typography variant="subtitle2" sx={{ mt: 3, mb: 1 }}>
                Notification Types
              </Typography>
              
              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notificationTypes?.systemUpdates}
                      onChange={(e) => handleSettingChange('notificationTypes.systemUpdates', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="System Updates"
                />
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notificationTypes?.batchActivities}
                      onChange={(e) => handleSettingChange('notificationTypes.batchActivities', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Batch Activities"
                />
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notificationTypes?.taskUpdates}
                      onChange={(e) => handleSettingChange('notificationTypes.taskUpdates', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Task Updates"
                />
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.notificationTypes?.testReminders}
                      onChange={(e) => handleSettingChange('notificationTypes.testReminders', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Test Reminders"
                />
              </FormGroup>
            </CardContent>
          </Card>
        </Grid>

        {/* App Preferences Card */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <PaletteIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">App Preferences</Typography>
              </Box>
              
              {/* Use our new AppPreferences component */}
              <Box sx={{ mt: 2 }}>
                <AppPreferences />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Security Card */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SecurityIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Security</Typography>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Profile Visibility</Typography>
                <TextField
                  select
                  fullWidth
                  value={settings.profileVisibility}
                  onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                  size="small"
                >
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="internal">Internal Only</MenuItem>
                  <MenuItem value="private">Private</MenuItem>
                </TextField>
              </Box>
              
              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.showEmailInProfile}
                      onChange={(e) => handleSettingChange('showEmailInProfile', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Show Email In Profile"
                />
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.showPhoneInProfile}
                      onChange={(e) => handleSettingChange('showPhoneInProfile', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Show Phone In Profile"
                />
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.activityTracking}
                      onChange={(e) => handleSettingChange('activityTracking', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Activity Tracking"
                />
              </FormGroup>
            </CardContent>
          </Card>
        </Grid>

        {/* Data Management Card */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <StorageIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Data Management</Typography>
              </Box>
              
              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.automaticBackup}
                      onChange={(e) => handleSettingChange('automaticBackup', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Automatic Backup"
                />
              </FormGroup>
              
              <Box sx={{ mt: 2, mb: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Data Retention Period</Typography>
                <TextField
                  select
                  fullWidth
                  value={settings.dataRetentionPeriod}
                  onChange={(e) => handleSettingChange('dataRetentionPeriod', e.target.value)}
                  size="small"
                  helperText="How long to keep your data"
                >
                  <MenuItem value="sixMonths">6 Months</MenuItem>
                  <MenuItem value="twelveMonths">12 Months</MenuItem>
                  <MenuItem value="twentyFourMonths">24 Months</MenuItem>
                  <MenuItem value="forever">Forever</MenuItem>
                </TextField>
              </Box>
              
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                onClick={handleExportData}
                fullWidth
              >
                Export My Data
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      {/* Debug button - only in development */}
      {process.env.NODE_ENV === 'development' && (
        <Button 
          variant="outlined" 
          size="small" 
          onClick={() => {
            console.log({
              i18nLanguage: i18n.language,
              settingsLanguage: settings.language,
              localStorageDirectLang: localStorage.getItem('language'),
              localStorageAppSettings: localStorage.getItem('appSettings')
            });
          }}
          sx={{ mt: 2 }}
        >
          Debug Language
        </Button>
      )}
    </Box>
  )
}

export default Settings