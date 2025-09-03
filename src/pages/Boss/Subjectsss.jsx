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
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  InputAdornment,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  FormControl,
  InputLabel,
  Select,
  FormHelperText
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  School as SchoolIcon,
  Book as BookIcon,
  Category as CategoryIcon,
  Search as SearchIcon,
  Close as CloseIcon,
  FilterList as FilterListIcon,
  Sort as SortIcon,
  ArrowBack as ArrowBackIcon,
  Assignment as AssignmentIcon,
  Upload as UploadIcon,
  PlayCircle as PlayCircleIcon,
  Assignment as TopicIcon,
  PictureAsPdf as PdfIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material'

// Uncomment when Redux is ready
// import { fetchSubjects, createSubject, updateSubject, deleteSubject } from '../../store/slices/subjectSlice'

const Subjects = () => {
  const dispatch = useDispatch()
  // Uncomment when Redux is ready
  // const subjects = useSelector(state => state.subjects.items)
  // const loading = useSelector(state => state.subjects.loading)
  
  // Temporary mock data until connected to Redux
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', description: 'Learn advanced mathematics concepts', category: 'Science', courses: 4, status: 'active', lectureCount: 12 },
    { id: 2, name: 'Computer Science', description: 'Introduction to computer programming and algorithms', category: 'Technology', courses: 6, status: 'active', lectureCount: 15 },
    { id: 3, name: 'History', description: 'World history from ancient civilizations to modern era', category: 'Humanities', courses: 2, status: 'inactive', lectureCount: 8 },
    { id: 4, name: 'Physics', description: 'Study of matter, energy and the fundamental forces of nature', category: 'Science', courses: 3, status: 'active', lectureCount: 10 },
  ])

  const [lectures, setLectures] = useState([
    { id: 1, subjectId: 1, name: 'Introduction to Algebra', description: 'Basic algebraic concepts', duration: '60 mins', order: 1, topicCount: 5, taskCount: 3, pdfCount: 2 },
    { id: 2, subjectId: 1, name: 'Linear Equations', description: 'Solving linear equations', duration: '45 mins', order: 2, topicCount: 4, taskCount: 2, pdfCount: 1 },
    { id: 3, subjectId: 2, name: 'Variables and Data Types', description: 'Programming fundamentals', duration: '90 mins', order: 1, topicCount: 6, taskCount: 4, pdfCount: 3 },
  ])

  const [topics, setTopics] = useState([
    { id: 1, lectureId: 1, name: 'What is Algebra?', description: 'Introduction to algebraic thinking', order: 1 },
    { id: 2, lectureId: 1, name: 'Variables and Constants', description: 'Understanding variables', order: 2 },
    { id: 3, lectureId: 3, name: 'Integer Data Type', description: 'Working with integers', order: 1 },
    { id: 4, lectureId: 3, name: 'String Data Type', description: 'Working with strings', order: 2 },
  ])

  const [tasks, setTasks] = useState([
    { id: 1, lectureId: 1, name: 'Solve Basic Equations', description: 'Practice solving 10 basic algebraic equations', type: 'assignment', dueDate: '2024-01-15' },
    { id: 2, lectureId: 3, name: 'Variable Declaration Exercise', description: 'Create variables of different data types', type: 'practice', dueDate: '2024-01-20' },
  ])

  const [pdfs, setPdfs] = useState([
    { id: 1, lectureId: 1, name: 'Algebra Basics.pdf', description: 'Comprehensive guide to algebra', size: '2.5 MB', uploadDate: '2024-01-01' },
    { id: 2, lectureId: 3, name: 'Programming Guide.pdf', description: 'Complete programming reference', size: '5.2 MB', uploadDate: '2024-01-02' },
  ])

  // UI state
  const [createDialog, setCreateDialog] = useState(false)
  const [editDialog, setEditDialog] = useState(false)
  const [detailsDialog, setDetailsDialog] = useState(false)
  const [deleteConfirmDialog, setDeleteConfirmDialog] = useState(false)
  const [lectureDialog, setLectureDialog] = useState(false)
  const [editLectureDialog, setEditLectureDialog] = useState(false)
  const [topicDialog, setTopicDialog] = useState(false)
  const [taskDialog, setTaskDialog] = useState(false)
  const [pdfDialog, setPdfDialog] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [lectureAnchorEl, setLectureAnchorEl] = useState(null)
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [selectedLecture, setSelectedLecture] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [currentView, setCurrentView] = useState('subjects') // subjects, lectures, topics

  // Form state
  const [formValues, setFormValues] = useState({
    name: '',
    description: '',
    category: '',
    duration: '',
    order: 1
  })

  const [formErrors, setFormErrors] = useState({
    name: '',
    category: ''
  })

  const handleMenuOpen = (event, subject) => {
    setAnchorEl(event.currentTarget)
    setSelectedSubject(subject)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLectureMenuOpen = (event, lecture) => {
    setLectureAnchorEl(event.currentTarget)
    setSelectedLecture(lecture)
  }

  const handleLectureMenuClose = () => {
    setLectureAnchorEl(null)
    setSelectedLecture(null)
  }

  const handleEditLecture = (lecture) => {
    setSelectedLecture(lecture)
    setFormValues({
      name: lecture.name,
      description: lecture.description,
      duration: lecture.duration || '',
      order: lecture.order
    })
    setEditLectureDialog(true)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormValues({
      ...formValues,
      [name]: value
    })
    
    // Clear error when field is edited
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      })
    }
  }

  const validateForm = () => {
    let valid = true
    const newErrors = {}
    
    if (!formValues.name.trim()) {
      newErrors.name = 'Subject name is required'
      valid = false
    }
    
    if (!formValues.category.trim()) {
      newErrors.category = 'Category is required'
      valid = false
    }
    
    setFormErrors(newErrors)
    return valid
  }

  const resetForm = () => {
    setFormValues({
      name: '',
      description: '',
      category: '',
    })
    setFormErrors({
      name: '',
      category: ''
    })
  }

  const handleCreateSubject = () => {
    if (!validateForm()) return
    
    const newSubject = {
      id: Date.now(), // temporary ID until connected to backend
      ...formValues,
      courses: 0,
      status: 'active'
    }
    
    // Dispatch action when Redux is ready
    // dispatch(createSubject(formValues))
    
    // For now, just update local state
    setSubjects([...subjects, newSubject])
    
    toast.success('Subject created successfully!')
    setCreateDialog(false)
    resetForm()
  }

  const handleEditSubject = () => {
    if (!validateForm()) return
    
    // Dispatch action when Redux is ready
    // dispatch(updateSubject(selectedSubject.id, formValues))
    
    // For now, just update local state
    const updatedSubjects = subjects.map(subject => 
      subject.id === selectedSubject.id 
        ? { ...subject, ...formValues } 
        : subject
    )
    setSubjects(updatedSubjects)
    
    toast.success('Subject updated successfully!')
    setEditDialog(false)
  }

  const handleDeleteSubject = () => {
    // Dispatch action when Redux is ready
    // dispatch(deleteSubject(selectedSubject.id))
    
    // For now, just update local state
    const filteredSubjects = subjects.filter(subject => subject.id !== selectedSubject.id)
    setSubjects(filteredSubjects)
    
    toast.success('Subject deleted successfully!')
    setDeleteConfirmDialog(false)
    handleMenuClose()
  }

  const handleEditClick = () => {
    setFormValues({
      name: selectedSubject.name,
      description: selectedSubject.description || '',
      category: selectedSubject.category,
    })
    setEditDialog(true)
    handleMenuClose()
  }

  const handleViewDetails = (subject) => {
    setSelectedSubject(subject)
    setDetailsDialog(true)
  }

  const handleManageLectures = (subject) => {
    setSelectedSubject(subject)
    setCurrentView('lectures')
  }

  const handleBackToSubjects = () => {
    setCurrentView('subjects')
    setSelectedSubject(null)
    setSelectedLecture(null)
  }

  const handleViewLectureTopics = (lecture) => {
    setSelectedLecture(lecture)
    setCurrentView('topics')
  }

  const getCurrentLectures = () => {
    return lectures.filter(lecture => lecture.subjectId === selectedSubject?.id)
  }

  const getCurrentTopics = () => {
    return topics.filter(topic => topic.lectureId === selectedLecture?.id)
  }

  const getCurrentTasks = () => {
    return tasks.filter(task => task.lectureId === selectedLecture?.id)
  }

  const getCurrentPdfs = () => {
    return pdfs.filter(pdf => pdf.lectureId === selectedLecture?.id)
  }

  const filteredSubjects = subjects.filter(subject => {
    // Apply search filter
    const matchesSearch = 
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      subject.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.category?.toLowerCase().includes(searchQuery.toLowerCase())
    
    // Apply category filter
    const matchesCategory = filterCategory === 'all' || subject.category === filterCategory
    
    return matchesSearch && matchesCategory
  })

  // Get unique categories for filter
  const categories = [...new Set(subjects.map(subject => subject.category))]

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          {currentView === 'subjects' && (
            <Typography variant="h4" component="h1">
              Subjects
            </Typography>
          )}
          {currentView === 'lectures' && (
            <Box>
              <Button 
                onClick={handleBackToSubjects}
                variant="text" 
                startIcon={<ArrowBackIcon />}
                sx={{ mb: 1 }}
              >
                Back to Subjects
              </Button>
              <Typography variant="h4" component="h1">
                Lectures - {selectedSubject?.name}
              </Typography>
            </Box>
          )}
          {currentView === 'topics' && (
            <Box>
              <Button 
                onClick={() => setCurrentView('lectures')}
                variant="text" 
                startIcon={<ArrowBackIcon />}
                sx={{ mb: 1 }}
              >
                Back to Lectures
              </Button>
              <Typography variant="h4" component="h1">
                Topics & Tasks - {selectedLecture?.name}
              </Typography>
            </Box>
          )}
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          {currentView === 'subjects' && (
            <Button 
              variant="contained" 
              startIcon={<AddIcon />}
              onClick={() => {
                resetForm()
                setCreateDialog(true)
              }}
            >
              Create Subject
            </Button>
          )}
          {currentView === 'lectures' && (
            <Button 
              variant="contained" 
              startIcon={<AddIcon />}
              onClick={() => setLectureDialog(true)}
            >
              Add Lecture
            </Button>
          )}
          {currentView === 'topics' && (
            <>
              <Button 
                variant="outlined" 
                startIcon={<AddIcon />}
                onClick={() => setTopicDialog(true)}
              >
                Add Topic
              </Button>
              <Button 
                variant="outlined" 
                startIcon={<AssignmentIcon />}
                onClick={() => setTaskDialog(true)}
              >
                Add Task
              </Button>
              <Button 
                variant="contained" 
                startIcon={<UploadIcon />}
                onClick={() => setPdfDialog(true)}
              >
                Upload PDF
              </Button>
            </>
          )}
        </Box>
      </Box>

      {/* Search and Filter Bar */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={5} md={6}>
              <TextField
                fullWidth
                placeholder="Search subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel id="category-filter-label">Category</InputLabel>
                <Select
                  labelId="category-filter-label"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  label="Category"
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {categories.map(category => (
                    <MenuItem key={category} value={category}>{category}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={3} md={3}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                <Button 
                  startIcon={<FilterListIcon />}
                  variant="outlined"
                  size="small"
                >
                  Filters
                </Button>
                <Button
                  startIcon={<SortIcon />}
                  variant="outlined"
                  size="small"
                >
                  Sort
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <BookIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {subjects.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Subjects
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
                  <SchoolIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {subjects.reduce((total, subject) => total + subject.courses, 0)}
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
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <CategoryIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {categories.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Categories
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Content based on current view */}
      {currentView === 'subjects' && (
        <Grid container spacing={3}>
          {filteredSubjects.map((subject) => (
            <Grid item xs={12} sm={6} md={4} key={subject.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {subject.name}
                    </Typography>
                    <IconButton size="small" onClick={(e) => handleMenuOpen(e, subject)}>
                      <MoreVertIcon />
                    </IconButton>
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {subject.description || 'No description provided.'}
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                    <Chip
                      label={subject.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                    <Chip
                      label={subject.status === 'active' ? 'Active' : 'Inactive'}
                      size="small"
                      color={subject.status === 'active' ? 'success' : 'default'}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      {subject.courses} {subject.courses === 1 ? 'course' : 'courses'}
                    </Typography>
                    <Typography variant="body2" color="primary.main">
                      {subject.lectureCount} lectures
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions>
                  <Button 
                    size="small" 
                    variant="outlined"
                    onClick={() => handleViewDetails(subject)}
                  >
                    View Details
                  </Button>
                  <Button 
                    size="small" 
                    variant="contained"
                    onClick={() => handleManageLectures(subject)}
                    startIcon={<PlayCircleIcon />}
                  >
                    Manage Lectures
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Lectures View */}
      {currentView === 'lectures' && (
        <Grid container spacing={3}>
          {getCurrentLectures().map((lecture, index) => (
            <Grid item xs={12} md={6} key={lecture.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Lecture {lecture.order}: {lecture.name}
                    </Typography>
                    <IconButton 
                      size="small"
                      onClick={(e) => handleLectureMenuOpen(e, lecture)}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {lecture.description}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Chip 
                      label={lecture.duration} 
                      size="small" 
                      icon={<ScheduleIcon />}
                      variant="outlined" 
                    />
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      {lecture.topicCount} topics
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {lecture.taskCount} tasks
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {lecture.pdfCount} PDFs
                    </Typography>
                  </Box>
                </CardContent>
                
                <CardActions>
                  <Button 
                    size="small" 
                    variant="contained"
                    onClick={() => handleViewLectureTopics(lecture)}
                  >
                    Manage Content
                  </Button>
                  <Button 
                    size="small" 
                    variant="outlined"
                    onClick={() => handleEditLecture(lecture)}
                  >
                    Edit Lecture
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Topics & Tasks View */}
      {currentView === 'topics' && (
        <Grid container spacing={3}>
          {/* Topics Section */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TopicIcon /> Topics
                </Typography>
                
                <List>
                  {getCurrentTopics().map((topic) => (
                    <ListItem key={topic.id} divider>
                      <ListItemText
                        primary={`${topic.order}. ${topic.name}`}
                        secondary={topic.description}
                      />
                      <IconButton size="small">
                        <EditIcon />
                      </IconButton>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Tasks Section */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AssignmentIcon /> Tasks
                </Typography>
                
                <List>
                  {getCurrentTasks().map((task) => (
                    <ListItem key={task.id} divider>
                      <ListItemText
                        primary={task.name}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {task.description}
                            </Typography>
                            <Chip 
                              label={task.type} 
                              size="small" 
                              sx={{ mt: 0.5 }} 
                            />
                          </Box>
                        }
                      />
                      <IconButton size="small">
                        <EditIcon />
                      </IconButton>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* PDFs Section */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PdfIcon /> PDF Resources
                </Typography>
                
                <List>
                  {getCurrentPdfs().map((pdf) => (
                    <ListItem key={pdf.id} divider>
                      <ListItemIcon>
                        <PdfIcon color="error" />
                      </ListItemIcon>
                      <ListItemText
                        primary={pdf.name}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {pdf.description}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Size: {pdf.size} • Uploaded: {pdf.uploadDate}
                            </Typography>
                          </Box>
                        }
                      />
                      <Button size="small" variant="outlined">
                        Download
                      </Button>
                      <IconButton size="small">
                        <DeleteIcon />
                      </IconButton>
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Create Subject Dialog */}
      <Dialog 
        open={createDialog} 
        onClose={() => setCreateDialog(false)} 
        maxWidth="sm" 
        fullWidth
      >
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Create New Subject
          <IconButton
            aria-label="close"
            onClick={() => setCreateDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Subject Name"
                name="name"
                value={formValues.name}
                onChange={handleInputChange}
                error={!!formErrors.name}
                helperText={formErrors.name}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formValues.description}
                onChange={handleInputChange}
                multiline
                rows={3}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Category"
                name="category"
                value={formValues.category}
                onChange={handleInputChange}
                error={!!formErrors.category}
                helperText={formErrors.category}
                placeholder="e.g., Science, Technology, Humanities"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleCreateSubject}
          >
            Create Subject
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Subject Dialog */}
      <Dialog 
        open={editDialog} 
        onClose={() => setEditDialog(false)} 
        maxWidth="sm" 
        fullWidth
      >
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Edit Subject
          <IconButton
            aria-label="close"
            onClick={() => setEditDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Subject Name"
                name="name"
                value={formValues.name}
                onChange={handleInputChange}
                error={!!formErrors.name}
                helperText={formErrors.name}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formValues.description}
                onChange={handleInputChange}
                multiline
                rows={3}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Category"
                name="category"
                value={formValues.category}
                onChange={handleInputChange}
                error={!!formErrors.category}
                helperText={formErrors.category}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button onClick={() => setEditDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleEditSubject}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Subject Details Dialog */}
      <Dialog 
        open={detailsDialog} 
        onClose={() => setDetailsDialog(false)} 
        maxWidth="sm" 
        fullWidth
      >
        {selectedSubject && (
          <>
            <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
              Subject Details
              <IconButton
                aria-label="close"
                onClick={() => setDetailsDialog(false)}
                sx={{ position: 'absolute', right: 8, top: 8 }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="h5" gutterBottom>{selectedSubject.name}</Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Chip
                      label={selectedSubject.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                    <Chip
                      label={selectedSubject.status === 'active' ? 'Active' : 'Inactive'}
                      size="small"
                      color={selectedSubject.status === 'active' ? 'success' : 'default'}
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom>Description</Typography>
                  <Typography variant="body2" paragraph>
                    {selectedSubject.description || 'No description provided.'}
                  </Typography>
                </Grid>
                
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom>Courses</Typography>
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {selectedSubject.courses} {selectedSubject.courses === 1 ? 'course' : 'courses'} associated with this subject
                  </Typography>
                  
                  {selectedSubject.courses > 0 ? (
                    <Button 
                      variant="outlined" 
                      size="small"
                      startIcon={<SchoolIcon />}
                      sx={{ mt: 1 }}
                    >
                      View Courses
                    </Button>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No courses available for this subject
                    </Typography>
                  )}
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Button onClick={() => setDetailsDialog(false)}>Close</Button>
              <Button 
                variant="contained" 
                onClick={() => {
                  setDetailsDialog(false)
                  handleEditClick()
                }}
              >
                Edit Subject
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog 
        open={deleteConfirmDialog} 
        onClose={() => setDeleteConfirmDialog(false)}
        maxWidth="sm"
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete the subject "{selectedSubject?.name}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={handleDeleteSubject}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Subject Options Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditClick}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit Subject</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem 
          onClick={() => {
            handleMenuClose()
            setDeleteConfirmDialog(true)
          }}
          sx={{ color: 'error.main' }}
        >
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete Subject</ListItemText>
        </MenuItem>
      </Menu>

      {/* Lecture Options Menu */}
      <Menu
        anchorEl={lectureAnchorEl}
        open={Boolean(lectureAnchorEl)}
        onClose={handleLectureMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem 
          onClick={() => {
            handleLectureMenuClose()
            handleEditLecture(selectedLecture)
          }}
        >
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit Lecture</ListItemText>
        </MenuItem>
        <MenuItem 
          onClick={() => {
            handleLectureMenuClose()
            if (selectedLecture) {
              handleViewLectureTopics(selectedLecture)
            }
          }}
        >
          <ListItemIcon>
            <PlayCircleIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Manage Content</ListItemText>
        </MenuItem>
        <MenuItem 
          onClick={() => {
            handleLectureMenuClose()
            // TODO: Add delete lecture functionality
            toast.success('Lecture deleted successfully!')
          }}
          sx={{ color: 'error.main' }}
        >
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete Lecture</ListItemText>
        </MenuItem>
      </Menu>

      {/* Edit Lecture Dialog */}
      <Dialog open={editLectureDialog} onClose={() => setEditLectureDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Edit Lecture
          <IconButton
            aria-label="close"
            onClick={() => setEditLectureDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Lecture Name"
                name="name"
                value={formValues.name}
                onChange={handleInputChange}
                autoFocus
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formValues.description}
                onChange={handleInputChange}
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Duration"
                name="duration"
                value={formValues.duration}
                onChange={handleInputChange}
                placeholder="e.g., 60 mins"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Order"
                name="order"
                value={formValues.order}
                onChange={handleInputChange}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setEditLectureDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => {
              // TODO: Add lecture update logic
              toast.success('Lecture updated successfully!')
              setEditLectureDialog(false)
            }}
          >
            Update Lecture
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Topic Dialog */}
      <Dialog open={topicDialog} onClose={() => setTopicDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Add New Topic
          <IconButton
            aria-label="close"
            onClick={() => setTopicDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Topic Name"
                placeholder="Enter topic name"
                autoFocus
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                placeholder="Enter topic description"
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Order"
                placeholder="Topic order"
                defaultValue={getCurrentTopics().length + 1}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Status"
                defaultValue="active"
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="draft">Draft</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setTopicDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => {
              // TODO: Add topic creation logic
              toast.success('Topic added successfully!')
              setTopicDialog(false)
            }}
          >
            Add Topic
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Task Dialog */}
      <Dialog open={taskDialog} onClose={() => setTaskDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Add New Task
          <IconButton
            aria-label="close"
            onClick={() => setTaskDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="Task Name"
                placeholder="Enter task name"
                autoFocus
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                placeholder="Enter task description"
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Task Type"
                defaultValue="assignment"
              >
                <MenuItem value="assignment">Assignment</MenuItem>
                <MenuItem value="practice">Practice</MenuItem>
                <MenuItem value="quiz">Quiz</MenuItem>
                <MenuItem value="project">Project</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="date"
                label="Due Date"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Points"
                placeholder="Task points"
                defaultValue={10}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Difficulty"
                defaultValue="medium"
              >
                <MenuItem value="easy">Easy</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="hard">Hard</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setTaskDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => {
              // TODO: Add task creation logic
              toast.success('Task added successfully!')
              setTaskDialog(false)
            }}
          >
            Add Task
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add PDF Dialog */}
      <Dialog open={pdfDialog} onClose={() => setPdfDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Upload PDF Resource
          <IconButton
            aria-label="close"
            onClick={() => setPdfDialog(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                required
                label="PDF Name"
                placeholder="Enter PDF name"
                autoFocus
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                placeholder="Enter PDF description"
                multiline
                rows={2}
              />
            </Grid>
            <Grid item xs={12}>
              <Box 
                sx={{ 
                  border: '2px dashed', 
                  borderColor: 'primary.main', 
                  borderRadius: 2, 
                  p: 3,
                  textAlign: 'center',
                  bgcolor: 'primary.50',
                  cursor: 'pointer',
                  '&:hover': {
                    bgcolor: 'primary.100'
                  }
                }}
              >
                <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                <Typography variant="h6" gutterBottom>
                  Choose PDF File
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Drag and drop a PDF file here, or click to browse
                </Typography>
                <Button variant="outlined" sx={{ mt: 2 }}>
                  Browse Files
                </Button>
                <input
                  type="file"
                  accept=".pdf"
                  style={{ display: 'none' }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Access Level"
                defaultValue="students"
              >
                <MenuItem value="public">Public</MenuItem>
                <MenuItem value="students">Students Only</MenuItem>
                <MenuItem value="premium">Premium Members</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Download Allowed"
                defaultValue="yes"
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={() => setPdfDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={() => {
              // TODO: Add PDF upload logic
              toast.success('PDF uploaded successfully!')
              setPdfDialog(false)
            }}
          >
            Upload PDF
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Subjects
