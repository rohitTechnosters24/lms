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
  Paper,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  Badge,
  Tooltip,
  CircularProgress,
} from '@mui/material'
import {
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Upload as UploadIcon,
  Download as DownloadIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  AttachFile as AttachFileIcon,
  Send as SendIcon,
  Grade as GradeIcon,
  Feedback as FeedbackIcon,
  FilterList as FilterIcon,
  Star as StarIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { 
  fetchTasks, 
  submitTask,
  selectTasks, 
  selectTasksLoading, 
  selectTasksError 
} from '../../store/slices/taskSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate } from '../../utils/helpers'
import { toast } from 'react-toastify'

const StudentTasks = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const tasks = useSelector(selectTasks)
  const loading = useSelector(selectTasksLoading)
  const error = useSelector(selectTasksError)

  const [selectedBatch, setSelectedBatch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [tabValue, setTabValue] = useState(0)
  const [openSubmissionDialog, setOpenSubmissionDialog] = useState(false)
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)
  const [anchorEl, setAnchorEl] = useState(null)
  const [submissionFiles, setSubmissionFiles] = useState([])

  // Mock student tasks data
  const [studentTasks] = useState([
    {
      id: 1,
      title: 'Create Portfolio Website',
      description: 'Build a personal portfolio website showcasing your projects and skills using React.js. Include at least 5 sections: About, Skills, Projects, Experience, and Contact.',
      courseId: 1,
      courseName: 'Full Stack Web Development',
      batchId: 1,
      batchName: 'FSWD-2024-01',
      trainer: 'John Smith',
      assignedDate: '2024-01-10T00:00:00Z',
      dueDate: '2024-01-20T23:59:59Z',
      status: 'pending',
      priority: 'high',
      points: 100,
      estimatedHours: 8,
      difficulty: 'intermediate',
      tags: ['React', 'Portfolio', 'CSS', 'Responsive'],
      requirements: [
        'Responsive design that works on mobile and desktop',
        'Clean and professional UI/UX',
        'Working contact form',
        'Deployment on GitHub Pages or Netlify',
        'Source code on GitHub repository'
      ],
      resources: [
        {
          title: 'React Portfolio Examples',
          url: 'https://example.com/portfolio-examples',
          type: 'link'
        },
        {
          title: 'Design Inspiration',
          url: 'https://example.com/design-inspiration',
          type: 'link'
        }
      ],
      submission: null
    },
    {
      id: 2,
      title: 'React Component Assignment',
      description: 'Create reusable React components for a todo application. Implement CRUD operations with local storage.',
      courseId: 1,
      courseName: 'Full Stack Web Development',
      batchId: 1,
      batchName: 'FSWD-2024-01',
      trainer: 'John Smith',
      assignedDate: '2024-01-05T00:00:00Z',
      dueDate: '2024-01-15T23:59:59Z',
      status: 'submitted',
      priority: 'medium',
      points: 75,
      estimatedHours: 4,
      difficulty: 'beginner',
      tags: ['React', 'Components', 'State Management'],
      requirements: [
        'Add, edit, delete todo items',
        'Mark todos as complete/incomplete',
        'Filter todos by status',
        'Data persistence with localStorage',
        'Component-based architecture'
      ],
      resources: [
        {
          title: 'React Documentation',
          url: 'https://react.dev',
          type: 'link'
        }
      ],
      submission: {
        id: 1,
        submittedDate: '2024-01-14T10:30:00Z',
        submissionText: 'I have completed the todo application with all required features. The app includes add, edit, delete, and filter functionality with localStorage persistence.',
        attachments: [
          {
            name: 'todo-app.zip',
            size: '2.5 MB',
            type: 'application/zip'
          }
        ],
        githubRepo: 'https://github.com/student/react-todo-app',
        liveDemo: 'https://student.github.io/react-todo-app',
        grade: 85,
        feedback: 'Excellent work! The component structure is clean and the functionality works perfectly. Consider adding more advanced features like categories or due dates.',
        reviewedBy: 'John Smith',
        reviewedDate: '2024-01-15T14:20:00Z'
      }
    },
    {
      id: 3,
      title: 'API Integration Exercise',
      description: 'Integrate a public API into your React application and display the data in a meaningful way.',
      courseId: 1,
      courseName: 'Full Stack Web Development',
      batchId: 1,
      batchName: 'FSWD-2024-01',
      trainer: 'John Smith',
      assignedDate: '2024-01-15T00:00:00Z',
      dueDate: '2024-01-25T23:59:59Z',
      status: 'in_progress',
      priority: 'medium',
      points: 80,
      estimatedHours: 6,
      difficulty: 'intermediate',
      tags: ['API', 'Fetch', 'React', 'JSON'],
      requirements: [
        'Use a public API (weather, news, movies, etc.)',
        'Implement error handling',
        'Loading states',
        'Search functionality',
        'Responsive design'
      ],
      resources: [
        {
          title: 'Public APIs List',
          url: 'https://github.com/public-apis/public-apis',
          type: 'link'
        }
      ],
      submission: null
    },
    {
      id: 4,
      title: 'Database Schema Design',
      description: 'Design a database schema for an e-commerce application with proper relationships and constraints.',
      courseId: 2,
      courseName: 'Backend Development with Node.js',
      batchId: 2,
      batchName: 'BEND-2024-01',
      trainer: 'Sarah Johnson',
      assignedDate: '2024-01-08T00:00:00Z',
      dueDate: '2024-01-12T23:59:59Z',
      status: 'overdue',
      priority: 'high',
      points: 90,
      estimatedHours: 5,
      difficulty: 'advanced',
      tags: ['Database', 'Schema', 'SQL', 'Relationships'],
      requirements: [
        'User management system',
        'Product catalog',
        'Order management',
        'Payment tracking',
        'Proper indexing'
      ],
      resources: [
        {
          title: 'Database Design Guide',
          url: 'https://example.com/db-design',
          type: 'pdf'
        }
      ],
      submission: null
    }
  ])

  // Mock batch data for filtering
  const [batches] = useState([
    { id: 1, name: 'FSWD-2024-01', courseName: 'Full Stack Web Development' },
    { id: 2, name: 'BEND-2024-01', courseName: 'Backend Development with Node.js' }
  ])

  // Submission form
  const {
    values: submissionValues,
    errors: submissionErrors,
    touched: submissionTouched,
    handleChange: handleSubmissionChange,
    handleBlur: handleSubmissionBlur,
    handleSubmit: handleSubmissionSubmit,
    reset: resetSubmission,
  } = useForm(
    {
      submissionText: '',
      githubRepo: '',
      liveDemo: '',
      notes: '',
    },
    {
      submissionText: [validationRules.required('Submission description is required')],
    }
  )

  useEffect(() => {
    dispatch(fetchTasks())
  }, [dispatch])

  const handleSubmitTask = async (formData) => {
    try {
      const submissionData = {
        ...formData,
        attachments: submissionFiles,
        taskId: selectedTask.id
      }
      
      await dispatch(submitTask({ taskId: selectedTask.id, submissionData })).unwrap()
      toast.success('Task submitted successfully!')
      setOpenSubmissionDialog(false)
      resetSubmission()
      setSubmissionFiles([])
      setSelectedTask(null)
    } catch (error) {
      toast.error('Failed to submit task')
      console.error('Submit task error:', error)
    }
  }

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files)
    setSubmissionFiles(prev => [...prev, ...files])
  }

  const handleRemoveFile = (index) => {
    setSubmissionFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleOpenSubmissionDialog = (task) => {
    setSelectedTask(task)
    setOpenSubmissionDialog(true)
  }

  const handleOpenDetailsDialog = (task) => {
    setSelectedTask(task)
    setOpenDetailsDialog(true)
  }

  const handleMenuClick = (event, task) => {
    setAnchorEl(event.currentTarget)
    setSelectedTask(task)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedTask(null)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'submitted':
        return 'info'
      case 'in_progress':
        return 'warning'
      case 'pending':
        return 'default'
      case 'overdue':
        return 'error'
      default:
        return 'default'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon />
      case 'submitted':
        return <UploadIcon />
      case 'in_progress':
        return <AccessTimeIcon />
      case 'pending':
        return <AssignmentIcon />
      case 'overdue':
        return <ErrorIcon />
      default:
        return <AssignmentIcon />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'error'
      case 'medium':
        return 'warning'
      case 'low':
        return 'success'
      default:
        return 'default'
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'advanced':
        return 'error'
      case 'intermediate':
        return 'warning'
      case 'beginner':
        return 'success'
      default:
        return 'default'
    }
  }

  const getTaskStats = () => {
    return {
      total: studentTasks.length,
      pending: studentTasks.filter(task => task.status === 'pending').length,
      inProgress: studentTasks.filter(task => task.status === 'in_progress').length,
      submitted: studentTasks.filter(task => task.status === 'submitted').length,
      overdue: studentTasks.filter(task => task.status === 'overdue').length,
    }
  }

  const filteredTasks = studentTasks.filter(task => {
    const matchesBatch = !selectedBatch || task.batchId === parseInt(selectedBatch)
    const matchesStatus = selectedStatus === 'all' || task.status === selectedStatus
    const matchesPriority = selectedPriority === 'all' || task.priority === selectedPriority
    const matchesTab = tabValue === 0 || 
                      (tabValue === 1 && ['pending', 'in_progress'].includes(task.status)) ||
                      (tabValue === 2 && task.status === 'submitted') ||
                      (tabValue === 3 && task.status === 'overdue')
    return matchesBatch && matchesStatus && matchesPriority && matchesTab
  })

  const stats = getTaskStats()

  if (loading && studentTasks.length === 0) {
    return (
      <Box sx={{ width: '100%', mt: 2 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2, textAlign: 'center' }}>Loading tasks...</Typography>
      </Box>
    )
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          My Tasks
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <AssignmentIcon color="primary" />
                <Box>
                  <Typography variant="h4">{stats.total}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Tasks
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
                  <Typography variant="h4">{stats.pending + stats.inProgress}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Tasks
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
                  <Typography variant="h4">{stats.submitted}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Submitted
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
                <ErrorIcon color="error" />
                <Box>
                  <Typography variant="h4">{stats.overdue}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Overdue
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
              {batches.map((batch) => (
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
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="in_progress">In Progress</MenuItem>
              <MenuItem value="submitted">Submitted</MenuItem>
              <MenuItem value="overdue">Overdue</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Priority</InputLabel>
            <Select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              label="Priority"
            >
              <MenuItem value="all">All Priority</MenuItem>
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="low">Low</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="All Tasks" />
          <Tab label="Active" />
          <Tab label="Submitted" />
          <Tab label="Overdue" />
        </Tabs>
      </Box>

      {/* Tasks Grid */}
      <Grid container spacing={2}>
        {filteredTasks.length === 0 ? (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <AssignmentIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No tasks found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  No tasks match your current filters
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ) : (
          filteredTasks.map((task) => (
            <Grid item xs={12} md={6} lg={4} key={task.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {task.title}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, task)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {task.description}
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                    <Chip
                      icon={getStatusIcon(task.status)}
                      label={task.status?.replace('_', ' ').toUpperCase()}
                      size="small"
                      color={getStatusColor(task.status)}
                    />
                    <Chip
                      label={task.priority?.toUpperCase()}
                      size="small"
                      color={getPriorityColor(task.priority)}
                    />
                    <Chip
                      label={task.difficulty?.toUpperCase()}
                      size="small"
                      color={getDifficultyColor(task.difficulty)}
                      variant="outlined"
                    />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <ScheduleIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      Due: {formatDate(task.dueDate)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <GradeIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {task.points} points • {task.estimatedHours}h estimated
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      {task.batchName} • {task.trainer}
                    </Typography>
                  </Box>

                  {/* Tags */}
                  <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
                    {task.tags.slice(0, 3).map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.7rem', height: 20 }}
                      />
                    ))}
                    {task.tags.length > 3 && (
                      <Chip
                        label={`+${task.tags.length - 3}`}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.7rem', height: 20 }}
                      />
                    )}
                  </Box>

                  {/* Submission Info */}
                  {task.submission && (
                    <Box sx={{ mt: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <CheckCircleIcon fontSize="small" color="success" />
                        <Typography variant="body2" fontWeight="bold">
                          Submitted on {formatDate(task.submission.submittedDate)}
                        </Typography>
                      </Box>
                      
                      {task.submission.grade && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <StarIcon fontSize="small" color="warning" />
                          <Typography variant="body2" color="primary" fontWeight="bold">
                            Grade: {task.submission.grade}/100
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  )}

                  {/* Action Buttons */}
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={() => handleOpenDetailsDialog(task)}
                    >
                      View Details
                    </Button>
                    
                    {(task.status === 'pending' || task.status === 'in_progress') && (
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<UploadIcon />}
                        onClick={() => handleOpenSubmissionDialog(task)}
                      >
                        Submit
                      </Button>
                    )}
                    
                    {task.submission && (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<FeedbackIcon />}
                        onClick={() => {
                          console.log('Viewing feedback:', task.submission)
                          toast.info('Feedback view coming soon!')
                        }}
                      >
                        Feedback
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Task Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => {
          handleOpenDetailsDialog(selectedTask)
          handleMenuClose()
        }}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        
        {selectedTask?.resources && selectedTask.resources.length > 0 && (
          <MenuItem onClick={() => {
            console.log('Downloading resources:', selectedTask.resources)
            toast.info('Download resources feature coming soon!')
            handleMenuClose()
          }}>
            <ListItemIcon>
              <DownloadIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Download Resources</ListItemText>
          </MenuItem>
        )}
        
        {(selectedTask?.status === 'pending' || selectedTask?.status === 'in_progress') && (
          <MenuItem onClick={() => {
            handleOpenSubmissionDialog(selectedTask)
            handleMenuClose()
          }}>
            <ListItemIcon>
              <UploadIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Submit Task</ListItemText>
          </MenuItem>
        )}
      </Menu>

      {/* Task Details Dialog */}
      <Dialog open={openDetailsDialog} onClose={() => setOpenDetailsDialog(false)} maxWidth="md" fullWidth>
        {selectedTask && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <AssignmentIcon />
                <Box>
                  <Typography variant="h6">{selectedTask.title}</Typography>
                  <Typography variant="subtitle2" color="text.secondary">
                    {selectedTask.batchName} • {selectedTask.courseName}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="body1" paragraph>
                    {selectedTask.description}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Due Date:</strong>
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {formatDate(selectedTask.dueDate)}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Points & Duration:</strong>
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {selectedTask.points} points • {selectedTask.estimatedHours}h estimated
                  </Typography>
                </Grid>
                
                {selectedTask.requirements && (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <strong>Requirements:</strong>
                    </Typography>
                    <List dense>
                      {selectedTask.requirements.map((req, index) => (
                        <ListItem key={index} sx={{ py: 0 }}>
                          <ListItemText primary={`• ${req}`} />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                )}
                
                {selectedTask.resources && selectedTask.resources.length > 0 && (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      <strong>Resources:</strong>
                    </Typography>
                    <List dense>
                      {selectedTask.resources.map((resource, index) => (
                        <ListItem key={index} sx={{ py: 0 }}>
                          <ListItemIcon>
                            <AttachFileIcon fontSize="small" />
                          </ListItemIcon>
                          <ListItemText 
                            primary={resource.title}
                            secondary={resource.type}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setOpenDetailsDialog(false)}>Close</Button>
              {(selectedTask.status === 'pending' || selectedTask.status === 'in_progress') && (
                <Button 
                  variant="contained" 
                  startIcon={<UploadIcon />}
                  onClick={() => {
                    setOpenDetailsDialog(false)
                    handleOpenSubmissionDialog(selectedTask)
                  }}
                >
                  Submit Task
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Submission Dialog */}
      <Dialog open={openSubmissionDialog} onClose={() => setOpenSubmissionDialog(false)} maxWidth="md" fullWidth>
        {selectedTask && (
          <>
            <DialogTitle>Submit Task: {selectedTask.title}</DialogTitle>
            <DialogContent>
              <Box sx={{ mt: 2 }}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Submission Description"
                      multiline
                      rows={4}
                      value={submissionValues.submissionText}
                      onChange={(e) => handleSubmissionChange('submissionText', e.target.value)}
                      onBlur={() => handleSubmissionBlur('submissionText')}
                      error={submissionTouched.submissionText && !!submissionErrors.submissionText}
                      helperText={submissionTouched.submissionText && submissionErrors.submissionText}
                      placeholder="Describe your submission, approach, and any challenges faced..."
                    />
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="GitHub Repository (Optional)"
                      value={submissionValues.githubRepo}
                      onChange={(e) => handleSubmissionChange('githubRepo', e.target.value)}
                      placeholder="https://github.com/username/repository"
                    />
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Live Demo (Optional)"
                      value={submissionValues.liveDemo}
                      onChange={(e) => handleSubmissionChange('liveDemo', e.target.value)}
                      placeholder="https://username.github.io/project"
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Additional Notes (Optional)"
                      multiline
                      rows={2}
                      value={submissionValues.notes}
                      onChange={(e) => handleSubmissionChange('notes', e.target.value)}
                      placeholder="Any additional notes or comments..."
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Box sx={{ border: '2px dashed', borderColor: 'divider', borderRadius: 1, p: 2 }}>
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                        id="file-upload"
                      />
                      <label htmlFor="file-upload">
                        <Button
                          variant="outlined"
                          component="span"
                          startIcon={<AttachFileIcon />}
                          fullWidth
                        >
                          Attach Files
                        </Button>
                      </label>
                      
                      {submissionFiles.length > 0 && (
                        <Box sx={{ mt: 2 }}>
                          <Typography variant="subtitle2" gutterBottom>
                            Attached Files:
                          </Typography>
                          <List dense>
                            {submissionFiles.map((file, index) => (
                              <ListItem key={index} sx={{ px: 0 }}>
                                <ListItemIcon>
                                  <AttachFileIcon fontSize="small" />
                                </ListItemIcon>
                                <ListItemText
                                  primary={file.name}
                                  secondary={`${(file.size / 1024 / 1024).toFixed(2)} MB`}
                                />
                                <IconButton
                                  edge="end"
                                  onClick={() => handleRemoveFile(index)}
                                  size="small"
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      )}
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setOpenSubmissionDialog(false)}>Cancel</Button>
              <Button 
                variant="contained" 
                startIcon={<SendIcon />}
                onClick={() => handleSubmissionSubmit(handleSubmitTask)}
                disabled={loading}
              >
                Submit Task
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}

export default StudentTasks

