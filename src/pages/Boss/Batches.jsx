import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Grid,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Avatar,
  IconButton,
  Menu,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
} from '@mui/material'
import {
  Add as AddIcon,
  Business as BusinessIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material'
import { 
  fetchAllBatches, 
  createBatch, 
  assignTrainer, 
  selectBatches, 
  selectBatchesLoading 
} from '../../store/slices/courseSlice'
import { fetchCourses, selectCourses } from '../../store/slices/courseSlice'
import { fetchTrainers, selectTrainers } from '../../store/slices/userSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate } from '../../utils/helpers'
import { BATCH_STATUS } from '../../utils/constants'

const Batches = () => {
  const dispatch = useDispatch()
  const batches = useSelector(selectBatches)
  const courses = useSelector(selectCourses)
  const trainers = useSelector(selectTrainers)
  const loading = useSelector(selectBatchesLoading)

  const [createDialog, setCreateDialog] = useState(false)
  const [assignDialog, setAssignDialog] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedBatch, setSelectedBatch] = useState(null)
  const [selectedTrainer, setSelectedTrainer] = useState('')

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
      name: '',
      courseId: '',
      startDate: '',
      endDate: '',
      capacity: '',
      description: '',
    },
    {
      name: [validationRules.required('Batch name is required')],
      courseId: [validationRules.required('Course is required')],
      startDate: [validationRules.required('Start date is required')],
      endDate: [validationRules.required('End date is required')],
      capacity: [validationRules.required('Capacity is required')],
    }
  )

  useEffect(() => {
    dispatch(fetchAllBatches())
    dispatch(fetchCourses())
    dispatch(fetchTrainers())
    
    // Debug: Check if trainers are loaded
    console.log('Trainers:', trainers)
  }, [dispatch])
  
  // Additional debug effect for trainers
  useEffect(() => {
    console.log('Trainers updated:', trainers)
  }, [trainers])

  const handleCreateBatch = async (formData) => {
    await dispatch(createBatch(formData))
    setCreateDialog(false)
    reset()
    dispatch(fetchAllBatches())
  }

  const handleAssignTrainer = async () => {
    console.log('Assign Trainer Called:', { selectedBatch, selectedTrainer })
    
    if (selectedBatch && selectedTrainer) {
      try {
        console.log('Dispatching assignTrainer with:', { 
          batchId: selectedBatch.id, 
          trainerId: selectedTrainer 
        })
        
        await dispatch(assignTrainer({ batchId: selectedBatch.id, trainerId: selectedTrainer }))
        setAssignDialog(false)
        setSelectedBatch(null)
        setSelectedTrainer('')
        dispatch(fetchAllBatches())
      } catch (error) {
        console.error('Trainer assignment failed:', error)
      }
    } else {
      console.log('Missing data:', { 
        selectedBatch: !!selectedBatch, 
        selectedTrainer: !!selectedTrainer 
      })
    }
  }

  const handleMenuOpen = (event, batch) => {
    setAnchorEl(event.currentTarget)
    setSelectedBatch(batch)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedBatch(null)
  }

  const openAssignDialog = () => {
    setAssignDialog(true)
    handleMenuClose()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case BATCH_STATUS.UPCOMING:
        return 'primary'
      case BATCH_STATUS.ONGOING:
        return 'success'
      case BATCH_STATUS.COMPLETED:
        return 'default'
      case BATCH_STATUS.CANCELLED:
        return 'error'
      default:
        return 'default'
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Batches Management
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => setCreateDialog(true)}
        >
          Create Batch
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <BusinessIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {Array.isArray(batches) ? batches.length : 0}
                  </Typography>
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
                <Avatar sx={{ bgcolor: 'success.main' }}>
                  <PeopleIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {Array.isArray(batches) ? batches.filter(b => b.status === 'ongoing').length : 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Batches
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Batches Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Batch Name</TableCell>
                  <TableCell>Course</TableCell>
                  <TableCell>Trainer</TableCell>
                  <TableCell>Students</TableCell>
                  <TableCell>Duration</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(batches) && batches.map((batch) => (
                  <TableRow key={batch.id} hover>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          {batch.name}
                        </Typography>
                        {batch.description && (
                          <Typography variant="caption" color="text.secondary">
                            {batch.description}
                          </Typography>
                        )}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {batch.course?.name || 'N/A'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {batch.trainer ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
                            {batch.trainer.name?.charAt(0)}
                          </Avatar>
                          <Typography variant="body2">
                            {batch.trainer.name}
                          </Typography>
                        </Box>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          Not assigned
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {batch.enrolledCount || 0}/{batch.capacity}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {formatDate(batch.startDate)} - {formatDate(batch.endDate)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={batch.status || 'upcoming'}
                        size="small"
                        color={getStatusColor(batch.status)}
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <IconButton size="small" onClick={(e) => handleMenuOpen(e, batch)}>
                        <MoreVertIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Create Batch Dialog */}
      <Dialog open={createDialog} onClose={() => setCreateDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Batch</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Batch Name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  error={touched.name && !!errors.name}
                  helperText={touched.name && errors.name}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  label="Course"
                  value={values.courseId}
                  onChange={(e) => handleChange('courseId', e.target.value)}
                  onBlur={() => handleBlur('courseId')}
                  error={touched.courseId && !!errors.courseId}
                  helperText={touched.courseId && errors.courseId}
                >
                  {Array.isArray(courses) && courses.map((course) => (
                    <MenuItem key={course.id} value={course.id}>
                      {course.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Start Date"
                  type="date"
                  value={values.startDate}
                  onChange={(e) => handleChange('startDate', e.target.value)}
                  onBlur={() => handleBlur('startDate')}
                  error={touched.startDate && !!errors.startDate}
                  helperText={touched.startDate && errors.startDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="End Date"
                  type="date"
                  value={values.endDate}
                  onChange={(e) => handleChange('endDate', e.target.value)}
                  onBlur={() => handleBlur('endDate')}
                  error={touched.endDate && !!errors.endDate}
                  helperText={touched.endDate && errors.endDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Capacity"
                  type="number"
                  value={values.capacity}
                  onChange={(e) => handleChange('capacity', e.target.value)}
                  onBlur={() => handleBlur('capacity')}
                  error={touched.capacity && !!errors.capacity}
                  helperText={touched.capacity && errors.capacity}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description (Optional)"
                  multiline
                  rows={2}
                  value={values.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleSubmit(handleCreateBatch)}
            disabled={loading}
          >
            Create Batch
          </Button>
        </DialogActions>
      </Dialog>

      {/* Assign Trainer Dialog */}
      <Dialog open={assignDialog} onClose={() => setAssignDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Assign Trainer</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Typography variant="body2" gutterBottom>
              Batch: {selectedBatch?.name}
            </Typography>
            
            <TextField
              fullWidth
              select
              label="Select Trainer"
              value={selectedTrainer}
              onChange={(e) => setSelectedTrainer(e.target.value)}
              margin="normal"
              helperText={
                !Array.isArray(trainers) || trainers.length === 0 
                  ? "No trainers available" 
                  : `${trainers.length} trainers found`
              }
            >
              {Array.isArray(trainers) && trainers.length > 0 ? (
                trainers.map((trainer) => (
                  <MenuItem key={trainer.id} value={trainer.id}>
                    {trainer.name} - {trainer.email}
                  </MenuItem>
                ))
              ) : (
                <MenuItem value="" disabled>
                  No trainers available
                </MenuItem>
              )}
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleAssignTrainer}
            disabled={!selectedTrainer || loading}
          >
            {loading ? 'Assigning...' : 'Assign Trainer'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Batch Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={openAssignDialog}>
          <PersonIcon sx={{ mr: 1 }} fontSize="small" />
          Assign Trainer
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <PeopleIcon sx={{ mr: 1 }} fontSize="small" />
          Manage Students
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          Edit Batch
        </MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" />
          Delete Batch
        </MenuItem>
      </Menu>
    </Box>
  )
}

export default Batches

  