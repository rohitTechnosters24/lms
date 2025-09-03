import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem } from '@mui/material';

const AddAccountDialog = ({ open, onClose, onSave, account }) => {
  const [accountType, setAccountType] = useState(account?.type || '');
  const [formData, setFormData] = useState(account || {});

  useEffect(() => {
    if (account) {
      setAccountType(account.type || '');
      setFormData(account);
    }
  }, [account]);

  const handleTypeChange = (event) => {
    setAccountType(event.target.value);
    setFormData({}); // Reset form data when type changes
  };

  const handleInputChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const handleSave = () => {
    console.log('Saving data:', { ...formData, type: accountType }); // Log data before saving
    onSave({ ...formData, type: accountType });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{account ? 'Edit Account' : 'Add New Account'}</DialogTitle>
      <DialogContent>
        <TextField
          select
          label="Type"
          fullWidth
          margin="normal"
          value={accountType}
          onChange={handleTypeChange}
        >
          <MenuItem value="Card">Card</MenuItem>
          <MenuItem value="VPA">VPA</MenuItem>
          <MenuItem value="Bank Account">Bank Account</MenuItem>
        </TextField>

        {accountType === 'Card' && (
          <>
            <TextField
              label="Name"
              fullWidth
              margin="normal"
              value={formData.name || ''}
              onChange={handleInputChange('name')}
            />
            <TextField
              label="Card Number"
              fullWidth
              margin="normal"
              value={formData.cardNumber || ''}
              onChange={handleInputChange('cardNumber')}
            />
          </>
        )}

        {accountType === 'VPA' && (
          <TextField
            label="UPI ID"
            fullWidth
            margin="normal"
            value={formData.upiId || ''}
            onChange={handleInputChange('upiId')}
          />
        )}

        {accountType === 'Bank Account' && (
          <>
            <TextField
              label="Account Holder's Name"
              fullWidth
              margin="normal"
              value={formData.accountHolderName || ''}
              onChange={handleInputChange('accountHolderName')}
            />
            <TextField
              label="Account Number"
              fullWidth
              margin="normal"
              value={formData.accountNumber || ''}
              onChange={handleInputChange('accountNumber')}
            />
            <TextField
              label="IFSC"
              fullWidth
              margin="normal"
              value={formData.ifsc || ''}
              onChange={handleInputChange('ifsc')}
            />
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">Cancel</Button>
        <Button onClick={handleSave} color="primary">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddAccountDialog;
