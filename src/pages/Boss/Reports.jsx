import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Chip,
  Avatar,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
} from '@mui/material'
import {
  TrendingUp as TrendingUpIcon,
  School as SchoolIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  Star as StarIcon,
} from '@mui/icons-material'
import { formatDate, formatPercentage } from '../../utils/helpers'
import { selectUsers } from '../../store/slices/userSlice'
import { selectCourses, selectBatches } from '../../store/slices/courseSlice'
import { selectTests } from '../../store/slices/testSlice'
import { selectTasks } from '../../store/slices/taskSlice'

const Reports = () => {
  const dispatch = useDispatch()
  const users = useSelector(selectUsers)
  const courses = useSelector(selectCourses)
  const batches = useSelector(selectBatches)
  const tests = useSelector(selectTests)
  const tasks = useSelector(selectTasks)

  const [selectedPeriod, setSelectedPeriod] = useState('month')

  // Mock data for demonstration
  const systemStats = {
    totalUsers: Array.isArray(users) ? users.length : 0,
    totalCourses: Array.isArray(courses) ? courses.length : 0,
    totalBatches: Array.isArray(batches) ? batches.length : 0,
    activeBatches: Array.isArray(batches) ? batches.filter(b => b.status === 'ongoing').length : 0,
    totalTests: Array.isArray(tests) ? tests.length : 0,
    completedTasks: Array.isArray(tasks) ? tasks.filter(t => t.status === 'completed').length : 0,
  }

  const performanceData = [
    { name: 'React Fundamentals', completion: 85, students: 45, avgScore: 78 },
    { name: 'JavaScript Advanced', completion: 92, students: 38, avgScore: 82 },
    { name: 'Node.js Backend', completion: 76, students: 32, avgScore: 75 },
    { name: 'Database Design', completion: 88, students: 28, avgScore: 80 },
  ]

  const topPerformers = [
    { name: 'Alice Johnson', course: 'React Fundamentals', score: 96, tasks: 15 },
    { name: 'Bob Smith', course: 'JavaScript Advanced', score: 94, tasks: 18 },
    { name: 'Carol Davis', course: 'Node.js Backend', score: 92, tasks: 14 },
    { name: 'David Wilson', course: 'Database Design', score: 90, tasks: 16 },
    { name: 'Eva Brown', course: 'React Fundamentals', score: 89, tasks: 17 },
  ]

  const trainerStats = [
    { name: 'John Smith', batches: 3, students: 85, avgRating: 4.8, completedTasks: 120 },
    { name: 'Sarah Wilson', batches: 2, students: 56, avgRating: 4.7, completedTasks: 95 },
    { name: 'Mike Johnson', batches: 4, students: 102, avgRating: 4.6, completedTasks: 145 },
  ]

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Reports & Analytics
        </Typography>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Period</InputLabel>
          <Select
            value={selectedPeriod}
            label="Period"
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <MenuItem value="week">This Week</MenuItem>
            <MenuItem value="month">This Month</MenuItem>
            <MenuItem value="quarter">This Quarter</MenuItem>
            <MenuItem value="year">This Year</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* System Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <PeopleIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {systemStats.totalUsers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Users
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'secondary.main' }}>
                  <SchoolIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {systemStats.totalCourses}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Courses
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'success.main' }}>
                  <TrendingUpIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {systemStats.activeBatches}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Batches
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'warning.main' }}>
                  <QuizIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {systemStats.totalTests}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tests Created
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <AssignmentIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    {systemStats.completedTasks}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tasks Completed
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'error.main' }}>
                  <StarIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" component="div">
                    4.7
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Avg Rating
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Course Performance */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Course Performance
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Course Name</TableCell>
                      <TableCell>Students</TableCell>
                      <TableCell>Completion</TableCell>
                      <TableCell>Avg Score</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {performanceData.map((course, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Typography variant="body2" fontWeight="medium">
                            {course.name}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {course.students}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={course.completion}
                              sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                            />
                            <Typography variant="body2" sx={{ minWidth: 35 }}>
                              {course.completion}%
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${course.avgScore}%`}
                            color={course.avgScore >= 80 ? 'success' : course.avgScore >= 70 ? 'warning' : 'error'}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Performers */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Top Performers
              </Typography>
              {topPerformers.map((student, index) => (
                <Box key={index} sx={{ mb: 2, pb: 2, borderBottom: index < topPerformers.length - 1 ? 1 : 0, borderColor: 'divider' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
                      {student.name.charAt(0)}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" fontWeight="medium">
                        {student.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {student.course}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="body2" fontWeight="medium">
                        {student.score}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {student.tasks} tasks
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Trainer Statistics */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Trainer Performance
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Trainer Name</TableCell>
                      <TableCell>Batches</TableCell>
                      <TableCell>Students</TableCell>
                      <TableCell>Average Rating</TableCell>
                      <TableCell>Tasks Reviewed</TableCell>
                      <TableCell>Performance</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {trainerStats.map((trainer, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ width: 32, height: 32 }}>
                              {trainer.name.charAt(0)}
                            </Avatar>
                            <Typography variant="body2" fontWeight="medium">
                              {trainer.name}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {trainer.batches}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {trainer.students}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <StarIcon fontSize="small" color="warning" />
                            <Typography variant="body2">
                              {trainer.avgRating}/5
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {trainer.completedTasks}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={trainer.avgRating >= 4.5 ? 'Excellent' : trainer.avgRating >= 4.0 ? 'Good' : 'Average'}
                            color={trainer.avgRating >= 4.5 ? 'success' : trainer.avgRating >= 4.0 ? 'primary' : 'warning'}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Reports




