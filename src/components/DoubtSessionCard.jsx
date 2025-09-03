import React, { useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Button,
  Box,
  Avatar,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Badge,
} from '@mui/material'
import {
  VideoCall as VideoCallIcon,
  Schedule as ScheduleIcon,
  Group as GroupIcon,
  Person as PersonIcon,
  Message as MessageIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayIcon,
  Stop as StopIcon,
} from '@mui/icons-material'
import { formatDate, formatTime } from '../utils/helpers'
import { useAuth } from '../hooks/useAuth'

const DoubtSessionCard = ({
  session,
  onJoin,
  onCreate,
  onEdit,
  onDelete,
  onStart,
  onEnd,
  showCreateForm = false,
}) => {
  const { user } = useAuth()
  const [createDialog, setCreateDialog] = useState(false)
  const [sessionTitle, setSessionTitle] = useState('')
  const [sessionDescription, setSessionDescription] = useState('')
  const [sessionDate, setSessionDate] = useState('')
  const [sessionTime, setSessionTime] = useState('')
  const [timeUntilSession, setTimeUntilSession] = useState('')

  useEffect(() => {
    if (session?.scheduledAt) {
      const updateCountdown = () => {
        const now = new Date()
        const sessionTime = new Date(session.scheduledAt)
        const timeDiff = sessionTime.getTime() - now.getTime()

        if (timeDiff > 0) {
          const hours = Math.floor(timeDiff / (1000 * 60 * 60))
          const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60))
          
          if (hours > 0) {
            setTimeUntilSession(`${hours}h ${minutes}m`)
          } else {
            setTimeUntilSession(`${minutes}m`)
          }
        } else {
          setTimeUntilSession('Session started')
        }
      }

      updateCountdown()
      const interval = setInterval(updateCountdown, 60000) // Update every minute

      return () => clearInterval(interval)
    }
  }, [session?.scheduledAt])

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'primary'
      case 'live':
        return 'success'
      case 'completed':
        return 'default'
      case 'cancelled':
        return 'error'
      default:
        return 'default'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'scheduled':
        return <ScheduleIcon />
      case 'live':
        return <VideoCallIcon />
      case 'completed':
        return <MessageIcon />
      case 'cancelled':
        return <DeleteIcon />
      default:
        return <ScheduleIcon />
    }
  }

  const handleCreateSession = async () => {
    if (!sessionTitle.trim() || !sessionDate || !sessionTime) return

    const scheduledAt = new Date(`${sessionDate}T${sessionTime}`)
    
    try {
      await onCreate({
        title: sessionTitle,
        description: sessionDescription,
        scheduledAt: scheduledAt.toISOString(),
      })
      setCreateDialog(false)
      setSessionTitle('')
      setSessionDescription('')
      setSessionDate('')
      setSessionTime('')
    } catch (error) {
      console.error('Failed to create doubt session:', error)
    }
  }

  const isTrainer = user?.role === 'trainer'
  const isLive = session?.status === 'live'
  const isScheduled = session?.status === 'scheduled'
  const canJoin = session?.status === 'live' || (session?.status === 'scheduled' && new Date(session.scheduledAt) <= new Date())

  // Create session form
  if (showCreateForm) {
    return (
      <>
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
            <Avatar sx={{ mx: 'auto', mb: 2, bgcolor: 'primary.light', width: 56, height: 56 }}>
              <AddIcon sx={{ fontSize: 30 }} />
            </Avatar>
            <Typography variant="h6" gutterBottom>
              Schedule Doubt Session
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Create a new doubt session for students to ask questions and get help.
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setCreateDialog(true)}
              sx={{ mt: 2 }}
            >
              Create Session
            </Button>
          </CardContent>
        </Card>

        {/* Create Session Dialog */}
        <Dialog open={createDialog} onClose={() => setCreateDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Create Doubt Session</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Session Title"
              value={sessionTitle}
              onChange={(e) => setSessionTitle(e.target.value)}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={sessionDescription}
              onChange={(e) => setSessionDescription(e.target.value)}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Date"
              type="date"
              value={sessionDate}
              onChange={(e) => setSessionDate(e.target.value)}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
            <TextField
              fullWidth
              label="Time"
              type="time"
              value={sessionTime}
              onChange={(e) => setSessionTime(e.target.value)}
              margin="normal"
              InputLabelProps={{ shrink: true }}
              required
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
            <Button 
              variant="contained" 
              onClick={handleCreateSession}
              disabled={!sessionTitle.trim() || !sessionDate || !sessionTime}
            >
              Create Session
            </Button>
          </DialogActions>
        </Dialog>
      </>
    )
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        {/* Session Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="h3" gutterBottom>
              {session.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Chip
                icon={getStatusIcon(session.status)}
                label={session.status}
                size="small"
                color={getStatusColor(session.status)}
                sx={{ textTransform: 'capitalize' }}
              />
              {isLive && (
                <Chip
                  label="LIVE"
                  size="small"
                  color="error"
                  sx={{ animation: 'pulse 2s infinite' }}
                />
              )}
            </Box>
          </Box>
          
          <Avatar sx={{ bgcolor: isLive ? 'success.main' : 'primary.light' }}>
            <VideoCallIcon />
          </Avatar>
        </Box>

        {/* Session Details */}
        {session.description && (
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {session.description}
          </Typography>
        )}

        <Box sx={{ mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <ScheduleIcon fontSize="small" color="action" />
            <Typography variant="body2">
              {formatDate(session.scheduledAt)} at {formatTime(session.scheduledAt)}
            </Typography>
          </Box>
          
          {session.trainer && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <PersonIcon fontSize="small" color="action" />
              <Typography variant="body2">
                {session.trainer.name}
              </Typography>
            </Box>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <GroupIcon fontSize="small" color="action" />
            <Typography variant="body2">
              {session.participants?.length || 0} participants
            </Typography>
          </Box>

          {timeUntilSession && session.status === 'scheduled' && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ScheduleIcon fontSize="small" color="warning" />
              <Typography variant="body2" color="warning.main" fontWeight="medium">
                {timeUntilSession === 'Session started' ? 'Session started' : `Starts in ${timeUntilSession}`}
              </Typography>
            </Box>
          )}
        </Box>

        {/* Active Participants (for live sessions) */}
        {isLive && session.participants && session.participants.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Active Participants
            </Typography>
            <List dense>
              {session.participants.slice(0, 3).map((participant) => (
                <ListItem key={participant.id} sx={{ px: 0 }}>
                  <ListItemAvatar>
                    <Badge
                      color="success"
                      variant="dot"
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    >
                      <Avatar sx={{ width: 32, height: 32 }}>
                        {participant.name.charAt(0)}
                      </Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={participant.name}
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItem>
              ))}
              {session.participants.length > 3 && (
                <Typography variant="caption" color="text.secondary">
                  +{session.participants.length - 3} more
                </Typography>
              )}
            </List>
          </Box>
        )}
      </CardContent>

      <Divider />

      {/* Action Buttons */}
      <CardActions sx={{ justifyContent: 'space-between', px: 2, py: 1.5 }}>
        <Box>
          {isTrainer && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {isScheduled && (
                <IconButton
                  size="small"
                  color="success"
                  onClick={() => onStart && onStart(session.id)}
                  title="Start Session"
                >
                  <PlayIcon />
                </IconButton>
              )}
              
              {isLive && (
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => onEnd && onEnd(session.id)}
                  title="End Session"
                >
                  <StopIcon />
                </IconButton>
              )}
              
              <IconButton
                size="small"
                onClick={() => onEdit && onEdit(session.id)}
                title="Edit Session"
              >
                <EditIcon />
              </IconButton>
              
              <IconButton
                size="small"
                color="error"
                onClick={() => onDelete && onDelete(session.id)}
                title="Delete Session"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          )}
        </Box>

        <Button
          variant={canJoin ? "contained" : "outlined"}
          size="small"
          startIcon={<VideoCallIcon />}
          onClick={() => onJoin && onJoin(session.id)}
          disabled={!canJoin}
          color={isLive ? "success" : "primary"}
        >
          {isLive ? 'Join Now' : canJoin ? 'Join' : 'Not Started'}
        </Button>
      </CardActions>
    </Card>
  )
}

export default DoubtSessionCard




