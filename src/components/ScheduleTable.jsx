import React, { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Grid,
} from '@mui/material'
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Schedule as ScheduleIcon,
  PlayArrow as PlayIcon,
  Quiz as QuizIcon,
} from '@mui/icons-material'
import { useForm, validationRules } from '../hooks/useForm'
import { formatDate, formatTime } from '../utils/helpers'
import { SCHEDULE_TYPES, TIME_SLOTS, DAYS_OF_WEEK } from '../utils/constants'

const ScheduleTable = ({
  schedules = [],
  onAdd,
  onEdit,
  onDelete,
  canEdit = false,
  loading = false,
}) => {
  const [openDialog, setOpenDialog] = useState(false)
  const [editingSchedule, setEditingSchedule] = useState(null)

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
      description: '',
      date: '',
      startTime: '',
      endTime: '',
      type: '',
      batchId: '',
      location: '',
    },
    {
      title: [validationRules.required('Title is required')],
      date: [validationRules.required('Date is required')],
      startTime: [validationRules.required('Start time is required')],
      endTime: [validationRules.required('End time is required')],
      type: [validationRules.required('Type is required')],
    }
  )

  const handleOpenDialog = (schedule = null) => {
    setEditingSchedule(schedule)
    if (schedule) {
      Object.keys(values).forEach(key => {
        handleChange(key, schedule[key] || '')
      })
    } else {
      reset()
    }
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
    setEditingSchedule(null)
    reset()
  }

  const onSubmit = async (formData) => {
    try {
      if (editingSchedule) {
        await onEdit(editingSchedule.id, formData)
      } else {
        await onAdd(formData)
      }
      handleCloseDialog()
    } catch (error) {
      console.error('Schedule operation failed:', error)
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case SCHEDULE_TYPES.LECTURE:
        return <ScheduleIcon fontSize="small" />
      case SCHEDULE_TYPES.LAB:
        return <PlayIcon fontSize="small" />
      case SCHEDULE_TYPES.ASSESSMENT:
        return <QuizIcon fontSize="small" />
      default:
        return <ScheduleIcon fontSize="small" />
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case SCHEDULE_TYPES.LECTURE:
        return 'primary'
      case SCHEDULE_TYPES.LAB:
        return 'success'
      case SCHEDULE_TYPES.ASSESSMENT:
        return 'error'
      case SCHEDULE_TYPES.DOUBT_SESSION:
        return 'warning'
      default:
        return 'default'
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Schedule</Typography>
        {canEdit && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            Add Schedule
          </Button>
        )}
      </Box>

      {/* Schedule Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date & Time</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Batch</TableCell>
              <TableCell>Location</TableCell>
              {canEdit && <TableCell align="center">Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {schedules.length === 0 ? (
              <TableRow>
                <TableCell colSpan={canEdit ? 6 : 5} align="center">
                  <Typography variant="body2" color="text.secondary">
                    No schedule items found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              schedules.map((schedule) => (
                <TableRow key={schedule.id} hover>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight="medium">
                        {formatDate(schedule.date)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight="medium">
                        {schedule.title}
                      </Typography>
                      {schedule.description && (
                        <Typography variant="caption" color="text.secondary">
                          {schedule.description}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={getTypeIcon(schedule.type)}
                      label={schedule.type?.replace('_', ' ')}
                      size="small"
                      color={getTypeColor(schedule.type)}
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {schedule.batch?.name || 'All Batches'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {schedule.location || 'Online'}
                    </Typography>
                  </TableCell>
                  {canEdit && (
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        onClick={() => handleOpenDialog(schedule)}
                        sx={{ mr: 1 }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete && onDelete(schedule.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Schedule Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {editingSchedule ? 'Edit Schedule' : 'Add Schedule'}
        </DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Title"
                  value={values.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  onBlur={() => handleBlur('title')}
                  error={touched.title && !!errors.title}
                  helperText={touched.title && errors.title}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={2}
                  value={values.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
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

              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  select
                  label="Start Time"
                  value={values.startTime}
                  onChange={(e) => handleChange('startTime', e.target.value)}
                  onBlur={() => handleBlur('startTime')}
                  error={touched.startTime && !!errors.startTime}
                  helperText={touched.startTime && errors.startTime}
                >
                  {TIME_SLOTS.map((time) => (
                    <MenuItem key={time} value={time}>
                      {time}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  select
                  label="End Time"
                  value={values.endTime}
                  onChange={(e) => handleChange('endTime', e.target.value)}
                  onBlur={() => handleBlur('endTime')}
                  error={touched.endTime && !!errors.endTime}
                  helperText={touched.endTime && errors.endTime}
                >
                  {TIME_SLOTS.map((time) => (
                    <MenuItem key={time} value={time}>
                      {time}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Type"
                  value={values.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                  onBlur={() => handleBlur('type')}
                  error={touched.type && !!errors.type}
                  helperText={touched.type && errors.type}
                >
                  {Object.values(SCHEDULE_TYPES).map((type) => (
                    <MenuItem key={type} value={type}>
                      {type.replace('_', ' ').toUpperCase()}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Location"
                  value={values.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                  placeholder="Online, Room 101, etc."
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => handleSubmit(onSubmit)}
            disabled={loading}
          >
            {editingSchedule ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default ScheduleTable




