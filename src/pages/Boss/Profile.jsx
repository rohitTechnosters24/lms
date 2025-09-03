import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Chip,
  Switch,
  FormControlLabel,
  Alert,
} from '@mui/material'
import {
  Edit as EditIcon,
  PhotoCamera as PhotoCameraIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Badge as BadgeIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate } from '../../utils/helpers'
import { toast } from 'react-toastify'

const Profile = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  
  const [editMode, setEditMode] = useState(false)
  const [changePasswordDialog, setChangePasswordDialog] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [profileImage, setProfileImage] = useState(null)

  // Profile form
  const {
    values: profileValues,
    errors: profileErrors,
    touched: profileTouched,
    handleChange: handleProfileChange,
    handleBlur: handleProfileBlur,
    handleSubmit: handleProfileSubmit,
    setValue: setProfileValue,
    reset: resetProfile,
  } = useForm(
    {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
      department: user?.department || '',
      designation: user?.designation || '',
    },
    {
      name: [validationRules.required('Name is required')],
      email: [validationRules.required('Email is required'), validationRules.email()],
      phone: [validationRules.phone()],
    }
  )

  // Password change form
  const {
    values: passwordValues,
    errors: passwordErrors,
    touched: passwordTouched,
    handleChange: handlePasswordChange,
    handleBlur: handlePasswordBlur,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
  } = useForm(
    {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    {
      currentPassword: [validationRules.required('Current password is required')],
      newPassword: [
        validationRules.required('New password is required'),
        validationRules.minLength(6, 'Password must be at least 6 characters'),
      ],
      confirmPassword: [
        validationRules.required('Confirm password is required'),
        validationRules.match('newPassword', 'Passwords do not match'),
      ],
    }
  )

  useEffect(() => {
    if (user) {
      setProfileValue('name', user.name || '')
      setProfileValue('email', user.email || '')
      setProfileValue('phone', user.phone || '')
      setProfileValue('bio', user.bio || '')
      setProfileValue('department', user.department || '')
      setProfileValue('designation', user.designation || '')
    }
  }, [user, setProfileValue])

  const handleEditToggle = () => {
    if (editMode) {
      resetProfile()
    }
    setEditMode(!editMode)
  }

  const handleProfileUpdate = async (formData) => {
    try {
      // TODO: Implement profile update API call
      console.log('Updating profile:', formData)
      
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Profile updated successfully!')
      setEditMode(false)
    } catch (error) {
      toast.error('Failed to update profile')
      console.error('Profile update error:', error)
    }
  }

  const handlePasswordFormSubmit = async (formData) => {
    try {
      // TODO: Implement password change API call
      console.log('Changing password:', formData)
      
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Password changed successfully!')
      setChangePasswordDialog(false)
      resetPassword()
    } catch (error) {
      toast.error('Failed to change password')
      console.error('Password change error:', error)
    }
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB')
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        setAvatarPreview(e.target.result)
        setProfileImage(file)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAvatarSave = async () => {
    if (profileImage) {
      try {
        // TODO: Implement avatar upload API call
        console.log('Uploading avatar:', profileImage)
        
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        toast.success('Profile picture updated successfully!')
        setAvatarPreview(null)
        setProfileImage(null)
      } catch (error) {
        toast.error('Failed to update profile picture')
        console.error('Avatar upload error:', error)
      }
    }
  }

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'error'
      case 'trainer':
        return 'primary'
      case 'student':
        return 'success'
      default:
        return 'default'
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Profile
        </Typography>
        <Button
          variant={editMode ? "outlined" : "contained"}
          startIcon={editMode ? <CancelIcon /> : <EditIcon />}
          onClick={handleEditToggle}
          color={editMode ? "secondary" : "primary"}
        >
          {editMode ? 'Cancel' : 'Edit Profile'}
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Picture Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
                <Avatar
                  src={avatarPreview || user?.avatar}
                  sx={{ 
                    width: 120, 
                    height: 120, 
                    fontSize: '2rem',
                    mb: 2,
                    mx: 'auto'
                  }}
                >
                  {getInitials(user?.name)}
                </Avatar>
                
                {editMode && (
                  <IconButton
                    sx={{
                      position: 'absolute',
                      bottom: 16,
                      right: -8,
                      bgcolor: 'primary.main',
                      color: 'white',
                      '&:hover': { bgcolor: 'primary.dark' },
                    }}
                    component="label"
                  >
                    <PhotoCameraIcon />
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </IconButton>
                )}
              </Box>

              {avatarPreview && (
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleAvatarSave}
                    sx={{ mr: 1 }}
                  >
                    Save
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setAvatarPreview(null)
                      setProfileImage(null)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              )}

              <Typography variant="h5" component="h2" gutterBottom>
                {user?.name}
              </Typography>
              
              <Chip
                label={user?.role?.toUpperCase()}
                color={getRoleColor(user?.role)}
                size="small"
                sx={{ mb: 2 }}
              />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                  <EmailIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {user?.email}
                  </Typography>
                </Box>
                
                {user?.phone && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                    <PhoneIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {user?.phone}
                    </Typography>
                  </Box>
                )}
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                  <CalendarIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    Joined {formatDate(user?.createdAt)}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Quick Actions Card */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  variant="outlined"
                  startIcon={<EditIcon />}
                  onClick={() => setChangePasswordDialog(true)}
                  fullWidth
                >
                  Change Password
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Profile Details Card */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Personal Information
              </Typography>
              
              <Box component="form" sx={{ mt: 2 }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={profileValues.name}
                      onChange={(e) => handleProfileChange('name', e.target.value)}
                      onBlur={() => handleProfileBlur('name')}
                      error={profileTouched.name && !!profileErrors.name}
                      helperText={profileTouched.name && profileErrors.name}
                      disabled={!editMode}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={profileValues.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                      onBlur={() => handleProfileBlur('email')}
                      error={profileTouched.email && !!profileErrors.email}
                      helperText={profileTouched.email && profileErrors.email}
                      disabled={!editMode}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={profileValues.phone}
                      onChange={(e) => handleProfileChange('phone', e.target.value)}
                      onBlur={() => handleProfileBlur('phone')}
                      error={profileTouched.phone && !!profileErrors.phone}
                      helperText={profileTouched.phone && profileErrors.phone}
                      disabled={!editMode}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Department"
                      value={profileValues.department}
                      onChange={(e) => handleProfileChange('department', e.target.value)}
                      disabled={!editMode}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Designation"
                      value={profileValues.designation}
                      onChange={(e) => handleProfileChange('designation', e.target.value)}
                      disabled={!editMode}
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Bio"
                      multiline
                      rows={3}
                      value={profileValues.bio}
                      onChange={(e) => handleProfileChange('bio', e.target.value)}
                      disabled={!editMode}
                      placeholder="Tell us about yourself..."
                    />
                  </Grid>
                </Grid>

                {editMode && (
                  <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                    <Button
                      variant="contained"
                      startIcon={<SaveIcon />}
                      onClick={() => handleProfileSubmit(handleProfileUpdate)}
                    >
                      Save Changes
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={handleEditToggle}
                    >
                      Cancel
                    </Button>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>

          {/* Account Status Card */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Account Status
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2">
                      Account Status
                    </Typography>
                    <Chip
                      label={user?.status?.toUpperCase()}
                      color={user?.status === 'active' ? 'success' : 'default'}
                      size="small"
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2">
                      Email Verified
                    </Typography>
                    <Chip
                      label={user?.emailVerified ? 'VERIFIED' : 'PENDING'}
                      color={user?.emailVerified ? 'success' : 'warning'}
                      size="small"
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">
                    Last updated: {formatDate(user?.updatedAt)}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Change Password Dialog */}
      <Dialog open={changePasswordDialog} onClose={() => setChangePasswordDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Change Password</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            Password must be at least 6 characters long
          </Alert>
          
          <Box sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Current Password"
              type={showPassword ? 'text' : 'password'}
              value={passwordValues.currentPassword}
              onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
              onBlur={() => handlePasswordBlur('currentPassword')}
              error={passwordTouched.currentPassword && !!passwordErrors.currentPassword}
              helperText={passwordTouched.currentPassword && passwordErrors.currentPassword}
              margin="normal"
              InputProps={{
                endAdornment: (
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                ),
              }}
            />
            
            <TextField
              fullWidth
              label="New Password"
              type={showPassword ? 'text' : 'password'}
              value={passwordValues.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
              onBlur={() => handlePasswordBlur('newPassword')}
              error={passwordTouched.newPassword && !!passwordErrors.newPassword}
              helperText={passwordTouched.newPassword && passwordErrors.newPassword}
              margin="normal"
            />
            
            <TextField
              fullWidth
              label="Confirm New Password"
              type={showPassword ? 'text' : 'password'}
              value={passwordValues.confirmPassword}
              onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
              onBlur={() => handlePasswordBlur('confirmPassword')}
              error={passwordTouched.confirmPassword && !!passwordErrors.confirmPassword}
              helperText={passwordTouched.confirmPassword && passwordErrors.confirmPassword}
              margin="normal"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setChangePasswordDialog(false)}>Cancel</Button>
                     <Button 
             variant="contained" 
             onClick={() => handlePasswordSubmit(handlePasswordFormSubmit)}
           >
            Change Password
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Profile
