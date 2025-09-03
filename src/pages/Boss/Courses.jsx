import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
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
  Fab,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
} from '@mui/material'
import {
  Add as AddIcon,
  School as SchoolIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  People as PeopleIcon,
  Schedule as ScheduleIcon,
  Close as CloseIcon,
  Search as SearchIcon,
  PersonAdd as PersonAddIcon,
} from '@mui/icons-material'
import { fetchCourses, createCourse, selectCourses, selectCoursesLoading } from '../../store/slices/courseSlice'
import { useForm, validationRules } from '../../hooks/useForm'
import { formatDate, getInitials } from '../../utils/helpers'

const Courses = () => {
  const dispatch = useDispatch()
  const courses = useSelector(selectCourses)
  const loading = useSelector(selectCoursesLoading)

  const [createDialog, setCreateDialog] = useState(false)
  const [detailsDialog, setDetailsDialog] = useState(false)
  const [editDialog, setEditDialog] = useState(false)
  const [studentDialog, setStudentDialog] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState(null)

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
      duration: '',
      level: '',
      price: '',
      subjects: [],
    },
    {
      title: [validationRules.required('Course title is required')],
      description: [validationRules.required('Description is required')],
      duration: [validationRules.required('Duration is required')],
      level: [validationRules.required('Level is required')],
    }
  )

  // Mock subjects data for course creation
  const [availableSubjects] = useState([
    { id: 1, name: 'Mathematics', category: 'Science' },
    { id: 2, name: 'Computer Science', category: 'Technology' },
    { id: 3, name: 'History', category: 'Humanities' },
    { id: 4, name: 'Physics', category: 'Science' },
    { id: 5, name: 'Chemistry', category: 'Science' },
    { id: 6, name: 'English Literature', category: 'Language' },
  ])

  // Function to get subject names by IDs
  const getSubjectNames = (subjectIds) => {
    if (!subjectIds || subjectIds.length === 0) return [];
    return subjectIds.map(id => {
      const subject = availableSubjects.find(s => s.id === id);
      return subject ? subject.name : '';
    }).filter(name => name);
  }

  useEffect(() => {
    dispatch(fetchCourses())
  }, [dispatch])


  const handleCreateCourse = async (formData) => {
    await dispatch(createCourse(formData))
    setCreateDialog(false)
    reset()
    dispatch(fetchCourses())
  }

  const handleMenuOpen = (event, course) => {
    setAnchorEl(event.currentTarget)
    setSelectedCourse(course)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedCourse(null)
  }

  const handleEditCourse = () => {
    if (selectedCourse) {
      console.log('Edit course:', selectedCourse)
      // Open edit dialog with selected course data
      setEditDialog(true)
    }
    handleMenuClose()
  }

  const handleManageStudents = () => {
    if (selectedCourse) {
      console.log('Manage students for:', selectedCourse)
      // Open student management dialog
      setStudentDialog(true)
    }
    handleMenuClose()
  }

  const handleDeleteCourse = () => {
    const courseName = selectedCourse?.title || selectedCourse?.name;
    if (selectedCourse && window.confirm(`Are you sure you want to delete "${courseName}"?`)) {
      // TODO: Implement delete functionality
      console.log('Delete course:', selectedCourse)
    }
    handleMenuClose()
  }

  const handleViewCourseDetails = (course) => {
    console.log('Viewing details for course:', course)
    setSelectedCourse(course)
    setDetailsDialog(true)
  }

  const handleManageCourse = (course) => {
    console.log('Managing course:', course)
    setSelectedCourse(course)
    // Open a menu with management options
    setAnchorEl(document.activeElement)
  }

  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'beginner':
        return 'success'
      case 'intermediate':
        return 'warning'
      case 'advanced':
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
          Courses Management
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => setCreateDialog(true)}
        >
          Create Course
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <SchoolIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {Array.isArray(courses) ? courses.length : 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Courses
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
                    {Array.isArray(courses) ? courses.filter(c => c.status === 'active').length : 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Courses
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Courses Grid */}
      <Grid container spacing={3}>
        {Array.isArray(courses) && courses.map((course) => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {course.title || course.name}
                  </Typography>
                  <IconButton size="small" onClick={(e) => handleMenuOpen(e, course)}>
                    <MoreVertIcon />
                  </IconButton>
                </Box>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {course.description}
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <Chip
                    label={course.level || 'Beginner'}
                    size="small"
                    color={getLevelColor(course.level)}
                  />
                  <Chip
                    label={course.status || 'Active'}
                    size="small"
                    color={course.status === 'active' ? 'success' : 'default'}
                  />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <ScheduleIcon fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {course.duration || 'N/A'}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PeopleIcon fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {course.enrolledCount || 0} students
                    </Typography>
                  </Box>
                </Box>

                {/* Subjects Display */}
                {course.subjects && course.subjects.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                      Subjects:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {getSubjectNames(course.subjects).slice(0, 2).map((subjectName, index) => (
                        <Chip 
                          key={index}
                          label={subjectName} 
                          size="small" 
                          variant="outlined"
                          color="secondary"
                        />
                      ))}
                      {course.subjects.length > 2 && (
                        <Chip 
                          label={`+${course.subjects.length - 2} more`} 
                          size="small" 
                          variant="outlined"
                          color="default"
                        />
                      )}
                    </Box>
                  </Box>
                )}

                {course.price && (
                  <Typography variant="h6" color="primary.main" sx={{ mt: 2 }}>
                    ${course.price}
                  </Typography>
                )}
              </CardContent>

              <CardActions>
                <Button 
                  size="small" 
                  variant="outlined"
                  onClick={() => handleViewCourseDetails(course)}
                >
                  View Details
                </Button>
                <Button 
                  size="small" 
                  variant="contained"
                  onClick={() => handleManageCourse(course)}
                >
                  Manage
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Create Course Dialog */}
      <Dialog open={createDialog} onClose={() => setCreateDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Create New Course</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Course Title"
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
                  rows={3}
                  value={values.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  onBlur={() => handleBlur('description')}
                  error={touched.description && !!errors.description}
                  helperText={touched.description && errors.description}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Duration"
                  placeholder="e.g., 3 months"
                  value={values.duration}
                  onChange={(e) => handleChange('duration', e.target.value)}
                  onBlur={() => handleBlur('duration')}
                  error={touched.duration && !!errors.duration}
                  helperText={touched.duration && errors.duration}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Level"
                  value={values.level}
                  onChange={(e) => handleChange('level', e.target.value)}
                  onBlur={() => handleBlur('level')}
                  error={touched.level && !!errors.level}
                  helperText={touched.level && errors.level}
                >
                  <MenuItem value="beginner">Beginner</MenuItem>
                  <MenuItem value="intermediate">Intermediate</MenuItem>
                  <MenuItem value="advanced">Advanced</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Price (Optional)"
                  type="number"
                  placeholder="0"
                  value={values.price}
                  onChange={(e) => handleChange('price', e.target.value)}
                />
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="subjects-select-label">Select Subjects</InputLabel>
                  <Select
                    labelId="subjects-select-label"
                    multiple
                    value={values.subjects || []}
                    onChange={(e) => handleChange('subjects', e.target.value)}
                    label="Select Subjects"
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => {
                          const subject = availableSubjects.find(s => s.id === value);
                          return (
                            <Chip 
                              key={value} 
                              label={subject?.name} 
                              size="small" 
                              color="primary"
                              variant="outlined"
                            />
                          );
                        })}
                      </Box>
                    )}
                  >
                    {availableSubjects.map((subject) => (
                      <MenuItem key={subject.id} value={subject.id}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                          <Typography>{subject.name}</Typography>
                          <Chip label={subject.category} size="small" variant="outlined" />
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>Select subjects that will be included in this course</FormHelperText>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => handleSubmit(handleCreateCourse)}
            disabled={loading}
          >
            Create Course
          </Button>
        </DialogActions>
      </Dialog>

      {/* Course Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditCourse}>
          <EditIcon sx={{ mr: 1 }} fontSize="small" />
          Edit Course
        </MenuItem>
        <MenuItem onClick={handleManageStudents}>
          <PeopleIcon sx={{ mr: 1 }} fontSize="small" />
          Manage Students
        </MenuItem>
        <MenuItem onClick={handleDeleteCourse} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" />
          Delete Course
        </MenuItem>
      </Menu>

      {/* Course Details Dialog */}
      <Dialog open={detailsDialog} onClose={() => setDetailsDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          Course Details
          <IconButton
            aria-label="close"
            onClick={() => setDetailsDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {selectedCourse && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h5" gutterBottom>
                  {selectedCourse.title || selectedCourse.name}
                </Typography>
                <Chip
                  label={selectedCourse.level || 'Beginner'}
                  size="small"
                  color={getLevelColor(selectedCourse.level)}
                  sx={{ mr: 1 }}
                />
                <Chip
                  label={selectedCourse.status || 'Active'}
                  size="small"
                  color={selectedCourse.status === 'active' ? 'success' : 'default'}
                />
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>Description</Typography>
                <Typography variant="body1" paragraph>
                  {selectedCourse.description || 'No description provided.'}
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" gutterBottom>Details</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Duration:</Typography>
                    <Typography variant="body2">{selectedCourse.duration || 'Not specified'}</Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Price:</Typography>
                    <Typography variant="body2">
                      {selectedCourse.price ? `$${selectedCourse.price}` : 'Free'}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Students Enrolled:</Typography>
                    <Typography variant="body2">{selectedCourse.enrolledCount || 0}</Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Created On:</Typography>
                    <Typography variant="body2">
                      {selectedCourse.createdAt ? formatDate(selectedCourse.createdAt) : 'Unknown'}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsDialog(false)}>Close</Button>
          <Button 
            variant="contained" 
            color="primary"
            onClick={() => {
              setDetailsDialog(false);
              handleEditCourse();
            }}
          >
            Edit Course
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Course Dialog */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Edit Course
          <IconButton
            aria-label="close"
            onClick={() => setEditDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Box component="form" sx={{ mt: 1 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Course Title"
                  variant="outlined"
                  defaultValue={selectedCourse?.title || selectedCourse?.name || ''}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Description"
                  multiline
                  rows={4}
                  variant="outlined"
                  defaultValue={selectedCourse?.description || ''}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  label="Duration"
                  placeholder="e.g., 3 months, 12 weeks"
                  variant="outlined"
                  defaultValue={selectedCourse?.duration || ''}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  select
                  label="Level"
                  variant="outlined"
                  defaultValue={selectedCourse?.level || "beginner"}
                  InputLabelProps={{ shrink: true }}
                >
                  <MenuItem value="beginner">Beginner</MenuItem>
                  <MenuItem value="intermediate">Intermediate</MenuItem>
                  <MenuItem value="advanced">Advanced</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Price"
                  type="number"
                  variant="outlined"
                  defaultValue={selectedCourse?.price || "0"}
                  InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Status"
                  variant="outlined"
                  defaultValue={selectedCourse?.status || "active"}
                  InputLabelProps={{ shrink: true }}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="draft">Draft</MenuItem>
                  <MenuItem value="archived">Archived</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="edit-subjects-select-label" shrink>Subjects</InputLabel>
                  <Select
                    labelId="edit-subjects-select-label"
                    multiple
                    defaultValue={selectedCourse?.subjects || []}
                    label="Subjects"
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => {
                          const subject = availableSubjects.find(s => s.id === value);
                          return (
                            <Chip 
                              key={value} 
                              label={subject?.name} 
                              size="small" 
                              color="primary"
                              variant="outlined"
                            />
                          );
                        })}
                      </Box>
                    )}
                  >
                    {availableSubjects.map((subject) => (
                      <MenuItem key={subject.id} value={subject.id}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                          <Typography>{subject.name}</Typography>
                          <Chip label={subject.category} size="small" variant="outlined" />
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>Update subjects for this course</FormHelperText>
                </FormControl>
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Cover Image</Typography>
                <Box 
                  sx={{ 
                    border: '1px dashed', 
                    borderColor: 'divider', 
                    borderRadius: 1, 
                    p: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 120,
                    bgcolor: 'background.default'
                  }}
                >
                  <Button variant="outlined" startIcon={<AddIcon />}>
                    Upload Image
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button 
            onClick={() => setEditDialog(false)} 
            variant="outlined"
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={() => {
              toast.success("Course updated successfully!");
              setEditDialog(false);
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Manage Students Dialog */}
      <Dialog open={studentDialog} onClose={() => setStudentDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ pb: 0 }}>
          Manage Students
          <Typography variant="subtitle2" color="text.secondary">
            {selectedCourse ? (selectedCourse.title || selectedCourse.name) : ''}
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <TextField 
              size="small"
              placeholder="Search students..."
              variant="outlined"
              sx={{ width: '60%' }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              variant="contained"
              startIcon={<PersonAddIcon />}
            >
              Add Student
            </Button>
          </Box>
          
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {selectedCourse?.enrolledCount || 0} students enrolled
          </Typography>
          
          {/* Demo student list */}
          <Card variant="outlined" sx={{ mb: 2 }}>
            <List disablePadding>
              <ListItem divider>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'primary.main' }}>JD</Avatar>
                </ListItemAvatar>
                <ListItemText 
                  primary="John Doe"
                  secondary="john.doe@example.com"
                />
                <Chip 
                  label="Active" 
                  size="small" 
                  color="success" 
                  sx={{ mr: 1 }}
                />
                <IconButton edge="end" size="small">
                  <MoreVertIcon />
                </IconButton>
              </ListItem>
              
              <ListItem divider>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'secondary.main' }}>JS</Avatar>
                </ListItemAvatar>
                <ListItemText 
                  primary="Jane Smith"
                  secondary="jane.smith@example.com"
                />
                <Chip 
                  label="Active" 
                  size="small" 
                  color="success" 
                  sx={{ mr: 1 }}
                />
                <IconButton edge="end" size="small">
                  <MoreVertIcon />
                </IconButton>
              </ListItem>
              
              <ListItem>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'error.main' }}>RB</Avatar>
                </ListItemAvatar>
                <ListItemText 
                  primary="Robert Brown"
                  secondary="robert.brown@example.com"
                />
                <Chip 
                  label="Inactive" 
                  size="small" 
                  color="default" 
                  sx={{ mr: 1 }}
                />
                <IconButton edge="end" size="small">
                  <MoreVertIcon />
                </IconButton>
              </ListItem>
            </List>
          </Card>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button 
              startIcon={<PeopleIcon />} 
              variant="outlined"
              size="small"
            >
              Import Students
            </Button>
            
            <Button 
              size="small"
              color="primary"
            >
              View All Students
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStudentDialog(false)}>Close</Button>
          <Button variant="contained" onClick={() => setStudentDialog(false)}>Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Courses
