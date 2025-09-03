import React from 'react';
import {
  Box,
  Typography,
  TextField,
  Grid,
  Avatar,
  IconButton,
  CircularProgress,
  MenuItem
} from '@mui/material';
import { styled } from '@mui/material/styles';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Input = styled('input')({
  display: 'none',
});

const PersonalDetailsStep = ({ 
  formData, 
  handleInputChange, 
  handleImageUpload, 
  images, 
  errors, 
  loadingPincode 
}) => {
  return (
    <>
      <Typography variant="h6" gutterBottom>
        Personal Details
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, position: 'relative' }}>
            <Avatar
              src={images.profile}
              sx={{
                width: 120,
                height: 120,
                mb: 2,
                bgcolor: '#f5f5f5',
                boxShadow: '0 2px 8px #1976d220',
                border: '3px solid #fff',
              }}
            >
              {!images.profile && <AccountCircleIcon sx={{ fontSize: 80, color: '#bdbdbd' }} />}
            </Avatar>
            <label htmlFor="profile-image">
              <Input
                accept="image/*"
                id="profile-image"
                type="file"
                onChange={(e) => handleImageUpload(e, 'profile')}
              />
              <IconButton
                color="primary"
                component="span"
                sx={{
                  position: 'absolute',
                  bottom: 18,
                  right: 'calc(50% - 60px)', // aligns to avatar's right edge
                  bgcolor: '#fff',
                  border: '1px solid #e0e0e0',
                  boxShadow: 1,
                  '&:hover': { bgcolor: '#e3f2fd' },
                }}
              >
                <PhotoCamera />
              </IconButton>
            </label>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={(e) => handleInputChange(e, 'name')}
            margin="normal"
            error={!!errors['name']}
            helperText={errors['name']}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={formData.email}
            onChange={(e) => handleInputChange(e, 'email')}
            margin="normal"
            error={!!errors['email']}
            helperText={errors['email']}
          />
          <TextField
            fullWidth
            label="Mobile Number"
            name="mobile"
            disabled
            value={formData.mobile}
            onChange={(e) => handleInputChange(e, 'mobile')}
            margin="normal"
            error={!!errors['mobile']}
            helperText={errors['mobile']}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Country"
            name="country"
            disabled
            value={formData.country}
            onChange={(e) => handleInputChange(e, 'country')}
            margin="normal"
            error={!!errors['country']}
            helperText={errors['country']}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="State"
            name="state"
            disabled
            value={formData.state}
            onChange={(e) => handleInputChange(e, 'state')}
            margin="normal"
            error={!!errors['state']}
            helperText={errors['state']}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="City"
            name="city"
            disabled
            value={formData.city}
            onChange={(e) => handleInputChange(e, 'city')}
            margin="normal"
            error={!!errors['city']}
            helperText={errors['city']}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            select
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={(e) => handleInputChange(e, 'gender')}
            margin="normal"
            error={!!errors['gender']}
            helperText={errors['gender']}
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Postcode"
            name="postcode"
            value={formData.postcode}
            onChange={(e) => handleInputChange(e, 'postcode')}
            margin="normal"
            error={!!errors['postcode']}
            helperText={loadingPincode ? 'Fetching address details...' : errors['postcode']}
            InputProps={{
              endAdornment: loadingPincode && <CircularProgress size={20} />
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Address"
            name="address"
            value={formData.address}
            onChange={(e) => handleInputChange(e, 'address')}
            margin="normal"
            multiline
            rows={3}
            error={!!errors['address']}
            helperText={errors['address']}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default PersonalDetailsStep; 