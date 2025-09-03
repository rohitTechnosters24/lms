import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Grid,
  Avatar,
  CircularProgress
} from '@mui/material'
import DataTable from '../../components/Table/DataTable'
import CustomDialog from '../../components/CustomDialog'
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Book as BookIcon,
  Search as SearchIcon
} from '@mui/icons-material'
import { toast } from 'react-toastify'

// Redux Slice
import { 
  fetchSubjects, 
  createSubject, 
  updateSubject, 
  deleteSubject, 
  selectSubjects, 
  selectSubjectsLoading, 
  selectSubjectsError 
} from '../../store/slices/subjectSlice'

// Utils
import { formatDate } from '../../utils/helpers'

// Helper function for status color
const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'active':
      return 'success';
    case 'inactive':
      return 'default';
    case 'pending':
      return 'warning';
    case 'suspended':
      return 'error';
    default:
      return 'default';
  }
}

const AdminSubjects = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const subjects = useSelector(selectSubjects)
  const isLoading = useSelector(selectSubjectsLoading)
  const error = useSelector(selectSubjectsError)

  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [dialogType, setDialogType] = useState('create')
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [filteredSubjects, setFilteredSubjects] = useState([])

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    code: '',
    status: 'active'
  })
  
  // Define table columns for DataTable
  const columns = [
    { 
      field: 'subject',
      headerName: 'Subject', 
      minWidth: 250,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'warning.main' }}>
            <BookIcon />
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight="medium">
              {row.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.description}
            </Typography>
          </Box>
        </Box>
      )
    },
    { 
      field: 'code',
      headerName: 'Code',
      width: 150,
      renderCell: ({ row }) => (
        <Typography variant="body2">
          {row.code || 'N/A'}
        </Typography>
      )
    },
    { 
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: ({ row }) => (
        <Chip
          label={row.status || 'active'}
          size="small"
          color={getStatusColor(row.status)}
        />
      )
    },
    { 
      field: 'createdAt',
      headerName: 'Created',
      width: 150,
      renderCell: ({ row }) => (
        <Typography variant="body2">
          {formatDate(row.createdAt)}
        </Typography>
      )
    },
    { 
      field: 'actions',
      headerName: 'Actions',
      width: 100,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <IconButton
            onClick={(e) => handleMenuClick(e, row)}
            size="small"
          >
            <MoreVertIcon />
          </IconButton>
        </Box>
      )
    }
  ]

  // Fetch subjects on component mount
  useEffect(() => {
    dispatch(fetchSubjects())
    console.log('Fetching subjects from Redux')
  }, [dispatch])
  
  // Filter subjects when searchTerm changes
  useEffect(() => {
    if (Array.isArray(subjects)) {
      const filtered = subjects.filter(subject =>
        subject.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        subject.code?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredSubjects(filtered)
    }
  }, [subjects, searchTerm])

  // Log any API errors for debugging
  useEffect(() => {
    if (error) {
      console.error('Subjects API Error:', error)
    }
  }, [error])

  // Log detailed API debugging info
  console.log('Subjects from Redux:', subjects)
  console.log('Loading State:', isLoading)
  console.log('Filtered Subjects:', filteredSubjects)
  
  // Navigate to subject detail page
  const handleRowClick = (subject) => {
    navigate(`/admin/subjects/${subject.id}`, { state: { subject } })
  }

  const handleMenuClick = (event, subject) => {
    setAnchorEl(event.currentTarget)
    setSelectedSubject(subject)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedSubject(null)
  }

  const handleCreateSubject = () => {
    setDialogType('create')
    setFormData({
      title: '',
      description: '',
      code: '',
      status: 'active'
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleEditSubject = () => {
    setDialogType('edit')
    setFormData({
      title: selectedSubject.title,
      description: selectedSubject.description,
      code: selectedSubject.code,
      status: selectedSubject.status
    })
    setOpenDialog(true)
    handleMenuClose()
  }

  const handleDeleteSubject = async () => {
    if (!window.confirm('Are you sure you want to delete this subject?')) {
      handleMenuClose();
      return;
    }
    
    setIsSubmitting(true);
    try {
      await dispatch(deleteSubject(selectedSubject.id)).unwrap()
      console.log('Subject deleted successfully')
      // No need to refetch as the Redux state will be updated automatically
    } catch (error) {
      console.error('Delete Error:', error);
      toast.error(`Failed to delete subject: ${error || 'Unknown error'}`)
    } finally {
      setIsSubmitting(false)
      handleMenuClose()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      if (dialogType === 'create') {
        // Create new subject using Redux action
        await dispatch(createSubject(formData)).unwrap()
        console.log('Subject created successfully')
      } else {
        // Update existing subject using Redux action
        await dispatch(updateSubject({
          id: selectedSubject.id,
          data: formData
        })).unwrap()
        console.log('Subject updated successfully')
      }
      
      setOpenDialog(false)
      // No need to refetch as the Redux state will be updated automatically
    } catch (error) {
      console.error('API Error:', error);
      toast.error(`Failed to ${dialogType} subject: ${error || 'Unknown error'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Subjects Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage all subjects in the system
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateSubject}
        >
          Add Subject
        </Button>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search subjects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <DataTable
            rows={filteredSubjects}
            columns={columns}
            loading={isLoading}
            paginationProps={{
              page,
              setPage,
              limit: rowsPerPage,
              setLimit: setRowsPerPage,
              total: filteredSubjects.length
            }}
            onRowClick={({ row }) => handleRowClick(row)}
            customSx={{ boxShadow: 'none' }}
          />
        </CardContent>
      </Card>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditSubject}>
          <EditIcon sx={{ mr: 1 }} />
          Edit
        </MenuItem>
        <MenuItem onClick={handleDeleteSubject} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      <CustomDialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)} 
        maxWidth="sm"
        title={dialogType === 'create' ? 'Create New Subject' : 'Edit Subject'}
        content={
          <form id="subject-form" onSubmit={handleSubmit}>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Subject Title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  multiline
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Subject Code"
                  name="code"
                  value={formData.code}
                  onChange={handleInputChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  select
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </form>
        }
        actions={
          <>
            <Button onClick={() => setOpenDialog(false)} disabled={isSubmitting}>Cancel</Button>
            <Button 
              type="submit" 
              form="subject-form" 
              variant="contained"
              disabled={isSubmitting}
            >
              {isSubmitting ? <CircularProgress size={24} /> : dialogType === 'create' ? 'Create' : 'Update'}
            </Button>
          </>
        }
      />
    </Box>
  )
}

export default AdminSubjects
