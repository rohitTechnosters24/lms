import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';

const PincodeDialog = ({
  open,
  handleClose,
  selectedUser,
  PincodeData,
  pincode,
  setPincode,
  handleAddPincode,
  handleDeletePincode,
}) => {
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        Manage Pincodes - {selectedUser?.name}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Add Pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            placeholder="Enter pincode"
          />
          <Button 
            variant="contained" 
            onClick={handleAddPincode}
            sx={{ mt: 1 }}
            disabled={!pincode.trim()}
          >
            Add Pincode
          </Button>
        </Box>

        <Typography variant="h6" gutterBottom>
          Existing Pincodes:
        </Typography>
        
        <List>
          {PincodeData?.data?.pincodes?.map((item) => (
            <ListItem key={item.id}>
              <ListItemText primary={item.pincode} />
              <ListItemSecondaryAction>
                <IconButton 
                  edge="end" 
                  onClick={() => handleDeletePincode(item.id)}
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          )) || (
            <Typography variant="body2" color="text.secondary">
              No pincodes found
            </Typography>
          )}
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default PincodeDialog;

