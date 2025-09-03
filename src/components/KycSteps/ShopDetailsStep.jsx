import React from 'react';
import {
  Typography,
  Grid,
  TextField
} from '@mui/material';

const ShopDetailsStep = ({ formData, handleInputChange, errors }) => {
  return (
    <>
      <Typography variant="h6" gutterBottom>
        Shop Details
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          <TextField
            fullWidth
            label="Shop Name"
            name="shop.shopName"
            value={formData.shop.shopName}
            onChange={(e) => handleInputChange(e, 'shopName')}
            margin="normal"
            error={!!errors['shop.shopName']}
            helperText={errors['shop.shopName']}
          />
        </Grid>
        <Grid item xs={12} md={6} lg={6}>
          <TextField
            fullWidth
            label="Shop Address"
            name="shop.shopAddress"
            value={formData.shop.shopAddress}
            onChange={(e) => handleInputChange(e, 'shopAddress')}
            margin="normal"
            error={!!errors['shop.shopAddress']}
            helperText={errors['shop.shopAddress']}
          />
        </Grid>
        {/* <Grid item xs={12} md={6} lg={2}>
          <TextField
            fullWidth
            label="Shop Opening Year"
            name="shop.shopOpeningYear"
            type="number"
            value={formData.shop.shopOpeningYear}
            onChange={(e) => handleInputChange(e, 'shopOpeningYear')}
            margin="normal"
            error={!!errors['shop.shopOpeningYear']}
            helperText={errors['shop.shopOpeningYear']}
          />
        </Grid> */}
      </Grid>
    </>
  );
};

export default ShopDetailsStep; 