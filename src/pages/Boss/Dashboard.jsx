import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Paper,
} from '@mui/material'
import {
  People as PeopleIcon,
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  TrendingUp as TrendingUpIcon,
  Add as AddIcon,
} from '@mui/icons-material'
import DashboardCards from '../../components/DashboardCards'
import { fetchCourses, selectCourses, selectCoursesLoading } from '../../store/slices/courseSlice'
import { fetchUsers, selectUsers, selectUsersLoading } from '../../store/slices/userSlice'
import { fetchTests, selectTests, selectTestsLoading } from '../../store/slices/testSlice'
import { formatDate } from '../../utils/helpers'

const BossDashboard = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  
  const courses = useSelector(selectCourses)
  const users = useSelector(selectUsers)
  const tests = useSelector(selectTests)
  const coursesLoading = useSelector(selectCoursesLoading)
  const usersLoading = useSelector(selectUsersLoading)
  const testsLoading = useSelector(selectTestsLoading)

  useEffect(() => {
    dispatch(fetchCourses())
    dispatch(fetchUsers())
    dispatch(fetchTests())
  }, [dispatch])

  const dashboardCards = [
    {
      title: 'Total Users',
      value: Array.isArray(users) ? users.length : 0,
      subtitle: 'Active system users',
      icon: <PeopleIcon />,
      color: 'primary',
      onClick: () => navigate('/admin/users'),
      trend: '+12% from last month',
      trendColor: 'success.main',
    },
    {
      title: 'Total Courses',
      value: Array.isArray(courses) ? courses.length : 0,
      subtitle: 'Available courses',
      icon: <SchoolIcon />,
      color: 'secondary',
      onClick: () => navigate('/admin/courses'),
      trend: '+3 new this month',
      trendColor: 'success.main',
    },
    {
      title: 'Active Tests',
      value: Array.isArray(tests) ? tests.filter(test => test.status === 'published').length : 0,
      subtitle: 'Published tests',
      icon: <QuizIcon />,
      color: 'success',
      onClick: () => navigate('/admin/tests'),
      trend: `${Array.isArray(tests) ? tests.length : 0} total tests`,
      trendColor: 'info.main',
    },
    {
      title: 'System Health',
      value: '98.5%',
      subtitle: 'Uptime this month',
      icon: <TrendingUpIcon />,
      color: 'warning',
      trend: 'All systems operational',
      trendColor: 'success.main',
    },
  ]

  const recentUsers = Array.isArray(users) ? users.slice(0, 5) : []
  const recentCourses = Array.isArray(courses) ? courses.slice(0, 5) : []

  const loading = coursesLoading || usersLoading || testsLoading

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's what's happening in your learning management system.
        </Typography>
      </Box>

      {/* Dashboard Cards */}
      <DashboardCards cards={dashboardCards} loading={loading} />

      {/* Content Grid */}
      <Grid container spacing={3}>
        {/* Recent Users */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Recent Users"
              action={
                <Button
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/admin/users')}
                  size="small"
                >
                  Manage Users
                </Button>
              }
            />
            <CardContent>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" fontWeight="medium">
                              {user.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {user.email}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.role}
                            size="small"
                            sx={{ textTransform: 'capitalize' }}
                            color={
                              user.role === 'admin' ? 'error' :
                              user.role === 'trainer' ? 'warning' : 'primary'
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.status || 'active'}
                            size="small"
                            color={user.status === 'active' ? 'success' : 'default'}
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

        {/* Recent Courses */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Recent Courses"
              action={
                <Button
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/admin/courses')}
                  size="small"
                >
                  Add Course
                </Button>
              }
            />
            <CardContent>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Course Name</TableCell>
                      <TableCell>Duration</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentCourses.map((course) => (
                      <TableRow key={course.id}>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" fontWeight="medium">
                              {course.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {course.description?.substring(0, 50)}...
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {course.duration || 'N/A'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={course.status || 'active'}
                            size="small"
                            color={course.status === 'active' ? 'success' : 'default'}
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

        {/* Quick Actions */}
        <Grid item xs={12}>
          <Card>
            <CardHeader title="Quick Actions" />
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<PeopleIcon />}
                    onClick={() => navigate('/admin/users')}
                    sx={{ py: 2 }}
                  >
                    Manage Users
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<SchoolIcon />}
                    onClick={() => navigate('/admin/courses')}
                    sx={{ py: 2 }}
                  >
                    Create Course
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<QuizIcon />}
                    onClick={() => navigate('/admin/tests')}
                    sx={{ py: 2 }}
                  >
                    Create Test
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<AssignmentIcon />}
                    onClick={() => navigate('/admin/reports')}
                    sx={{ py: 2 }}
                  >
                    View Reports
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default BossDashboard
