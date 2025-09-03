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
  Avatar,
  AvatarGroup,
  Paper,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText as MuiListItemText,
  Badge,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  VideoCall as VideoCallIcon,
  Schedule as ScheduleIcon,
  Group as GroupIcon,
  AccessTime as AccessTimeIcon,
  LiveTv as LiveTvIcon,
  QuestionAnswer as QuestionAnswerIcon,
  Visibility as VisibilityIcon,
  PlayCircleOutline as PlayIcon,
  StopCircle as StopIcon,
  Pause as PauseIcon,
  FilterList as FilterIcon,
  Chat as ChatIcon,
  Mic as MicIcon,
  MicOff as MicOffIcon,
  Videocam as VideocamIcon,
  VideocamOff as VideocamOffIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { 
  fetchCourses, 
  fetchBatches,
  selectCourses,
  selectBatches 
} from '../../store/slices/courseSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate, formatTime } from '../../utils/helpers'
import { toast } from 'react-toastify'

const DoubtSessions = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const courses = useSelector(selectCourses)
  const batches = useSelector(selectBatches)

  const [openCreateDialog, setOpenCreateDialog] = useState(false)
  const [openEditDialog, setOpenEditDialog] = useState(false)
  const [selectedSession, setSelectedSession] = useState(null)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedBatch, setSelectedBatch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [tabValue, setTabValue] = useState(0)
  const [isLive, setIsLive] = useState(false)
  const [currentSession, setCurrentSession] = useState(null)

  // Mock data for doubt sessions
  const [sessions, setSessions] = useState([
    {
      id: 1,
      title: 'React Hooks Doubt Session',
      description: 'Clarifying concepts about useState, useEffect, and custom hooks',
      courseId: 1,
      courseName: 'Full Stack Web Development',
      batchId: 1,
      batchName: 'FSWD-2024-01',
      scheduledDate: '2024-01-15T10:00:00Z',
      duration: 60,
      status: 'scheduled',
      participants: 15,
      maxParticipants: 30,
      questions: [
        { id: 1, question: 'How to use useEffect cleanup?', student: 'John Doe', status: 'answered' },
        { id: 2, question: 'When to use custom hooks?', student: 'Jane Smith', status: 'pending' }
      ],
      joinLink: 'https://meet.example.com/react-hooks-doubt',
      recordingEnabled: true,
    },
    {
      id: 2,
      title: 'JavaScript Promises & Async/Await',
      description: 'Understanding asynchronous programming in JavaScript',
      courseId: 1,
      courseName: 'Full Stack Web Development',
      batchId: 2,
      batchName: 'FSWD-2024-02',
      scheduledDate: '2024-01-16T14:00:00Z',
      duration: 45,
      status: 'live',
      participants: 22,
      maxParticipants: 25,
      questions: [
        { id: 3, question: 'Difference between Promise and async/await?', student: 'Mike Johnson', status: 'pending' },
        { id: 4, question: 'How to handle errors in async functions?', student: 'Sarah Wilson', status: 'pending' }
      ],
      joinLink: 'https://meet.example.com/js-async-doubt',
      recordingEnabled: true,
    },
    {
      id: 3,
      title: 'Database Design Session',
      description: 'SQL queries and database optimization techniques',
      courseId: 2,
      courseName: 'Backend Development with Node.js',
      batchId: 3,
      batchName: 'BEND-2024-01',
      scheduledDate: '2024-01-14T16:00:00Z',
      duration: 90,
      status: 'completed',
      participants: 18,
      maxParticipants: 30,
      questions: [
        { id: 5, question: 'How to optimize complex queries?', student: 'Alex Brown', status: 'answered' },
        { id: 6, question: 'When to use indexes?', student: 'Lisa Garcia', status: 'answered' }
      ],
      joinLink: 'https://meet.example.com/database-doubt',
      recordingEnabled: true,
      recordingUrl: 'https://example.com/recordings/db-session-123',
    }
  ])

  // Create session form
  const {
    values: createValues,
    errors: createErrors,
    touched: createTouched,
    handleChange: handleCreateChange,
    handleBlur: handleCreateBlur,
    handleSubmit: handleCreateSubmit,
    reset: resetCreate,
  } = useForm(
    {
      title: '',
      description: '',
      courseId: '',
      batchId: '',
      scheduledDate: '',
      duration: '',
      maxParticipants: '',
      recordingEnabled: false,
    },
    {
      title: [validationRules.required('Session title is required')],
      description: [validationRules.required('Session description is required')],
      courseId: [validationRules.required('Course is required')],
      batchId: [validationRules.required('Batch is required')],
      scheduledDate: [validationRules.required('Scheduled date is required')],
      duration: [validationRules.required('Duration is required')],
      maxParticipants: [validationRules.required('Max participants is required')],
    }
  )

  // Edit session form
  const {
    values: editValues,
    errors: editErrors,
    touched: editTouched,
    handleChange: handleEditChange,
    handleBlur: handleEditBlur,
    handleSubmit: handleEditSubmit,
    setValue: setEditValue,
    reset: resetEdit,
  } = useForm(
    {
      title: '',
      description: '',
      courseId: '',
      batchId: '',
      scheduledDate: '',
      duration: '',
      maxParticipants: '',
      recordingEnabled: false,
    },
    {
      title: [validationRules.required('Session title is required')],
      description: [validationRules.required('Session description is required')],
      courseId: [validationRules.required('Course is required')],
      batchId: [validationRules.required('Batch is required')],
      scheduledDate: [validationRules.required('Scheduled date is required')],
      duration: [validationRules.required('Duration is required')],
      maxParticipants: [validationRules.required('Max participants is required')],
    }
  )

  useEffect(() => {
    dispatch(fetchCourses())
  }, [dispatch])

  useEffect(() => {
    if (createValues.courseId) {
      dispatch(fetchBatches(createValues.courseId))
    }
  }, [createValues.courseId, dispatch])

  useEffect(() => {
    if (editValues.courseId) {
      dispatch(fetchBatches(editValues.courseId))
    }
  }, [editValues.courseId, dispatch])

  const handleCreateSession = async (formData) => {
    try {
      // TODO: Implement create session API call
      const newSession = {
        id: sessions.length + 1,
        ...formData,
        status: 'scheduled',
        participants: 0,
        questions: [],
        joinLink: `https://meet.example.com/session-${sessions.length + 1}`,
        courseName: courses.find(c => c.id === parseInt(formData.courseId))?.name || 'Unknown Course',
        batchName: batches.find(b => b.id === parseInt(formData.batchId))?.name || 'Unknown Batch',
      }
      
      setSessions(prev => [...prev, newSession])
      toast.success('Doubt session created successfully!')
      setOpenCreateDialog(false)
      resetCreate()
    } catch (error) {
      toast.error('Failed to create session')
      console.error('Create session error:', error)
    }
  }

  const handleEditSession = async (formData) => {
    try {
      // TODO: Implement update session API call
      setSessions(prev => prev.map(session => 
        session.id === selectedSession.id 
          ? { 
              ...session, 
              ...formData,
              courseName: courses.find(c => c.id === parseInt(formData.courseId))?.name || session.courseName,
              batchName: batches.find(b => b.id === parseInt(formData.batchId))?.name || session.batchName,
            }
          : session
      ))
      
      toast.success('Session updated successfully!')
      setOpenEditDialog(false)
      resetEdit()
      setSelectedSession(null)
    } catch (error) {
      toast.error('Failed to update session')
      console.error('Update session error:', error)
    }
  }

  const handleDeleteSession = async (sessionId) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      try {
        // TODO: Implement delete session API call
        setSessions(prev => prev.filter(session => session.id !== sessionId))
        toast.success('Session deleted successfully!')
      } catch (error) {
        toast.error('Failed to delete session')
        console.error('Delete session error:', error)
      }
    }
  }

  const handleStartSession = (session) => {
    // TODO: Implement start live session functionality
    setSessions(prev => prev.map(s => 
      s.id === session.id ? { ...s, status: 'live' } : s
    ))
    setCurrentSession(session)
    setIsLive(true)
    toast.success('Session started successfully!')
    console.log('Starting session:', session)
  }

  const handleEndSession = (session) => {
    // TODO: Implement end live session functionality
    setSessions(prev => prev.map(s => 
      s.id === session.id ? { ...s, status: 'completed' } : s
    ))
    setCurrentSession(null)
    setIsLive(false)
    toast.success('Session ended successfully!')
    console.log('Ending session:', session)
  }

  const handleJoinSession = (session) => {
    // TODO: Implement join session functionality
    window.open(session.joinLink, '_blank')
    toast.info('Opening session in new tab...')
  }

  const handleOpenEditDialog = (session) => {
    setSelectedSession(session)
    setEditValue('title', session.title)
    setEditValue('description', session.description)
    setEditValue('courseId', session.courseId)
    setEditValue('batchId', session.batchId)
    setEditValue('scheduledDate', session.scheduledDate?.split('T')[0] + 'T' + session.scheduledDate?.split('T')[1]?.substring(0, 5) || '')
    setEditValue('duration', session.duration)
    setEditValue('maxParticipants', session.maxParticipants)
    setEditValue('recordingEnabled', session.recordingEnabled || false)
    setOpenEditDialog(true)
  }

  const handleMenuClick = (event, session) => {
    setAnchorEl(event.currentTarget)
    setSelectedSession(session)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedSession(null)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'error'
      case 'scheduled':
        return 'primary'
      case 'completed':
        return 'success'
      case 'cancelled':
        return 'default'
      default:
        return 'default'
    }
  }

  const getSessionStats = () => {
    return {
      total: sessions.length,
      live: sessions.filter(session => session.status === 'live').length,
      scheduled: sessions.filter(session => session.status === 'scheduled').length,
      completed: sessions.filter(session => session.status === 'completed').length,
    }
  }

  const filteredSessions = sessions.filter(session => {
    const matchesBatch = !selectedBatch || session.batchId === parseInt(selectedBatch)
    const matchesStatus = selectedStatus === 'all' || session.status === selectedStatus
    const matchesTab = tabValue === 0 || 
                      (tabValue === 1 && session.status === 'scheduled') ||
                      (tabValue === 2 && session.status === 'live') ||
                      (tabValue === 3 && session.status === 'completed')
    return matchesBatch && matchesStatus && matchesTab
  })

  const stats = getSessionStats()

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Doubt Sessions
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenCreateDialog(true)}
        >
          Schedule Session
        </Button>
      </Box>

      {/* Live Session Alert */}
      {isLive && currentSession && (
        <Alert 
          severity="error" 
          sx={{ mb: 3 }}
          action={
            <Button 
              color="inherit" 
              size="small"
              onClick={() => handleEndSession(currentSession)}
            >
              End Session
            </Button>
          }
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LiveTvIcon />
            <Typography variant="body2">
              <strong>{currentSession.title}</strong> is currently live with {currentSession.participants} participants
            </Typography>
          </Box>
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <VideoCallIcon color="primary" />
                <Box>
                  <Typography variant="h4">{stats.total}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Sessions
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
                <LiveTvIcon color="error" />
                <Box>
                  <Typography variant="h4">{stats.live}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Live Now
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
                <ScheduleIcon color="primary" />
                <Box>
                  <Typography variant="h4">{stats.scheduled}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Scheduled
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
                <QuestionAnswerIcon color="success" />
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
              <MenuItem value="scheduled">Scheduled</MenuItem>
              <MenuItem value="live">Live</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="All Sessions" />
          <Tab label="Scheduled" />
          <Tab label="Live" />
          <Tab label="Completed" />
        </Tabs>
      </Box>

      {/* Sessions Grid */}
      <Grid container spacing={2}>
        {filteredSessions.length === 0 ? (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <VideoCallIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No doubt sessions found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Schedule your first doubt session to get started
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ) : (
          filteredSessions.map((session) => (
            <Grid item xs={12} md={6} lg={4} key={session.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {session.title}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {session.status === 'live' && (
                        <Badge badgeContent="LIVE" color="error" />
                      )}
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuClick(e, session)}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {session.description}
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                    <Chip
                      label={session.status?.toUpperCase()}
                      size="small"
                      color={getStatusColor(session.status)}
                      icon={session.status === 'live' ? <LiveTvIcon /> : <ScheduleIcon />}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <GroupIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {session.batchName} ({session.courseName})
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <ScheduleIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(session.scheduledDate)} at {formatTime(session.scheduledDate)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <AccessTimeIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      Duration: {session.duration} minutes
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
                        {session.participants}
                      </Avatar>
                      <Typography variant="caption" color="text.secondary">
                        {session.participants}/{session.maxParticipants} joined
                      </Typography>
                    </Box>
                    
                    {session.questions && session.questions.length > 0 && (
                      <Chip
                        label={`${session.questions.length} Q&A`}
                        size="small"
                        color="info"
                        icon={<QuestionAnswerIcon />}
                      />
                    )}
                  </Box>

                  {/* Action Buttons */}
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {session.status === 'scheduled' && (
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<PlayIcon />}
                        onClick={() => handleStartSession(session)}
                        color="success"
                      >
                        Start
                      </Button>
                    )}
                    
                    {session.status === 'live' && (
                      <>
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<VideoCallIcon />}
                          onClick={() => handleJoinSession(session)}
                          color="primary"
                        >
                          Join
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<StopIcon />}
                          onClick={() => handleEndSession(session)}
                          color="error"
                        >
                          End
                        </Button>
                      </>
                    )}
                    
                    {(session.status === 'scheduled' || session.status === 'live') && (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<VideoCallIcon />}
                        onClick={() => handleJoinSession(session)}
                      >
                        Join
                      </Button>
                    )}
                    
                    {session.status === 'completed' && session.recordingUrl && (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<PlayIcon />}
                        onClick={() => window.open(session.recordingUrl, '_blank')}
                      >
                        Recording
                      </Button>
                    )}
                  </Box>

                  {/* Questions Preview */}
                  {session.questions && session.questions.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="caption" color="text.secondary" gutterBottom>
                        Recent Questions:
                      </Typography>
                      <List dense sx={{ p: 0 }}>
                        {session.questions.slice(0, 2).map((q) => (
                          <ListItem key={q.id} sx={{ p: 0 }}>
                            <ListItemAvatar>
                              <Avatar sx={{ width: 20, height: 20, fontSize: '0.6rem' }}>
                                {q.student[0]}
                              </Avatar>
                            </ListItemAvatar>
                            <MuiListItemText
                              primary={q.question}
                              secondary={q.student}
                              primaryTypographyProps={{ variant: 'caption' }}
                              secondaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                            />
                            <Chip
                              label={q.status}
                              size="small"
                              color={q.status === 'answered' ? 'success' : 'warning'}
                              sx={{ ml: 1, height: 16, fontSize: '0.6rem' }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Session Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => {
          console.log('Viewing session:', selectedSession)
          toast.info('Session details view coming soon!')
          handleMenuClose()
        }}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        
        {selectedSession?.status === 'scheduled' && (
          <MenuItem onClick={() => {
            handleOpenEditDialog(selectedSession)
            handleMenuClose()
          }}>
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Edit Session</ListItemText>
          </MenuItem>
        )}
        
        <MenuItem onClick={() => {
          handleJoinSession(selectedSession)
          handleMenuClose()
        }}>
          <ListItemIcon>
            <VideoCallIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Join Session</ListItemText>
        </MenuItem>
        
        {selectedSession?.status === 'scheduled' && (
          <MenuItem onClick={() => {
            handleStartSession(selectedSession)
            handleMenuClose()
          }}>
            <ListItemIcon>
              <PlayIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Start Session</ListItemText>
          </MenuItem>
        )}
        
        {selectedSession?.status === 'live' && (
          <MenuItem onClick={() => {
            handleEndSession(selectedSession)
            handleMenuClose()
          }}>
            <ListItemIcon>
              <StopIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>End Session</ListItemText>
          </MenuItem>
        )}
        
        <Divider />
        
        {selectedSession?.status !== 'live' && (
          <MenuItem onClick={() => {
            handleDeleteSession(selectedSession?.id)
            handleMenuClose()
          }}>
            <ListItemIcon>
              <DeleteIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Delete Session</ListItemText>
          </MenuItem>
        )}
      </Menu>

      {/* Create Session Dialog */}
      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Schedule New Doubt Session</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Session Title"
                  value={createValues.title}
                  onChange={(e) => handleCreateChange('title', e.target.value)}
                  onBlur={() => handleCreateBlur('title')}
                  error={createTouched.title && !!createErrors.title}
                  helperText={createTouched.title && createErrors.title}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={createValues.description}
                  onChange={(e) => handleCreateChange('description', e.target.value)}
                  onBlur={() => handleCreateBlur('description')}
                  error={createTouched.description && !!createErrors.description}
                  helperText={createTouched.description && createErrors.description}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={createTouched.courseId && !!createErrors.courseId}>
                  <InputLabel>Course</InputLabel>
                  <Select
                    value={createValues.courseId}
                    onChange={(e) => handleCreateChange('courseId', e.target.value)}
                    onBlur={() => handleCreateBlur('courseId')}
                    label="Course"
                  >
                    {Array.isArray(courses) && courses.map((course) => (
                      <MenuItem key={course.id} value={course.id}>
                        {course.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {createTouched.courseId && createErrors.courseId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {createErrors.courseId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={createTouched.batchId && !!createErrors.batchId}>
                  <InputLabel>Batch</InputLabel>
                  <Select
                    value={createValues.batchId}
                    onChange={(e) => handleCreateChange('batchId', e.target.value)}
                    onBlur={() => handleCreateBlur('batchId')}
                    label="Batch"
                    disabled={!createValues.courseId}
                  >
                    {Array.isArray(batches) && batches.map((batch) => (
                      <MenuItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {createTouched.batchId && createErrors.batchId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {createErrors.batchId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Scheduled Date & Time"
                  type="datetime-local"
                  value={createValues.scheduledDate}
                  onChange={(e) => handleCreateChange('scheduledDate', e.target.value)}
                  onBlur={() => handleCreateBlur('scheduledDate')}
                  error={createTouched.scheduledDate && !!createErrors.scheduledDate}
                  helperText={createTouched.scheduledDate && createErrors.scheduledDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Duration (minutes)"
                  type="number"
                  value={createValues.duration}
                  onChange={(e) => handleCreateChange('duration', e.target.value)}
                  onBlur={() => handleCreateBlur('duration')}
                  error={createTouched.duration && !!createErrors.duration}
                  helperText={createTouched.duration && createErrors.duration}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Max Participants"
                  type="number"
                  value={createValues.maxParticipants}
                  onChange={(e) => handleCreateChange('maxParticipants', e.target.value)}
                  onBlur={() => handleCreateBlur('maxParticipants')}
                  error={createTouched.maxParticipants && !!createErrors.maxParticipants}
                  helperText={createTouched.maxParticipants && createErrors.maxParticipants}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleCreateSubmit(handleCreateSession)}
          >
            Schedule Session
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Session Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Doubt Session</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Session Title"
                  value={editValues.title}
                  onChange={(e) => handleEditChange('title', e.target.value)}
                  onBlur={() => handleEditBlur('title')}
                  error={editTouched.title && !!editErrors.title}
                  helperText={editTouched.title && editErrors.title}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={editValues.description}
                  onChange={(e) => handleEditChange('description', e.target.value)}
                  onBlur={() => handleEditBlur('description')}
                  error={editTouched.description && !!editErrors.description}
                  helperText={editTouched.description && editErrors.description}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={editTouched.courseId && !!editErrors.courseId}>
                  <InputLabel>Course</InputLabel>
                  <Select
                    value={editValues.courseId}
                    onChange={(e) => handleEditChange('courseId', e.target.value)}
                    onBlur={() => handleEditBlur('courseId')}
                    label="Course"
                  >
                    {Array.isArray(courses) && courses.map((course) => (
                      <MenuItem key={course.id} value={course.id}>
                        {course.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {editTouched.courseId && editErrors.courseId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {editErrors.courseId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={editTouched.batchId && !!editErrors.batchId}>
                  <InputLabel>Batch</InputLabel>
                  <Select
                    value={editValues.batchId}
                    onChange={(e) => handleEditChange('batchId', e.target.value)}
                    onBlur={() => handleEditBlur('batchId')}
                    label="Batch"
                    disabled={!editValues.courseId}
                  >
                    {Array.isArray(batches) && batches.map((batch) => (
                      <MenuItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {editTouched.batchId && editErrors.batchId && (
                    <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                      {editErrors.batchId}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Scheduled Date & Time"
                  type="datetime-local"
                  value={editValues.scheduledDate}
                  onChange={(e) => handleEditChange('scheduledDate', e.target.value)}
                  onBlur={() => handleEditBlur('scheduledDate')}
                  error={editTouched.scheduledDate && !!editErrors.scheduledDate}
                  helperText={editTouched.scheduledDate && editErrors.scheduledDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Duration (minutes)"
                  type="number"
                  value={editValues.duration}
                  onChange={(e) => handleEditChange('duration', e.target.value)}
                  onBlur={() => handleEditBlur('duration')}
                  error={editTouched.duration && !!editErrors.duration}
                  helperText={editTouched.duration && editErrors.duration}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Max Participants"
                  type="number"
                  value={editValues.maxParticipants}
                  onChange={(e) => handleEditChange('maxParticipants', e.target.value)}
                  onBlur={() => handleEditBlur('maxParticipants')}
                  error={editTouched.maxParticipants && !!editErrors.maxParticipants}
                  helperText={editTouched.maxParticipants && editErrors.maxParticipants}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleEditSubmit(handleEditSession)}
          >
            Update Session
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default DoubtSessions
