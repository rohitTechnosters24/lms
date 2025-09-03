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
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material'
import {
  Groups as GroupsIcon,
  Schedule as ScheduleIcon,
  Assignment as AssignmentIcon,
  MoreVert as MoreVertIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material'
import { 
  fetchBatches, 
  selectBatches, 
  selectBatchesLoading 
} from '../../store/slices/courseSlice'
import { selectUser } from '../../store/slices/authSlice'
import { formatDate } from '../../utils/helpers'
import { BATCH_STATUS } from '../../utils/constants'
import { toast } from 'react-toastify'

const TrainerBatches = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const batches = useSelector(selectBatches)
  const loading = useSelector(selectBatchesLoading)

  const [selectedBatch, setSelectedBatch] = useState(null)
  const [detailsDialog, setDetailsDialog] = useState(false)
  const [studentsDialog, setStudentsDialog] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)

  useEffect(() => {
    // Fetch batches assigned to this trainer
    if (user?.id) {
      dispatch(fetchBatches())
    }
  }, [dispatch, user])

  // Filter batches assigned to current trainer
  const myBatches = Array.isArray(batches) 
    ? batches.filter(batch => batch.trainerId === user?.id || batch.trainer?.id === user?.id)
    : []

  const handleMenuOpen = (event, batch) => {
    setAnchorEl(event.currentTarget)
    setSelectedBatch(batch)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedBatch(null)
  }

  const handleViewDetails = () => {
    setDetailsDialog(true)
    handleMenuClose()
  }

  const handleViewStudents = () => {
    setStudentsDialog(true)
    handleMenuClose()
  }

  const handleStartClass = (batch) => {
    toast.info(`Starting class for ${batch.name}`)
    // TODO: Implement start class functionality
    console.log('Starting class for batch:', batch)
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

  const getProgressPercentage = (batch) => {
    if (!batch.startDate || !batch.endDate) return 0
    
    const start = new Date(batch.startDate)
    const end = new Date(batch.endDate)
    const now = new Date()
    
    if (now < start) return 0
    if (now > end) return 100
    
    const total = end - start
    const elapsed = now - start
    
    return Math.round((elapsed / total) * 100)
  }

  const getAttendanceRate = (batch) => {
    // Mock attendance calculation
    return Math.floor(Math.random() * 20) + 80 // 80-100%
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          My Batches
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {myBatches.length} batches assigned
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <GroupsIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {myBatches.length}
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
                  <CheckCircleIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {myBatches.filter(b => b.status === 'ongoing').length}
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
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <PersonIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {myBatches.reduce((total, batch) => total + (batch.enrolledCount || 0), 0)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Students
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
                  <TrendingUpIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {myBatches.length > 0 
                      ? Math.round(myBatches.reduce((total, batch) => total + getAttendanceRate(batch), 0) / myBatches.length)
                      : 0}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Attendance
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Batches Grid */}
      {myBatches.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <GroupsIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No Batches Assigned
            </Typography>
            <Typography variant="body2" color="text.secondary">
              You haven't been assigned to any batches yet.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {myBatches.map((batch) => {
            const progress = getProgressPercentage(batch)
            const attendance = getAttendanceRate(batch)
            
            return (
              <Grid item xs={12} md={6} lg={4} key={batch.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    {/* Batch Header */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" component="h3" gutterBottom>
                          {batch.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {batch.course?.name}
                        </Typography>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Chip
                          label={batch.status || 'upcoming'}
                          size="small"
                          color={getStatusColor(batch.status)}
                          sx={{ textTransform: 'capitalize' }}
                        />
                        <IconButton size="small" onClick={(e) => handleMenuOpen(e, batch)}>
                          <MoreVertIcon />
                        </IconButton>
                      </Box>
                    </Box>

                    {/* Batch Stats */}
                    <Grid container spacing={2} sx={{ mb: 2 }}>
                      <Grid item xs={6}>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="h6" color="primary">
                            {batch.enrolledCount || 0}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Students
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="h6" color="success.main">
                            {attendance}%
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Attendance
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>

                    {/* Progress Bar */}
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Progress
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {progress}%
                        </Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={progress} 
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>

                    {/* Batch Duration */}
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(batch.startDate)} - {formatDate(batch.endDate)}
                    </Typography>
                  </CardContent>

                  {/* Action Buttons */}
                  <CardContent sx={{ pt: 0 }}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<ScheduleIcon />}
                        onClick={() => handleStartClass(batch)}
                        disabled={batch.status !== 'ongoing'}
                        fullWidth
                      >
                        Start Class
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          setSelectedBatch(batch)
                          handleViewStudents()
                        }}
                        fullWidth
                      >
                        View Students
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      )}

      {/* Batch Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleViewDetails}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          View Details
        </MenuItem>
        <MenuItem onClick={handleViewStudents}>
          <PersonIcon sx={{ mr: 1 }} fontSize="small" />
          Manage Students
        </MenuItem>
        <MenuItem onClick={() => {
          handleMenuClose()
          toast.info(`Creating schedule for ${selectedBatch?.name}`)
        }}>
          <ScheduleIcon sx={{ mr: 1 }} fontSize="small" />
          Schedule Class
        </MenuItem>
      </Menu>

      {/* Batch Details Dialog */}
      <Dialog open={detailsDialog} onClose={() => setDetailsDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Batch Details</DialogTitle>
        <DialogContent>
          {selectedBatch && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Batch Name"
                  value={selectedBatch.name}
                  disabled
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Course"
                  value={selectedBatch.course?.name || 'N/A'}
                  disabled
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Start Date"
                  value={formatDate(selectedBatch.startDate)}
                  disabled
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="End Date"
                  value={formatDate(selectedBatch.endDate)}
                  disabled
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Capacity"
                  value={selectedBatch.capacity}
                  disabled
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Enrolled Students"
                  value={selectedBatch.enrolledCount || 0}
                  disabled
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  value={selectedBatch.description || 'No description'}
                  disabled
                  multiline
                  rows={3}
                  margin="normal"
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Students Dialog */}
      <Dialog open={studentsDialog} onClose={() => setStudentsDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Batch Students</DialogTitle>
        <DialogContent>
          {selectedBatch && (
            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {selectedBatch.name} - {selectedBatch.enrolledCount || 0} students
              </Typography>
              
              {/* Mock student list */}
              <List>
                {[1, 2, 3, 4, 5].map((studentId) => (
                  <ListItem key={studentId}>
                    <ListItemAvatar>
                      <Avatar>
                        S{studentId}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`Student ${studentId}`}
                      secondary={`student${studentId}@example.com`}
                    />
                    <ListItemSecondaryAction>
                      <Chip 
                        label="Active" 
                        size="small" 
                        color="success" 
                      />
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
              
              {selectedBatch.enrolledCount === 0 && (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
                  No students enrolled yet
                </Typography>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStudentsDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default TrainerBatches

