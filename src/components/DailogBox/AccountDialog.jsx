import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  Box,
  Typography,
  CircularProgress,
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Upload } from '@mui/icons-material';
import { NODE_APP_URL } from '@/constants';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  accountHolderName: Yup.string()
    .required('Account holder name is required')
    .min(3, 'Account holder name must be at least 3 characters'),
  accountNumber: Yup.string()
    .required('Account number is required')
    .matches(/^\d+$/, 'Account number must contain only digits')
    .min(9, 'Account number must be at least 9 digits')
    .max(18, 'Account number must not exceed 18 digits'),
  ifscCode: Yup.string()
    .required('IFSC code is required')
    .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code format')
    .length(11, 'IFSC code must be exactly 11 characters'),
  accountType: Yup.string()
    .required('Account type is required'),
  bankName: Yup.string()
    .required('Bank name is required'),
  branchName: Yup.string()
    .required('Branch name is required'),
  cancelCheque: Yup.mixed()
    .nullable()
    .test('fileSize', 'File size is too large', (value) => {
      if (!value) return true; // Allow null/undefined
      if (typeof value === 'string') return true; // Allow existing file path
      return value.size <= 5000000; // 5MB limit
    })
    .test('fileType', 'Unsupported file type', (value) => {
      if (!value) return true; // Allow null/undefined
      if (typeof value === 'string') return true; // Allow existing file path
      return ['image/jpeg', 'image/png', 'image/jpg'].includes(value.type);
    }),
});

const AccountDialog = ({
  open,
  onClose,
  formData,
  handleInputChange,
  handleSubmit,
  isEditMode,
  isLoadingIFSC,
  handleFileChange,
}) => {
  const formik = useFormik({
    initialValues: formData,
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  // Handle IFSC code changes
  const handleIFSCChange = async (e) => {
    const { value } = e.target;
    formik.setFieldValue('ifscCode', value);
    
    if (value.length === 11) {
      try {
        const response = await fetch(`https://ifsc.razorpay.com/${value}`);
        if (!response.ok) throw new Error('Invalid IFSC code');
        
        const data = await response.json();
        formik.setFieldValue('bankName', data.BANK || '');
        formik.setFieldValue('branchName', data.BRANCH || '');
      } catch (error) {
        console.error('Error fetching IFSC details:', error);
        formik.setFieldValue('bankName', '');
        formik.setFieldValue('branchName', '');
      }
    } else {
      formik.setFieldValue('bankName', '');
      formik.setFieldValue('branchName', '');
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      formik.setFieldValue('cancelCheque', file);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        {isEditMode ? 'Edit Bank Account' : 'Add New Bank Account'}
      </DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={formik.handleSubmit} sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Account Holder Name"
                name="accountHolderName"
                value={formik.values.accountHolderName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.accountHolderName && Boolean(formik.errors.accountHolderName)}
                helperText={formik.touched.accountHolderName && formik.errors.accountHolderName}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Account Number"
                name="accountNumber"
                value={formik.values.accountNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.accountNumber && Boolean(formik.errors.accountNumber)}
                helperText={formik.touched.accountNumber && formik.errors.accountNumber}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="IFSC Code"
                name="ifscCode"
                value={formik.values.ifscCode}
                onChange={handleIFSCChange}
                onBlur={formik.handleBlur}
                error={formik.touched.ifscCode && Boolean(formik.errors.ifscCode)}
                helperText={formik.touched.ifscCode && formik.errors.ifscCode}
                required
                inputProps={{ maxLength: 11 }}
                InputProps={{
                  endAdornment: isLoadingIFSC && (
                    <CircularProgress size={20} />
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl 
                fullWidth 
                required
                error={formik.touched.accountType && Boolean(formik.errors.accountType)}
              >
                <InputLabel>Account Type</InputLabel>
                <Select
                  name="accountType"
                  value={formik.values.accountType}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  label="Account Type"
                >
                  <MenuItem value="Savings">Savings</MenuItem>
                  <MenuItem value="Current">Current</MenuItem>
                  <MenuItem value="Fixed Deposit">Fixed Deposit</MenuItem>
                  <MenuItem value="Recurring Deposit">Recurring Deposit</MenuItem>
                </Select>
                {formik.touched.accountType && formik.errors.accountType && (
                  <Typography color="error" variant="caption">
                    {formik.errors.accountType}
                  </Typography>
                )}
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Bank Name"
                name="bankName"
                value={formik.values.bankName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.bankName && Boolean(formik.errors.bankName)}
                helperText={formik.touched.bankName && formik.errors.bankName}
                required
                InputProps={{
                  readOnly: true
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Branch Name"
                name="branchName"
                value={formik.values.branchName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.branchName && Boolean(formik.errors.branchName)}
                helperText={formik.touched.branchName && formik.errors.branchName}
                required
                InputProps={{
                  readOnly: true
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <Typography variant="subtitle1">Cancel Cheque Photo</Typography>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<Upload />}
                  sx={{ width: '100%' }}
                >
                  Upload Cancel Cheque
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileInputChange}
                  />
                </Button>
                {formik.values.cancelCheque && (
                  <Box sx={{ mt: 2 }}>
                    <Avatar
                      src={typeof formik.values.cancelCheque === 'string' 
                        ? `https://zyadafayda.in/upload/bank-accounts/${formik.values.cancelCheque}`
                        : URL.createObjectURL(formik.values.cancelCheque)}
                      variant="rounded"
                      sx={{ width: 200, height: 100 }}
                    />
                  </Box>
                )}
                {formik.touched.cancelCheque && formik.errors.cancelCheque && (
                  <Typography color="error" variant="caption">
                    {formik.errors.cancelCheque}
                  </Typography>
                )}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button 
          onClick={() => formik.handleSubmit()} 
          variant="contained"
          disabled={!formik.isValid || formik.isSubmitting}
        >
          {isEditMode ? 'Update' : 'Add'} Account
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AccountDialog; 