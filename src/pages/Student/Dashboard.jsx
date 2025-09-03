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
  LinearProgress,
  Chip,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Divider,
  Paper,
} from '@mui/material'
import {
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  Schedule as ScheduleIcon,
  ReportProblem as DoubtIcon,
  TrendingUp as TrendingUpIcon,
  Work as WorkIcon,
  CheckCircle as CheckCircleIcon,
  PlayArrow as PlayIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material'
import DashboardCards from '../../components/DashboardCards'
import { fetchBatches, selectBatches, selectBatchesLoading } from '../../store/slices/courseSlice'
import { fetchTasks, selectTasks, selectTasksLoading } from '../../store/slices/taskSlice'
import { fetchTests, selectTests, selectTestsLoading } from '../../store/slices/testSlice'
import { formatDate, formatPercentage } from '../../utils/helpers'

const StudentDashboard = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  
  const batches = useSelector(selectBatches)
  const tasks = useSelector(selectTasks)
  const tests = useSelector(selectTests)
  const batchesLoading = useSelector(selectBatchesLoading)
  const tasksLoading = useSelector(selectTasksLoading)
  const testsLoading = useSelector(selectTestsLoading)

  useEffect(() => {
    dispatch(fetchBatches()) // Student's enrolled batches
    dispatch(fetchTasks()) // Student's tasks
    dispatch(fetchTests()) // Available tests
  }, [dispatch])

  const completedTasks = Array.isArray(tasks) ? tasks.filter(task => task.status === 'completed').length : 0
  const pendingTasks = Array.isArray(tasks) ? tasks.filter(task => task.status === 'pending').length : 0
  const completedTests = Array.isArray(tests) ? tests.filter(test => test.completed).length : 0
  const taskCompletionRate = Array.isArray(tasks) && tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0

  const dashboardCards = [
    {
      title: 'Enrolled Courses',
      value: Array.isArray(batches) ? batches.length : 0,
      subtitle: 'Active enrollments',
      icon: <SchoolIcon />,
      color: 'primary',
      onClick: () => navigate('/student/courses'),
      trend: `${Array.isArray(batches) ? batches.filter(b => b.status === 'ongoing').length : 0} ongoing`,
      trendColor: 'success.main',
    },
    {
      title: 'Task Progress',
      value: `${completedTasks}/${Array.isArray(tasks) ? tasks.length : 0}`,
      subtitle: `${formatPercentage(taskCompletionRate / 100)} completed`,
      icon: <AssignmentIcon />,
      color: 'warning',
      onClick: () => navigate('/student/tasks'),
      trend: `${pendingTasks} pending`,
      trendColor: pendingTasks > 0 ? 'warning.main' : 'success.main',
    },
    {
      title: 'Test Results',
      value: completedTests,
      subtitle: 'Tests completed',
      icon: <QuizIcon />,
      color: 'success',
      onClick: () => navigate('/student/tests'),
      trend: 'Last score: 85%',
      trendColor: 'success.main',
    },
    {
      title: 'Performance',
      value: '8.5/10',
      subtitle: 'Average rating',
      icon: <TrendingUpIcon />,
      color: 'secondary',
      trend: '+0.5 this month',
      trendColor: 'success.main',
    },
  ]

  // Mock today's schedule
  const todaySchedule = [
    {
      id: 1,
      time: '09:00 AM',
      title: 'React Components',
      instructor: 'John Smith',
      type: 'lecture',
      status: 'upcoming',
    },
    {
      id: 2,
      time: '11:00 AM',
      title: 'JavaScript Lab',
      instructor: 'Sarah Wilson',
      type: 'lab',
      status: 'upcoming',
    },
    {
      id: 3,
      time: '02:00 PM',
      title: 'Weekly Assessment',
      instructor: 'Mike Johnson',
      type: 'assessment',
      status: 'completed',
    },
  ]

  // Mock internship status
  const internshipStatus = {
    type: 'paid',
    company: 'TechCorp Solutions',
    startDate: '2024-01-15',
    endDate: '2024-06-15',
    stipend: '$500/month',
    status: 'active',
  }

  const recentTasks = Array.isArray(tasks) ? tasks.slice(0, 3) : []

  const loading = batchesLoading || tasksLoading || testsLoading

  const getScheduleIcon = (type) => {
    switch (type) {
      case 'lecture': return <ScheduleIcon color="primary" />
      case 'lab': return <PlayIcon color="success" />
      case 'assessment': return <QuizIcon color="error" />
      default: return <TimeIcon />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success'
      case 'upcoming': return 'primary'
      case 'ongoing': return 'warning'
      default: return 'default'
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Student Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Track your learning progress and upcoming activities.
        </Typography>
      </Box>

      {/* Dashboard Cards */}
      <DashboardCards cards={dashboardCards} loading={loading} />

      {/* Content Grid */}
      <Grid container spacing={3}>
        {/* Today's Schedule */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Today's Schedule"
              action={
                <Button
                  onClick={() => navigate('/student/schedule')}
                  size="small"
                >
                  View All
                </Button>
              }
            />
            <CardContent>
              <List dense>
                {todaySchedule.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <ListItem>
                      <ListItemIcon>
                        {getScheduleIcon(item.type)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" fontWeight="medium">
                              {item.title}
                            </Typography>
                            <Chip
                              label={item.status}
                              size="small"
                              color={getStatusColor(item.status)}
                              sx={{ textTransform: 'capitalize' }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              {item.time} • {item.instructor}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < todaySchedule.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Tasks */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Recent Tasks"
              action={
                <Button
                  onClick={() => navigate('/student/tasks')}
                  size="small"
                >
                  View All
                </Button>
              }
            />
            <CardContent>
              <List dense>
                {recentTasks.map((task, index) => (
                  <React.Fragment key={task.id}>
                    <ListItem>
                      <ListItemIcon>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.light' }}>
                          <AssignmentIcon fontSize="small" />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" fontWeight="medium">
                              {task.title}
                            </Typography>
                            <Chip
                              label={task.status}
                              size="small"
                              color={getStatusColor(task.status)}
                              sx={{ textTransform: 'capitalize' }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              Due: {formatDate(task.dueDate)}
                              {task.rating && ` • Rating: ${task.rating}/10`}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < recentTasks.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
              {recentTasks.length === 0 && (
                <Typography variant="body2" color="text.secondary" textAlign="center">
                  No tasks assigned yet
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Learning Progress */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader title="Learning Progress" />
            <CardContent>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Task Completion</Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {formatPercentage(taskCompletionRate / 100)}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={taskCompletionRate}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Test Performance</Typography>
                  <Typography variant="body2" fontWeight="medium">85%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={85}
                  color="success"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>

              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Course Progress</Typography>
                  <Typography variant="body2" fontWeight="medium">70%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={70}
                  color="warning"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Internship Status */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Internship Status"
              action={
                <Button
                  onClick={() => navigate('/student/internship')}
                  size="small"
                >
                  View Details
                </Button>
              }
            />
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar sx={{ bgcolor: 'success.light' }}>
                  <WorkIcon />
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="subtitle1" fontWeight="medium">
                    {internshipStatus.company}
                  </Typography>
                  <Chip
                    label={`${internshipStatus.type} internship`}
                    size="small"
                    color={internshipStatus.type === 'paid' ? 'success' : 'primary'}
                    sx={{ textTransform: 'capitalize' }}
                  />
                </Box>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Duration
                </Typography>
                <Typography variant="body2">
                  {formatDate(internshipStatus.startDate)} - {formatDate(internshipStatus.endDate)}
                </Typography>
              </Box>

              {internshipStatus.type === 'paid' && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Stipend
                  </Typography>
                  <Typography variant="body2" fontWeight="medium" color="success.main">
                    {internshipStatus.stipend}
                  </Typography>
                </Box>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                  Status
                </Typography>
                <Chip
                  label={internshipStatus.status}
                  size="small"
                  color="success"
                  icon={<CheckCircleIcon />}
                  sx={{ textTransform: 'capitalize' }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default StudentDashboard
