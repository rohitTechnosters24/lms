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
  Chip,
  LinearProgress,
  Paper,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Divider,
  IconButton,
  CircularProgress,
  Badge,
} from '@mui/material'
import {
  Quiz as QuizIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  Warning as WarningIcon,
  PlayArrow as PlayArrowIcon,
  Stop as StopIcon,
  Visibility as VisibilityIcon,
  Grade as GradeIcon,
  TrendingUp as TrendingUpIcon,
  Assessment as AssessmentIcon,
  Timer as TimerIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { formatDate, formatTime } from '../../utils/helpers'
import { toast } from 'react-toastify'

const StudentTests = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)

  const [tabValue, setTabValue] = useState(0)
  const [openTestDialog, setOpenTestDialog] = useState(false)
  const [openResultDialog, setOpenResultDialog] = useState(false)
  const [selectedTest, setSelectedTest] = useState(null)
  const [testInProgress, setTestInProgress] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(0)

  // Mock tests data
  const [studentTests] = useState([
    {
      id: 1,
      title: 'JavaScript ES6+ Quiz',
      description: 'Test your knowledge of modern JavaScript features and syntax',
      courseId: 1,
      courseName: 'Full Stack Web Development',
      batchId: 1,
      batchName: 'FSWD-2024-01',
      trainer: 'John Smith',
      scheduledDate: '2024-01-17T14:00:00Z',
      duration: 60, // minutes
      totalQuestions: 25,
      totalMarks: 100,
      passingMarks: 70,
      status: 'available', // available, in_progress, completed, expired
      attempts: 1,
      maxAttempts: 2,
      timeLimit: true,
      shuffleQuestions: true,
      showResultsImmediately: false,
      instructions: [
        'Read each question carefully before answering',
        'You cannot go back to previous questions',
        'Make sure your internet connection is stable',
        'Complete the test in one sitting'
      ],
      result: null
    },
    {
      id: 2,
      title: 'React Fundamentals Test',
      description: 'Comprehensive test on React components, props, state, and hooks',
      courseId: 1,
      courseName: 'Full Stack Web Development',
      batchId: 1,
      batchName: 'FSWD-2024-01',
      trainer: 'John Smith',
      scheduledDate: '2024-01-10T10:00:00Z',
      duration: 90,
      totalQuestions: 30,
      totalMarks: 150,
      passingMarks: 105,
      status: 'completed',
      attempts: 1,
      maxAttempts: 1,
      timeLimit: true,
      shuffleQuestions: true,
      showResultsImmediately: true,
      result: {
        score: 128,
        percentage: 85.33,
        grade: 'A',
        passed: true,
        completedDate: '2024-01-10T11:25:00Z',
        timeTaken: 85, // minutes
        correctAnswers: 25,
        incorrectAnswers: 5,
        feedback: 'Excellent understanding of React concepts. Focus on advanced patterns for improvement.',
        detailedResults: [
          { questionId: 1, correct: true, timeSpent: 45 },
          { questionId: 2, correct: false, timeSpent: 60 },
          // ... more results
        ]
      }
    },
    {
      id: 3,
      title: 'Node.js Basics Assessment',
      description: 'Test covering Node.js fundamentals, NPM, and basic server concepts',
      courseId: 2,
      courseName: 'Backend Development with Node.js',
      batchId: 2,
      batchName: 'BEND-2024-01',
      trainer: 'Sarah Johnson',
      scheduledDate: '2024-01-25T16:00:00Z',
      duration: 75,
      totalQuestions: 20,
      totalMarks: 80,
      passingMarks: 56,
      status: 'upcoming',
      attempts: 0,
      maxAttempts: 1,
      timeLimit: true,
      shuffleQuestions: false,
      showResultsImmediately: false,
      result: null
    }
  ])

  // Mock questions for test taking
  const [testQuestions] = useState([
    {
      id: 1,
      question: 'Which of the following is NOT a JavaScript primitive type?',
      options: ['string', 'boolean', 'array', 'number'],
      correctAnswer: 2, // array
      explanation: 'Array is an object type, not a primitive type in JavaScript.'
    },
    {
      id: 2,
      question: 'What does the spread operator (...) do in JavaScript?',
      options: [
        'Creates a deep copy of an object',
        'Expands an iterable into individual elements',
        'Concatenates two strings',
        'Declares a variable'
      ],
      correctAnswer: 1,
      explanation: 'The spread operator expands an iterable (like an array) into individual elements.'
    },
    // Add more questions as needed
  ])

  useEffect(() => {
    // Timer for test in progress
    let interval
    if (testInProgress && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitTest()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [testInProgress, timeRemaining])

  const handleStartTest = (test) => {
    setSelectedTest(test)
    setTestInProgress(true)
    setCurrentQuestion(0)
    setAnswers({})
    setTimeRemaining(test.duration * 60) // Convert to seconds
    setOpenTestDialog(true)
    toast.success('Test started! Good luck!')
  }

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < testQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const handleSubmitTest = () => {
    // Calculate score
    let correctAnswers = 0
    testQuestions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correctAnswers++
      }
    })
    
    const score = Math.round((correctAnswers / testQuestions.length) * selectedTest.totalMarks)
    const percentage = (score / selectedTest.totalMarks) * 100
    const passed = score >= selectedTest.passingMarks

    toast.success(`Test submitted! You scored ${score}/${selectedTest.totalMarks} (${percentage.toFixed(1)}%)`)
    
    setTestInProgress(false)
    setOpenTestDialog(false)
    
    // Update test result (in real app, this would be saved to backend)
    const result = {
      score,
      percentage,
      grade: percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B' : percentage >= 60 ? 'C' : 'F',
      passed,
      completedDate: new Date().toISOString(),
      timeTaken: selectedTest.duration - Math.floor(timeRemaining / 60),
      correctAnswers,
      incorrectAnswers: testQuestions.length - correctAnswers
    }
    
    // Show result
    setTimeout(() => {
      setSelectedTest({ ...selectedTest, result, status: 'completed' })
      setOpenResultDialog(true)
    }, 1000)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'success'
      case 'in_progress':
        return 'warning'
      case 'completed':
        return 'info'
      case 'upcoming':
        return 'primary'
      case 'expired':
        return 'error'
      default:
        return 'default'
    }
  }

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return 'success'
      case 'B':
        return 'info'
      case 'C':
        return 'warning'
      case 'F':
        return 'error'
      default:
        return 'default'
    }
  }

  const filteredTests = studentTests.filter(test => {
    if (tabValue === 0) return true
    if (tabValue === 1) return ['available', 'upcoming'].includes(test.status)
    if (tabValue === 2) return test.status === 'completed'
    return true
  })

  const getTestStats = () => {
    return {
      total: studentTests.length,
      available: studentTests.filter(test => test.status === 'available').length,
      completed: studentTests.filter(test => test.status === 'completed').length,
      averageScore: studentTests
        .filter(test => test.result)
        .reduce((sum, test) => sum + test.result.percentage, 0) / 
        studentTests.filter(test => test.result).length || 0
    }
  }

  const stats = getTestStats()

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          My Tests
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <QuizIcon color="primary" />
                <Box>
                  <Typography variant="h4">{stats.total}</Typography>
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
                <AccessTimeIcon color="warning" />
                <Box>
                  <Typography variant="h4">{stats.available}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Available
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
                  <Typography variant="h4">{stats.completed}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed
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
                <TrendingUpIcon color="info" />
                <Box>
                  <Typography variant="h4">{stats.averageScore.toFixed(1)}%</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Score
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="All Tests" />
          <Tab label="Available" />
          <Tab label="Completed" />
        </Tabs>
      </Box>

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
                  No tests match your current filter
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
                    <Chip
                      label={test.status?.toUpperCase()}
                      size="small"
                      color={getStatusColor(test.status)}
                    />
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {test.description}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <ScheduleIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(test.scheduledDate)} • {test.duration} min
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <QuizIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {test.totalQuestions} questions • {test.totalMarks} marks
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      {test.batchName} • {test.trainer}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      Attempts: {test.attempts}/{test.maxAttempts} • Passing: {test.passingMarks}
                    </Typography>
                  </Box>

                  {/* Test Result */}
                  {test.result && (
                    <Box sx={{ mt: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" fontWeight="bold">
                          Latest Result
                        </Typography>
                        <Chip
                          label={test.result.grade}
                          size="small"
                          color={getGradeColor(test.result.grade)}
                        />
                      </Box>
                      
                      <Typography variant="body2" color="text.secondary">
                        Score: {test.result.score}/{test.totalMarks} ({test.result.percentage.toFixed(1)}%)
                      </Typography>
                      
                      <Typography variant="body2" color="text.secondary">
                        {test.result.passed ? '✅ Passed' : '❌ Failed'} • {formatDate(test.result.completedDate)}
                      </Typography>
                    </Box>
                  )}

                  {/* Action Buttons */}
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {test.status === 'available' && test.attempts < test.maxAttempts && (
                      <Button
                        variant="contained"
                        startIcon={<PlayArrowIcon />}
                        onClick={() => handleStartTest(test)}
                        fullWidth
                      >
                        Start Test
                      </Button>
                    )}
                    
                    {test.status === 'upcoming' && (
                      <Button
                        variant="outlined"
                        startIcon={<ScheduleIcon />}
                        disabled
                        fullWidth
                      >
                        Scheduled for {formatDate(test.scheduledDate)}
                      </Button>
                    )}
                    
                    {test.result && (
                      <Button
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={() => {
                          setSelectedTest(test)
                          setOpenResultDialog(true)
                        }}
                        fullWidth
                      >
                        View Results
                      </Button>
                    )}
                    
                    {test.attempts >= test.maxAttempts && !test.result && (
                      <Button
                        variant="outlined"
                        disabled
                        fullWidth
                      >
                        No Attempts Left
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Test Taking Dialog */}
      <Dialog open={openTestDialog} onClose={false} maxWidth="lg" fullWidth>
        {selectedTest && testInProgress && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">{selectedTest.title}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Chip
                    icon={<TimerIcon />}
                    label={formatTime(timeRemaining)}
                    color={timeRemaining < 300 ? 'error' : 'primary'}
                    variant={timeRemaining < 300 ? 'filled' : 'outlined'}
                  />
                  <Typography variant="body2">
                    Question {currentQuestion + 1} of {testQuestions.length}
                  </Typography>
                </Box>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={((currentQuestion + 1) / testQuestions.length) * 100} 
                sx={{ mt: 1 }}
              />
            </DialogTitle>
            
            <DialogContent>
              {testQuestions[currentQuestion] && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    {testQuestions[currentQuestion].question}
                  </Typography>
                  
                  <FormControl component="fieldset" sx={{ mt: 2 }}>
                    <RadioGroup
                      value={answers[testQuestions[currentQuestion].id] || ''}
                      onChange={(e) => handleAnswerSelect(testQuestions[currentQuestion].id, parseInt(e.target.value))}
                    >
                      {testQuestions[currentQuestion].options.map((option, index) => (
                        <FormControlLabel
                          key={index}
                          value={index}
                          control={<Radio />}
                          label={option}
                        />
                      ))}
                    </RadioGroup>
                  </FormControl>
                </Box>
              )}
            </DialogContent>
            
            <DialogActions>
              <Button 
                onClick={handlePreviousQuestion}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              
              {currentQuestion < testQuestions.length - 1 ? (
                <Button 
                  variant="contained"
                  onClick={handleNextQuestion}
                >
                  Next
                </Button>
              ) : (
                <Button 
                  variant="contained"
                  color="success"
                  onClick={handleSubmitTest}
                  startIcon={<CheckCircleIcon />}
                >
                  Submit Test
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Test Results Dialog */}
      <Dialog open={openResultDialog} onClose={() => setOpenResultDialog(false)} maxWidth="md" fullWidth>
        {selectedTest?.result && (
          <>
            <DialogTitle>
              Test Results: {selectedTest.title}
            </DialogTitle>
            
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h3" color="primary">
                      {selectedTest.result.score}
                    </Typography>
                    <Typography variant="body1">
                      out of {selectedTest.totalMarks}
                    </Typography>
                    <Chip
                      label={selectedTest.result.grade}
                      color={getGradeColor(selectedTest.result.grade)}
                      sx={{ mt: 1 }}
                    />
                  </Paper>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h3" color={selectedTest.result.passed ? 'success.main' : 'error.main'}>
                      {selectedTest.result.percentage.toFixed(1)}%
                    </Typography>
                    <Typography variant="body1">
                      {selectedTest.result.passed ? 'PASSED' : 'FAILED'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Passing: {((selectedTest.passingMarks / selectedTest.totalMarks) * 100).toFixed(1)}%
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12}>
                  <List>
                    <ListItem>
                      <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                      <ListItemText primary={`Correct Answers: ${selectedTest.result.correctAnswers}`} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><WarningIcon color="error" /></ListItemIcon>
                      <ListItemText primary={`Incorrect Answers: ${selectedTest.result.incorrectAnswers}`} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><AccessTimeIcon /></ListItemIcon>
                      <ListItemText primary={`Time Taken: ${selectedTest.result.timeTaken} minutes`} />
                    </ListItem>
                  </List>
                </Grid>
                
                {selectedTest.result.feedback && (
                  <Grid item xs={12}>
                    <Alert severity="info">
                      <Typography variant="subtitle2" gutterBottom>Feedback:</Typography>
                      <Typography variant="body2">{selectedTest.result.feedback}</Typography>
                    </Alert>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setOpenResultDialog(false)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}

export default StudentTests

