import React from 'react';
import {
  Typography,
  Grid,
  TextField,
  FormControlLabel,
  Switch
} from '@mui/material';

const BasicKycStep = ({ formData, handleInputChange, errors }) => {
  return (
    <>
      <Typography variant="h6" gutterBottom>
        Basic KYC Information
      </Typography>
      <Grid container spacing={3}>

        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Switch
                checked={formData.isGstRegistered}
                onChange={(e) => handleInputChange(e, 'isGstRegistered')}
                name="isGstRegistered"
              />
            }
            label="GST Registered"
          />
        </Grid>
        {formData.isGstRegistered && (
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="GST Number"
              name="gstNumber"
              value={formData.gstNumber || ''}
              onChange={(e) => handleInputChange(e, 'gstNumber')}
              margin="normal"
              error={!!errors['gstNumber']}
              helperText={errors['gstNumber']}
            />
          </Grid>
        )}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="PAN Number"
            name="panNumber"
            value={formData.panNumber || ''}
            onChange={(e) => handleInputChange(e, 'panNumber')}
            margin="normal"
            error={!!errors['panNumber']}
            helperText={errors['panNumber']}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Aadhar Number"
            name="aadharNumber"
            value={formData.aadharNumber || ''}
            onChange={(e) => handleInputChange(e, 'aadharNumber')}
            margin="normal"
            error={!!errors['aadharNumber']}
            helperText={errors['aadharNumber']}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default BasicKycStep; 