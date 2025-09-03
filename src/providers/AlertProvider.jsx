import React, { createContext, useContext, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from '@mui/material';

const AlertContext = createContext();

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within AlertProvider');
  }
  return context;
};

export const AlertProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [confirmHandler, setConfirmHandler] = useState(() => () => {});

  const closeAlert = () => {
    setOpen(false);
    setTitle('');
    setDescription('');
    setConfirmHandler(() => () => {});
  };

  const handleConfirm = () => {
    confirmHandler();
  };

  const value = {
    setOpen,
    closeAlert,
    setTitle,
    setDescription,
    setConfirmHandler,
  };

  return (
    <AlertContext.Provider value={value}>
      {children}
      <Dialog open={open} onClose={closeAlert} maxWidth="sm" fullWidth>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Typography>{description}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeAlert}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleConfirm}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </AlertContext.Provider>
  );
};

export default AlertProvider;

