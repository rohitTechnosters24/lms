import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Menu,
  ListItemIcon,
  ListItemText,
  Divider,
  Alert,
  LinearProgress,
  Tab,
  Tabs,
  Paper,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  Switch,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Quiz as QuizIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  Group as GroupIcon,
  Visibility as VisibilityIcon,
  Assessment as AssessmentIcon,
  PlayArrow as PlayArrowIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { 
  fetchTests, 
  createTest, 
  updateTest, 
  deleteTest,
  fetchMCQs,
  createMCQ,
  updateMCQ,
  deleteMCQ,
  selectTests, 
  selectTestsLoading, 
  selectTestsError,
  selectMCQs,
  selectMCQsLoading 
} from '../../store/slices/testSlice'
import { 
  fetchCourses, 
  fetchBatches,
  selectCourses,
  selectBatches 
} from '../../store/slices/courseSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate } from '../../utils/helpers'
import { toast } from 'react-toastify'

const Tests = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const tests = useSelector(selectTests)
  const mcqs = useSelector(selectMCQs)
  const courses = useSelector(selectCourses)
  const batches = useSelector(selectBatches)
  const loading = useSelector(selectTestsLoading)
  const mcqsLoading = useSelector(selectMCQsLoading)
  const error = useSelector(selectTestsError)

  const [openCreateTestDialog, setOpenCreateTestDialog] = useState(false)
  const [openEditTestDialog, setOpenEditTestDialog] = useState(false)
  const [openCreateMCQDialog, setOpenCreateMCQDialog] = useState(false)
  const [openEditMCQDialog, setOpenEditMCQDialog] = useState(false)
  const [selectedTest, setSelectedTest] = useState(null)
  const [selectedMCQ, setSelectedMCQ] = useState(null)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedBatch, setSelectedBatch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [tabValue, setTabValue] = useState(0)

  // Create test form
  const {
    values: createTestValues,
    errors: createTestErrors,
    touched: createTestTouched,
    handleChange: handleCreateTestChange,
    handleBlur: handleCreateTestBlur,
    handleSubmit: handleCreateTestSubmit,
    reset: resetCreateTest,
  } = useForm(
    {
      title: '',
      description: '',
      courseId: '',
      batchId: '',
      duration: '',
      totalMarks: '',
      passingMarks: '',
      startDate: '',
      endDate: '',
      instructions: '',
      isPublished: false,
    },
    {
      title: [validationRules.required('Test title is required')],
      description: [validationRules.required('Test description is required')],
      courseId: [validationRules.required('Course is required')],
      batchId: [validationRules.required('Batch is required')],
      duration: [validationRules.required('Duration is required')],
      totalMarks: [validationRules.required('Total marks are required')],
      passingMarks: [validationRules.required('Passing marks are required')],
      startDate: [validationRules.required('Start date is required')],
      endDate: [validationRules.required('End date is required')],
    }
  )

  // Edit test form
  const {
    values: editTestValues,
    errors: editTestErrors,
    touched: editTestTouched,
    handleChange: handleEditTestChange,
    handleBlur: handleEditTestBlur,
    handleSubmit: handleEditTestSubmit,
    setValue: setEditTestValue,
    reset: resetEditTest,
  } = useForm(
    {
      title: '',
      description: '',
      courseId: '',
      batchId: '',
      duration: '',
      totalMarks: '',
      passingMarks: '',
      startDate: '',
      endDate: '',
      instructions: '',
      isPublished: false,
    },
    {
      title: [validationRules.required('Test title is required')],
      description: [validationRules.required('Test description is required')],
      courseId: [validationRules.required('Course is required')],
      batchId: [validationRules.required('Batch is required')],
      duration: [validationRules.required('Duration is required')],
      totalMarks: [validationRules.required('Total marks are required')],
      passingMarks: [validationRules.required('Passing marks are required')],
      startDate: [validationRules.required('Start date is required')],
      endDate: [validationRules.required('End date is required')],
    }
  )

  // Create MCQ form
  const {
    values: createMCQValues,
    errors: createMCQErrors,
    touched: createMCQTouched,
    handleChange: handleCreateMCQChange,
    handleBlur: handleCreateMCQBlur,
    handleSubmit: handleCreateMCQSubmit,
    reset: resetCreateMCQ,
  } = useForm(
    {
      question: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: '',
      marks: '',
      courseId: '',
      explanation: '',
    },
    {
      question: [validationRules.required('Question is required')],
      optionA: [validationRules.required('Option A is required')],
      optionB: [validationRules.required('Option B is required')],
      optionC: [validationRules.required('Option C is required')],
      optionD: [validationRules.required('Option D is required')],
      correctAnswer: [validationRules.required('Correct answer is required')],
      marks: [validationRules.required('Marks are required')],
      courseId: [validationRules.required('Course is required')],
    }
  )

  // Edit MCQ form
  const {
    values: editMCQValues,
    errors: editMCQErrors,
    touched: editMCQTouched,
    handleChange: handleEditMCQChange,
    handleBlur: handleEditMCQBlur,
    handleSubmit: handleEditMCQSubmit,
    setValue: setEditMCQValue,
    reset: resetEditMCQ,
  } = useForm(
    {
      question: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: '',
      marks: '',
      courseId: '',
      explanation: '',
    },
    {
      question: [validationRules.required('Question is required')],
      optionA: [validationRules.required('Option A is required')],
      optionB: [validationRules.required('Option B is required')],
      optionC: [validationRules.required('Option C is required')],
      optionD: [validationRules.required('Option D is required')],
      correctAnswer: [validationRules.required('Correct answer is required')],
      marks: [validationRules.required('Marks are required')],
      courseId: [validationRules.required('Course is required')],
    }
  )

  useEffect(() => {
    dispatch(fetchTests())
    dispatch(fetchMCQs())
    dispatch(fetchCourses())
  }, [dispatch])

  useEffect(() => {
    if (createTestValues.courseId) {
      dispatch(fetchBatches(createTestValues.courseId))
    }
  }, [createTestValues.courseId, dispatch])

  useEffect(() => {
    if (editTestValues.courseId) {
      dispatch(fetchBatches(editTestValues.courseId))
    }
  }, [editTestValues.courseId, dispatch])

  const handleCreateTest = async (formData) => {
    try {
      await dispatch(createTest(formData)).unwrap()
      toast.success('Test created successfully!')
      setOpenCreateTestDialog(false)
      resetCreateTest()
    } catch (error) {
      toast.error('Failed to create test')
      console.error('Create test error:', error)
    }
  }

  const handleEditTest = async (formData) => {
    try {
      await dispatch(updateTest({ id: selectedTest.id, ...formData })).unwrap()
      toast.success('Test updated successfully!')
      setOpenEditTestDialog(false)
      resetEditTest()
      setSelectedTest(null)
    } catch (error) {
      toast.error('Failed to update test')
      console.error('Update test error:', error)
    }
  }

  const handleDeleteTest = async (testId) => {
    if (window.confirm('Are you sure you want to delete this test?')) {
      try {
        await dispatch(deleteTest(testId)).unwrap()
        toast.success('Test deleted successfully!')
      } catch (error) {
        toast.error('Failed to delete test')
        console.error('Delete test error:', error)
      }
    }
  }

  const handleCreateMCQFunc = async (formData) => {
    try {
      await dispatch(createMCQ(formData)).unwrap()
      toast.success('MCQ created successfully!')
      setOpenCreateMCQDialog(false)
      resetCreateMCQ()
    } catch (error) {
      toast.error('Failed to create MCQ')
      console.error('Create MCQ error:', error)
    }
  }

  const handleEditMCQFunc = async (formData) => {
    try {
      await dispatch(updateMCQ({ id: selectedMCQ.id, ...formData })).unwrap()
      toast.success('MCQ updated successfully!')
      setOpenEditMCQDialog(false)
      resetEditMCQ()
      setSelectedMCQ(null)
    } catch (error) {
      toast.error('Failed to update MCQ')
      console.error('Update MCQ error:', error)
    }
  }

  const handleDeleteMCQ = async (mcqId) => {
    if (window.confirm('Are you sure you want to delete this MCQ?')) {
      try {
        await dispatch(deleteMCQ(mcqId)).unwrap()
        toast.success('MCQ deleted successfully!')
      } catch (error) {
        toast.error('Failed to delete MCQ')
        console.error('Delete MCQ error:', error)
      }
    }
  }

  const handleOpenEditTestDialog = (test) => {
    setSelectedTest(test)
    setEditTestValue('title', test.title)
    setEditTestValue('description', test.description)
    setEditTestValue('courseId', test.courseId)
    setEditTestValue('batchId', test.batchId)
    setEditTestValue('duration', test.duration)
    setEditTestValue('totalMarks', test.totalMarks)
    setEditTestValue('passingMarks', test.passingMarks)
    setEditTestValue('startDate', test.startDate?.split('T')[0] || '')
    setEditTestValue('endDate', test.endDate?.split('T')[0] || '')
    setEditTestValue('instructions', test.instructions || '')
    setEditTestValue('isPublished', test.isPublished || false)
    setOpenEditTestDialog(true)
  }

  const handleOpenEditMCQDialog = (mcq) => {
    setSelectedMCQ(mcq)
    setEditMCQValue('question', mcq.question)
    setEditMCQValue('optionA', mcq.optionA)
    setEditMCQValue('optionB', mcq.optionB)
    setEditMCQValue('optionC', mcq.optionC)
    setEditMCQValue('optionD', mcq.optionD)
    setEditMCQValue('correctAnswer', mcq.correctAnswer)
    setEditMCQValue('marks', mcq.marks)
    setEditMCQValue('courseId', mcq.courseId)
    setEditMCQValue('explanation', mcq.explanation || '')
    setOpenEditMCQDialog(true)
  }

  const handleMenuClick = (event, item, type) => {
    setAnchorEl(event.currentTarget)
    if (type === 'test') {
      setSelectedTest(item)
    } else {
      setSelectedMCQ(item)
    }
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedTest(null)
    setSelectedMCQ(null)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'published':
        return 'success'
      case 'draft':
        return 'warning'
      case 'completed':
        return 'info'
      case 'expired':
        return 'error'
      default:
        return 'default'
    }
  }

  const getTestStats = () => {
    if (!Array.isArray(tests)) return { total: 0, published: 0, draft: 0, completed: 0 }
    
    return {
      total: tests.length,
      published: tests.filter(test => test.status === 'published').length,
      draft: tests.filter(test => test.status === 'draft').length,
      completed: tests.filter(test => test.status === 'completed').length,
    }
  }

  const getMCQStats = () => {
    if (!Array.isArray(mcqs)) return { total: 0 }
    
    return {
      total: mcqs.length,
    }
  }

  const filteredTests = Array.isArray(tests) ? tests.filter(test => {
    const matchesBatch = !selectedBatch || test.batchId === selectedBatch
    const matchesStatus = selectedStatus === 'all' || test.status === selectedStatus
    return matchesBatch && matchesStatus
  }) : []

  const filteredMCQs = Array.isArray(mcqs) ? mcqs : []

  const testStats = getTestStats()
  const mcqStats = getMCQStats()

  if (loading && (!tests || tests.length === 0)) {
    return (
      <Box sx={{ width: '100%', mt: 2 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2, textAlign: 'center' }}>Loading tests...</Typography>
      </Box>
    )
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Tests & MCQs
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={() => setOpenCreateMCQDialog(true)}
          >
            Create MCQ
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenCreateTestDialog(true)}
          >
            Create Test
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Tests" />
          <Tab label="MCQ Bank" />
        </Tabs>
      </Box>

      {tabValue === 0 && (
        <>
          {/* Test Stats Cards */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <QuizIcon color="primary" />
                    <Box>
                      <Typography variant="h4">{testStats.total}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total Tests
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <CheckCircleIcon color="success" />
                    <Box>
                      <Typography variant="h4">{testStats.published}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Published
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <AccessTimeIcon color="warning" />
                    <Box>
                      <Typography variant="h4">{testStats.draft}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Draft
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <AssessmentIcon color="info" />
                    <Box>
                      <Typography variant="h4">{testStats.completed}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Completed
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Filters */}
          <Paper sx={{ p: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
              <FilterIcon color="action" />
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Batch</InputLabel>
                <Select
                  value={selectedBatch}
                  onChange={(e) => setSelectedBatch(e.target.value)}
                  label="Batch"
                >
                  <MenuItem value="">All Batches</MenuItem>
                  {Array.isArray(batches) && batches.map((batch) => (
                    <MenuItem key={batch.id} value={batch.id}>
                      {batch.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  label="Status"
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="published">Published</MenuItem>
                  <MenuItem value="draft">Draft</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="expired">Expired</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Paper>

          {/* Tests Grid */}
          <Grid container spacing={2}>
            {filteredTests.length === 0 ? (
              <Grid item xs={12}>
                <Card>
                  <CardContent sx={{ textAlign: 'center', py: 4 }}>
                    <QuizIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      No tests found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Create your first test to get started
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ) : (
              filteredTests.map((test) => (
                <Grid item xs={12} md={6} lg={4} key={test.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" component="h3" gutterBottom>
                          {test.title}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuClick(e, test, 'test')}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {test.description}
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        <Chip
                          label={test.status?.toUpperCase()}
                          size="small"
                          color={getStatusColor(test.status)}
                        />
                        {test.isPublished && (
                          <Chip
                            label="PUBLISHED"
                            size="small"
                            color="success"
                          />
                        )}
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <GroupIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                          {test.batchName || 'Unknown Batch'}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <ScheduleIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                          Duration: {test.duration} mins
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <AssessmentIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                          Marks: {test.totalMarks} | Pass: {test.passingMarks}
                        </Typography>
                      </Box>

                      {test.startDate && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                          <AccessTimeIcon fontSize="small" color="action" />
                          <Typography variant="body2" color="text.secondary">
                            {formatDate(test.startDate)} - {formatDate(test.endDate)}
                          </Typography>
                        </Box>
                      )}

                      {test.attempts && test.attempts.length > 0 && (
                        <Box sx={{ mt: 2 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Attempts: {test.attempts.length}
                          </Typography>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))
            )}
          </Grid>
        </>
      )}

      {tabValue === 1 && (
        <>
          {/* MCQ Stats */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <QuizIcon color="primary" />
                    <Box>
                      <Typography variant="h4">{mcqStats.total}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total MCQs
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* MCQs Grid */}
          <Grid container spacing={2}>
            {filteredMCQs.length === 0 ? (
              <Grid item xs={12}>
                <Card>
                  <CardContent sx={{ textAlign: 'center', py: 4 }}>
                    <QuizIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                      No MCQs found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Create your first MCQ to get started
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ) : (
              filteredMCQs.map((mcq) => (
                <Grid item xs={12} md={6} lg={4} key={mcq.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" component="h3" gutterBottom>
                          Question #{mcq.id}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuClick(e, mcq, 'mcq')}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {mcq.question}
                      </Typography>

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Options:
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                          <Typography variant="body2" sx={{ 
                            color: mcq.correctAnswer === 'A' ? 'success.main' : 'text.primary',
                            fontWeight: mcq.correctAnswer === 'A' ? 'bold' : 'normal'
                          }}>
                            A. {mcq.optionA}
                          </Typography>
                          <Typography variant="body2" sx={{ 
                            color: mcq.correctAnswer === 'B' ? 'success.main' : 'text.primary',
                            fontWeight: mcq.correctAnswer === 'B' ? 'bold' : 'normal'
                          }}>
                            B. {mcq.optionB}
                          </Typography>
                          <Typography variant="body2" sx={{ 
                            color: mcq.correctAnswer === 'C' ? 'success.main' : 'text.primary',
                            fontWeight: mcq.correctAnswer === 'C' ? 'bold' : 'normal'
                          }}>
                            C. {mcq.optionC}
                          </Typography>
                          <Typography variant="body2" sx={{ 
                            color: mcq.correctAnswer === 'D' ? 'success.main' : 'text.primary',
                            fontWeight: mcq.correctAnswer === 'D' ? 'bold' : 'normal'
                          }}>
                            D. {mcq.optionD}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                        <Chip
                          label={`Correct: ${mcq.correctAnswer}`}
                          size="small"
                          color="success"
                        />
                        <Typography variant="body2" color="primary" fontWeight="bold">
                          {mcq.marks} Marks
                        </Typography>
                      </Box>

                      {mcq.explanation && (
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                          Explanation: {mcq.explanation}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))
            )}
          </Grid>
        </>
      )}

      {/* Test/MCQ Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        {selectedTest && (
          <>
            <MenuItem onClick={() => {
              console.log('Viewing test:', selectedTest)
              toast.info('Test details view coming soon!')
              handleMenuClose()
            }}>
              <ListItemIcon>
                <VisibilityIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>View Details</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => {
              handleOpenEditTestDialog(selectedTest)
              handleMenuClose()
            }}>
              <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Edit Test</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => {
              console.log('Starting test:', selectedTest)
              toast.info('Test preview feature coming soon!')
              handleMenuClose()
            }}>
              <ListItemIcon>
                <PlayArrowIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Preview Test</ListItemText>
            </MenuItem>
            <Divider />
            <MenuItem onClick={() => {
              handleDeleteTest(selectedTest?.id)
              handleMenuClose()
            }}>
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Delete Test</ListItemText>
            </MenuItem>
          </>
        )}
        
        {selectedMCQ && (
          <>
            <MenuItem onClick={() => {
              console.log('Viewing MCQ:', selectedMCQ)
              toast.info('MCQ details view coming soon!')
              handleMenuClose()
            }}>
              <ListItemIcon>
                <VisibilityIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>View MCQ</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => {
              handleOpenEditMCQDialog(selectedMCQ)
              handleMenuClose()
            }}>
              <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Edit MCQ</ListItemText>
            </MenuItem>
            <Divider />
            <MenuItem onClick={() => {
              handleDeleteMCQ(selectedMCQ?.id)
              handleMenuClose()
            }}>
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Delete MCQ</ListItemText>
            </MenuItem>
          </>
        )}
      </Menu>

      {/* Create Test Dialog */}
      <Dialog open={openCreateTestDialog} onClose={() => setOpenCreateTestDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Test</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Test Title"
                  value={createTestValues.title}
                  onChange={(e) => handleCreateTestChange('title', e.target.value)}
                  onBlur={() => handleCreateTestBlur('title')}
                  error={createTestTouched.title && !!createTestErrors.title}
                  helperText={createTestTouched.title && createTestErrors.title}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={createTestValues.description}
                  onChange={(e) => handleCreateTestChange('description', e.target.value)}
                  onBlur={() => handleCreateTestBlur('description')}
                  error={createTestTouched.description && !!createTestErrors.description}
                  helperText={createTestTouched.description && createTestErrors.description}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={createTestTouched.courseId && !!createTestErrors.courseId}>
                  <InputLabel>Course</InputLabel>
                  <Select
                    value={createTestValues.courseId}
                    onChange={(e) => handleCreateTestChange('courseId', e.target.value)}
                    onBlur={() => handleCreateTestBlur('courseId')}
                    label="Course"
                  >
                    {Array.isArray(courses) && courses.map((course) => (
                      <MenuItem key={course.id} value={course.id}>
                        {course.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {createTestTouched.courseId && createTestErrors.courseId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {createTestErrors.courseId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={createTestTouched.batchId && !!createTestErrors.batchId}>
                  <InputLabel>Batch</InputLabel>
                  <Select
                    value={createTestValues.batchId}
                    onChange={(e) => handleCreateTestChange('batchId', e.target.value)}
                    onBlur={() => handleCreateTestBlur('batchId')}
                    label="Batch"
                    disabled={!createTestValues.courseId}
                  >
                    {Array.isArray(batches) && batches.map((batch) => (
                      <MenuItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {createTestTouched.batchId && createTestErrors.batchId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {createTestErrors.batchId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Duration (minutes)"
                  type="number"
                  value={createTestValues.duration}
                  onChange={(e) => handleCreateTestChange('duration', e.target.value)}
                  onBlur={() => handleCreateTestBlur('duration')}
                  error={createTestTouched.duration && !!createTestErrors.duration}
                  helperText={createTestTouched.duration && createTestErrors.duration}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Total Marks"
                  type="number"
                  value={createTestValues.totalMarks}
                  onChange={(e) => handleCreateTestChange('totalMarks', e.target.value)}
                  onBlur={() => handleCreateTestBlur('totalMarks')}
                  error={createTestTouched.totalMarks && !!createTestErrors.totalMarks}
                  helperText={createTestTouched.totalMarks && createTestErrors.totalMarks}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Passing Marks"
                  type="number"
                  value={createTestValues.passingMarks}
                  onChange={(e) => handleCreateTestChange('passingMarks', e.target.value)}
                  onBlur={() => handleCreateTestBlur('passingMarks')}
                  error={createTestTouched.passingMarks && !!createTestErrors.passingMarks}
                  helperText={createTestTouched.passingMarks && createTestErrors.passingMarks}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Start Date"
                  type="datetime-local"
                  value={createTestValues.startDate}
                  onChange={(e) => handleCreateTestChange('startDate', e.target.value)}
                  onBlur={() => handleCreateTestBlur('startDate')}
                  error={createTestTouched.startDate && !!createTestErrors.startDate}
                  helperText={createTestTouched.startDate && createTestErrors.startDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="End Date"
                  type="datetime-local"
                  value={createTestValues.endDate}
                  onChange={(e) => handleCreateTestChange('endDate', e.target.value)}
                  onBlur={() => handleCreateTestBlur('endDate')}
                  error={createTestTouched.endDate && !!createTestErrors.endDate}
                  helperText={createTestTouched.endDate && createTestErrors.endDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Instructions"
                  multiline
                  rows={2}
                  value={createTestValues.instructions}
                  onChange={(e) => handleCreateTestChange('instructions', e.target.value)}
                  placeholder="Test instructions for students..."
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={createTestValues.isPublished}
                      onChange={(e) => handleCreateTestChange('isPublished', e.target.checked)}
                    />
                  }
                  label="Publish immediately"
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateTestDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleCreateTestSubmit(handleCreateTest)}
            disabled={loading}
          >
            Create Test
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Test Dialog */}
      <Dialog open={openEditTestDialog} onClose={() => setOpenEditTestDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Test</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Test Title"
                  value={editTestValues.title}
                  onChange={(e) => handleEditTestChange('title', e.target.value)}
                  onBlur={() => handleEditTestBlur('title')}
                  error={editTestTouched.title && !!editTestErrors.title}
                  helperText={editTestTouched.title && editTestErrors.title}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={editTestValues.description}
                  onChange={(e) => handleEditTestChange('description', e.target.value)}
                  onBlur={() => handleEditTestBlur('description')}
                  error={editTestTouched.description && !!editTestErrors.description}
                  helperText={editTestTouched.description && editTestErrors.description}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={editTestTouched.courseId && !!editTestErrors.courseId}>
                  <InputLabel>Course</InputLabel>
                  <Select
                    value={editTestValues.courseId}
                    onChange={(e) => handleEditTestChange('courseId', e.target.value)}
                    onBlur={() => handleEditTestBlur('courseId')}
                    label="Course"
                  >
                    {Array.isArray(courses) && courses.map((course) => (
                      <MenuItem key={course.id} value={course.id}>
                        {course.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {editTestTouched.courseId && editTestErrors.courseId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {editTestErrors.courseId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={editTestTouched.batchId && !!editTestErrors.batchId}>
                  <InputLabel>Batch</InputLabel>
                  <Select
                    value={editTestValues.batchId}
                    onChange={(e) => handleEditTestChange('batchId', e.target.value)}
                    onBlur={() => handleEditTestBlur('batchId')}
                    label="Batch"
                    disabled={!editTestValues.courseId}
                  >
                    {Array.isArray(batches) && batches.map((batch) => (
                      <MenuItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {editTestTouched.batchId && editTestErrors.batchId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {editTestErrors.batchId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Duration (minutes)"
                  type="number"
                  value={editTestValues.duration}
                  onChange={(e) => handleEditTestChange('duration', e.target.value)}
                  onBlur={() => handleEditTestBlur('duration')}
                  error={editTestTouched.duration && !!editTestErrors.duration}
                  helperText={editTestTouched.duration && editTestErrors.duration}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Total Marks"
                  type="number"
                  value={editTestValues.totalMarks}
                  onChange={(e) => handleEditTestChange('totalMarks', e.target.value)}
                  onBlur={() => handleEditTestBlur('totalMarks')}
                  error={editTestTouched.totalMarks && !!editTestErrors.totalMarks}
                  helperText={editTestTouched.totalMarks && editTestErrors.totalMarks}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Passing Marks"
                  type="number"
                  value={editTestValues.passingMarks}
                  onChange={(e) => handleEditTestChange('passingMarks', e.target.value)}
                  onBlur={() => handleEditTestBlur('passingMarks')}
                  error={editTestTouched.passingMarks && !!editTestErrors.passingMarks}
                  helperText={editTestTouched.passingMarks && editTestErrors.passingMarks}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Start Date"
                  type="datetime-local"
                  value={editTestValues.startDate}
                  onChange={(e) => handleEditTestChange('startDate', e.target.value)}
                  onBlur={() => handleEditTestBlur('startDate')}
                  error={editTestTouched.startDate && !!editTestErrors.startDate}
                  helperText={editTestTouched.startDate && editTestErrors.startDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="End Date"
                  type="datetime-local"
                  value={editTestValues.endDate}
                  onChange={(e) => handleEditTestChange('endDate', e.target.value)}
                  onBlur={() => handleEditTestBlur('endDate')}
                  error={editTestTouched.endDate && !!editTestErrors.endDate}
                  helperText={editTestTouched.endDate && editTestErrors.endDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Instructions"
                  multiline
                  rows={2}
                  value={editTestValues.instructions}
                  onChange={(e) => handleEditTestChange('instructions', e.target.value)}
                  placeholder="Test instructions for students..."
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={editTestValues.isPublished}
                      onChange={(e) => handleEditTestChange('isPublished', e.target.checked)}
                    />
                  }
                  label="Published"
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditTestDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleEditTestSubmit(handleEditTest)}
            disabled={loading}
          >
            Update Test
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create MCQ Dialog */}
      <Dialog open={openCreateMCQDialog} onClose={() => setOpenCreateMCQDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New MCQ</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Question"
                  multiline
                  rows={2}
                  value={createMCQValues.question}
                  onChange={(e) => handleCreateMCQChange('question', e.target.value)}
                  onBlur={() => handleCreateMCQBlur('question')}
                  error={createMCQTouched.question && !!createMCQErrors.question}
                  helperText={createMCQTouched.question && createMCQErrors.question}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option A"
                  value={createMCQValues.optionA}
                  onChange={(e) => handleCreateMCQChange('optionA', e.target.value)}
                  onBlur={() => handleCreateMCQBlur('optionA')}
                  error={createMCQTouched.optionA && !!createMCQErrors.optionA}
                  helperText={createMCQTouched.optionA && createMCQErrors.optionA}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option B"
                  value={createMCQValues.optionB}
                  onChange={(e) => handleCreateMCQChange('optionB', e.target.value)}
                  onBlur={() => handleCreateMCQBlur('optionB')}
                  error={createMCQTouched.optionB && !!createMCQErrors.optionB}
                  helperText={createMCQTouched.optionB && createMCQErrors.optionB}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option C"
                  value={createMCQValues.optionC}
                  onChange={(e) => handleCreateMCQChange('optionC', e.target.value)}
                  onBlur={() => handleCreateMCQBlur('optionC')}
                  error={createMCQTouched.optionC && !!createMCQErrors.optionC}
                  helperText={createMCQTouched.optionC && createMCQErrors.optionC}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option D"
                  value={createMCQValues.optionD}
                  onChange={(e) => handleCreateMCQChange('optionD', e.target.value)}
                  onBlur={() => handleCreateMCQBlur('optionD')}
                  error={createMCQTouched.optionD && !!createMCQErrors.optionD}
                  helperText={createMCQTouched.optionD && createMCQErrors.optionD}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={createMCQTouched.correctAnswer && !!createMCQErrors.correctAnswer}>
                  <FormLabel>Correct Answer</FormLabel>
                  <RadioGroup
                    value={createMCQValues.correctAnswer}
                    onChange={(e) => handleCreateMCQChange('correctAnswer', e.target.value)}
                    row
                  >
                    <FormControlLabel value="A" control={<Radio />} label="A" />
                    <FormControlLabel value="B" control={<Radio />} label="B" />
                    <FormControlLabel value="C" control={<Radio />} label="C" />
                    <FormControlLabel value="D" control={<Radio />} label="D" />
                  </RadioGroup>
                  {createMCQTouched.correctAnswer && createMCQErrors.correctAnswer && (
                    <Typography variant="caption" color="error">
                      {createMCQErrors.correctAnswer}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Marks"
                  type="number"
                  value={createMCQValues.marks}
                  onChange={(e) => handleCreateMCQChange('marks', e.target.value)}
                  onBlur={() => handleCreateMCQBlur('marks')}
                  error={createMCQTouched.marks && !!createMCQErrors.marks}
                  helperText={createMCQTouched.marks && createMCQErrors.marks}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth error={createMCQTouched.courseId && !!createMCQErrors.courseId}>
                  <InputLabel>Course</InputLabel>
                  <Select
                    value={createMCQValues.courseId}
                    onChange={(e) => handleCreateMCQChange('courseId', e.target.value)}
                    onBlur={() => handleCreateMCQBlur('courseId')}
                    label="Course"
                  >
                    {Array.isArray(courses) && courses.map((course) => (
                      <MenuItem key={course.id} value={course.id}>
                        {course.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {createMCQTouched.courseId && createMCQErrors.courseId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {createMCQErrors.courseId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Explanation (Optional)"
                  multiline
                  rows={2}
                  value={createMCQValues.explanation}
                  onChange={(e) => handleCreateMCQChange('explanation', e.target.value)}
                  placeholder="Explanation for the correct answer..."
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateMCQDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleCreateMCQSubmit(handleCreateMCQFunc)}
            disabled={mcqsLoading}
          >
            Create MCQ
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit MCQ Dialog */}
      <Dialog open={openEditMCQDialog} onClose={() => setOpenEditMCQDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit MCQ</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Question"
                  multiline
                  rows={2}
                  value={editMCQValues.question}
                  onChange={(e) => handleEditMCQChange('question', e.target.value)}
                  onBlur={() => handleEditMCQBlur('question')}
                  error={editMCQTouched.question && !!editMCQErrors.question}
                  helperText={editMCQTouched.question && editMCQErrors.question}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option A"
                  value={editMCQValues.optionA}
                  onChange={(e) => handleEditMCQChange('optionA', e.target.value)}
                  onBlur={() => handleEditMCQBlur('optionA')}
                  error={editMCQTouched.optionA && !!editMCQErrors.optionA}
                  helperText={editMCQTouched.optionA && editMCQErrors.optionA}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option B"
                  value={editMCQValues.optionB}
                  onChange={(e) => handleEditMCQChange('optionB', e.target.value)}
                  onBlur={() => handleEditMCQBlur('optionB')}
                  error={editMCQTouched.optionB && !!editMCQErrors.optionB}
                  helperText={editMCQTouched.optionB && editMCQErrors.optionB}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option C"
                  value={editMCQValues.optionC}
                  onChange={(e) => handleEditMCQChange('optionC', e.target.value)}
                  onBlur={() => handleEditMCQBlur('optionC')}
                  error={editMCQTouched.optionC && !!editMCQErrors.optionC}
                  helperText={editMCQTouched.optionC && editMCQErrors.optionC}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option D"
                  value={editMCQValues.optionD}
                  onChange={(e) => handleEditMCQChange('optionD', e.target.value)}
                  onBlur={() => handleEditMCQBlur('optionD')}
                  error={editMCQTouched.optionD && !!editMCQErrors.optionD}
                  helperText={editMCQTouched.optionD && editMCQErrors.optionD}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={editMCQTouched.correctAnswer && !!editMCQErrors.correctAnswer}>
                  <FormLabel>Correct Answer</FormLabel>
                  <RadioGroup
                    value={editMCQValues.correctAnswer}
                    onChange={(e) => handleEditMCQChange('correctAnswer', e.target.value)}
                    row
                  >
                    <FormControlLabel value="A" control={<Radio />} label="A" />
                    <FormControlLabel value="B" control={<Radio />} label="B" />
                    <FormControlLabel value="C" control={<Radio />} label="C" />
                    <FormControlLabel value="D" control={<Radio />} label="D" />
                  </RadioGroup>
                  {editMCQTouched.correctAnswer && editMCQErrors.correctAnswer && (
                    <Typography variant="caption" color="error">
                      {editMCQErrors.correctAnswer}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Marks"
                  type="number"
                  value={editMCQValues.marks}
                  onChange={(e) => handleEditMCQChange('marks', e.target.value)}
                  onBlur={() => handleEditMCQBlur('marks')}
                  error={editMCQTouched.marks && !!editMCQErrors.marks}
                  helperText={editMCQTouched.marks && editMCQErrors.marks}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth error={editMCQTouched.courseId && !!editMCQErrors.courseId}>
                  <InputLabel>Course</InputLabel>
                  <Select
                    value={editMCQValues.courseId}
                    onChange={(e) => handleEditMCQChange('courseId', e.target.value)}
                    onBlur={() => handleEditMCQBlur('courseId')}
                    label="Course"
                  >
                    {Array.isArray(courses) && courses.map((course) => (
                      <MenuItem key={course.id} value={course.id}>
                        {course.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {editMCQTouched.courseId && editMCQErrors.courseId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {editMCQErrors.courseId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Explanation (Optional)"
                  multiline
                  rows={2}
                  value={editMCQValues.explanation}
                  onChange={(e) => handleEditMCQChange('explanation', e.target.value)}
                  placeholder="Explanation for the correct answer..."
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditMCQDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleEditMCQSubmit(handleEditMCQFunc)}
            disabled={mcqsLoading}
          >
            Update MCQ
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Tests
