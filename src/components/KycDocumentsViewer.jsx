import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  CircularProgress,
  Dialog,
  DialogContent,
  IconButton,
  Tooltip,
  useTheme
} from '@mui/material';
import { useRetrieveQuery } from '@/store/api';
import { NODE_APP_URL } from '@/constants';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const KycDocumentsViewer = ({ userId }) => {
  const theme = useTheme();
  const [viewImage, setViewImage] = useState({ open: false, src: null, title: '' });
  
  // Fetch user documents from API
  const { data: userDocumentsData, isLoading: isDocumentsLoading } = useRetrieveQuery({
    url: `userDocuments/${userId}`,
    skip: !userId,
  });
  
  // Document status icons and colors
  const getStatusInfo = (status) => {
    switch(status) {
      case 'approved':
        return { 
          icon: <CheckCircleIcon sx={{ color: theme.palette.success.main }} />, 
          color: theme.palette.success.main,
          text: 'Approved'
        };
      case 'rejected':
        return { 
          icon: <ErrorIcon sx={{ color: theme.palette.error.main }} />, 
          color: theme.palette.error.main,
          text: 'Rejected'
        };
      default:
        return { 
          icon: <AccessTimeIcon sx={{ color: theme.palette.warning.main }} />, 
          color: theme.palette.warning.main,
          text: 'Pending'
        };
    }
  };
  
  // Document type display names
  const documentNames = {
    pan: 'PAN Card',
    aadharFront: 'Aadhar Front',
    aadharBack: 'Aadhar Back',
    shop: 'Shop Image',
    shopBanner: 'Shop Banner'
  };
  
  const handleViewImage = (src, title) => {
    setViewImage({ open: true, src, title });
  };
  
  const handleCloseViewImage = () => {
    setViewImage({ open: false, src: null, title: '' });
  };
  
  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, color: theme.palette.text.primary }}>
        Uploaded Documents
      </Typography>
      
      {isDocumentsLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress sx={{ color: theme.palette.primary.main }} />
        </Box>
      ) : userDocumentsData?.data?.documents ? (
        <Grid container spacing={3}>
          {Object.entries(userDocumentsData.data.documents).map(([docType, docData]) => {
            const baseUrl = NODE_APP_URL ;
            const documentUrl = docData.image.startsWith('http') 
              ? docData.image 
              : `${baseUrl}/upload/documents/${docData.documentName}/${docData.image}`;
            
            const statusInfo = getStatusInfo(docData.status);
            
            return (
              <Grid item xs={12} sm={6} md={4} key={docType}>
                <Paper 
                  elevation={3} 
                  sx={{ 
                    p: 2, 
                    bgcolor: theme.palette.background.paper,
                    backgroundImage: 'none',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: statusInfo.color,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle1" sx={{ color: theme.palette.text.primary, fontWeight: 'bold' }}>
                      {docData.documentName}
                    </Typography>
                    <Tooltip title={statusInfo.text}>
                      {statusInfo.icon}
                    </Tooltip>
                  </Box>
                  
                  <Box 
                    sx={{ 
                      flex: 1,
                      position: 'relative',
                      height: 180,
                      overflow: 'hidden',
                      borderRadius: 1,
                      mb: 1,
                      bgcolor: theme.palette.background.default
                    }}
                  >
                    <Box
                      component="img"
                      src={documentUrl}
                      sx={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleViewImage(documentUrl, documentNames[docType] || docType)}
                    />
                    <IconButton
                      size="small"
                      sx={{
                        position: 'absolute',
                        right: 8,
                        bottom: 8,
                                              bgcolor: 'rgba(0,0,0,0.6)',
                      color: theme.palette.common.white,
                      '&:hover': {
                        bgcolor: 'rgba(0,0,0,0.8)',
                      }
                      }}
                      onClick={() => handleViewImage(documentUrl, documentNames[docType] || docType)}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
                    <Typography variant="body2" sx={{ color: statusInfo.color }}>
                      Status: {statusInfo.text}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      ) : (
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, textAlign: 'center', py: 4 }}>
          No documents have been uploaded yet.
        </Typography>
      )}
      
      {/* Image Viewer Dialog */}
      <Dialog 
        open={viewImage.open} 
        onClose={handleCloseViewImage} 
        maxWidth="md"
        PaperProps={{
          sx: {
            bgcolor: theme.palette.background.paper,
            backgroundImage: 'none',
          }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
          <Typography variant="h6" sx={{ color: theme.palette.text.primary }}>
            {viewImage.documentName}
          </Typography>
          <IconButton onClick={handleCloseViewImage} sx={{ color: theme.palette.text.primary }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogContent>
          {viewImage.src && (
            <Box 
              component="img" 
              src={viewImage.src} 
              sx={{ 
                width: '100%', 
                maxHeight: '70vh',
                objectFit: 'contain',
                borderRadius: 1
              }} 
            />
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default KycDocumentsViewer; 