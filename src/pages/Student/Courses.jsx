import React, { useState } from 'react'
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  LinearProgress
} from '@mui/material'
import {
  Search,
  PlayArrow,
  Bookmark,
  School,
  Schedule,
  People
} from '@mui/icons-material'
import { useRetrieveQuery } from '@/store/api'

const StudentCourses = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState(0)

  const { data: courses, isLoading } = useRetrieveQuery({
    url: 'student/courses',
    data: { search: searchTerm }
  })

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue)
  }

  const filteredCourses = courses?.filter(course => {
    if (activeTab === 0) return course.status === 'active'
    if (activeTab === 1) return course.status === 'completed'
    if (activeTab === 2) return course.status === 'enrolled'
    return true
  })

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        My Courses
      </Typography>

      {/* Search */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Active Courses" />
          <Tab label="Completed" />
          <Tab label="Enrolled" />
        </Tabs>
      </Box>

      {/* Courses Grid */}
      <Grid container spacing={3}>
        {filteredCourses?.map((course) => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                    <School />
                  </Avatar>
                  <Box>
                    <Typography variant="h6">{course.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {course.instructor}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body2" sx={{ mb: 2 }}>
                  {course.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Schedule sx={{ fontSize: 16, mr: 1 }} />
                  <Typography variant="body2">
                    {course.duration} weeks
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <People sx={{ fontSize: 16, mr: 1 }} />
                  <Typography variant="body2">
                    {course.students} students
                  </Typography>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Progress: {course.progress}%
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={course.progress} 
                    sx={{ height: 8, borderRadius: 1 }}
                  />
                </Box>

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip 
                    label={course.level} 
                    size="small" 
                    color="primary" 
                    variant="outlined"
                  />
                  <Chip 
                    label={course.category} 
                    size="small" 
                    color="secondary" 
                    variant="outlined"
                  />
                </Box>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  variant="contained"
                  startIcon={<PlayArrow />}
                  fullWidth
                  disabled={course.status === 'completed'}
                >
                  {course.status === 'completed' ? 'Completed' : 'Continue'}
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Bookmark />}
                  size="small"
                >
                  Bookmark
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredCourses?.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No courses found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {activeTab === 0 && "You don't have any active courses"}
            {activeTab === 1 && "You haven't completed any courses yet"}
            {activeTab === 2 && "You haven't enrolled in any courses yet"}
          </Typography>
        </Box>
      )}
    </Box>
  )
}

export default StudentCourses
