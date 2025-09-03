import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Switch,
  FormControlLabel,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  Select,
  MenuItem,
  InputLabel,
  Button,
  Divider,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material'
import {
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Palette as PaletteIcon,
  Language as LanguageIcon,
  Schedule as ScheduleIcon,
  Save as SaveIcon,
  Restore as RestoreIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { toast } from 'react-toastify'
import useSettings from '../../hooks/useSettings'
import useTheme from '../../hooks/useTheme'

const TrainerSettings = () => {
  const user = useSelector(selectUser)
  const {
    notificationSettings,
    appPreferences,
    privacySettings,
    dataSettings,
    handleToggleNotification,
    handleUpdateAppPreference,
    handleToggleAppPreference,
    handleUpdatePrivacySetting,
    handleTogglePrivacySetting,
    handleUpdateDataSetting,
    handleToggleDataSetting,
    handleResetSettings,
  } = useSettings()
  
  // Get current dark mode state
  const { darkMode } = useTheme()

  // Dialog states
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false)
  const [openExportDialog, setOpenExportDialog] = useState(false)

  const handleExportData = async () => {
    try {
      console.log('Exporting user data...')
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Data export initiated! You will receive an email with download link.')
      setOpenExportDialog(false)
    } catch (error) {
      toast.error('Failed to export data')
      console.error('Export data error:', error)
    }
  }

  const handleDeleteAccount = async () => {
    try {
      console.log('Deleting account...')
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Account deletion request submitted!')
      setOpenDeleteDialog(false)
    } catch (error) {
      toast.error('Failed to delete account')
      console.error('Delete account error:', error)
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Settings
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<RestoreIcon />}
            onClick={handleResetSettings}
          >
            Reset to Default
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={() => toast.success('Settings saved successfully!')}
          >
            Save Settings
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Notification Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <NotificationsIcon color="primary" />
                <Typography variant="h6">Notification Settings</Typography>
              </Box>
              
              <List>
                <ListItem>
                  <ListItemText
                    primary="Email Notifications"
                    secondary="Receive notifications via email"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.email}
                      onChange={() => handleToggleNotification('email')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="SMS Notifications"
                    secondary="Receive important updates via SMS"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.sms}
                      onChange={() => handleToggleNotification('sms')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="Push Notifications"
                    secondary="Receive browser push notifications"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.push}
                      onChange={() => handleToggleNotification('push')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <Divider />
                
                <ListItem>
                  <ListItemText
                    primary="System Updates"
                    secondary="Platform updates and announcements"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.systemUpdates}
                      onChange={() => handleToggleNotification('systemUpdates')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="Batch Activities"
                    secondary="Updates about your batches"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.batchActivities}
                      onChange={() => handleToggleNotification('batchActivities')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="Task Updates"
                    secondary="Task assignments and deadlines"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.taskUpdates}
                      onChange={() => handleToggleNotification('taskUpdates')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="Test Reminders"
                    secondary="Reminders for upcoming tests"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={notificationSettings.testReminders}
                      onChange={() => handleToggleNotification('testReminders')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* App Preferences */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <PaletteIcon color="primary" />
                <Typography variant="h6">App Preferences</Typography>
              </Box>
              
              <List>
                <ListItem>
                  <ListItemText
                    primary="Dark Mode"
                    secondary="Use dark theme for the application"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={appPreferences.darkMode}
                      onChange={() => {
                        // Call the redux action
                        handleToggleAppPreference('darkMode');
                        
                        // Direct DOM manipulation as a backup
                        const newDarkMode = !appPreferences.darkMode;
                        const html = document.documentElement;
                        const body = document.body;
                        
                        if (newDarkMode) {
                          // Force dark mode through DOM
                          html.setAttribute('data-theme', 'dark');
                          html.style.colorScheme = 'dark';
                          body.classList.add('dark-mode');
                          
                          // Create or get force style element
                          let style = document.getElementById('emergency-dark-mode');
                          if (!style) {
                            style = document.createElement('style');
                            style.id = 'emergency-dark-mode';
                            document.head.appendChild(style);
                          }
                          
                          // Set dark mode styles directly
                          style.innerHTML = `
                            body, html, #root { 
                              background-color: #121212 !important; 
                              color: white !important;
                            }
                            * { color-scheme: dark; }
                            .MuiPaper-root { background-color: #1e1e1e !important; }
                          `;
                        } else {
                          // Remove dark mode
                          html.removeAttribute('data-theme');
                          html.style.colorScheme = 'light';
                          body.classList.remove('dark-mode');
                          
                          // Remove emergency styles
                          const style = document.getElementById('emergency-dark-mode');
                          if (style) style.remove();
                        }
                      }}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="Sound Effects"
                    secondary="Play sound effects for notifications"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={appPreferences.soundEffects}
                      onChange={() => handleToggleAppPreference('soundEffects')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
              
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Language</InputLabel>
                    <Select
                      value={appPreferences.language}
                      onChange={(e) => handleUpdateAppPreference('language', e.target.value)}
                      label="Language"
                    >
                      <MenuItem value="हिंदी">हिंदी</MenuItem>
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="ਪੰਜਾਬੀ">ਪੰਜਾਬੀ</MenuItem>
                      <MenuItem value="বাংলা">বাংলা</MenuItem>
                      <MenuItem value="தமிழ்">தமிழ்</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Date Format</InputLabel>
                    <Select
                      value={appPreferences.dateFormat}
                      onChange={(e) => handleUpdateAppPreference('dateFormat', e.target.value)}
                      label="Date Format"
                    >
                      <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                      <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                      <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Timezone</InputLabel>
                    <Select
                      value={appPreferences.timezone}
                      onChange={(e) => handleUpdateAppPreference('timezone', e.target.value)}
                      label="Timezone"
                    >
                      <MenuItem value="Asia/Kolkata">Asia/Kolkata (IST)</MenuItem>
                      <MenuItem value="America/New_York">America/New_York (EST)</MenuItem>
                      <MenuItem value="Europe/London">Europe/London (GMT)</MenuItem>
                      <MenuItem value="Asia/Tokyo">Asia/Tokyo (JST)</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Privacy Settings */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <SecurityIcon color="primary" />
                <Typography variant="h6">Privacy & Security</Typography>
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <FormControl component="fieldset">
                  <FormLabel component="legend">Profile Visibility</FormLabel>
                  <RadioGroup
                    value={privacySettings.profileVisibility}
                    onChange={(e) => handleUpdatePrivacySetting('profileVisibility', e.target.value)}
                  >
                    <FormControlLabel value="public" control={<Radio />} label="Public (Anyone)" />
                    <FormControlLabel value="batch" control={<Radio />} label="Batch Members Only" />
                    <FormControlLabel value="private" control={<Radio />} label="Private" />
                  </RadioGroup>
                </FormControl>
              </Box>
              
              <List>
                <ListItem>
                  <ListItemText
                    primary="Show Email in Profile"
                    secondary="Display email on profile"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={privacySettings.showEmail}
                      onChange={() => handleTogglePrivacySetting('showEmail')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="Show Phone in Profile"
                    secondary="Display phone number on profile"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={privacySettings.showPhone}
                      onChange={() => handleTogglePrivacySetting('showPhone')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
                
                <ListItem>
                  <ListItemText
                    primary="Activity Tracking"
                    secondary="Track your teaching activities"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={privacySettings.activityTracking}
                      onChange={() => handleTogglePrivacySetting('activityTracking')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Data Management */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <DownloadIcon color="primary" />
                <Typography variant="h6">Data Management</Typography>
              </Box>
              
              <List>
                <ListItem>
                  <ListItemText
                    primary="Automatic Backup"
                    secondary="Backup your data automatically"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      checked={dataSettings.automaticBackup}
                      onChange={() => handleToggleDataSetting('automaticBackup')}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
              
              <Box sx={{ mt: 2 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Data Retention Period</InputLabel>
                  <Select
                    value={dataSettings.retentionPeriod}
                    onChange={(e) => handleUpdateDataSetting('retentionPeriod', e.target.value)}
                    label="Data Retention Period"
                  >
                    <MenuItem value="3 Months">3 Months</MenuItem>
                    <MenuItem value="6 Months">6 Months</MenuItem>
                    <MenuItem value="1 Year">1 Year</MenuItem>
                    <MenuItem value="Forever">Forever</MenuItem>
                  </Select>
                </FormControl>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                  How long to keep your data
                </Typography>
              </Box>
              
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={() => setOpenExportDialog(true)}
                  fullWidth
                >
                  Export My Data
                </Button>
              </Box>
              
              <Divider sx={{ my: 3 }} />
              
              <Alert severity="warning" sx={{ mb: 2 }}>
                Danger Zone: These actions cannot be undone.
              </Alert>
              
              <Button
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => setOpenDeleteDialog(true)}
                fullWidth
              >
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Export Data Dialog */}
      <Dialog open={openExportDialog} onClose={() => setOpenExportDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Export Data</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            We'll prepare a downloadable file containing all your data including:
          </Typography>
          <List dense>
            <ListItem>
              <ListItemText primary="• Profile information" />
            </ListItem>
            <ListItem>
              <ListItemText primary="• Teaching materials and resources" />
            </ListItem>
            <ListItem>
              <ListItemText primary="• Student assessments and grades" />
            </ListItem>
            <ListItem>
              <ListItemText primary="• Batch history and schedules" />
            </ListItem>
            <ListItem>
              <ListItemText primary="• Settings and preferences" />
            </ListItem>
          </List>
          <Alert severity="info" sx={{ mt: 2 }}>
            You'll receive an email with the download link within 24 hours.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenExportDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleExportData}>
            Export Data
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Account Dialog */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Delete Account</DialogTitle>
        <DialogContent>
          <Alert severity="error" sx={{ mb: 2 }}>
            This action cannot be undone. All your data will be permanently deleted.
          </Alert>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Before deleting your account, please note:
          </Typography>
          <List dense>
            <ListItem>
              <ListItemText primary="• All your teaching materials will be lost" />
            </ListItem>
            <ListItem>
              <ListItemText primary="• Your students will lose access to your content" />
            </ListItem>
            <ListItem>
              <ListItemText primary="• Your batch assignments will be removed" />
            </ListItem>
            <ListItem>
              <ListItemText primary="• This action cannot be reversed" />
            </ListItem>
          </List>
          <TextField
            fullWidth
            label="Type 'DELETE' to confirm"
            variant="outlined"
            sx={{ mt: 2 }}
            placeholder="DELETE"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDeleteAccount}>
            Delete Account
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default TrainerSettings