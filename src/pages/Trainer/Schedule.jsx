import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Paper,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material'
import {
  Add as AddIcon,
  Event as EventIcon,
  AccessTime as TimeIcon,
  LocationOn as LocationIcon,
  Group as GroupIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  School as SchoolIcon,
  Today as TodayIcon,
  CalendarMonth as CalendarIcon,
  VideoCall,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate, formatTime } from '../../utils/helpers'
import { toast } from 'react-toastify'

const TrainerSchedule = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)

  const [tabValue, setTabValue] = useState(0)
  const [createDialog, setCreateDialog] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  // Mock schedule data
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      title: 'React Fundamentals',
      type: 'lecture',
      batch: 'Web Dev Batch 1',
      date: '2024-01-20',
      startTime: '09:00',
      endTime: '11:00',
      location: 'Room A1',
      isOnline: false,
      students: 25,
      status: 'scheduled'
    },
    {
      id: 2,
      title: 'JavaScript Advanced',
      type: 'lab',
      batch: 'Web Dev Batch 2',
      date: '2024-01-20',
      startTime: '11:00',
      endTime: '13:00',
      location: 'Online',
      isOnline: true,
      students: 20,
      status: 'ongoing'
    },
    {
      id: 3,
      title: 'Doubt Session',
      type: 'doubt_session',
      batch: 'All Batches',
      date: '2024-01-20',
      startTime: '14:00',
      endTime: '15:00',
      location: 'Online',
      isOnline: true,
      students: 45,
      status: 'scheduled'
    },
    {
      id: 4,
      title: 'Project Review',
      type: 'assessment',
      batch: 'Web Dev Batch 1',
      date: '2024-01-20',
      startTime: '16:00',
      endTime: '18:00',
      location: 'Room B2',
      isOnline: false,
      students: 25,
      status: 'scheduled'
    }
  ])

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  } = useForm(
    {
      title: '',
      type: 'lecture',
      batch: '',
      date: selectedDate,
      startTime: '',
      endTime: '',
      location: '',
      isOnline: false,
      description: '',
    },
    {
      title: [validationRules.required('Title is required')],
      type: [validationRules.required('Type is required')],
      batch: [validationRules.required('Batch is required')],
      date: [validationRules.required('Date is required')],
      startTime: [validationRules.required('Start time is required')],
      endTime: [validationRules.required('End time is required')],
    }
  )

  const handleCreateSchedule = async (formData) => {
    try {
      // TODO: Implement schedule creation API
      console.log('Creating schedule:', formData)
      
      const newSchedule = {
        id: schedules.length + 1,
        ...formData,
        students: Math.floor(Math.random() * 30) + 15,
        status: 'scheduled'
      }
      
      setSchedules([...schedules, newSchedule])
      toast.success('Schedule created successfully!')
      setCreateDialog(false)
      reset()
    } catch (error) {
      toast.error('Failed to create schedule')
      console.error('Schedule creation error:', error)
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'lecture':
        return <SchoolIcon />
      case 'lab':
        return <EventIcon />
      case 'doubt_session':
        return <VideoCall />
      case 'assessment':
        return <EditIcon />
      default:
        return <EventIcon />
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'lecture':
        return 'primary'
      case 'lab':
        return 'success'
      case 'doubt_session':
        return 'warning'
      case 'assessment':
        return 'error'
      default:
        return 'default'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'primary'
      case 'ongoing':
        return 'success'
      case 'completed':
        return 'default'
      case 'cancelled':
        return 'error'
      default:
        return 'default'
    }
  }

  const getTodaySchedule = () => {
    const today = new Date().toISOString().split('T')[0]
    return schedules.filter(schedule => schedule.date === today)
  }

  const getWeekSchedule = () => {
    const today = new Date()
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()))
    const endOfWeek = new Date(today.setDate(today.getDate() - today.getDay() + 6))
    
    return schedules.filter(schedule => {
      const scheduleDate = new Date(schedule.date)
      return scheduleDate >= startOfWeek && scheduleDate <= endOfWeek
    })
  }

  const renderScheduleCard = (schedule) => (
    <Card key={schedule.id} sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: `${getTypeColor(schedule.type)}.main` }}>
              {getTypeIcon(schedule.type)}
            </Avatar>
            <Box>
              <Typography variant="h6" component="h3">
                {schedule.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {schedule.batch}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip
              label={schedule.type.replace('_', ' ')}
              size="small"
              color={getTypeColor(schedule.type)}
              sx={{ textTransform: 'capitalize' }}
            />
            <Chip
              label={schedule.status}
              size="small"
              color={getStatusColor(schedule.status)}
              variant={schedule.status === 'ongoing' ? 'filled' : 'outlined'}
              sx={{ textTransform: 'capitalize' }}
            />
          </Box>
        </Box>

        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TimeIcon fontSize="small" color="action" />
              <Typography variant="body2">
                {schedule.startTime} - {schedule.endTime}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationIcon fontSize="small" color="action" />
              <Typography variant="body2">
                {schedule.location}
                {schedule.isOnline && (
                  <Chip label="Online" size="small" sx={{ ml: 1 }} />
                )}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <GroupIcon fontSize="small" color="action" />
              <Typography variant="body2">
                {schedule.students} students
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', gap: 1 }}>
          {schedule.status === 'scheduled' && (
            <Button variant="contained" size="small">
              Start Class
            </Button>
          )}
          {schedule.status === 'ongoing' && (
            <Button variant="contained" color="success" size="small">
              Join Class
            </Button>
          )}
          <Button variant="outlined" size="small">
            Edit
          </Button>
          <Button variant="outlined" color="error" size="small">
            Cancel
          </Button>
        </Box>
      </CardContent>
    </Card>
  )

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          My Schedule
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => setCreateDialog(true)}
        >
          Schedule Class
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <TodayIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {getTodaySchedule().length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Today's Classes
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
                  <VideoCall />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {schedules.filter(s => s.status === 'ongoing').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Ongoing Classes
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
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <CalendarIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {getWeekSchedule().length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    This Week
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
                <Avatar sx={{ bgcolor: 'warning.main' }}>
                  <GroupIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {schedules.reduce((total, schedule) => total + schedule.students, 0)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Students
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Schedule Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="Today" />
            <Tab label="This Week" />
            <Tab label="All Schedule" />
          </Tabs>
        </Box>

        <CardContent>
          {/* Today's Schedule */}
          {tabValue === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Today's Classes ({getTodaySchedule().length})
              </Typography>
              {getTodaySchedule().length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <EventIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    No classes scheduled for today
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Enjoy your free day!
                  </Typography>
                </Box>
              ) : (
                getTodaySchedule().map(renderScheduleCard)
              )}
            </Box>
          )}

          {/* This Week's Schedule */}
          {tabValue === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                This Week's Classes ({getWeekSchedule().length})
              </Typography>
              {getWeekSchedule().length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <CalendarIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    No classes scheduled this week
                  </Typography>
                </Box>
              ) : (
                getWeekSchedule().map(renderScheduleCard)
              )}
            </Box>
          )}

          {/* All Schedule */}
          {tabValue === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                All Scheduled Classes ({schedules.length})
              </Typography>
              {schedules.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <EventIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    No classes scheduled
                  </Typography>
                  <Button 
                    variant="contained" 
                    startIcon={<AddIcon />}
                    onClick={() => setCreateDialog(true)}
                    sx={{ mt: 2 }}
                  >
                    Schedule Your First Class
                  </Button>
                </Box>
              ) : (
                schedules.map(renderScheduleCard)
              )}
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Create Schedule Dialog */}
      <Dialog open={createDialog} onClose={() => setCreateDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Schedule New Class</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Class Title"
                  value={values.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  onBlur={() => handleBlur('title')}
                  error={touched.title && !!errors.title}
                  helperText={touched.title && errors.title}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Class Type"
                  value={values.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                  onBlur={() => handleBlur('type')}
                  error={touched.type && !!errors.type}
                  helperText={touched.type && errors.type}
                >
                  <MenuItem value="lecture">Lecture</MenuItem>
                  <MenuItem value="lab">Lab Session</MenuItem>
                  <MenuItem value="doubt_session">Doubt Session</MenuItem>
                  <MenuItem value="assessment">Assessment</MenuItem>
                </TextField>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Batch"
                  value={values.batch}
                  onChange={(e) => handleChange('batch', e.target.value)}
                  onBlur={() => handleBlur('batch')}
                  error={touched.batch && !!errors.batch}
                  helperText={touched.batch && errors.batch}
                >
                  <MenuItem value="Web Dev Batch 1">Web Dev Batch 1</MenuItem>
                  <MenuItem value="Web Dev Batch 2">Web Dev Batch 2</MenuItem>
                  <MenuItem value="Mobile Dev Batch">Mobile Dev Batch</MenuItem>
                  <MenuItem value="All Batches">All Batches</MenuItem>
                </TextField>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  value={values.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  onBlur={() => handleBlur('date')}
                  error={touched.date && !!errors.date}
                  helperText={touched.date && errors.date}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Start Time"
                  type="time"
                  value={values.startTime}
                  onChange={(e) => handleChange('startTime', e.target.value)}
                  onBlur={() => handleBlur('startTime')}
                  error={touched.startTime && !!errors.startTime}
                  helperText={touched.startTime && errors.startTime}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="End Time"
                  type="time"
                  value={values.endTime}
                  onChange={(e) => handleChange('endTime', e.target.value)}
                  onBlur={() => handleBlur('endTime')}
                  error={touched.endTime && !!errors.endTime}
                  helperText={touched.endTime && errors.endTime}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Location/Meeting Link"
                  value={values.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  placeholder="Room number or online meeting link"
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description (Optional)"
                  multiline
                  rows={3}
                  value={values.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Class description, topics to cover, etc."
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleSubmit(handleCreateSchedule)}
          >
            Schedule Class
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default TrainerSchedule

