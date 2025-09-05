import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Card,
  CardContent,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
  Alert,
  IconButton,
} from '@mui/material'
import {
  Timer as TimerIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  NavigateNext as NextIcon,
  NavigateBefore as PrevIcon,
  Flag as FlagIcon,
} from '@mui/icons-material'
import { submitTest, updateTestAnswer, selectCurrentTestAnswers } from '../store/slices/testSlice'
import { formatTime } from '../utils/helpers'

const MCQTest = ({
  test,
  questions = [],
  onComplete,
  timeLimit = 60, // minutes
  showResults = false,
  results = null,
}) => {
  const dispatch = useDispatch()
  const currentAnswers = useSelector(selectCurrentTestAnswers)
  
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(timeLimit * 60) // seconds
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)
  const [testStarted, setTestStarted] = useState(false)
  const [testCompleted, setTestCompleted] = useState(false)

  // Timer effect
  useEffect(() => {
    if (!testStarted || testCompleted || showResults) return

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmitTest()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [testStarted, testCompleted, showResults])

  const handleStartTest = () => {
    setTestStarted(true)
  }

  const handleAnswerChange = (questionId, answer) => {
    dispatch(updateTestAnswer({ questionId, answer }))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleQuestionJump = (index) => {
    setCurrentQuestion(index)
  }

  const handleSubmitTest = async () => {
    try {
      await dispatch(submitTest({
        test_id: test.id,
        answers: currentAnswers,
      }))
      setTestCompleted(true)
      if (onComplete) {
        onComplete()
      }
    } catch (error) {
      console.error('Failed to submit test:', error)
    }
  }

  const getAnsweredCount = () => {
    return Object.keys(currentAnswers).length
  }

  const isQuestionAnswered = (questionIndex) => {
    const question = questions[questionIndex]
    return question && currentAnswers[question.id] !== undefined
  }

  const formatTimeRemaining = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const getProgressPercentage = () => {
    return (getAnsweredCount() / questions.length) * 100
  }

  const currentQuestionData = questions[currentQuestion]

  // Show results view
  if (showResults && results) {
    return (
      <Box>
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Test Results: {test.title}
            </Typography>
            <Box sx={{ display: 'flex', gap: 4, mb: 3 }}>
              <Box textAlign="center">
                <Typography variant="h4" color="primary.main">
                  {results.score}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Score
                </Typography>
              </Box>
              <Box textAlign="center">
                <Typography variant="h4" color="success.main">
                  {results.correctAnswers}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Correct
                </Typography>
              </Box>
              <Box textAlign="center">
                <Typography variant="h4" color="error.main">
                  {results.wrongAnswers}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Wrong
                </Typography>
              </Box>
              <Box textAlign="center">
                <Typography variant="h4" color="warning.main">
                  {results.unanswered}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Unanswered
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Time taken: {results.timeTaken} | Grade: {results.grade}
            </Typography>
          </CardContent>
        </Card>

        {/* Question Review */}
        <Typography variant="h6" gutterBottom>
          Question Review
        </Typography>
        {questions.map((question, index) => (
          <Card key={question.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Typography variant="subtitle1" fontWeight="medium">
                  Question {index + 1}
                </Typography>
                <Chip
                  icon={
                    results.answers[question.id]?.correct ? 
                    <CheckCircleIcon /> : <CancelIcon />
                  }
                  label={
                    results.answers[question.id]?.correct ? 'Correct' : 'Wrong'
                  }
                  color={
                    results.answers[question.id]?.correct ? 'success' : 'error'
                  }
                  size="small"
                />
              </Box>
              
              <Typography variant="body1" gutterBottom>
                {question.question}
              </Typography>
              
              <Box sx={{ mt: 2 }}>
                {question.options.map((option, optionIndex) => {
                  const isCorrect = option === question.correctAnswer
                  const isSelected = results.answers[question.id]?.answer === option
                  
                  return (
                    <Box
                      key={optionIndex}
                      sx={{
                        p: 1,
                        borderRadius: 1,
                        mb: 1,
                        bgcolor: isCorrect ? 'success.light' :
                                isSelected && !isCorrect ? 'error.light' : 'transparent',
                        border: isCorrect || isSelected ? 1 : 0,
                        borderColor: isCorrect ? 'success.main' :
                                   isSelected ? 'error.main' : 'transparent',
                      }}
                    >
                      <Typography variant="body2">
                        {option}
                        {isCorrect && ' ✓'}
                        {isSelected && !isCorrect && ' ✗'}
                      </Typography>
                    </Box>
                  )
                })}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    )
  }

  // Test not started
  if (!testStarted) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h4" gutterBottom>
            {test.title}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            {test.description}
          </Typography>
          
          <Box sx={{ my: 4 }}>
            <Typography variant="h6" gutterBottom>
              Test Instructions
            </Typography>
            <List sx={{ maxWidth: 600, mx: 'auto' }}>
              <ListItem>
                <ListItemText primary={`Total Questions: ${questions.length}`} />
              </ListItem>
              <ListItem>
                <ListItemText primary={`Time Limit: ${timeLimit} minutes`} />
              </ListItem>
              <ListItem>
                <ListItemText primary="Each question has only one correct answer" />
              </ListItem>
              <ListItem>
                <ListItemText primary="You can navigate between questions freely" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Make sure to submit before time runs out" />
              </ListItem>
            </List>
          </Box>

          <Button
            variant="contained"
            size="large"
            onClick={handleStartTest}
            startIcon={<TimerIcon />}
          >
            Start Test
          </Button>
        </CardContent>
      </Card>
    )
  }

  // Test completed
  if (testCompleted) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 6 }}>
          <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            Test Submitted Successfully!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your answers have been recorded. Results will be available soon.
          </Typography>
        </CardContent>
      </Card>
    )
  }

  return (
    <Box>
      {/* Test Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5">
              {test.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip
                icon={<TimerIcon />}
                label={formatTimeRemaining(timeRemaining)}
                color={timeRemaining < 300 ? 'error' : 'primary'}
                variant="outlined"
              />
              <Button
                variant="contained"
                color="success"
                onClick={() => setShowSubmitDialog(true)}
                startIcon={<FlagIcon />}
              >
                Submit Test
              </Button>
            </Box>
          </Box>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Progress: {getAnsweredCount()} of {questions.length} questions answered
            </Typography>
            <LinearProgress
              variant="determinate"
              value={getProgressPercentage()}
              sx={{ height: 8, borderRadius: 4 }}
            />
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', gap: 3 }}>
        {/* Question Navigation */}
        <Card sx={{ width: 250, height: 'fit-content' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Questions
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1 }}>
              {questions.map((_, index) => (
                <Button
                  key={index}
                  variant={currentQuestion === index ? 'contained' : 'outlined'}
                  size="small"
                  color={
                    currentQuestion === index ? 'primary' :
                    isQuestionAnswered(index) ? 'success' : 'inherit'
                  }
                  onClick={() => handleQuestionJump(index)}
                  sx={{ minWidth: 40, height: 40 }}
                >
                  {index + 1}
                </Button>
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Current Question */}
        <Box sx={{ flexGrow: 1 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                  Question {currentQuestion + 1} of {questions.length}
                </Typography>
                <Chip
                  label={isQuestionAnswered(currentQuestion) ? 'Answered' : 'Not Answered'}
                  color={isQuestionAnswered(currentQuestion) ? 'success' : 'default'}
                  size="small"
                />
              </Box>

              {currentQuestionData && (
                <>
                  <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
                    {currentQuestionData.question}
                  </Typography>

                  <RadioGroup
                    value={currentAnswers[currentQuestionData.id] || ''}
                    onChange={(e) => handleAnswerChange(currentQuestionData.id, e.target.value)}
                  >
                    {currentQuestionData.options.map((option, index) => (
                      <FormControlLabel
                        key={index}
                        value={option}
                        control={<Radio />}
                        label={option}
                        sx={{
                          mb: 1,
                          p: 1,
                          borderRadius: 1,
                          '&:hover': {
                            bgcolor: 'action.hover',
                          },
                        }}
                      />
                    ))}
                  </RadioGroup>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                    <Button
                      variant="outlined"
                      startIcon={<PrevIcon />}
                      onClick={handlePrevQuestion}
                      disabled={currentQuestion === 0}
                    >
                      Previous
                    </Button>
                    
                    <Button
                      variant="contained"
                      endIcon={<NextIcon />}
                      onClick={handleNextQuestion}
                      disabled={currentQuestion === questions.length - 1}
                    >
                      Next
                    </Button>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Submit Confirmation Dialog */}
      <Dialog open={showSubmitDialog} onClose={() => setShowSubmitDialog(false)}>
        <DialogTitle>Submit Test</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Are you sure you want to submit the test?
          </Typography>
          <Typography variant="body2" color="text.secondary">
            You have answered {getAnsweredCount()} out of {questions.length} questions.
            {getAnsweredCount() < questions.length && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                You have {questions.length - getAnsweredCount()} unanswered questions.
              </Alert>
            )}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowSubmitDialog(false)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSubmitTest}>
            Submit Test
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default MCQTest




