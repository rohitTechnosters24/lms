import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Avatar,
  Chip,
  Grid,
  Divider,
  CircularProgress,
  Modal,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  TextField
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { NODE_APP_URL } from '@/constants';
import { useRetrieveQuery, useUpdateMutation } from '@/store/api';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import CustomDialog from './CustomDialog';

const KycInfoDialog = ({ open, onClose, userId, userName , onStatusChange, setKycViewDialogOpen}) => {
  const navigate = useNavigate();
  const [enlargedImage, setEnlargedImage] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [rejectionDialogOpen, setRejectionDialogOpen] = useState(false);
  const [remark, setRemark] = useState('');
  const { enqueueSnackbar } = useSnackbar();
  const [updateDocumentStatus] = useUpdateMutation();
  const [updateKycStatus] = useUpdateMutation();

  // Fetch KYC data for selected user
  const { data: kycData, isLoading: kycLoading, refetch } = useRetrieveQuery({ 
    url: `kycInformation?id=${userId}`,
    skip: !userId || !open
  });

  // Navigate to KYC status page with user ID
  const viewKycStatus = (userId) => {
    // Store the selected user ID in localStorage temporarily
    localStorage.setItem('viewKycUserId', userId);
    navigate('/kyc-status');
    onClose();
  };

  const kycInfo = kycData?.data;
  
  const user = kycInfo?.user;
  const documents = kycInfo?.documents;
  let documentsObj = {};
  if (Array.isArray(documents)) {
    documents.forEach(doc => {
      documentsObj[doc.documentName] = doc;
    });
  } else if (typeof documents === 'object' && documents !== null) {
    documentsObj = documents;
  }
 console.log(documents, "-=======");
 
  const kycDetails = kycInfo?.basicKyc;
  const shopDetails = kycInfo?.shopDetail;

  // Handle image click to enlarge
  const handleImageClick = (imageUrl) => {
    setEnlargedImage(imageUrl);
  };

  // Close enlarged image modal
  const handleCloseEnlargedImage = () => {
    setEnlargedImage(null);
  };

  // Open document status menu
  const handleOpenMenu = (event, document, type) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedDocument({ ...document, type });
  };

  // Close document status menu
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  // Update document status
  const handleUpdateStatus = async (status, remark = '') => {
    if (!selectedDocument) return;

    try {
      const updateData = { status };
      if (kycStatus === 'rejected' && remark) {
        updateData.remark = remark;
        onStatusChange();
      }

      await updateDocumentStatus({
        url: `userDocuments/${selectedDocument.id}`,
        data: updateData
      }).unwrap();

      enqueueSnackbar(`Document ${status === 'approved' ? 'approved' : 'rejected'} successfully`, {
        variant: 'success'
      });

      // Close dialogs and refresh the data
      handleCloseMenu();
      setRejectionDialogOpen(false);
      setRemark('');
      refetch();
    } catch (error) {
      console.error('Error updating document status:', error);
      enqueueSnackbar('Failed to update document status', {
        variant: 'error'
      });
    }
  };

  // Handle rejection with remark
  const handleRejectWithRemark = () => {
    if (!remark.trim()) {
      enqueueSnackbar('Remark is required when rejecting a document', {
        variant: 'error'
      });
      return;
    }
    handleUpdateStatus('rejected', remark);
  };

  // Get status colors and icon based on document status
  const getStatusInfo = (status) => {
    switch(status) {
      case 'approved':
        return {
          backgroundColor: '#0f172a',
          color: '#10b981',
          borderColor: '#10b981',
          icon: <CheckCircleOutlineIcon fontSize="small" />
        };
      case 'rejected':
        return {
          backgroundColor: '#0f172a',
          color: '#ef4444',
          borderColor: '#ef4444',
          icon: <CancelOutlinedIcon fontSize="small" />
        };
      case 'pending':
      default:
        return {
          backgroundColor: '#0f172a',
          color: '#f59e0b',
          borderColor: '#f59e0b',
          icon: <AccessTimeIcon fontSize="small" />
        };
    }
  };

  // Render document card
  const renderImage = (imageUrl, caption, document, type) => {
    const isPending = document.status === 'pending';
    const statusInfo = getStatusInfo(document.status);
    // console.log(isPending,"=================");
    
    
    return (
      <Box sx={{ 
        width: '220px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        mb: 2
      }}>
        {/* Document title */}
        <Typography 
          variant="subtitle2" 
          sx={{ 
            color: '#fff', 
            fontWeight: 'bold',
            mb: 1,
            textAlign: 'center',
            width: '100%',
            textTransform: 'uppercase',
            fontSize: '0.75rem',
            letterSpacing: '0.5px'
          }}
        >
          {caption}
        </Typography>
        
        {/* Document image container */}
        <Box 
          sx={{
            position: 'relative',
            width: '100%',
            borderRadius: 2,
            overflow: 'hidden',
            border: '2px solid #f59e0b',
            mb: 1
            
          }}
        >
          {/* Document image */}
          <Box 
            component="img" 
            src={imageUrl}
            sx={{ 
              width: '100%', 
              height: 'auto',
              aspectRatio: '1/1',
              objectFit: 'cover',
              cursor: 'pointer',
              display: 'block'
            }}
            onClick={() => handleImageClick(imageUrl)}
          />
          
          {/* Approval/Rejection buttons */}
          {isPending && (
            <Box sx={{ 
              position: 'absolute', 
              bottom: 10, 
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex', 
              gap: 2,
              zIndex: 2,
              width: '100%'
              
            }}>
              <Tooltip title="Approve">
                <IconButton 
                  size="small" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDocument({ ...document, type });
                    handleUpdateStatus('approved');
                  }}
                  sx={{ 
                    bgcolor: '#10b981', 
                    width: 30,
                    height: 30,
                    border: '2px solid white',
                    '&:hover': { 
                      bgcolor: '#059669',
                    }
                  }}
                >
                  <CheckCircleIcon fontSize="small" sx={{ color: '#fff' }} />
                </IconButton>
              </Tooltip>
              
              <Tooltip title="Reject">
                <IconButton 
                  size="small" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDocument({ ...document, type });
                    setRejectionDialogOpen(true);
                  }}
                  sx={{ 
                    bgcolor: '#ef4444', 
                    width: 30,
                    height: 30,
                    border: '2px solid white',
                    '&:hover': { 
                      bgcolor: '#dc2626',
                    }
                  }}
                >
                  <CancelIcon fontSize="small" sx={{ color: '#fff' }} />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Box>
        
        {/* Status indicator */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}>
          <Box 
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: statusInfo.backgroundColor,
              color: statusInfo.color,
              borderRadius: '16px',
              px: 1.5,
              py: 0.5,
              fontSize: '0.75rem',
              fontWeight: 'bold',
              border: `1px solid ${statusInfo.borderColor}`,
              width: '80%',
              gap: 0.5
              
            }}
          >
              {statusInfo.icon}
              {document.status}
            
          </Box>
          
          {isPending && (
            <IconButton 
              size="small" 
              onClick={(e) => handleOpenMenu(e, document, type)}
              sx={{ 
                color: '#9ca3af',
                padding: '2px',
                '&:hover': { color: '#fff' }
              }}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
      </Box>
    );
  };

  const kycStatus = (user?.KycStatus || user?.kycStatus || "not submitted").toLowerCase();

  return (
    <>
      <Dialog 
        open={open} 
        onClose={onClose} 
        maxWidth="md" 
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: '#0f172a',
              color: '#fff',
              backgroundImage: 'none',
              borderRadius: '8px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              elevation: 8
            }
          }
        }}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>KYC Details - {userName}</span>
          <Box>
            {/* Approve button: if status is pending or rejected */}
            {(kycStatus === "pending" || kycStatus === "rejected") && (
              <Button
                variant="contained"
                color="success"
                size="small"
                sx={{ mr: 1 }}
                onClick={() => {
                  setRemark('');
                  setApprovalDialogOpen(true);
                }}
              >
                Approve
              </Button>
            )}
            {/* Reject button: if status is pending or approved */}
            {(kycStatus === "pending" || kycStatus === "approved") && (
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => {
                  setRemark('');
                  setRejectionDialogOpen(true);
                }}
              >
                Reject
              </Button>
            )}
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 0, bgcolor: '#0f172a' }}>
          {kycLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
              <CircularProgress sx={{ color: '#6366f1' }} />
            </Box>
          ) : user ? (
            <Box sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', mb: 3 }}>
                <Box sx={{ mr: 2 }}>
                  <Avatar 
                    src={user.image ? `${NODE_APP_URL}/upload/user/${user.image}` : null}
                    sx={{ width: 80, height: 80, border: '2px solid #6366f1' }}
                  />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold' }}>{user.name}</Typography>
                  <Typography variant="body1" sx={{ color: '#9ca3af' }}>{user.email}</Typography>
                  <Typography variant="body2" sx={{ color: '#9ca3af' }}>{user.mobile}</Typography>
                  <Box sx={{ mt: 1 }}>
                    <Chip 
                      label={user.KycStatus || 'Not Submitted'} 
                      color={
                        user.KycStatus === 'approved' ? 'success' : 
                        user.KycStatus === 'rejected' ? 'error' : 
                        user.KycStatus === 'pending' || user.KycStatus === 'submitted' ? 'warning' : 
                        'default'
                      }
                      size="small"
                      sx={{
                        fontWeight: 'bold',
                        color: '#fff',
                        '&.MuiChip-colorWarning': {
                          backgroundColor: '#f59e0b',
                        },
                        '&.MuiChip-colorSuccess': {
                          backgroundColor: '#10b981',
                          color: '#fff',
                        },
                        '&.MuiChip-colorError': {
                          backgroundColor: '#ef4444',
                          color: '#fff',
                        },
                        '&.MuiChip-colorDefault': {
                          backgroundColor: '#6b7280',
                        }
                      }}
                    />
                  </Box>
                </Box>
              </Box>
              
              <Divider sx={{ mb: 3, borderColor: '#1e293b' }} />
              
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ color: '#6366f1', fontWeight: 'bold', mb: 1 }}>
                    Personal Information
                  </Typography>
                  <Box sx={{ 
                    bgcolor: '#1e293b', 
                    p: 2, 
                    borderRadius: 1,
                    '& .MuiTypography-root': { mb: 1 }
                  }}>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>Address:</strong> {user.address || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>City:</strong> {user.city || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>State:</strong> {user.state || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>Country:</strong> {user.country || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>Postcode:</strong> {user.postcode || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>Gender:</strong> {user.gender || 'Not provided'}
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ color: '#6366f1', fontWeight: 'bold', mb: 1 }}>
                    KYC Information
                  </Typography>
                  <Box sx={{ 
                    bgcolor: '#1e293b', 
                    p: 2, 
                    borderRadius: 1,
                    '& .MuiTypography-root': { mb: 1 }
                  }}>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>PAN Number:</strong> {kycDetails?.panNumber || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>Aadhar Number:</strong> {kycDetails?.aadhaarNumber || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>GST Number:</strong> {kycDetails?.gstNumber || 'Not provided'}
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ color: '#6366f1', fontWeight: 'bold', mb: 1 }}>
                    Shop Information
                  </Typography>
                  <Box sx={{ 
                    bgcolor: '#1e293b', 
                    p: 2, 
                    borderRadius: 1,
                    '& .MuiTypography-root': { mb: 1 }
                  }}>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>Shop Name:</strong> {shopDetails?.shopName || user.businessAndShopname || 'Not provided'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#d1d5db' }}>
                      <strong style={{ color: '#9ca3af' }}>Shop Address:</strong> {shopDetails?.shopAddress || 'Not provided'}
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ color: '#6366f1', fontWeight: 'bold', mb: 2 }}>
                    Documents
                  </Typography>
                  <Box sx={{ 
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap:4,
                    mt: 1,
                    justifyContent: 'center '
                  }}>

                  
                    {documentsObj.pan && renderImage(
                      `${NODE_APP_URL}/upload/documents/pan/${documentsObj.pan.image}`,
                      'PAN CARD',
                      documentsObj.pan,
                      'pan'
                    )}
                    
                    {documentsObj.aadharFront && renderImage(
                      `${NODE_APP_URL}/upload/documents/aadharFront/${documentsObj.aadharFront.image}`,
                      'AADHAR FRONT',
                      documentsObj.aadharFront,
                      'aadharFront'
                    )}
                    
                    {documentsObj.aadharBack && renderImage(
                      `${NODE_APP_URL}/upload/documents/aadharBack/${documentsObj.aadharBack.image}`,
                      'AADHAR BACK',
                      documentsObj.aadharBack,
                      'aadharBack'
                    )}
                    
                    {documentsObj.shop && renderImage(
                      `${NODE_APP_URL}/upload/documents/shop/${documentsObj.shop.image}`,
                      'SHOP IMAGE',
                      documentsObj.shop,
                      'shop'
                    )}
                    
                    {documentsObj.shopBanner && renderImage(
                      `${NODE_APP_URL}/upload/documents/shopBanner/${documentsObj.shopBanner.image}`,
                      'SHOP BANNER',
                      documentsObj.shopBanner,
                      'shopBanner'
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Box>
          ) : (
            <Typography sx={{ p: 3, color: '#9ca3af' }}>No KYC data available for this user</Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ 
          p: 2, 
          borderTop: '1px solid #1e293b',
          bgcolor: '#1e293b'
        }}>
          <Button 
            onClick={onClose}
            sx={{ 
              color: '#9ca3af',
              '&:hover': {
                color: '#fff'
              }
            }}
          >
            Close
          </Button>
          {/* {user?.KycStatus && (
            <Button 
              variant="contained" 
              onClick={() => viewKycStatus(userId)}
              sx={{ 
                bgcolor: '#6366f1',
                '&:hover': {
                  bgcolor: '#4f46e5'
                }
              }}
            >
              View KYC Status
            </Button>
          )} */}
        </DialogActions>
      </Dialog>

      {/* Rejection Dialog */}
      <CustomDialog
        open={rejectionDialogOpen}
        onClose={() => setRejectionDialogOpen(false)}
        title="Reject KYC"
     
        content={
          <Box sx={{pt:2}}>

            <TextField
              label="Remark (required)"
              value={remark}
              onChange={e => setRemark(e.target.value)}
              fullWidth
              multiline
              rows={3}
              p={10}
              required
              error={!remark.trim()}
              helperText={!remark.trim() ? "Remark is required" : ""}
            />
          </Box>
        }
        actions={[
          <Button key="cancel" onClick={() => setRejectionDialogOpen(false)}>Cancel</Button>,
          <Button
            key="reject"
            variant="contained"
            color="error"
            disabled={!remark.trim()}
            onClick={async () => {
              await updateKycStatus({
                url: `kycStatus/${userId}`,
                data: { kycStatus: 'rejected', remark }
              });
              setRejectionDialogOpen(false);
              setRemark('');
              onStatusChange();
              setKycViewDialogOpen(false);
            }}
          >
            Reject
          </Button>
        ]}
      />

      {/* Document status menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        slotProps={{
          paper: {
            sx: {
              bgcolor: '#1e293b',
              maxWidth:"100%",
              color: '#fff',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
              elevation: 8,
              '& .MuiMenuItem-root': {
                fontSize: '0.875rem',
                '&:hover': {
                  bgcolor: '#374151'
                }
              }
            }
          }
        }}
      >
        <MenuItem onClick={() => handleUpdateStatus('approved')}>
          <CheckCircleIcon fontSize="small" sx={{ mr: 1, color: '#10b981' }} />
          Approve
        </MenuItem>
        <MenuItem onClick={() => {
          setRejectionDialogOpen(true);
          handleCloseMenu();
        }}>
          <CancelIcon fontSize="small" sx={{ mr: 1, color: '#ef4444' }} />
          Reject
        </MenuItem>
      </Menu>

      {/* Modal for enlarged image */}
      <CustomDialog
        open={!!enlargedImage}
        onClose={handleCloseEnlargedImage}
        title="Document Preview"
        maxWidth="md"
        fullWidth={true}
        showCloseButton={true}
        content={
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Box
              component="img"
              src={enlargedImage}
              sx={{
                maxWidth: '90vw',
                maxHeight: '70vh',
                objectFit: 'contain',
                borderRadius: 1
              }}
            />
          </Box>
        }
      />

      {/* Approval Dialog */}
      <CustomDialog
        open={approvalDialogOpen}
        onClose={() => setApprovalDialogOpen(false)}
        title="Approve KYC"
        content={
          <Box sx={{pt:2}}>

          <TextField
            label="Remark (optional)"
            value={remark}
            onChange={e => setRemark(e.target.value)}
            fullWidth
            multiline
            rows={3}
          />
          </Box>
        }
        actions={[
          <Button key="cancel" onClick={() => setApprovalDialogOpen(false)}>Cancel</Button>,
          <Button
            key="approve"
            variant="contained"
            onClick={async () => {
              await updateKycStatus({
                url: `kycStatus/${userId}`,
                data: { kycStatus: 'approved', remark }
              });
              setApprovalDialogOpen(false);
              setRemark('');
              onStatusChange();
              setKycViewDialogOpen(false);
            }}
          >
            Approve
          </Button>
        ]}
      />
    </>
  );
};

export default KycInfoDialog; 