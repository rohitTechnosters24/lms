import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Paper,
  Avatar,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Badge,
  Tooltip,
} from '@mui/material'
import {
  Today as TodayIcon,
  Schedule as ScheduleIcon,
  VideoCall as VideoCallIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  Event as EventIcon,
  AccessTime as AccessTimeIcon,
  Group as GroupIcon,
  PlayArrow as PlayArrowIcon,
  Notifications as NotificationsIcon,
  CalendarMonth as CalendarIcon,
  FilterList as FilterIcon,
  School as SchoolIcon,
  LiveTv as LiveTvIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { formatDate, formatTime } from '../../utils/helpers'
import { toast } from 'react-toastify'

const StudentSchedule = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)

  const [selectedWeek, setSelectedWeek] = useState(0) // 0: This week, 1: Next week, etc.
  const [selectedBatch, setSelectedBatch] = useState('all')
  const [selectedEventType, setSelectedEventType] = useState('all')
  const [openEventDialog, setOpenEventDialog] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)

  // Mock schedule data
  const [scheduleData] = useState({
    thisWeek: [
      {
        id: 1,
        title: 'React Fundamentals',
        type: 'lecture',
        batchName: 'FSWD-2024-01',
        batchId: 1,
        courseName: 'Full Stack Web Development',
        trainer: 'John Smith',
        date: '2024-01-15T10:00:00Z',
        endTime: '2024-01-15T12:00:00Z',
        duration: 120,
        location: 'Online',
        meetingLink: 'https://meet.example.com/react-fundamentals',
        description: 'Introduction to React components, props, and state management',
        status: 'scheduled',
        isLive: false,
        recordingEnabled: true,
        materials: ['React Documentation', 'Component Examples'],
        prerequisites: ['Basic JavaScript knowledge'],
      },
      {
        id: 2,
        title: 'Assignment: Portfolio Website',
        type: 'task',
        batchName: 'FSWD-2024-01',
        batchId: 1,
        courseName: 'Full Stack Web Development',
        trainer: 'John Smith',
        date: '2024-01-16T23:59:59Z',
        duration: 0,
        description: 'Create a personal portfolio website using React',
        status: 'pending',
        priority: 'high',
        submissionFormat: 'GitHub Repository',
        points: 100,
      },
      {
        id: 3,
        title: 'JavaScript ES6+ Quiz',
        type: 'test',
        batchName: 'FSWD-2024-01',
        batchId: 1,
        courseName: 'Full Stack Web Development',
        trainer: 'John Smith',
        date: '2024-01-17T14:00:00Z',
        endTime: '2024-01-17T15:00:00Z',
        duration: 60,
        description: 'Test on modern JavaScript features and syntax',
        status: 'upcoming',
        questionsCount: 25,
        totalMarks: 100,
        passingMarks: 70,
        attempts: 1,
      },
      {
        id: 4,
        title: 'Doubt Session - React Hooks',
        type: 'doubt',
        batchName: 'FSWD-2024-01',
        batchId: 1,
        courseName: 'Full Stack Web Development',
        trainer: 'John Smith',
        date: '2024-01-18T16:00:00Z',
        endTime: '2024-01-18T17:00:00Z',
        duration: 60,
        location: 'Online',
        meetingLink: 'https://meet.example.com/doubt-session',
        description: 'Q&A session on React Hooks - useState, useEffect, custom hooks',
        status: 'scheduled',
        maxParticipants: 30,
        currentParticipants: 15,
      },
      {
        id: 5,
        title: 'Node.js Introduction',
        type: 'lecture',
        batchName: 'BEND-2024-01',
        batchId: 2,
        courseName: 'Backend Development with Node.js',
        trainer: 'Sarah Johnson',
        date: '2024-01-19T14:00:00Z',
        endTime: '2024-01-19T16:00:00Z',
        duration: 120,
        location: 'Online',
        meetingLink: 'https://meet.example.com/nodejs-intro',
        description: 'Getting started with Node.js runtime and NPM',
        status: 'upcoming',
        recordingEnabled: true,
      }
    ],
    nextWeek: [
      {
        id: 6,
        title: 'Advanced React Patterns',
        type: 'lecture',
        batchName: 'FSWD-2024-01',
        batchId: 1,
        courseName: 'Full Stack Web Development',
        trainer: 'John Smith',
        date: '2024-01-22T10:00:00Z',
        endTime: '2024-01-22T12:00:00Z',
        duration: 120,
        location: 'Online',
        meetingLink: 'https://meet.example.com/advanced-react',
        description: 'Higher-order components, render props, and context API',
        status: 'scheduled',
        recordingEnabled: true,
      },
      {
        id: 7,
        title: 'Express.js Fundamentals',
        type: 'lecture',
        batchName: 'BEND-2024-01',
        batchId: 2,
        courseName: 'Backend Development with Node.js',
        trainer: 'Sarah Johnson',
        date: '2024-01-23T14:00:00Z',
        endTime: '2024-01-23T16:00:00Z',
        duration: 120,
        location: 'Online',
        meetingLink: 'https://meet.example.com/express-fundamentals',
        description: 'Building web servers with Express.js framework',
        status: 'scheduled',
        recordingEnabled: true,
      }
    ]
  })

  // Mock batch data for filtering
  const [batches] = useState([
    { id: 1, name: 'FSWD-2024-01', courseName: 'Full Stack Web Development' },
    { id: 2, name: 'BEND-2024-01', courseName: 'Backend Development with Node.js' }
  ])

  const getCurrentWeekEvents = () => {
    const weekData = selectedWeek === 0 ? scheduleData.thisWeek : scheduleData.nextWeek
    return weekData.filter(event => {
      const matchesBatch = selectedBatch === 'all' || event.batchId === parseInt(selectedBatch)
      const matchesType = selectedEventType === 'all' || event.type === selectedEventType
      return matchesBatch && matchesType
    })
  }

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'lecture':
        return <SchoolIcon />
      case 'task':
        return <AssignmentIcon />
      case 'test':
        return <QuizIcon />
      case 'doubt':
        return <VideoCallIcon />
      default:
        return <EventIcon />
    }
  }

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'lecture':
        return 'primary'
      case 'task':
        return 'warning'
      case 'test':
        return 'error'
      case 'doubt':
        return 'success'
      default:
        return 'default'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'error'
      case 'scheduled':
      case 'upcoming':
        return 'primary'
      case 'completed':
        return 'success'
      case 'pending':
        return 'warning'
      default:
        return 'default'
    }
  }

  const handleEventClick = (event) => {
    setSelectedEvent(event)
    setOpenEventDialog(true)
  }

  const handleJoinEvent = (event) => {
    if (event.meetingLink) {
      window.open(event.meetingLink, '_blank')
      toast.success('Opening session in new tab...')
    } else {
      toast.info(`${event.type} details: ${event.title}`)
    }
  }

  const getTodaysEvents = () => {
    const today = new Date().toDateString()
    return getCurrentWeekEvents().filter(event => 
      new Date(event.date).toDateString() === today
    )
  }

  const getUpcomingEvents = () => {
    const now = new Date()
    return getCurrentWeekEvents()
      .filter(event => new Date(event.date) > now)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 5)
  }

  const groupEventsByDay = () => {
    const events = getCurrentWeekEvents()
    const grouped = {}
    
    events.forEach(event => {
      const date = new Date(event.date).toDateString()
      if (!grouped[date]) {
        grouped[date] = []
      }
      grouped[date].push(event)
    })

    // Sort events within each day by time
    Object.keys(grouped).forEach(date => {
      grouped[date].sort((a, b) => new Date(a.date) - new Date(b.date))
    })

    return grouped
  }

  const groupedEvents = groupEventsByDay()
  const todaysEvents = getTodaysEvents()
  const upcomingEvents = getUpcomingEvents()

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          My Schedule
        </Typography>
        <Button
          variant="outlined"
          startIcon={<CalendarIcon />}
          onClick={() => toast.info('Calendar export coming soon!')}
        >
          Export Calendar
        </Button>
      </Box>

      {/* Today's Events Alert */}
      {todaysEvents.length > 0 && (
        <Alert 
          severity="info" 
          sx={{ mb: 3 }}
          action={
            <Button 
              color="inherit" 
              size="small"
              onClick={() => handleEventClick(todaysEvents[0])}
            >
              View Details
            </Button>
          }
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TodayIcon />
            <Typography variant="body2">
              You have <strong>{todaysEvents.length}</strong> event{todaysEvents.length > 1 ? 's' : ''} scheduled for today
            </Typography>
          </Box>
        </Alert>
      )}

      {/* Quick Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <TodayIcon color="primary" />
                <Box>
                  <Typography variant="h4">{todaysEvents.length}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Today's Events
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
                <ScheduleIcon color="success" />
                <Box>
                  <Typography variant="h4">{upcomingEvents.length}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Upcoming Events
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
                <AssignmentIcon color="warning" />
                <Box>
                  <Typography variant="h4">
                    {getCurrentWeekEvents().filter(e => e.type === 'task' && e.status === 'pending').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending Tasks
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
                <QuizIcon color="error" />
                <Box>
                  <Typography variant="h4">
                    {getCurrentWeekEvents().filter(e => e.type === 'test').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tests This Week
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
            <InputLabel>Week</InputLabel>
            <Select
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              label="Week"
            >
              <MenuItem value={0}>This Week</MenuItem>
              <MenuItem value={1}>Next Week</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Batch</InputLabel>
            <Select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              label="Batch"
            >
              <MenuItem value="all">All Batches</MenuItem>
              {batches.map((batch) => (
                <MenuItem key={batch.id} value={batch.id}>
                  {batch.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Event Type</InputLabel>
            <Select
              value={selectedEventType}
              onChange={(e) => setSelectedEventType(e.target.value)}
              label="Event Type"
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="lecture">Lectures</MenuItem>
              <MenuItem value="task">Tasks</MenuItem>
              <MenuItem value="test">Tests</MenuItem>
              <MenuItem value="doubt">Doubt Sessions</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Weekly Schedule */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {selectedWeek === 0 ? 'This Week' : 'Next Week'} Schedule
              </Typography>
              
              {Object.keys(groupedEvents).length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <EventIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No events scheduled
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Your schedule for this period is empty
                  </Typography>
                </Box>
              ) : (
                Object.entries(groupedEvents).map(([date, events]) => (
                  <Box key={date} sx={{ mb: 3 }}>
                    <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                      {new Date(date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </Typography>
                    
                    <List>
                      {events.map((event, index) => (
                        <React.Fragment key={event.id}>
                          <ListItem 
                            sx={{ 
                              cursor: 'pointer',
                              '&:hover': { bgcolor: 'action.hover' },
                              borderRadius: 1
                            }}
                            onClick={() => handleEventClick(event)}
                          >
                            <ListItemIcon>
                              <Badge
                                color={event.isLive ? 'error' : 'default'}
                                variant={event.isLive ? 'dot' : 'standard'}
                              >
                                {getEventTypeIcon(event.type)}
                              </Badge>
                            </ListItemIcon>
                            
                            <ListItemText
                              primary={
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Typography variant="body1" fontWeight="medium">
                                    {event.title}
                                  </Typography>
                                  <Chip
                                    label={event.type}
                                    size="small"
                                    color={getEventTypeColor(event.type)}
                                  />
                                  {event.status && (
                                    <Chip
                                      label={event.status}
                                      size="small"
                                      color={getStatusColor(event.status)}
                                      variant="outlined"
                                    />
                                  )}
                                </Box>
                              }
                              secondary={
                                <Box>
                                  <Typography variant="body2" color="text.secondary">
                                    {event.batchName} • {formatTime(event.date)}
                                    {event.duration > 0 && ` (${event.duration} min)`}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {event.description}
                                  </Typography>
                                </Box>
                              }
                            />
                            
                            <ListItemSecondaryAction>
                              {(event.type === 'lecture' || event.type === 'doubt') && event.meetingLink && (
                                <Tooltip title="Join Session">
                                  <IconButton
                                    edge="end"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleJoinEvent(event)
                                    }}
                                    color="primary"
                                  >
                                    {event.isLive ? <LiveTvIcon /> : <PlayArrowIcon />}
                                  </IconButton>
                                </Tooltip>
                              )}
                            </ListItemSecondaryAction>
                          </ListItem>
                          {index < events.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                    </List>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events Sidebar */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Upcoming Events
              </Typography>
              
              {upcomingEvents.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <NotificationsIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                  <Typography variant="body2" color="text.secondary">
                    No upcoming events
                  </Typography>
                </Box>
              ) : (
                <List>
                  {upcomingEvents.map((event, index) => (
                    <React.Fragment key={event.id}>
                      <ListItem 
                        sx={{ px: 0, cursor: 'pointer' }}
                        onClick={() => handleEventClick(event)}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          {getEventTypeIcon(event.type)}
                        </ListItemIcon>
                        <ListItemText
                          primary={event.title}
                          secondary={
                            <Box>
                              <Typography variant="caption" display="block">
                                {event.batchName}
                              </Typography>
                              <Typography variant="caption" color="primary">
                                {formatDate(event.date)} • {formatTime(event.date)}
                              </Typography>
                            </Box>
                          }
                          primaryTypographyProps={{ variant: 'body2', fontWeight: 'medium' }}
                        />
                      </ListItem>
                      {index < upcomingEvents.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  variant="outlined"
                  startIcon={<VideoCallIcon />}
                  onClick={() => toast.info('Join next session feature coming soon!')}
                  fullWidth
                >
                  Join Next Session
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<AssignmentIcon />}
                  onClick={() => toast.info('View pending tasks feature coming soon!')}
                  fullWidth
                >
                  View Pending Tasks
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<QuizIcon />}
                  onClick={() => toast.info('Take available tests feature coming soon!')}
                  fullWidth
                >
                  Take Available Tests
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Event Details Dialog */}
      <Dialog 
        open={openEventDialog} 
        onClose={() => setOpenEventDialog(false)} 
        maxWidth="md" 
        fullWidth
      >
        {selectedEvent && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {getEventTypeIcon(selectedEvent.type)}
                <Box>
                  <Typography variant="h6">{selectedEvent.title}</Typography>
                  <Typography variant="subtitle2" color="text.secondary">
                    {selectedEvent.batchName} • {selectedEvent.courseName}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Date & Time:</strong>
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {formatDate(selectedEvent.date)} • {formatTime(selectedEvent.date)}
                    {selectedEvent.endTime && ` - ${formatTime(selectedEvent.endTime)}`}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Duration:</strong>
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {selectedEvent.duration > 0 ? `${selectedEvent.duration} minutes` : 'No specific duration'}
                  </Typography>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Description:</strong>
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {selectedEvent.description}
                  </Typography>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Trainer:</strong>
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ width: 32, height: 32 }}>
                      {selectedEvent.trainer[0]}
                    </Avatar>
                    <Typography variant="body1">{selectedEvent.trainer}</Typography>
                  </Box>
                </Grid>

                {selectedEvent.type === 'test' && (
                  <>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <strong>Questions:</strong>
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {selectedEvent.questionsCount} questions
                      </Typography>
                    </Grid>
                    
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <strong>Total Marks:</strong>
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {selectedEvent.totalMarks} (Passing: {selectedEvent.passingMarks})
                      </Typography>
                    </Grid>
                  </>
                )}

                {selectedEvent.type === 'task' && (
                  <>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <strong>Submission Format:</strong>
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {selectedEvent.submissionFormat}
                      </Typography>
                    </Grid>
                    
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <strong>Points:</strong>
                      </Typography>
                      <Typography variant="body1" gutterBottom>
                        {selectedEvent.points} points
                      </Typography>
                    </Grid>
                  </>
                )}
              </Grid>
            </DialogContent>
            
            <DialogActions>
              <Button onClick={() => setOpenEventDialog(false)}>Close</Button>
              {(selectedEvent.type === 'lecture' || selectedEvent.type === 'doubt') && selectedEvent.meetingLink && (
                <Button 
                  variant="contained" 
                  startIcon={<VideoCallIcon />}
                  onClick={() => {
                    handleJoinEvent(selectedEvent)
                    setOpenEventDialog(false)
                  }}
                >
                  Join Session
                </Button>
              )}
              {selectedEvent.type === 'test' && (
                <Button 
                  variant="contained" 
                  startIcon={<QuizIcon />}
                  onClick={() => {
                    toast.info('Starting test...')
                    setOpenEventDialog(false)
                  }}
                >
                  Start Test
                </Button>
              )}
              {selectedEvent.type === 'task' && (
                <Button 
                  variant="contained" 
                  startIcon={<AssignmentIcon />}
                  onClick={() => {
                    toast.info('Opening task submission...')
                    setOpenEventDialog(false)
                  }}
                >
                  Submit Task
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}

export default StudentSchedule

