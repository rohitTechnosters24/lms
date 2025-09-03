import React, { useEffect, useState } from 'react';
import {
  Typography,
  Grid,
  Box,
  Input,
  styled,
  CircularProgress
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useRetrieveQuery } from '@/store/api';
import { NODE_APP_URL } from '@/constants';

const DocumentsStep = ({ documents, handleDocumentUpload, userId }) => {
  const [isLoading, setIsLoading] = useState(false);
  
  // Fetch user documents from API
  const { data: userDocumentsData, isLoading: isDocumentsLoading } = useRetrieveQuery({
    url: `/userDocuments/${userId}`,
    skip: !userId,
  });
  
  // Update documents with data from API when available
  useEffect(() => {
    if (userDocumentsData?.data?.documents) {
      setIsLoading(true);
      try {
        // Process documents from API - new structure is an object with keys for each document type
        const apiDocuments = userDocumentsData.data.documents;
        console.log('API Documents structure:', apiDocuments);
        
        // Map API documents to our document structure
        const updatedDocuments = documents.map(doc => {
          // Check if this document type exists in the API response
          const apiDoc = apiDocuments[doc.documentName];
          
          if (apiDoc) {
            // Create full URL for document preview
            const baseUrl = NODE_APP_URL || 'http://localhost:8080';
            const documentUrl = apiDoc.image.startsWith('http') 
              ? apiDoc.image 
              : `${baseUrl}/upload/documents/${doc.documentName}/${apiDoc.image}`;
              
            return {
              ...doc,
              preview: documentUrl,
              documentId: apiDoc.id,
              documentStatus: apiDoc.status
            };
          }
          return doc;
        });
        
        // Update documents state with API data
        handleDocumentUpload(null, null, updatedDocuments);
      } catch (error) {
        console.error('Error processing document data:', error);
      } finally {
        setIsLoading(false);
      }
    }
  }, [userDocumentsData, userId]);

  return (
    <>
      <Typography variant="h6" gutterBottom>
        Documents
      </Typography>
      {(isLoading || isDocumentsLoading) ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={2}>
          {documents.map((doc) => (
            <Grid item xs={12} sm={6} md={4} key={doc.documentName}>
              <Box
                sx={{
                  border: doc.preview ? '1px solid #1976d2' : '1px dashed #90caf9',
                  borderRadius: 2,
                  height: 150,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                  // bgcolor: doc.preview ? 'transparent' : '#2a324a',
                  overflow: 'hidden',
                }}
                onClick={() => document.getElementById(`doc-${doc.documentName}`).click()}
              >
                {doc.preview ? (
                  <>
                    <Box
                      component="img"
                      src={doc.preview}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        bgcolor: '#1e293b',
                        color: 'white',
                        py: 0.5,
                        textAlign: 'center'
                      }}
                    >
                      <Typography variant="caption">
                        {doc.documentStatus === 'approved' ? '✓ Approved' : 
                         doc.documentStatus === 'rejected' ? '✗ Rejected' : 
                         doc.image?.name || 'Selected'}
                      </Typography>
                    </Box>
                  </>
                ) : (
                  <>
                    <CloudUploadIcon sx={{ fontSize: 40, color: '#90caf9', mb: 1 }} />
                    <Typography variant="body2" color="#8b93a7">
                      {doc.documentName === 'pan' ? 'PAN Card' : 
                       doc.documentName === 'aadharFront' ? 'Aadhar Front' :
                       doc.documentName === 'aadharBack' ? 'Aadhar Back' :
                       doc.documentName === 'shop' ? 'Shop Image' : 'Shop Banner'}
                    </Typography>
                  </>
                )}
                <Input
                  accept="image/*,application/pdf"
                  id={`doc-${doc.documentName}`}
                  type="file"
                  sx={{ display: 'none' }}
                  onChange={(e) => handleDocumentUpload(e, doc.documentName)}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
      
      <Box sx={{ mt: 3 }}>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          * Upload all required documents. Supported formats: JPG, PNG, PDF
        </Typography>
        <Typography variant="body2" color="textSecondary">
          * Maximum file size: 5MB per document
        </Typography>
      </Box>
    </>
  );
};

export default DocumentsStep; 
 