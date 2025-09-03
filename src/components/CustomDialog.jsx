import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  useTheme
} from '@mui/material';
import { Close } from '@mui/icons-material';

const CustomDialog = ({
  open,
  onClose,
  title,
  content,
  maxWidth = "sm",
  fullWidth = true,
  showCloseButton = true,
  actions = null
}) => {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      PaperProps={{
        sx: {
          bgcolor: theme.palette.background.paper,
          boxShadow: theme.shadows[3],
          borderRadius: 2
        }
      }}
    >
      <DialogTitle sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        paddingTop:"20",
        borderBottom: `1px solid ${theme.palette.divider}`
      }}>
        <Typography 
          variant="h6" 
          sx={{ 
            color: theme.palette.text.primary,
            fontWeight: 600
          }}
        >
          {title}
        </Typography>
        {showCloseButton && (
          <IconButton
            edge="end"
            color="inherit"
            onClick={onClose}
            aria-label="close"
            size="small"
            sx={{
              color: theme.palette.text.secondary,
              '&:hover': {
                color: theme.palette.text.primary,
                bgcolor: theme.palette.action.hover
              }
            }}
          >
            <Close />
          </IconButton>
        )}
      </DialogTitle>
      <DialogContent>
        <Box>
          {typeof content === 'string' ? (
            <Typography 
              sx={{ 

                whiteSpace: 'pre-wrap',
                color: theme.palette.text.primary,
                lineHeight: 1.6
              }}
            >
              {content}
            </Typography>
          ) : content}
        </Box>
      </DialogContent>
      {actions && (
        <DialogActions sx={{ 
          borderTop: `1px solid ${theme.palette.divider}`,
          px: 3,
          py: 2
        }}>
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default CustomDialog; 