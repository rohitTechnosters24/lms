import React, { useState } from 'react'
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Rating,
  Divider,
  Link,
  Avatar,
  IconButton,
  Collapse,
} from '@mui/material'
import {
  Assignment as AssignmentIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Link as LinkIcon,
  Feedback as FeedbackIcon,
  Star as StarIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Send as SendIcon,
  Edit as EditIcon,
} from '@mui/icons-material'
import { formatDate } from '../utils/helpers'
import { TASK_STATUS } from '../utils/constants'
import { useAuth } from '../hooks/useAuth'

const TaskCard = ({
  task,
  onSubmit,
  onReview,
  showSubmissionForm = false,
  showReviewForm = false,
}) => {
  const { user } = useAuth()
  const [expanded, setExpanded] = useState(false)
  const [submissionDialog, setSubmissionDialog] = useState(false)
  const [reviewDialog, setReviewDialog] = useState(false)
  const [submissionLink, setSubmissionLink] = useState('')
  const [submissionNotes, setSubmissionNotes] = useState('')
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState('')

  const getStatusColor = (status) => {
    switch (status) {
      case TASK_STATUS.PENDING:
        return 'warning'
      case TASK_STATUS.SUBMITTED:
        return 'info'
      case TASK_STATUS.REVIEWED:
        return 'secondary'
      case TASK_STATUS.COMPLETED:
        return 'success'
      default:
        return 'default'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case TASK_STATUS.PENDING:
        return <AssignmentIcon />
      case TASK_STATUS.SUBMITTED:
        return <SendIcon />
      case TASK_STATUS.REVIEWED:
        return <FeedbackIcon />
      case TASK_STATUS.COMPLETED:
        return <StarIcon />
      default:
        return <AssignmentIcon />
    }
  }

  const handleSubmit = async () => {
    if (!submissionLink.trim()) return

    try {
      await onSubmit(task.id, {
        submissionLink,
        notes: submissionNotes,
      })
      setSubmissionDialog(false)
      setSubmissionLink('')
      setSubmissionNotes('')
    } catch (error) {
      console.error('Failed to submit task:', error)
    }
  }

  const handleReview = async () => {
    if (rating === 0) return

    try {
      await onReview(task.id, {
        rating,
        feedback,
      })
      setReviewDialog(false)
      setRating(0)
      setFeedback('')
    } catch (error) {
      console.error('Failed to review task:', error)
    }
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status === TASK_STATUS.PENDING
  const canSubmit = user?.role === 'student' && (task.status === TASK_STATUS.PENDING || showSubmissionForm)
  const canReview = user?.role === 'trainer' && task.status === TASK_STATUS.SUBMITTED && showReviewForm

  return (
    <>
      <Card 
        sx={{ 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          border: isOverdue ? 2 : 0,
          borderColor: isOverdue ? 'error.main' : 'transparent',
        }}
      >
        <CardContent sx={{ flexGrow: 1 }}>
          {/* Task Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" component="h3" gutterBottom>
                {task.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Chip
                  icon={getStatusIcon(task.status)}
                  label={task.status}
                  size="small"
                  color={getStatusColor(task.status)}
                  sx={{ textTransform: 'capitalize' }}
                />
                {isOverdue && (
                  <Chip
                    label="Overdue"
                    size="small"
                    color="error"
                  />
                )}
              </Box>
            </Box>
            <Avatar sx={{ bgcolor: 'primary.light' }}>
              <AssignmentIcon />
            </Avatar>
          </Box>

          {/* Task Details */}
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {task.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CalendarIcon fontSize="small" color="action" />
              <Typography variant="caption" color="text.secondary">
                Due: {formatDate(task.dueDate)}
              </Typography>
            </Box>
            
            {task.assignedBy && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <PersonIcon fontSize="small" color="action" />
                <Typography variant="caption" color="text.secondary">
                  {task.assignedBy.name}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Submission Details */}
          {task.submission && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                Submission
              </Typography>
              
              {task.submission.link && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <LinkIcon fontSize="small" color="primary" />
                  <Link 
                    href={task.submission.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    variant="body2"
                  >
                    View Submission
                  </Link>
                </Box>
              )}
              
              <Typography variant="caption" color="text.secondary">
                Submitted: {formatDate(task.submission.submittedAt)}
              </Typography>
              
              {task.submission.notes && (
                <>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {task.submission.notes}
                  </Typography>
                </>
              )}
            </Box>
          )}

          {/* Review Details */}
          {task.review && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2">
                  Review
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Rating value={task.review.rating} readOnly size="small" />
                  <Typography variant="body2" fontWeight="medium">
                    {task.review.rating}/10
                  </Typography>
                </Box>
              </Box>
              
              {task.review.feedback && (
                <Typography variant="body2">
                  {task.review.feedback}
                </Typography>
              )}
              
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                Reviewed by: {task.review.reviewedBy?.name} • {formatDate(task.review.reviewedAt)}
              </Typography>
            </Box>
          )}

          {/* Expandable Requirements */}
          {task.requirements && (
            <Box sx={{ mt: 2 }}>
              <Button
                onClick={() => setExpanded(!expanded)}
                endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                size="small"
                sx={{ p: 0, textTransform: 'none' }}
              >
                Requirements & Instructions
              </Button>
              <Collapse in={expanded}>
                <Box sx={{ mt: 1, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {task.requirements}
                  </Typography>
                </Box>
              </Collapse>
            </Box>
          )}
        </CardContent>

        {/* Action Buttons */}
        <CardActions sx={{ justifyContent: 'flex-end', gap: 1 }}>
          {canSubmit && (
            <Button
              variant="contained"
              size="small"
              startIcon={<SendIcon />}
              onClick={() => setSubmissionDialog(true)}
            >
              {task.submission ? 'Resubmit' : 'Submit'}
            </Button>
          )}
          
          {canReview && (
            <Button
              variant="contained"
              color="secondary"
              size="small"
              startIcon={<FeedbackIcon />}
              onClick={() => setReviewDialog(true)}
            >
              Review
            </Button>
          )}
          
          {task.submission?.link && (
            <IconButton
              size="small"
              component="a"
              href={task.submission.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkIcon />
            </IconButton>
          )}
        </CardActions>
      </Card>

      {/* Submission Dialog */}
      <Dialog open={submissionDialog} onClose={() => setSubmissionDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Submit Task</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Submission Link"
            placeholder="https://github.com/username/project or Google Drive link"
            value={submissionLink}
            onChange={(e) => setSubmissionLink(e.target.value)}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Notes (Optional)"
            placeholder="Any additional notes about your submission..."
            multiline
            rows={3}
            value={submissionNotes}
            onChange={(e) => setSubmissionNotes(e.target.value)}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSubmissionDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSubmit}
            disabled={!submissionLink.trim()}
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      {/* Review Dialog */}
      <Dialog open={reviewDialog} onClose={() => setReviewDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Review Task</DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Task: {task.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Student: {task.student?.name}
            </Typography>
          </Box>
          
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Rating (out of 10)
            </Typography>
            <Rating
              value={rating}
              onChange={(_, newValue) => setRating(newValue)}
              max={10}
              size="large"
            />
          </Box>
          
          <TextField
            fullWidth
            label="Feedback"
            placeholder="Provide detailed feedback about the submission..."
            multiline
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleReview}
            disabled={rating === 0}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default TaskCard




