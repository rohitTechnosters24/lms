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
  Tooltip,
  Tab,
  Tabs,
  Paper,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  Group as GroupIcon,
  Visibility as VisibilityIcon,
  GetApp as DownloadIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material'
import { selectUser } from '../../store/slices/authSlice'
import { 
  fetchTasks, 
  createTask, 
  updateTask, 
  deleteTask,
  selectTasks, 
  selectTasksLoading, 
  selectTasksError 
} from '../../store/slices/taskSlice'
import { 
  fetchCourses, 
  fetchBatches,
  selectCourses,
  selectBatches 
} from '../../store/slices/courseSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate } from '../../utils/helpers'
import { toast } from 'react-toastify'

const Tasks = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const tasks = useSelector(selectTasks)
  const courses = useSelector(selectCourses)
  const batches = useSelector(selectBatches)
  const loading = useSelector(selectTasksLoading)
  const error = useSelector(selectTasksError)

  const [openCreateDialog, setOpenCreateDialog] = useState(false)
  const [openEditDialog, setOpenEditDialog] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedBatch, setSelectedBatch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [tabValue, setTabValue] = useState(0)

  // Create task form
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
      dueDate: '',
      points: '',
      attachments: '',
    },
    {
      title: [validationRules.required('Task title is required')],
      description: [validationRules.required('Task description is required')],
      courseId: [validationRules.required('Course is required')],
      batchId: [validationRules.required('Batch is required')],
      dueDate: [validationRules.required('Due date is required')],
      points: [validationRules.required('Points are required')],
    }
  )

  // Edit task form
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
      dueDate: '',
      points: '',
      attachments: '',
    },
    {
      title: [validationRules.required('Task title is required')],
      description: [validationRules.required('Task description is required')],
      courseId: [validationRules.required('Course is required')],
      batchId: [validationRules.required('Batch is required')],
      dueDate: [validationRules.required('Due date is required')],
      points: [validationRules.required('Points are required')],
    }
  )

  useEffect(() => {
    dispatch(fetchTasks())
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

  const handleCreateTask = async (formData) => {
    try {
      await dispatch(createTask(formData)).unwrap()
      toast.success('Task created successfully!')
      setOpenCreateDialog(false)
      resetCreate()
    } catch (error) {
      toast.error('Failed to create task')
      console.error('Create task error:', error)
    }
  }

  const handleEditTask = async (formData) => {
    try {
      await dispatch(updateTask({ id: selectedTask.id, ...formData })).unwrap()
      toast.success('Task updated successfully!')
      setOpenEditDialog(false)
      resetEdit()
      setSelectedTask(null)
    } catch (error) {
      toast.error('Failed to update task')
      console.error('Update task error:', error)
    }
  }

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await dispatch(deleteTask(taskId)).unwrap()
        toast.success('Task deleted successfully!')
      } catch (error) {
        toast.error('Failed to delete task')
        console.error('Delete task error:', error)
      }
    }
  }

  const handleOpenEditDialog = (task) => {
    setSelectedTask(task)
    setEditValue('title', task.title)
    setEditValue('description', task.description)
    setEditValue('courseId', task.courseId)
    setEditValue('batchId', task.batchId)
    setEditValue('dueDate', task.dueDate?.split('T')[0] || '')
    setEditValue('points', task.points)
    setEditValue('attachments', task.attachments || '')
    setOpenEditDialog(true)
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

  const getTaskStats = () => {
    if (!Array.isArray(tasks)) return { total: 0, pending: 0, completed: 0, overdue: 0 }
    
    return {
      total: tasks.length,
      pending: tasks.filter(task => task.status === 'pending').length,
      completed: tasks.filter(task => task.status === 'completed').length,
      overdue: tasks.filter(task => task.status === 'overdue').length,
    }
  }

  const filteredTasks = Array.isArray(tasks) ? tasks.filter(task => {
    const matchesBatch = !selectedBatch || task.batchId === selectedBatch
    const matchesStatus = selectedStatus === 'all' || task.status === selectedStatus
    const matchesTab = tabValue === 0 || 
                      (tabValue === 1 && task.status === 'pending') ||
                      (tabValue === 2 && task.status === 'in_progress') ||
                      (tabValue === 3 && task.status === 'completed')
    return matchesBatch && matchesStatus && matchesTab
  }) : []

  const stats = getTaskStats()

  if (loading && (!tasks || tasks.length === 0)) {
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
          Tasks
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenCreateDialog(true)}
        >
          Create Task
        </Button>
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
                  <Typography variant="h4">{stats.pending}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending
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
                  <Typography variant="h4">{stats.completed}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed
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
                <ScheduleIcon color="error" />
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
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="in_progress">In Progress</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="overdue">Overdue</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="All Tasks" />
          <Tab label="Pending" />
          <Tab label="In Progress" />
          <Tab label="Completed" />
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
                  Create your first task to get started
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
                      label={task.status?.replace('_', ' ').toUpperCase()}
                      size="small"
                      color={getStatusColor(task.status)}
                    />
                    {task.priority && (
                      <Chip
                        label={task.priority?.toUpperCase()}
                        size="small"
                        color={getPriorityColor(task.priority)}
                      />
                    )}
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <GroupIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {task.batchName || 'Unknown Batch'}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <ScheduleIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      Due: {formatDate(task.dueDate)}
                    </Typography>
                  </Box>

                  {task.points && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <Typography variant="body2" color="primary" fontWeight="bold">
                        {task.points} Points
                      </Typography>
                    </Box>
                  )}

                  {task.submissions && task.submissions.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Submissions: {task.submissions.length}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {task.submissions.slice(0, 3).map((submission, index) => (
                          <Tooltip key={index} title={submission.studentName}>
                            <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>
                              {submission.studentName?.[0]}
                            </Avatar>
                          </Tooltip>
                        ))}
                        {task.submissions.length > 3 && (
                          <Typography variant="caption" color="text.secondary">
                            +{task.submissions.length - 3} more
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  )}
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
          console.log('Viewing task:', selectedTask)
          toast.info('Task details view coming soon!')
          handleMenuClose()
        }}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => {
          handleOpenEditDialog(selectedTask)
          handleMenuClose()
        }}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit Task</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => {
          console.log('Downloading submissions for task:', selectedTask)
          toast.info('Download submissions feature coming soon!')
          handleMenuClose()
        }}>
          <ListItemIcon>
            <DownloadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Download Submissions</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => {
          handleDeleteTask(selectedTask?.id)
          handleMenuClose()
        }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Delete Task</ListItemText>
        </MenuItem>
      </Menu>

      {/* Create Task Dialog */}
      <Dialog open={openCreateDialog} onClose={() => setOpenCreateDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Task</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Task Title"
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
                  label="Due Date"
                  type="date"
                  value={createValues.dueDate}
                  onChange={(e) => handleCreateChange('dueDate', e.target.value)}
                  onBlur={() => handleCreateBlur('dueDate')}
                  error={createTouched.dueDate && !!createErrors.dueDate}
                  helperText={createTouched.dueDate && createErrors.dueDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Points"
                  type="number"
                  value={createValues.points}
                  onChange={(e) => handleCreateChange('points', e.target.value)}
                  onBlur={() => handleCreateBlur('points')}
                  error={createTouched.points && !!createErrors.points}
                  helperText={createTouched.points && createErrors.points}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Attachments (URLs)"
                  value={createValues.attachments}
                  onChange={(e) => handleCreateChange('attachments', e.target.value)}
                  placeholder="Enter URLs separated by commas"
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCreateDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleCreateSubmit(handleCreateTask)}
            disabled={loading}
          >
            Create Task
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Task Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Task</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Task Title"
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
                  label="Due Date"
                  type="date"
                  value={editValues.dueDate}
                  onChange={(e) => handleEditChange('dueDate', e.target.value)}
                  onBlur={() => handleEditBlur('dueDate')}
                  error={editTouched.dueDate && !!editErrors.dueDate}
                  helperText={editTouched.dueDate && editErrors.dueDate}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Points"
                  type="number"
                  value={editValues.points}
                  onChange={(e) => handleEditChange('points', e.target.value)}
                  onBlur={() => handleEditBlur('points')}
                  error={editTouched.points && !!editErrors.points}
                  helperText={editTouched.points && editErrors.points}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Attachments (URLs)"
                  value={editValues.attachments}
                  onChange={(e) => handleEditChange('attachments', e.target.value)}
                  placeholder="Enter URLs separated by commas"
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleEditSubmit(handleEditTask)}
            disabled={loading}
          >
            Update Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Tasks
