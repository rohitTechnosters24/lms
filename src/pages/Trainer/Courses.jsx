import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Grid,
  TextField,
  InputAdornment
} from '@mui/material'
import {
  MoreVert as MoreVertIcon,
  Visibility as ViewIcon,
  School as SchoolIcon,
  Search as SearchIcon,
  People as PeopleIcon,
  Schedule as ScheduleIcon
} from '@mui/icons-material'

// Store
import { useRetrieveQuery } from '../../store/api'
import { selectUser } from '../../store/slices/authSlice'

// Utils
import { formatDate, getStatusColor, truncateText } from '../../utils/helpers'

const TrainerCourses = () => {
  const navigate = useNavigate()
  const user = useSelector(selectUser)
  const [anchorEl, setAnchorEl] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const { data: coursesData, isLoading } = useRetrieveQuery({
    url: 'courses',
    data: { 
      instructor: user?.name,
      search: searchTerm,
      limit: 50
    }
  })

  const courses = coursesData?.data?.courses || []

  const handleMenuClick = (event, course) => {
    setAnchorEl(event.currentTarget)
    setSelectedCourse(course)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
    setSelectedCourse(null)
  }

  const handleViewCourse = () => {
    navigate(`/trainer/courses/${selectedCourse.id}`)
    handleMenuClose()
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            My Courses
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View courses you are assigned to teach
          </Typography>
        </Box>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Course</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Students</TableCell>
                <TableCell>Created</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">Loading...</TableCell>
                </TableRow>
              ) : courses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">No courses found</TableCell>
                </TableRow>
              ) : (
                courses.map((course) => (
                  <TableRow key={course.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: 'secondary.main' }}>
                          <SchoolIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {course.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {truncateText(course.description, 50)}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>{course.duration || 'N/A'}</TableCell>
                    <TableCell>${course.price || '0'}</TableCell>
                    <TableCell>
                      <Chip
                        label={course.status || 'active'}
                        size="small"
                        color={getStatusColor(course.status)}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PeopleIcon fontSize="small" />
                        <Typography variant="body2">
                          {course.enrolledStudents || 0}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{formatDate(course.createdAt)}</TableCell>
                    <TableCell align="right">
                      <IconButton
                        onClick={(e) => handleMenuClick(e, course)}
                        size="small"
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleViewCourse}>
          <ViewIcon sx={{ mr: 1 }} />
          View Details
        </MenuItem>
      </Menu>
    </Box>
  )
}

export default TrainerCourses
