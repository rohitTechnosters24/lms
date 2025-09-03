import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  LinearProgress,
  Avatar,
  AvatarGroup,
  Paper,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Alert,
  Button,
  IconButton,
  Menu,
  MenuItem,
  ListItemAvatar,
} from '@mui/material'
import {
  Group as GroupIcon,
  School as SchoolIcon,
  Schedule as ScheduleIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  VideoCall as VideoCallIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  AccessTime as AccessTimeIcon,
  CheckCircle as CheckCircleIcon,
  PlayCircleOutline as PlayIcon,
  MoreVert as MoreVertIcon,
  Visibility as VisibilityIcon,
  Download as DownloadIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { 
  fetchCourses, 
  fetchBatches,
  selectCourses,
  selectBatches,
  selectCoursesLoading,
  selectCoursesError 
} from '../../store/slices/courseSlice'
import { formatDate } from '../../utils/helpers'
import { toast } from 'react-toastify'

const StudentBatches = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const courses = useSelector(selectCourses)
  const batches = useSelector(selectBatches)
  const loading = useSelector(selectCoursesLoading)
  const error = useSelector(selectCoursesError)

  const [tabValue, setTabValue] = useState(0)
  const [selectedBatch, setSelectedBatch] = useState(null)
  const [anchorEl, setAnchorEl] = useState(null)

  // Mock student enrollment data
  const [enrolledBatches] = useState([
    {
      id: 1,
      name: 'FSWD-2024-01',
      courseName: 'Full Stack Web Development',
      courseId: 1,
      description: 'Complete full-stack development course covering React, Node.js, and databases',
      trainer: {
        id: 1,
        name: 'John Smith',
        avatar: null,
        email: 'john.smith@example.com',
        rating: 4.8
      },
      startDate: '2024-01-01T00:00:00Z',
      endDate: '2024-06-30T23:59:59Z',
      status: 'active',
      progress: 65,
      totalStudents: 25,
      enrolledDate: '2023-12-15T00:00:00Z',
      schedule: {
        days: ['Monday', 'Wednesday', 'Friday'],
        time: '10:00 AM - 12:00 PM',
        timezone: 'IST'
      },
      stats: {
        completedTasks: 8,
        totalTasks: 12,
        completedTests: 3,
        totalTests: 5,
        attendedSessions: 18,
        totalSessions: 24,
        currentGrade: 'A-',
        averageScore: 87
      },
      upcomingSessions: [
        {
          id: 1,
          title: 'React State Management',
          date: '2024-01-15T10:00:00Z',
          type: 'lecture',
          duration: 120
        },
        {
          id: 2,
          title: 'Doubt Session - React Hooks',
          date: '2024-01-17T14:00:00Z',
          type: 'doubt',
          duration: 60
        }
      ],
      recentTasks: [
        {
          id: 1,
          title: 'Create Portfolio Website',
          dueDate: '2024-01-20T23:59:59Z',
          status: 'pending',
          priority: 'high'
        },
        {
          id: 2,
          title: 'React Component Assignment',
          dueDate: '2024-01-18T23:59:59Z',
          status: 'submitted',
          priority: 'medium',
          score: 85
        }
      ]
    },
    {
      id: 2,
      name: 'BEND-2024-01',
      courseName: 'Backend Development with Node.js',
      courseId: 2,
      description: 'Master backend development with Node.js, Express, and MongoDB',
      trainer: {
        id: 2,
        name: 'Sarah Johnson',
        avatar: null,
        email: 'sarah.johnson@example.com',
        rating: 4.9
      },
      startDate: '2024-02-01T00:00:00Z',
      endDate: '2024-07-31T23:59:59Z',
      status: 'upcoming',
      progress: 0,
      totalStudents: 20,
      enrolledDate: '2024-01-10T00:00:00Z',
      schedule: {
        days: ['Tuesday', 'Thursday', 'Saturday'],
        time: '2:00 PM - 4:00 PM',
        timezone: 'IST'
      },
      stats: {
        completedTasks: 0,
        totalTasks: 0,
        completedTests: 0,
        totalTests: 0,
        attendedSessions: 0,
        totalSessions: 0,
        currentGrade: 'N/A',
        averageScore: 0
      },
      upcomingSessions: [
        {
          id: 3,
          title: 'Introduction to Node.js',
          date: '2024-02-01T14:00:00Z',
          type: 'lecture',
          duration: 120
        }
      ],
      recentTasks: []
    }
  ])

  useEffect(() => {
    dispatch(fetchCourses())
  }, [dispatch])

  const handleMenuClick = (event, batch) => {
    setAnchorEl(event.currentTarget)
    setSelectedBatch(batch)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedBatch(null)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success'
      case 'upcoming':
        return 'primary'
      case 'completed':
        return 'info'
      case 'paused':
        return 'warning'
      default:
        return 'default'
    }
  }

  const getTaskStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'submitted':
        return 'info'
      case 'pending':
        return 'warning'
      case 'overdue':
        return 'error'
      default:
        return 'default'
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

  const filteredBatches = enrolledBatches.filter(batch => {
    if (tabValue === 0) return true
    if (tabValue === 1) return batch.status === 'active'
    if (tabValue === 2) return batch.status === 'upcoming'
    if (tabValue === 3) return batch.status === 'completed'
    return true
  })

  if (loading && enrolledBatches.length === 0) {
    return (
      <Box sx={{ width: '100%', mt: 2 }}>
        <LinearProgress />
        <Typography sx={{ mt: 2, textAlign: 'center' }}>Loading batches...</Typography>
      </Box>
    )
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          My Batches
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Stats Overview */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <GroupIcon color="primary" />
                <Box>
                  <Typography variant="h4">{enrolledBatches.length}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Batches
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
                <SchoolIcon color="success" />
                <Box>
                  <Typography variant="h4">
                    {enrolledBatches.filter(b => b.status === 'active').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Batches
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
                    {enrolledBatches.reduce((sum, batch) => sum + (batch.stats.totalTasks - batch.stats.completedTasks), 0)}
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
                <CheckCircleIcon color="info" />
                <Box>
                  <Typography variant="h4">
                    {Math.round(enrolledBatches.reduce((sum, batch) => sum + batch.progress, 0) / enrolledBatches.length) || 0}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Progress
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
          <Tab label="All Batches" />
          <Tab label="Active" />
          <Tab label="Upcoming" />
          <Tab label="Completed" />
        </Tabs>
      </Box>

      {/* Batches Grid */}
      <Grid container spacing={3}>
        {filteredBatches.length === 0 ? (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <GroupIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No batches found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  You are not enrolled in any batches yet
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ) : (
          filteredBatches.map((batch) => (
            <Grid item xs={12} lg={6} key={batch.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  {/* Batch Header */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" component="h3" gutterBottom>
                        {batch.name}
                      </Typography>
                      <Typography variant="subtitle1" color="primary" gutterBottom>
                        {batch.courseName}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={batch.status?.toUpperCase()}
                        size="small"
                        color={getStatusColor(batch.status)}
                      />
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuClick(e, batch)}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {batch.description}
                  </Typography>

                  {/* Trainer Info */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ width: 32, height: 32 }}>
                      {batch.trainer.name[0]}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight="bold">
                        {batch.trainer.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Trainer • Rating: {batch.trainer.rating}/5
                      </Typography>
                    </Box>
                  </Box>

                  {/* Progress */}
                  {batch.status === 'active' && (
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2">Course Progress</Typography>
                        <Typography variant="body2" fontWeight="bold">{batch.progress}%</Typography>
                      </Box>
                      <LinearProgress variant="determinate" value={batch.progress} sx={{ height: 8, borderRadius: 4 }} />
                    </Box>
                  )}

                  {/* Schedule */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <ScheduleIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {batch.schedule.days.join(', ')} • {batch.schedule.time}
                    </Typography>
                  </Box>

                  {/* Date Range */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <CalendarIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(batch.startDate)} - {formatDate(batch.endDate)}
                    </Typography>
                  </Box>

                  {/* Stats Cards */}
                  {batch.status === 'active' && (
                    <Grid container spacing={1} sx={{ mb: 2 }}>
                      <Grid item xs={3}>
                        <Paper sx={{ p: 1, textAlign: 'center' }}>
                          <Typography variant="h6" color="primary">
                            {batch.stats.completedTasks}/{batch.stats.totalTasks}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Tasks
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={3}>
                        <Paper sx={{ p: 1, textAlign: 'center' }}>
                          <Typography variant="h6" color="success.main">
                            {batch.stats.completedTests}/{batch.stats.totalTests}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Tests
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={3}>
                        <Paper sx={{ p: 1, textAlign: 'center' }}>
                          <Typography variant="h6" color="info.main">
                            {batch.stats.attendedSessions}/{batch.stats.totalSessions}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Sessions
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={3}>
                        <Paper sx={{ p: 1, textAlign: 'center' }}>
                          <Typography variant="h6" color="warning.main">
                            {batch.stats.currentGrade}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Grade
                          </Typography>
                        </Paper>
                      </Grid>
                    </Grid>
                  )}

                  {/* Upcoming Sessions */}
                  {batch.upcomingSessions.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        Upcoming Sessions
                      </Typography>
                      <List dense sx={{ p: 0 }}>
                        {batch.upcomingSessions.slice(0, 2).map((session) => (
                          <ListItem key={session.id} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <VideoCallIcon fontSize="small" color="primary" />
                            </ListItemIcon>
                            <ListItemText
                              primary={session.title}
                              secondary={`${formatDate(session.date)} • ${session.duration} min`}
                              primaryTypographyProps={{ variant: 'body2' }}
                              secondaryTypographyProps={{ variant: 'caption' }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}

                  {/* Recent Tasks */}
                  {batch.recentTasks.length > 0 && (
                    <Box>
                      <Typography variant="subtitle2" gutterBottom>
                        Recent Tasks
                      </Typography>
                      <List dense sx={{ p: 0 }}>
                        {batch.recentTasks.slice(0, 2).map((task) => (
                          <ListItem key={task.id} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <AssignmentIcon fontSize="small" color="action" />
                            </ListItemIcon>
                            <ListItemText
                              primary={task.title}
                              secondary={`Due: ${formatDate(task.dueDate)}`}
                              primaryTypographyProps={{ variant: 'body2' }}
                              secondaryTypographyProps={{ variant: 'caption' }}
                            />
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <Chip
                                label={task.status}
                                size="small"
                                color={getTaskStatusColor(task.status)}
                                sx={{ height: 20, fontSize: '0.6rem' }}
                              />
                              {task.priority && (
                                <Chip
                                  label={task.priority}
                                  size="small"
                                  color={getPriorityColor(task.priority)}
                                  sx={{ height: 20, fontSize: '0.6rem' }}
                                />
                              )}
                            </Box>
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

      {/* Batch Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => {
          console.log('Viewing batch details:', selectedBatch)
          toast.info('Batch details view coming soon!')
          handleMenuClose()
        }}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        
        <MenuItem onClick={() => {
          console.log('Downloading batch materials:', selectedBatch)
          toast.info('Download materials feature coming soon!')
          handleMenuClose()
        }}>
          <ListItemIcon>
            <DownloadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Download Materials</ListItemText>
        </MenuItem>
        
        {selectedBatch?.upcomingSessions.length > 0 && (
          <MenuItem onClick={() => {
            console.log('Joining next session:', selectedBatch.upcomingSessions[0])
            toast.info('Joining session...')
            handleMenuClose()
          }}>
            <ListItemIcon>
              <VideoCallIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Join Next Session</ListItemText>
          </MenuItem>
        )}
      </Menu>
    </Box>
  )
}

export default StudentBatches

