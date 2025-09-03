import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Breadcrumbs,
  Link,
  Button,
  TextField,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Upload as UploadIcon,
  Topic as TopicIcon,
  PictureAsPdf as PdfIcon,
  DragIndicator as DragIndicatorIcon
} from '@mui/icons-material';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { toast } from 'react-toastify';
import CustomDialog from '../../components/CustomDialog';
import { 
  fetchSubjectTopics, 
  createSubjectTopic, 
  updateSubjectTopic, 
  deleteSubjectTopic, 
  reorderSubjectTopics,
  fetchLecturePdfs,
  uploadLecturePdf,
  updateLecturePdf,
  deleteLecturePdf,
  downloadLecturePdf
} from '../../store/slices/subjectDetailSlice';

const LectureDetail = () => {
  const { id: subjectId, lectureId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Get data from Redux store
  const { topics: allTopics, pdfs: allPdfs, isLoading } = useSelector(state => state.subjectDetail);
  
  // Filter topics and PDFs for this specific lecture
  const topics = allTopics.filter(topic => topic.lecture_id == lectureId);
  const pdfs = allPdfs[lectureId] || [];
  
  // Get lecture info from topics (assuming first topic has lecture info)
  const lecture = topics.length > 0 ? {
    id: lectureId,
    title: topics[0]?.lecture_title || 'Lecture',
    description: topics[0]?.lecture_description || 'No description available',
    order: topics[0]?.lecture_order || 1,
    subject_id: subjectId
  } : {
    id: lectureId,
    title: 'Lecture',
    description: 'No description available',
    order: 1,
    subject_id: subjectId
  };
  
  // Dialog states
  const [openTopicDialog, setOpenTopicDialog] = useState(false);
  const [openPdfDialog, setOpenPdfDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [dialogMode, setDialogMode] = useState('create');
  
  // Form data
  const [topicFormData, setTopicFormData] = useState({
    title: '',
    description: '',
    order: 0,
    lecture_id: lectureId
  });
  
  const [pdfFormData, setPdfFormData] = useState({
    name: '',
    description: '',
    file: null
  });
  
  // Fetch data when component mounts
  useEffect(() => {
    if (subjectId) {
      dispatch(fetchSubjectTopics(subjectId));
    }
  }, [dispatch, subjectId]);

  // Fetch PDFs for this lecture
  useEffect(() => {
    if (lectureId) {
      dispatch(fetchLecturePdfs(lectureId));
    }
  }, [dispatch, lectureId]);

  // Handle back navigation
  const handleBack = () => {
    navigate(`/admin/subjects/${subjectId}`);
  };
  
  // Handle topic dialog
  const handleOpenTopicDialog = (mode = 'create', topic = null) => {
    setDialogMode(mode);
    if (mode === 'edit' && topic) {
      setSelectedItem(topic);
      setTopicFormData({
        title: topic.title,
        description: topic.description,
        order: topic.order || 0,
        lecture_id: lectureId
      });
    } else {
      setTopicFormData({
        title: '',
        description: '',
        order: topics.length + 1,
        lecture_id: lectureId
      });
    }
    setOpenTopicDialog(true);
  };
  
  // Handle PDF dialog
  const handleOpenPdfDialog = () => {
    setPdfFormData({
      name: '',
      description: '',
      file: null
    });
    setOpenPdfDialog(true);
  };
  
  // Save Topic
  const handleSaveTopic = async () => {
    try {
      if (dialogMode === 'create') {
        await dispatch(createSubjectTopic(topicFormData)).unwrap();
        toast.success('Topic created successfully!');
      } else {
        await dispatch(updateSubjectTopic({
          id: selectedItem.id,
          topicData: topicFormData
        })).unwrap();
        toast.success('Topic updated successfully!');
      }
      
      setOpenTopicDialog(false);
      setTopicFormData({
        title: '',
        description: '',
        order: 0,
        lecture_id: lectureId
      });
    } catch (error) {
      console.error('Error saving topic:', error);
      toast.error('Failed to save topic');
    }
  };
  
  // Save PDF
  const handleSavePdf = async () => {
    try {
      if (!pdfFormData.file) {
        toast.error('Please select a PDF file');
        return;
      }

      await dispatch(uploadLecturePdf({
        ...pdfFormData,
        lecture_id: lectureId
      })).unwrap();
      
      toast.success('PDF uploaded successfully!');
      setOpenPdfDialog(false);
      setPdfFormData({
        name: '',
        description: '',
        file: null
      });
    } catch (error) {
      console.error('Error uploading PDF:', error);
      toast.error('Failed to upload PDF');
    }
  };
  
  // Delete Topic
  const handleDeleteTopic = async (topicId) => {
    if (window.confirm('Are you sure you want to delete this topic?')) {
      try {
        const filteredTopics = topics.filter(topic => topic.id !== topicId);
        setTopics(filteredTopics);
        toast.success('Topic deleted successfully!');
      } catch (error) {
        console.error('Error deleting topic:', error);
        toast.error('Failed to delete topic');
      }
    }
  };
  
  // Delete PDF
  const handleDeletePdf = async (pdfId) => {
    if (window.confirm('Are you sure you want to delete this PDF?')) {
      try {
        await dispatch(deleteLecturePdf(pdfId)).unwrap();
        toast.success('PDF deleted successfully!');
      } catch (error) {
        console.error('Error deleting PDF:', error);
        toast.error('Failed to delete PDF');
      }
    }
  };
  
  // Handle PDF download
  const handlePdfDownload = async (pdfId) => {
    try {
      await dispatch(downloadLecturePdf(pdfId)).unwrap();
    } catch (error) {
      console.error('Error downloading PDF:', error);
      toast.error('Failed to download PDF');
    }
  };

  // Handle drag and drop for topics
  const handleTopicDragEnd = async (result) => {
    if (!result.destination) return;
    
    const reorderedTopics = Array.from(topics);
    const [reorderedTopic] = reorderedTopics.splice(result.source.index, 1);
    reorderedTopics.splice(result.destination.index, 0, reorderedTopic);
    
    // Update order property
    const topicsWithUpdatedOrder = reorderedTopics.map((topic, index) => ({
      ...topic,
      order: index + 1
    }));
    
    try {
      // Call API to reorder topics
      await dispatch(reorderSubjectTopics({
        subject_id: subjectId,
        topicOrder: topicsWithUpdatedOrder
      })).unwrap();
      
      toast.success('Topics reordered successfully!');
    } catch (error) {
      console.error('Error reordering topics:', error);
      toast.error('Failed to reorder topics');
    }
  };
  
  // Form input change handlers
  const handleTopicInputChange = (e) => {
    const { name, value } = e.target;
    setTopicFormData(prev => ({...prev, [name]: value}));
  };
  
  const handlePdfInputChange = (e) => {
    const { name, value } = e.target;
    setPdfFormData(prev => ({...prev, [name]: value}));
  };
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setPdfFormData(prev => ({...prev, file, name: file.name}));
    } else {
      toast.error('Please select a valid PDF file');
    }
  };
  
  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link 
            color="inherit" 
            onClick={handleBack}
            sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <ArrowBackIcon fontSize="small" sx={{ mr: 0.5 }} />
            Subjects
          </Link>
          <Link 
            color="inherit" 
            onClick={handleBack}
            sx={{ cursor: 'pointer' }}
          >
            Subject Detail
          </Link>
          <Typography color="text.primary">{lecture.title}</Typography>
        </Breadcrumbs>
        
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {lecture.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              {lecture.description}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Order: {lecture.order}
            </Typography>
          </Box>
        </Box>
      </Box>
      
      {/* Content Grid */}
      <Grid container spacing={3}>
        {/* Topics Section */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TopicIcon /> Topics
                </Typography>
                <Button 
                  variant="contained" 
                  startIcon={<AddIcon />} 
                  onClick={() => handleOpenTopicDialog()}
                  size="small"
                >
                  Add Topic
                </Button>
              </Box>
              
              <DragDropContext onDragEnd={handleTopicDragEnd}>
                <Droppable droppableId="topics">
                  {(provided) => (
                    <Box {...provided.droppableProps} ref={provided.innerRef}>
                      {topics.length === 0 ? (
                        <Typography variant="body2" color="text.secondary" sx={{ my: 2 }}>
                          No topics available. Add a topic to get started.
                        </Typography>
                      ) : (
                        [...topics].sort((a, b) => a.order - b.order).map((topic, index) => (
                          <Draggable key={topic.id} draggableId={topic.id.toString()} index={index}>
                            {(provided) => (
                              <Card
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                sx={{ mb: 2, position: 'relative' }}
                                variant="outlined"
                              >
                                <CardContent sx={{ py: 2, px: 2 }}>
                                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Box {...provided.dragHandleProps} sx={{ mr: 2, cursor: 'grab' }}>
                                      <DragIndicatorIcon color="action" />
                                    </Box>
                                    <Box sx={{ flexGrow: 1 }}>
                                      <Typography variant="subtitle1">{topic.title}</Typography>
                                      <Typography variant="body2" color="text.secondary">
                                        {topic.description}
                                      </Typography>
                                    </Box>
                                    <Box>
                                      <IconButton
                                        size="small"
                                        onClick={() => handleOpenTopicDialog('edit', topic)}
                                        sx={{ mr: 1 }}
                                      >
                                        <EditIcon />
                                      </IconButton>
                                      <IconButton
                                        size="small"
                                        color="error"
                                        onClick={() => handleDeleteTopic(topic.id)}
                                      >
                                        <DeleteIcon />
                                      </IconButton>
                                    </Box>
                                  </Box>
                                </CardContent>
                              </Card>
                            )}
                          </Draggable>
                        ))
                      )}
                      {provided.placeholder}
                    </Box>
                  )}
                </Droppable>
              </DragDropContext>
            </CardContent>
          </Card>
        </Grid>
        
        {/* PDFs Section */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PdfIcon /> PDF Resources
                </Typography>
                <Button 
                  variant="contained" 
                  startIcon={<UploadIcon />} 
                  onClick={handleOpenPdfDialog}
                  size="small"
                >
                  Upload PDF
                </Button>
              </Box>
              
              {pdfs.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ my: 2 }}>
                  No PDFs available. Upload a PDF to get started.
                </Typography>
              ) : (
                <List>
                  {pdfs.map((pdf) => (
                    <ListItem key={pdf.id} divider>
                      <ListItemIcon>
                        <PdfIcon color="error" />
                      </ListItemIcon>
                      <ListItemText
                        primary={pdf.name}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {pdf.description}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Size: {pdf.size}
                            </Typography>
                          </Box>
                        }
                      />
                      <Box>
                                                 <Button 
                           size="small" 
                           variant="outlined" 
                           sx={{ mr: 1 }}
                           onClick={() => handlePdfDownload(pdf.id)}
                         >
                           Download
                         </Button>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeletePdf(pdf.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      {/* Topic Dialog */}
      <CustomDialog
        open={openTopicDialog}
        onClose={() => setOpenTopicDialog(false)}
        title={dialogMode === 'create' ? 'Add Topic' : 'Edit Topic'}
        content={
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Topic Title"
              name="title"
              value={topicFormData.title}
              onChange={handleTopicInputChange}
              required
              margin="normal"
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={topicFormData.description}
              onChange={handleTopicInputChange}
              multiline
              rows={3}
              margin="normal"
            />
          </Box>
        }
        actions={
          <>
            <Button onClick={() => setOpenTopicDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={handleSaveTopic}
              disabled={!topicFormData.title}
            >
              {dialogMode === 'create' ? 'Add Topic' : 'Update Topic'}
            </Button>
          </>
        }
      />
      
      {/* PDF Upload Dialog */}
      <CustomDialog
        open={openPdfDialog}
        onClose={() => setOpenPdfDialog(false)}
        title="Upload PDF"
        maxWidth="sm"
        content={
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="PDF Name"
              name="name"
              value={pdfFormData.name}
              onChange={handlePdfInputChange}
              required
              margin="normal"
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={pdfFormData.description}
              onChange={handlePdfInputChange}
              multiline
              rows={2}
              margin="normal"
            />
            <Box 
              sx={{ 
                border: '2px dashed', 
                borderColor: 'primary.main', 
                borderRadius: 2, 
                p: 3,
                textAlign: 'center',
                bgcolor: 'primary.50',
                cursor: 'pointer',
                mt: 2,
                '&:hover': {
                  bgcolor: 'primary.100'
                }
              }}
            >
              <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                Choose PDF File
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Drag and drop a PDF file here, or click to browse
              </Typography>
              <Button variant="outlined" sx={{ mt: 2 }}>
                Browse Files
              </Button>
              <input
                type="file"
                accept=".pdf"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </Box>
          </Box>
        }
        actions={
          <>
            <Button onClick={() => setOpenPdfDialog(false)}>Cancel</Button>
            <Button 
              variant="contained" 
              onClick={handleSavePdf}
              disabled={!pdfFormData.file}
            >
              Upload PDF
            </Button>
          </>
        }
      />
    </Box>
  );
};

export default LectureDetail;
