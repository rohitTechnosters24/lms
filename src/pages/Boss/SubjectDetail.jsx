import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Box, 
  Typography, 
  Tabs, 
  Tab, 
  Card,
  CardContent,
  Breadcrumbs,
  Link,
  Button,
  CircularProgress,
  Divider,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Book as BookIcon,
  QuestionAnswer as QuestionAnswerIcon,
  DragIndicator as DragIndicatorIcon,
  Add as AddIcon,
  Upload as UploadIcon
} from '@mui/icons-material';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { fetchSubjectById } from '../../store/slices/subjectSlice';
import { 
  fetchSubjectLectures,
  createSubjectLecture,
  updateSubjectLecture,
  deleteSubjectLecture,
  reorderSubjectLectures,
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
import { 
  fetchSubjectTests, 
  createSubjectTest, 
  updateSubjectTest, 
  deleteSubjectTest,
  fetchSubjectMCQs,
  createSubjectMCQ,
  updateSubjectMCQ,
  deleteSubjectMCQ,
  fetchTestQuestions,
  createTestQuestion,
  updateTestQuestion,
  deleteTestQuestion
} from '../../store/slices/subjectDetailSlice';
import CustomDialog from '../../components/CustomDialog';
import { toast } from 'react-toastify';

// Tab Panel Component
const TabPanel = (props) => {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`subject-tabpanel-${index}`}
      aria-labelledby={`subject-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
};

const SubjectDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Get subject from location state or fetch it
  const [subject, setSubject] = useState(location.state?.subject || null);
  const [isLoading, setIsLoading] = useState(!location.state?.subject);
  const [activeTab, setActiveTab] = useState(0);
  
  // Dialog states
  const [openTopicDialog, setOpenTopicDialog] = useState(false);
  const [openTestDialog, setOpenTestDialog] = useState(false);
  const [openMcqDialog, setOpenMcqDialog] = useState(false);
  const [openLectureDialog, setOpenLectureDialog] = useState(false);
  const [openPdfDialog, setOpenPdfDialog] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [dialogMode, setDialogMode] = useState('create');
  
  // Form data
  const [lectureFormData, setLectureFormData] = useState({
    title: '',
    description: '',
    order: 0,
    subject_id: id
  });
  
  const [topicFormData, setTopicFormData] = useState({
    title: '',
    description: '',
    order: 0,
    lecture_id: null
  });
  
  const [testFormData, setTestFormData] = useState({
    title: '',
    description: '',
    duration: 60,
    passingScore: 60,
    subject_id: id
  });
  
  const [mcqFormData, setMcqFormData] = useState({
    question: '',
    type: 'mcq', // 'mcq', 'true_false', 'open_ended'
    options: ['', '', '', ''],
    correctOption: 0,
    correctAnswer: '', // For open-ended questions
    marks: 1,
    testId: null
  });

  const [pdfFormData, setPdfFormData] = useState({
    name: '',
    description: '',
    file: null,
    lecture_id: null
  });

  // Get data from Redux store
  const { lectures, topics, tests, mcqs, questions, pdfs, isLoading: subjectDetailLoading } = useSelector(state => state.subjectDetail);
  
  // Debug: Log lectures state changes
  useEffect(() => {
    console.log('Lectures state updated:', lectures);
  }, [lectures]);

  // Fetch subject details if not available
  useEffect(() => {
    if (!subject && id) {
      setIsLoading(true);
      dispatch(fetchSubjectById(id))
        .unwrap()
        .then(data => {
          setSubject(data);
          setIsLoading(false);
        })
        .catch(error => {
          console.error('Error fetching subject:', error);
          setIsLoading(false);
        });
    } else if (subject) {
      setIsLoading(false);
    }
  }, [dispatch, id, subject]);

  // Fetch lectures and tests when subject is available
  useEffect(() => {
    if (id) {
      console.log('Fetching lectures and tests for subject:', id);
      dispatch(fetchSubjectLectures(id));
      dispatch(fetchSubjectTests(id));
    }
  }, [dispatch, id]);

  // Fetch questions for each test
  useEffect(() => {
    if (tests && tests.length > 0) {
      tests.forEach(test => {
        if (!questions[test.id]) {
          dispatch(fetchTestQuestions(test.id));
        }
      });
    }
  }, [tests, questions, dispatch]);

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  
  // Navigate back to subjects list
  const handleBack = () => {
    navigate('/admin/subjects');
  };
  
  // Handle lecture dialog
  const handleOpenLectureDialog = (mode = 'create', lecture = null) => {
    setDialogMode(mode);
    if (mode === 'edit' && lecture) {
      setSelectedItem(lecture);
      setLectureFormData({
        title: lecture.title,
        description: lecture.description,
        order: lecture.order || 0,
        subject_id: id
      });
    } else {
      setLectureFormData({
        title: '',
        description: '',
        order: (lectures || []).length + 1,
        subject_id: id
      });
    }
    setOpenLectureDialog(true);
  };
  
  // Handle topic dialog
  const handleOpenTopicDialog = (mode = 'create', topic = null, lectureId = null) => {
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
        order: 0,
        lecture_id: lectureId
      });
    }
    setOpenTopicDialog(true);
  };

  // Handle PDF dialog
  const handleOpenPdfDialog = (lectureId) => {
    setPdfFormData({
      name: '',
      description: '',
      file: null,
      lecture_id: lectureId
    });
    setOpenPdfDialog(true);
  };
  
  // Handle test dialog
  const handleOpenTestDialog = (mode = 'create', test = null) => {
    setDialogMode(mode);
    if (mode === 'edit' && test) {
      setSelectedItem(test);
      setTestFormData({
        title: test.title,
        description: test.description,
        duration: test.duration || 60,
        passingScore: test.passingScore || 60,
        subject_id: id
      });
    } else {
      setTestFormData({
        title: '',
        description: '',
        duration: 60,
        passingScore: 60,
        subject_id: id
      });
    }
    setOpenTestDialog(true);
  };
  

  
  // Handle MCQ dialog
  const handleOpenMcqDialog = (mode = 'create', mcq = null, testId = null) => {
    setDialogMode(mode);
    if (mode === 'edit' && mcq) {
      setSelectedItem({...mcq, testId});
      setMcqFormData({
        question: mcq.question,
        type: mcq.type || 'mcq',
        options: mcq.options || ['', '', '', ''],
        correctOption: mcq.correctOption || 0,
        correctAnswer: mcq.correctAnswer || '',
        marks: mcq.marks || 1,
        test_id: parseInt(testId) // Ensure test_id is an integer
      });
    } else {
      setSelectedItem({testId});
      setMcqFormData({
        question: '',
        type: 'mcq',
        options: ['', '', '', ''],
        correctOption: 0,
        correctAnswer: '',
        marks: 1,
        test_id: parseInt(testId) // Ensure test_id is an integer
      });
    }
    setOpenMcqDialog(true);
  };
  
  // Save Lecture
  const handleSaveLecture = async () => {
    try {
      if (dialogMode === 'create') {
        await dispatch(createSubjectLecture(lectureFormData)).unwrap();
      } else {
        await dispatch(updateSubjectLecture({
          id: selectedItem.id,
          lectureData: lectureFormData
        })).unwrap();
      }
      
      setOpenLectureDialog(false);
      setLectureFormData({
        title: '',
        description: '',
        order: 0,
        subject_id: id
      });
    } catch (error) {
      console.error('Error saving lecture:', error);
    }
  };
  
  // Save Topic
  const handleSaveTopic = async () => {
    try {
      if (dialogMode === 'create') {
        await dispatch(createSubjectTopic(topicFormData)).unwrap();
      } else {
        await dispatch(updateSubjectTopic({
          id: selectedItem.id,
          topicData: topicFormData
        })).unwrap();
      }
      
      setOpenTopicDialog(false);
      setTopicFormData({
        title: '',
        description: '',
        order: 0,
        subject_id: id
      });
    } catch (error) {
      console.error('Error saving topic:', error);
    }
  };
  
  // Save Test
  const handleSaveTest = async () => {
    try {
      if (dialogMode === 'create') {
        await dispatch(createSubjectTest(testFormData)).unwrap();
      } else {
        await dispatch(updateSubjectTest({
          id: selectedItem.id,
          testData: testFormData
        })).unwrap();
      }
      
      setOpenTestDialog(false);
      setTestFormData({
        title: '',
        description: '',
        duration: 60,
        passingScore: 60,
        subject_id: id
      });
    } catch (error) {
      console.error('Error saving test:', error);
    }
  };

  // Save PDF
  const handleSavePdf = async () => {
    try {
      if (!pdfFormData.file) {
        toast.error('Please select a PDF file');
        return;
      }

      await dispatch(uploadLecturePdf(pdfFormData)).unwrap();
      
      setOpenPdfDialog(false);
      setPdfFormData({
        name: '',
        description: '',
        file: null,
        lecture_id: null
      });
    } catch (error) {
      console.error('Error uploading PDF:', error);
    }
  };

  // Handle PDF file change
  const handlePdfFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setPdfFormData(prev => ({ ...prev, file, name: file.name }));
    } else {
      toast.error('Please select a valid PDF file');
    }
  };

  // Handle PDF download
  const handlePdfDownload = async (pdfId) => {
    try {
      await dispatch(downloadLecturePdf(pdfId)).unwrap();
    } catch (error) {
      console.error('Error downloading PDF:', error);
    }
  };

  // Handle Lecture delete
  const handleDeleteLecture = async (lectureId) => {
    if (window.confirm('Are you sure you want to delete this lecture?')) {
      try {
        await dispatch(deleteSubjectLecture(lectureId)).unwrap();
        toast.success('Lecture deleted successfully!');
      } catch (error) {
        console.error('Error deleting lecture:', error);
        toast.error('Failed to delete lecture');
      }
    }
  };

  // Handle PDF delete
  const handlePdfDelete = async (pdfId) => {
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
  
  // Save MCQ
  const handleSaveMcq = async () => {
    try {
      // Prepare question data based on type to match backend validation
      const questionData = {
        test_id: parseInt(mcqFormData.test_id), // Convert to integer
        question: mcqFormData.question,
        type: mcqFormData.type,
        marks: mcqFormData.marks
      };

      // Handle different question types based on backend requirements
      if (mcqFormData.type === 'mcq') {
        questionData.options = mcqFormData.options;
        // Convert numeric option (0,1,2,3) to letter (A,B,C,D)
        const optionLetters = ['A', 'B', 'C', 'D'];
        questionData.correct_answer = optionLetters[mcqFormData.correctOption] || 'A';
      } else if (mcqFormData.type === 'true_false') {
        questionData.options = ['True', 'False'];
        questionData.correct_answer = mcqFormData.correctOption === 0 ? 'A' : 'B'; // True=A, False=B
      } else if (mcqFormData.type === 'open_ended') {
        questionData.correct_answer = mcqFormData.correctAnswer || 'Expected answer not provided';
      }

      // Debug: Log the data being sent
      console.log('Sending question data:', questionData);
      console.log('Form data:', mcqFormData);

      if (dialogMode === 'create') {
        await dispatch(createTestQuestion(questionData)).unwrap();
      } else {
        await dispatch(updateTestQuestion({
          id: selectedItem.id,
          questionData: questionData
        })).unwrap();
      }
      
      setOpenMcqDialog(false);
      setMcqFormData({
        question: '',
        type: 'mcq',
        options: ['', '', '', ''],
        correctOption: 0,
        correctAnswer: '',
        marks: 1,
        test_id: null
      });
      toast.success('Question saved successfully!');
    } catch (error) {
      console.error('Error saving question:', error);
      const errorMessage = error.response?.data?.message || 'Failed to save question';
      const validationErrors = error.response?.data?.errors;
      
      if (validationErrors && validationErrors.length > 0) {
        const errorDetails = validationErrors.map(err => `${err.path}: ${err.msg}`).join(', ');
        toast.error(`Validation failed: ${errorDetails}`);
      } else {
        toast.error(errorMessage);
      }
    }
  };
  
  // Delete Topic
  const handleDeleteTopic = async (topicId) => {
    if (window.confirm('Are you sure you want to delete this topic?')) {
      try {
        await dispatch(deleteSubjectTopic(topicId)).unwrap();
      } catch (error) {
        console.error('Error deleting topic:', error);
      }
    }
  };
  
  // Delete Test
  const handleDeleteTest = async (testId) => {
    if (window.confirm('Are you sure you want to delete this test?')) {
      try {
        await dispatch(deleteSubjectTest(testId)).unwrap();
      } catch (error) {
        console.error('Error deleting test:', error);
      }
    }
  };
  
  // Delete Question
  const handleDeleteMcq = async (testId, questionId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await dispatch(deleteTestQuestion(questionId)).unwrap();
      } catch (error) {
        console.error('Error deleting question:', error);
      }
    }
  };
  
  // Handle drag and drop for lectures
  const handleLectureDragEnd = async (result) => {
    console.log('Drag event triggered:', result);
    console.log('Current lectures state:', lectures);
    
    if (!result.destination) {
      console.log('No destination, drag cancelled');
      return;
    }
    
    console.log('Drag result:', result);
    
    if (!lectures || lectures.length === 0) {
      console.log('No lectures to reorder');
      return;
    }
    
    const reorderedLectures = Array.from(lectures || []);
    const [reorderedLecture] = reorderedLectures.splice(result.source.index, 1);
    reorderedLectures.splice(result.destination.index, 0, reorderedLecture);
    
    // Update order property
    const lecturesWithUpdatedOrder = reorderedLectures.map((lecture, index) => ({
      ...lecture,
      order: index + 1
    }));
    
    console.log('Reordered lectures:', lecturesWithUpdatedOrder);
    
    try {
      // Call API to reorder lectures
      await dispatch(reorderSubjectLectures({
        subjectId: id,
        lectureOrder: lecturesWithUpdatedOrder
      })).unwrap();
      
      toast.success('Lectures reordered successfully!');
    } catch (error) {
      console.error('Error reordering lectures:', error);
      toast.error('Failed to reorder lectures');
    }
  };
  
  // Form input change handlers
  const handleLectureInputChange = (e) => {
    const { name, value } = e.target;
    setLectureFormData(prev => ({...prev, [name]: value}));
  };
  
  const handleTopicInputChange = (e) => {
    const { name, value } = e.target;
    setTopicFormData(prev => ({...prev, [name]: value}));
  };
  
  const handleTestInputChange = (e) => {
    const { name, value } = e.target;
    setTestFormData(prev => ({...prev, [name]: value}));
  };
  
  const handleMcqInputChange = (e) => {
    const { name, value } = e.target;
    setMcqFormData(prev => ({...prev, [name]: value}));
  };

  const handleQuestionTypeChange = (e) => {
    const type = e.target.value;
    setMcqFormData(prev => ({
      ...prev,
      type: type,
      // Reset options and correct answer when type changes
      options: type === 'mcq' ? ['', '', '', ''] : type === 'true_false' ? ['True', 'False'] : [],
      correctOption: 0,
      correctAnswer: ''
    }));
  };
  
  const handleMcqOptionChange = (index, value) => {
    setMcqFormData(prev => {
      const options = [...prev.options];
      options[index] = value;
      return {...prev, options};
    });
  };
  
  // Render loading state
  if (isLoading || subjectDetailLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }
  
  // Render error state if subject not found
  if (!subject) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h5">Subject not found</Typography>
        <Button 
          startIcon={<ArrowBackIcon />} 
          variant="outlined" 
          onClick={handleBack}
          sx={{ mt: 2 }}
        >
          Back to Subjects
        </Button>
      </Box>
    );
  }
  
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
          <Typography color="text.primary">{subject.title}</Typography>
        </Breadcrumbs>
        
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {subject.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              {subject.description}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Code: {subject.code || 'N/A'}
            </Typography>
          </Box>
        </Box>
      </Box>
      
      {/* Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab label="Lectures" id="subject-tab-0" />
            <Tab label="Tests" id="subject-tab-1" />
          </Tabs>
        </Box>
        
                 {/* Lectures Tab */}
         <TabPanel value={activeTab} index={0}>
           <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <Typography variant="h6">Lectures</Typography>
             <Button 
               variant="contained" 
               startIcon={<AddIcon />} 
               onClick={() => handleOpenLectureDialog()}
             >
               Add Lecture
             </Button>
           </Box>
          
                                          <DragDropContext onDragEnd={handleLectureDragEnd}>
                       <Droppable droppableId="lectures">
                         {(provided) => (
                           <Box {...provided.droppableProps} ref={provided.innerRef}>
                             {!lectures || lectures.length === 0 ? (
                               <Typography variant="body1" color="text.secondary" sx={{ my: 2 }}>
                                 No lectures available. Add a lecture to get started.
                               </Typography>
                             ) : (
                               [...(lectures || [])].sort((a, b) => a.order - b.order).map((lecture, index) => (
                                 <Draggable key={lecture.id} draggableId={lecture.id.toString()} index={index}>
                                   {(provided, snapshot) => (
                                                        <Card
                               ref={provided.innerRef}
                               {...provided.draggableProps}
                               sx={{ 
                                 mb: 2, 
                                 position: 'relative', 
                                 cursor: 'pointer',
                                 transition: 'all 0.2s ease',
                                 transform: snapshot.isDragging ? 'rotate(5deg)' : 'none',
                                 boxShadow: snapshot.isDragging ? 8 : 1,
                                 '&:hover': {
                                   transform: snapshot.isDragging ? 'rotate(5deg)' : 'translateY(-2px)',
                                   boxShadow: snapshot.isDragging ? 8 : 3
                                 },
                                 '&:active': {
                                   transform: 'scale(0.98)',
                                   boxShadow: 1
                                 }
                               }}
                             onClick={() => navigate(`/admin/subjects/${id}/lectures/${lecture.id}`)}
                           >
                             <CardContent>
                               <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                 <Box 
                                   {...provided.dragHandleProps} 
                                   sx={{ 
                                     mr: 2, 
                                     cursor: 'grab',
                                     p: 0.5,
                                     borderRadius: 1,
                                     '&:hover': {
                                       bgcolor: 'action.hover',
                                       cursor: 'grabbing'
                                     }
                                   }}
                                 >
                                   <DragIndicatorIcon color="action" />
                                 </Box>
                                 <Box sx={{ flexGrow: 1 }}>
                                   <Typography variant="h6">{lecture.title}</Typography>
                                   <Typography variant="body2" color="text.secondary">
                                     {lecture.description}
                                   </Typography>
                                 </Box>
                                 <Box>
                                   <Button
                                     startIcon={<EditIcon />}
                                     onClick={(e) => {
                                       e.stopPropagation();
                                       handleOpenLectureDialog('edit', lecture);
                                     }}
                                     sx={{ mr: 1 }}
                                   >
                                     Edit
                                   </Button>
                                   <Button
                                     startIcon={<DeleteIcon />}
                                     color="error"
                                     onClick={(e) => {
                                       e.stopPropagation();
                                       handleDeleteLecture(lecture.id);
                                     }}
                                   >
                                     Delete
                                   </Button>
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
        </TabPanel>
        
        {/* Tests Tab */}
        <TabPanel value={activeTab} index={1}>
          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Tests</Typography>
            <Button 
              variant="contained" 
              startIcon={<AddIcon />} 
              onClick={() => handleOpenTestDialog()}
            >
              Add Test
            </Button>
          </Box>
          
          {!tests || tests.length === 0 ? (
            <Typography variant="body1" color="text.secondary" sx={{ my: 2 }}>
              No tests available. Add a test to get started.
            </Typography>
          ) : (
            (tests || []).map((test) => (
              <Card key={test.id} sx={{ mb: 3 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography variant="h6">{test.title}</Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {test.description}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                        <Typography variant="body2">
                          Duration: {test.duration} minutes
                        </Typography>
                        <Typography variant="body2">
                          Passing Score: {test.passingScore}%
                        </Typography>
                        <Typography variant="body2">
                          Questions: {(questions[test.id] || []).length}
                        </Typography>
                      </Box>
                    </Box>
                    <Box>
                      <Button
                        startIcon={<EditIcon />}
                        onClick={() => handleOpenTestDialog('edit', test)}
                        sx={{ mr: 1 }}
                      >
                        Edit
                      </Button>
                      <Button
                        startIcon={<DeleteIcon />}
                        color="error"
                        onClick={() => handleDeleteTest(test.id)}
                      >
                        Delete
                      </Button>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  {/* MCQs Section */}
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="subtitle1">
                        Questions ({(questions[test.id] || []).length})
                      </Typography>
                      <Button 
                        startIcon={<AddIcon />}
                        onClick={() => handleOpenMcqDialog('create', null, test.id)}
                      >
                        Add Question
                      </Button>
                    </Box>
                    
                    {(questions[test.id] || []).length === 0 ? (
                      <Typography variant="body2" color="text.secondary">
                        No questions added yet.
                      </Typography>
                    ) : (
                      (questions[test.id] || []).map((question, questionIndex) => (
                        <Card key={question.id} variant="outlined" sx={{ mb: 2, p: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography variant="subtitle2" gutterBottom>
                                Q{questionIndex + 1}. {question.question}
                              </Typography>
                              <Box sx={{ 
                                display: 'inline-block',
                                px: 1, 
                                py: 0.5, 
                                borderRadius: 1, 
                                bgcolor: question.type === 'mcq' ? 'primary.light' : 
                                        question.type === 'true_false' ? 'secondary.light' : 
                                        'success.light',
                                color: 'white',
                                fontSize: '0.75rem',
                                mb: 1
                              }}>
                                {question.type === 'mcq' ? 'MCQ' : 
                                 question.type === 'true_false' ? 'T/F' : 
                                 'Open'}
                              </Box>
                            </Box>
                            <Box>
                              <Button
                                size="small"
                                onClick={() => handleOpenMcqDialog('edit', question, test.id)}
                                sx={{ mr: 1 }}
                              >
                                Edit
                              </Button>
                              <Button
                                size="small"
                                color="error"
                                onClick={() => handleDeleteMcq(test.id, question.id)}
                              >
                                Delete
                              </Button>
                            </Box>
                          </Box>
                          
                          <Box sx={{ mt: 1 }}>
                            {question.type === 'mcq' && (question.options || []).map((option, index) => (
                              <Typography
                                key={index}
                                variant="body2"
                                sx={{
                                  mb: 0.5,
                                  color: question.correctOption === index ? 'success.main' : 'text.primary',
                                  fontWeight: question.correctOption === index ? 'bold' : 'normal',
                                }}
                              >
                                {String.fromCharCode(65 + index)}. {option}
                                {question.correctOption === index && ' ✓'}
                              </Typography>
                            ))}
                            
                            {question.type === 'true_false' && (
                              <Typography 
                                variant="body2" 
                                color="success.main"
                                sx={{ fontWeight: 'bold', mb: 0.5 }}
                              >
                                Correct Answer: {question.correctOption === 0 ? 'True' : 'False'} ✓
                              </Typography>
                            )}
                            
                            {question.type === 'open_ended' && (
                              <Typography 
                                variant="body2" 
                                color="text.secondary"
                                sx={{ fontStyle: 'italic', mb: 0.5 }}
                              >
                                Open-ended question - Manual grading required
                                {question.correctAnswer && (
                                  <Box sx={{ mt: 1 }}>
                                    <Typography variant="caption" color="text.secondary">
                                      Expected: {question.correctAnswer}
                                    </Typography>
                                  </Box>
                                )}
                              </Typography>
                            )}
                          </Box>
                          
                          <Typography variant="caption" color="text.secondary">
                            Marks: {question.marks}
                          </Typography>
                        </Card>
                      ))
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))
          )}
        </TabPanel>
      </Card>
      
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
      
      {/* Test Dialog */}
      <CustomDialog
        open={openTestDialog}
        onClose={() => setOpenTestDialog(false)}
        title={dialogMode === 'create' ? 'Add Test' : 'Edit Test'}
        content={
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Test Title"
              name="title"
              value={testFormData.title}
              onChange={handleTestInputChange}
              required
              margin="normal"
            />
            <TextField
              fullWidth
              label="Description"
              name="description"
              value={testFormData.description}
              onChange={handleTestInputChange}
              multiline
              rows={3}
              margin="normal"
            />
            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <TextField
                label="Duration (minutes)"
                name="duration"
                type="number"
                value={testFormData.duration}
                onChange={handleTestInputChange}
                margin="normal"
                sx={{ flex: 1 }}
              />
              <TextField
                label="Passing Score (%)"
                name="passingScore"
                type="number"
                value={testFormData.passingScore}
                onChange={handleTestInputChange}
                margin="normal"
                sx={{ flex: 1 }}
              />
            </Box>
          </Box>
        }
        actions={
          <>
            <Button onClick={() => setOpenTestDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={handleSaveTest}
              disabled={!testFormData.title}
            >
              {dialogMode === 'create' ? 'Add Test' : 'Update Test'}
            </Button>
          </>
        }
      />
      
      {/* Enhanced Question Dialog */}
      <CustomDialog
        open={openMcqDialog}
        onClose={() => setOpenMcqDialog(false)}
        title={dialogMode === 'create' ? 'Add Question' : 'Edit Question'}
        maxWidth="md"
        content={
          <Box sx={{ pt: 1 }}>
            {/* Question Type Selection */}
            <FormControl fullWidth margin="normal">
              <InputLabel>Question Type</InputLabel>
              <Select
                value={mcqFormData.type}
                onChange={handleQuestionTypeChange}
                label="Question Type"
              >
                <MenuItem value="mcq">Multiple Choice (MCQ)</MenuItem>
                <MenuItem value="true_false">True/False</MenuItem>
                <MenuItem value="open_ended">Open-ended Question</MenuItem>
              </Select>
            </FormControl>

            {/* Question Text */}
            <TextField
              fullWidth
              label="Question"
              name="question"
              value={mcqFormData.question}
              onChange={handleMcqInputChange}
              required
              margin="normal"
              multiline
              rows={3}
            />
            
            {/* Dynamic Content Based on Question Type */}
            {mcqFormData.type === 'mcq' && (
              <>
                <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
                  Options
                </Typography>
                
                {mcqFormData.options.map((option, index) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Typography sx={{ mr: 1, width: '20px' }}>
                      {String.fromCharCode(65 + index)}.
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={option}
                      onChange={(e) => handleMcqOptionChange(index, e.target.value)}
                      placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    />
                    <Button
                      size="small"
                      variant={mcqFormData.correctOption === index ? 'contained' : 'outlined'}
                      color="success"
                      onClick={() => setMcqFormData({...mcqFormData, correctOption: index})}
                      sx={{ ml: 1 }}
                    >
                      Correct
                    </Button>
                  </Box>
                ))}
              </>
            )}

            {mcqFormData.type === 'true_false' && (
              <>
                <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
                  Select Correct Answer
                </Typography>
                <FormControl component="fieldset">
                  <RadioGroup
                    value={mcqFormData.correctOption}
                    onChange={(e) => setMcqFormData({...mcqFormData, correctOption: parseInt(e.target.value)})}
                  >
                    <FormControlLabel value={0} control={<Radio />} label="True" />
                    <FormControlLabel value={1} control={<Radio />} label="False" />
                  </RadioGroup>
                </FormControl>
              </>
            )}

            {mcqFormData.type === 'open_ended' && (
              <>
                <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
                  Expected Answer (Optional)
                </Typography>
                <TextField
                  fullWidth
                  label="Correct Answer"
                  name="correctAnswer"
                  value={mcqFormData.correctAnswer}
                  onChange={handleMcqInputChange}
                  margin="normal"
                  multiline
                  rows={2}
                  placeholder="Enter the expected answer or key points..."
                />
              </>
            )}
            
            <TextField
              label="Marks"
              name="marks"
              type="number"
              value={mcqFormData.marks}
              onChange={handleMcqInputChange}
              margin="normal"
              size="small"
              sx={{ mt: 2, width: '100px' }}
              InputProps={{ inputProps: { min: 1 } }}
            />
          </Box>
        }
        actions={
          <>
            <Button onClick={() => setOpenMcqDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={handleSaveMcq}
              disabled={
                !mcqFormData.question ||
                mcqFormData.marks < 1 ||
                (mcqFormData.type === 'mcq' && !mcqFormData.options.every(option => option.trim())) ||
                (mcqFormData.type === 'true_false' && mcqFormData.correctOption === null) ||
                (mcqFormData.type === 'open_ended' && !mcqFormData.correctAnswer.trim())
              }
            >
              {dialogMode === 'create' ? 'Add Question' : 'Update Question'}
            </Button>
          </>
        }
      />
       
       {/* Lecture Dialog */}
       <CustomDialog
         open={openLectureDialog}
         onClose={() => setOpenLectureDialog(false)}
         title={dialogMode === 'create' ? 'Add Lecture' : 'Edit Lecture'}
         content={
           <Box sx={{ pt: 1 }}>
             <TextField
               fullWidth
               label="Lecture Title"
               name="title"
               value={lectureFormData.title}
               onChange={handleLectureInputChange}
               required
               margin="normal"
             />
             <TextField
               fullWidth
               label="Description"
               name="description"
               value={lectureFormData.description}
               onChange={handleLectureInputChange}
               multiline
               rows={3}
               margin="normal"
             />
           </Box>
         }
         actions={
           <>
             <Button onClick={() => setOpenLectureDialog(false)}>Cancel</Button>
             <Button
               variant="contained"
               onClick={handleSaveLecture}
               disabled={!lectureFormData.title}
             >
               {dialogMode === 'create' ? 'Add Lecture' : 'Update Lecture'}
             </Button>
           </>
         }
       />
       
       {/* PDF Upload Dialog */}
       <CustomDialog
         open={openPdfDialog}
         onClose={() => setOpenPdfDialog(false)}
         title="Upload PDF for Lecture"
         maxWidth="sm"
         content={
           <Box sx={{ pt: 1 }}>
             <TextField
               fullWidth
               label="PDF Name"
               name="name"
               value={pdfFormData.name}
               onChange={(e) => setPdfFormData(prev => ({ ...prev, name: e.target.value }))}
               placeholder="Enter PDF name"
               margin="normal"
               required
             />
             <TextField
               fullWidth
               label="Description"
               name="description"
               value={pdfFormData.description}
               onChange={(e) => setPdfFormData(prev => ({ ...prev, description: e.target.value }))}
               placeholder="Enter PDF description"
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
               onClick={() => document.getElementById('pdf-file-input').click()}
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
                 id="pdf-file-input"
                 type="file"
                 accept=".pdf"
                 style={{ display: 'none' }}
                 onChange={handlePdfFileChange}
               />
             </Box>
             {pdfFormData.file && (
               <Box sx={{ mt: 2, p: 2, bgcolor: 'success.50', borderRadius: 1 }}>
                 <Typography variant="body2" color="success.main">
                   Selected file: {pdfFormData.file.name}
                 </Typography>
               </Box>
             )}
           </Box>
         }
         actions={
           <>
             <Button onClick={() => setOpenPdfDialog(false)}>Cancel</Button>
             <Button 
               variant="contained" 
               onClick={handleSavePdf}
               disabled={!pdfFormData.file || !pdfFormData.name}
             >
               Upload PDF
             </Button>
           </>
         }
       />
     </Box>
   );
 };

export default SubjectDetail;
