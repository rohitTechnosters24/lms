import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Grid,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Avatar,
  Divider,
} from '@mui/material'
import {
  Add as AddIcon,
  Quiz as QuizIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Assignment as TestIcon,
  QuestionAnswer as MCQIcon,
} from '@mui/icons-material'
import { 
  fetchTests, 
  createTest, 
  fetchMCQs, 
  createMCQ, 
  selectTests, 
  selectMCQs, 
  selectTestsLoading 
} from '../../store/slices/testSlice'
import { fetchCourses, selectCourses } from '../../store/slices/courseSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate } from '../../utils/helpers'
import { TEST_STATUS, DIFFICULTY_LEVELS } from '../../utils/constants'
import { toast } from 'react-toastify'

const Tests = () => {
  const dispatch = useDispatch()
  const tests = useSelector(selectTests)
  const mcqs = useSelector(selectMCQs)
  const courses = useSelector(selectCourses)
  const loading = useSelector(selectTestsLoading)

  const [tabValue, setTabValue] = useState(0)
  const [createTestDialog, setCreateTestDialog] = useState(false)
  const [createMCQDialog, setCreateMCQDialog] = useState(false)

  const {
    values: testValues,
    errors: testErrors,
    touched: testTouched,
    handleChange: handleTestChange,
    handleBlur: handleTestBlur,
    handleSubmit: handleTestSubmit,
    reset: resetTest,
  } = useForm(
    {
      title: '',
      description: '',
      duration: '',
      totalQuestions: '',
      passingScore: '',
    },
    {
      title: [validationRules.required('Test title is required')],
      duration: [validationRules.required('Duration is required')],
      totalQuestions: [validationRules.required('Total questions is required')],
      passingScore: [validationRules.required('Passing score is required')],
    }
  )

  const {
    values: mcqValues,
    errors: mcqErrors,
    touched: mcqTouched,
    handleChange: handleMCQChange,
    handleBlur: handleMCQBlur,
    handleSubmit: handleMCQSubmit,
    reset: resetMCQ,
  } = useForm(
    {
      question: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: '',
      difficulty: '',
      subject: '',
      courseId: '',
    },
    {
      question: [validationRules.required('Question is required')],
      optionA: [validationRules.required('Option A is required')],
      optionB: [validationRules.required('Option B is required')],
      optionC: [validationRules.required('Option C is required')],
      optionD: [validationRules.required('Option D is required')],
      correctAnswer: [validationRules.required('Correct answer is required')],
      difficulty: [validationRules.required('Difficulty is required')],
      courseId: [validationRules.required('Course is required')],
    }
  )

  useEffect(() => {
    dispatch(fetchTests())
    dispatch(fetchMCQs())
    dispatch(fetchCourses())
  }, [dispatch])

  const handleCreateTest = async (formData) => {
    await dispatch(createTest(formData))
    setCreateTestDialog(false)
    resetTest()
    dispatch(fetchTests())
  }

  const handleCreateMCQ = async (formData) => {
    // Send data in the format expected by API
    const mcqData = {
      question: formData.question,
      optionA: formData.optionA,
      optionB: formData.optionB,
      optionC: formData.optionC,
      optionD: formData.optionD,
      correctAnswer: formData.correctAnswer, // Should be A, B, C, or D
      difficulty: formData.difficulty,
      subject: formData.subject,
      courseId: formData.courseId,
    }
    await dispatch(createMCQ(mcqData))
    setCreateMCQDialog(false)
    resetMCQ()
    dispatch(fetchMCQs())
  }

  const getTestStatusColor = (status) => {
    switch (status) {
      case TEST_STATUS.DRAFT:
        return 'default'
      case TEST_STATUS.PUBLISHED:
        return 'success'
      case TEST_STATUS.COMPLETED:
        return 'primary'
      case TEST_STATUS.ARCHIVED:
        return 'secondary'
      default:
        return 'default'
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case DIFFICULTY_LEVELS.EASY:
        return 'success'
      case DIFFICULTY_LEVELS.MEDIUM:
        return 'warning'
      case DIFFICULTY_LEVELS.HARD:
        return 'error'
      default:
        return 'default'
    }
  }

  // Handler functions for test actions
  const handleViewTest = (test) => {
    console.log('Viewing test:', test)
    toast.info(`Viewing test: ${test.title}`)
    // TODO: Open test preview/details modal
  }

  const handleEditTest = (test) => {
    console.log('Editing test:', test)
    toast.info(`Editing test: ${test.title}`)
    // TODO: Open edit test dialog
  }

  const handleDeleteTest = (test) => {
    if (window.confirm(`Are you sure you want to delete "${test.title}"?`)) {
      console.log('Deleting test:', test)
      toast.success(`Test "${test.title}" deleted successfully!`)
      // TODO: Implement delete test API call
    }
  }

  // Handler functions for MCQ actions
  const handleViewMCQ = (mcq) => {
    console.log('Viewing MCQ:', mcq)
    toast.info(`Viewing MCQ: ${mcq.question.substring(0, 50)}${mcq.question.length > 50 ? '...' : ''}`)
    // TODO: Open MCQ preview modal
  }

  const handleEditMCQ = (mcq) => {
    console.log('Editing MCQ:', mcq)
    toast.info(`Editing MCQ: ${mcq.question.substring(0, 50)}${mcq.question.length > 50 ? '...' : ''}`)
    // TODO: Open edit MCQ dialog
  }

  const handleDeleteMCQ = (mcq) => {
    if (window.confirm(`Are you sure you want to delete this MCQ?`)) {
      console.log('Deleting MCQ:', mcq)
      toast.success(`MCQ deleted successfully!`)
      // TODO: Implement delete MCQ API call
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          MCQs & Tests Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            variant="outlined" 
            startIcon={<MCQIcon />}
            onClick={() => setCreateMCQDialog(true)}
          >
            Add MCQ
          </Button>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />}
            onClick={() => setCreateTestDialog(true)}
          >
            Create Test
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <TestIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {Array.isArray(tests) ? tests.length : 0}
                  </Typography>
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
                <Avatar sx={{ bgcolor: 'success.main' }}>
                  <MCQIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {Array.isArray(mcqs) ? mcqs.length : 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Question Bank
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Card sx={{ mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Tests" />
          <Tab label="Question Bank" />
        </Tabs>
      </Card>

      {/* Tests Tab */}
      {tabValue === 0 && (
        <Card>
          <CardContent>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Test Name</TableCell>
                    <TableCell>Questions</TableCell>
                    <TableCell>Duration</TableCell>
                    <TableCell>Passing Score</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Created</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Array.isArray(tests) && tests.map((test) => (
                    <TableRow key={test.id} hover>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {test.title}
                          </Typography>
                          {test.description && (
                            <Typography variant="caption" color="text.secondary">
                              {test.description}
                            </Typography>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {test.totalQuestions}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {test.duration} mins
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {test.passingScore}%
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={test.status || 'draft'}
                          size="small"
                          color={getTestStatusColor(test.status)}
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {formatDate(test.createdAt)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton size="small" onClick={() => handleViewTest(test)}>
                          <ViewIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleEditTest(test)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDeleteTest(test)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {/* MCQs Tab */}
      {tabValue === 1 && (
        <Card>
          <CardContent>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Question</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Difficulty</TableCell>
                    <TableCell>Created</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Array.isArray(mcqs) && mcqs.map((mcq) => (
                    <TableRow key={mcq.id} hover>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {mcq.question}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {mcq.subject || 'General'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={mcq.difficulty}
                          size="small"
                          color={getDifficultyColor(mcq.difficulty)}
                          sx={{ textTransform: 'capitalize' }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {formatDate(mcq.createdAt)}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton size="small" onClick={() => handleViewMCQ(mcq)}>
                          <ViewIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleEditMCQ(mcq)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDeleteMCQ(mcq)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {/* Create Test Dialog */}
      <Dialog open={createTestDialog} onClose={() => setCreateTestDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Test</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Test Title"
                  value={testValues.title}
                  onChange={(e) => handleTestChange('title', e.target.value)}
                  onBlur={() => handleTestBlur('title')}
                  error={testTouched.title && !!testErrors.title}
                  helperText={testTouched.title && testErrors.title}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={2}
                  value={testValues.description}
                  onChange={(e) => handleTestChange('description', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Duration (minutes)"
                  type="number"
                  value={testValues.duration}
                  onChange={(e) => handleTestChange('duration', e.target.value)}
                  onBlur={() => handleTestBlur('duration')}
                  error={testTouched.duration && !!testErrors.duration}
                  helperText={testTouched.duration && testErrors.duration}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Total Questions"
                  type="number"
                  value={testValues.totalQuestions}
                  onChange={(e) => handleTestChange('totalQuestions', e.target.value)}
                  onBlur={() => handleTestBlur('totalQuestions')}
                  error={testTouched.totalQuestions && !!testErrors.totalQuestions}
                  helperText={testTouched.totalQuestions && testErrors.totalQuestions}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Passing Score (%)"
                  type="number"
                  value={testValues.passingScore}
                  onChange={(e) => handleTestChange('passingScore', e.target.value)}
                  onBlur={() => handleTestBlur('passingScore')}
                  error={testTouched.passingScore && !!testErrors.passingScore}
                  helperText={testTouched.passingScore && testErrors.passingScore}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateTestDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleTestSubmit(handleCreateTest)}
            disabled={loading}
          >
            Create Test
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create MCQ Dialog */}
      <Dialog open={createMCQDialog} onClose={() => setCreateMCQDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Add New MCQ</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Question"
                  multiline
                  rows={2}
                  value={mcqValues.question}
                  onChange={(e) => handleMCQChange('question', e.target.value)}
                  onBlur={() => handleMCQBlur('question')}
                  error={mcqTouched.question && !!mcqErrors.question}
                  helperText={mcqTouched.question && mcqErrors.question}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option A"
                  value={mcqValues.optionA}
                  onChange={(e) => handleMCQChange('optionA', e.target.value)}
                  onBlur={() => handleMCQBlur('optionA')}
                  error={mcqTouched.optionA && !!mcqErrors.optionA}
                  helperText={mcqTouched.optionA && mcqErrors.optionA}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option B"
                  value={mcqValues.optionB}
                  onChange={(e) => handleMCQChange('optionB', e.target.value)}
                  onBlur={() => handleMCQBlur('optionB')}
                  error={mcqTouched.optionB && !!mcqErrors.optionB}
                  helperText={mcqTouched.optionB && mcqErrors.optionB}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option C"
                  value={mcqValues.optionC}
                  onChange={(e) => handleMCQChange('optionC', e.target.value)}
                  onBlur={() => handleMCQBlur('optionC')}
                  error={mcqTouched.optionC && !!mcqErrors.optionC}
                  helperText={mcqTouched.optionC && mcqErrors.optionC}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Option D"
                  value={mcqValues.optionD}
                  onChange={(e) => handleMCQChange('optionD', e.target.value)}
                  onBlur={() => handleMCQBlur('optionD')}
                  error={mcqTouched.optionD && !!mcqErrors.optionD}
                  helperText={mcqTouched.optionD && mcqErrors.optionD}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Correct Answer"
                  value={mcqValues.correctAnswer}
                  onChange={(e) => handleMCQChange('correctAnswer', e.target.value)}
                  onBlur={() => handleMCQBlur('correctAnswer')}
                  error={mcqTouched.correctAnswer && !!mcqErrors.correctAnswer}
                  helperText={mcqTouched.correctAnswer && mcqErrors.correctAnswer}
                >
                  <MenuItem value="A">A - {mcqValues.optionA || 'Option A'}</MenuItem>
                  <MenuItem value="B">B - {mcqValues.optionB || 'Option B'}</MenuItem>
                  <MenuItem value="C">C - {mcqValues.optionC || 'Option C'}</MenuItem>
                  <MenuItem value="D">D - {mcqValues.optionD || 'Option D'}</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Difficulty"
                  value={mcqValues.difficulty}
                  onChange={(e) => handleMCQChange('difficulty', e.target.value)}
                  onBlur={() => handleMCQBlur('difficulty')}
                  error={mcqTouched.difficulty && !!mcqErrors.difficulty}
                  helperText={mcqTouched.difficulty && mcqErrors.difficulty}
                >
                  <MenuItem value={DIFFICULTY_LEVELS.EASY}>Easy</MenuItem>
                  <MenuItem value={DIFFICULTY_LEVELS.MEDIUM}>Medium</MenuItem>
                  <MenuItem value={DIFFICULTY_LEVELS.HARD}>Hard</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Course"
                  value={mcqValues.courseId}
                  onChange={(e) => handleMCQChange('courseId', e.target.value)}
                  onBlur={() => handleMCQBlur('courseId')}
                  error={mcqTouched.courseId && !!mcqErrors.courseId}
                  helperText={mcqTouched.courseId && mcqErrors.courseId}
                >
                  {Array.isArray(courses) && courses.map((course) => (
                    <MenuItem key={course.id} value={course.id}>
                      {course.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Subject (Optional)"
                  value={mcqValues.subject}
                  onChange={(e) => handleMCQChange('subject', e.target.value)}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateMCQDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleMCQSubmit(handleCreateMCQ)}
            disabled={loading}
          >
            Add MCQ
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Tests
