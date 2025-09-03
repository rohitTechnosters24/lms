import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  IconButton,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Badge,
  Paper,
  Tab,
  Tabs,
} from '@mui/material'
import {
  VideoCall as VideoCallIcon,
  Schedule as ScheduleIcon,
  Group as GroupIcon,
  LiveTv as LiveTvIcon,
  AccessTime as AccessTimeIcon,
  QuestionAnswer as QuestionAnswerIcon,
  PlayArrow as PlayArrowIcon,
  Notifications as NotificationsIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { formatDate, formatTime } from '../../utils/helpers'
import { toast } from 'react-toastify'

const StudentDoubtSessions = () => {
  const user = useSelector(selectUser)
  const [tabValue, setTabValue] = useState(0)

  // Mock doubt sessions data
  const [doubtSessions] = useState([
    {
      id: 1,
      title: 'React Hooks Deep Dive',
      description: 'Advanced discussion on useEffect, useMemo, and custom hooks',
      batchName: 'FSWD-2024-01',
      courseName: 'Full Stack Web Development',
      trainer: 'John Smith',
      scheduledDate: '2024-01-18T16:00:00Z',
      duration: 60,
      status: 'live',
      participants: 15,
      maxParticipants: 30,
      joinLink: 'https://meet.example.com/doubt-session-1',
      questions: [
        { id: 1, question: 'How to handle cleanup in useEffect?', student: 'Alice' },
        { id: 2, question: 'When to use useMemo vs useCallback?', student: 'Bob' }
      ]
    },
    {
      id: 2,
      title: 'JavaScript Async/Await Q&A',
      description: 'Clarifying doubts about promises, async functions, and error handling',
      batchName: 'FSWD-2024-01',
      courseName: 'Full Stack Web Development',
      trainer: 'John Smith',
      scheduledDate: '2024-01-20T14:00:00Z',
      duration: 45,
      status: 'scheduled',
      participants: 8,
      maxParticipants: 25,
      joinLink: 'https://meet.example.com/doubt-session-2',
      questions: []
    },
    {
      id: 3,
      title: 'Database Design Discussion',
      description: 'Q&A on relational database design and optimization',
      batchName: 'BEND-2024-01',
      courseName: 'Backend Development with Node.js',
      trainer: 'Sarah Johnson',
      scheduledDate: '2024-01-15T10:00:00Z',
      duration: 90,
      status: 'completed',
      participants: 20,
      maxParticipants: 30,
      questions: [
        { id: 3, question: 'How to design many-to-many relationships?', student: 'Charlie' },
        { id: 4, question: 'When to use indexes?', student: 'Diana' }
      ],
      recording: 'https://example.com/recording-3'
    }
  ])

  const handleJoinSession = (session) => {
    if (session.joinLink) {
      window.open(session.joinLink, '_blank')
      toast.success('Opening session in new tab...')
    } else {
      toast.error('Join link not available')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'error'
      case 'scheduled':
        return 'primary'
      case 'completed':
        return 'success'
      default:
        return 'default'
    }
  }

  const filteredSessions = doubtSessions.filter(session => {
    if (tabValue === 0) return true
    if (tabValue === 1) return session.status === 'live'
    if (tabValue === 2) return session.status === 'scheduled'
    if (tabValue === 3) return session.status === 'completed'
    return true
  })

  const liveSessionsCount = doubtSessions.filter(s => s.status === 'live').length
  const scheduledSessionsCount = doubtSessions.filter(s => s.status === 'scheduled').length

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Doubt Sessions
        </Typography>
      </Box>

      {/* Live Sessions Alert */}
      {liveSessionsCount > 0 && (
        <Alert 
          severity="error" 
          sx={{ mb: 3 }}
          action={
            <Button 
              color="inherit" 
              size="small"
              onClick={() => {
                const liveSession = doubtSessions.find(s => s.status === 'live')
                if (liveSession) handleJoinSession(liveSession)
              }}
            >
              Join Now
            </Button>
          }
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LiveTvIcon />
            <Typography variant="body2">
              <strong>{liveSessionsCount}</strong> doubt session{liveSessionsCount > 1 ? 's' : ''} currently live!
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
                  <Typography variant="h4">{doubtSessions.length}</Typography>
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
                  <Typography variant="h4">{liveSessionsCount}</Typography>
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
                  <Typography variant="h4">{scheduledSessionsCount}</Typography>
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
                  <Typography variant="h4">
                    {doubtSessions.reduce((sum, session) => sum + session.questions.length, 0)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Questions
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
          <Tab label="All Sessions" />
          <Tab label={
            <Badge badgeContent={liveSessionsCount} color="error">
              Live
            </Badge>
          } />
          <Tab label="Scheduled" />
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
                  No sessions match your current filter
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
                      <Chip
                        label={session.status?.toUpperCase()}
                        size="small"
                        color={getStatusColor(session.status)}
                      />
                    </Box>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {session.description}
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
                      {session.trainer[0]}
                    </Avatar>
                    <Typography variant="body2" color="text.secondary">
                      {session.trainer}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <ScheduleIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(session.scheduledDate)} • {formatTime(session.scheduledDate)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <AccessTimeIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      Duration: {session.duration} minutes
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <GroupIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {session.participants}/{session.maxParticipants} participants
                    </Typography>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {session.batchName} • {session.courseName}
                  </Typography>

                  {/* Questions */}
                  {session.questions.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        Questions ({session.questions.length})
                      </Typography>
                      <List dense sx={{ p: 0 }}>
                        {session.questions.slice(0, 2).map((q) => (
                          <ListItem key={q.id} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 20 }}>
                              <QuestionAnswerIcon fontSize="small" color="primary" />
                            </ListItemIcon>
                            <ListItemText
                              primary={q.question}
                              secondary={`by ${q.student}`}
                              primaryTypographyProps={{ variant: 'caption' }}
                              secondaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                            />
                          </ListItem>
                        ))}
                        {session.questions.length > 2 && (
                          <Typography variant="caption" color="text.secondary" sx={{ ml: 2 }}>
                            +{session.questions.length - 2} more questions
                          </Typography>
                        )}
                      </List>
                    </Box>
                  )}

                  {/* Action Buttons */}
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {session.status === 'live' && (
                      <Button
                        variant="contained"
                        color="error"
                        startIcon={<LiveTvIcon />}
                        onClick={() => handleJoinSession(session)}
                        fullWidth
                      >
                        Join Live Session
                      </Button>
                    )}
                    
                    {session.status === 'scheduled' && (
                      <Button
                        variant="contained"
                        startIcon={<VideoCallIcon />}
                        onClick={() => handleJoinSession(session)}
                        fullWidth
                      >
                        Join Session
                      </Button>
                    )}
                    
                    {session.status === 'completed' && session.recording && (
                      <Button
                        variant="outlined"
                        startIcon={<PlayArrowIcon />}
                        onClick={() => {
                          window.open(session.recording, '_blank')
                          toast.info('Opening recording...')
                        }}
                        fullWidth
                      >
                        View Recording
                      </Button>
                    )}
                    
                    {session.status === 'completed' && !session.recording && (
                      <Button
                        variant="outlined"
                        disabled
                        fullWidth
                      >
                        Recording Not Available
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Upcoming Sessions Info */}
      {scheduledSessionsCount > 0 && (
        <Paper sx={{ p: 2, mt: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <NotificationsIcon color="primary" />
            <Typography variant="h6">Upcoming Sessions</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            You have {scheduledSessionsCount} upcoming doubt session{scheduledSessionsCount > 1 ? 's' : ''}. 
            Make sure to join on time and prepare your questions in advance.
          </Typography>
        </Paper>
      )}
    </Box>
  )
}

export default StudentDoubtSessions

