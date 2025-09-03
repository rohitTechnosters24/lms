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
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material'
import {
  Business as BusinessIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  Schedule as ScheduleIcon,
  ReportProblem as DoubtIcon,
  AccessTime as TimeIcon,
  People as PeopleIcon,
  PlayArrow as PlayIcon,
} from '@mui/icons-material'
import DashboardCards from '../../components/DashboardCards'
import { fetchBatches, selectBatches, selectBatchesLoading } from '../../store/slices/courseSlice'
import { fetchTasks, selectTasks, selectTasksLoading } from '../../store/slices/taskSlice'
import { fetchTests, selectTests, selectTestsLoading } from '../../store/slices/testSlice'
import { formatDate, formatTime } from '../../utils/helpers'

const TrainerDashboard = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  
  const batches = useSelector(selectBatches)
  const tasks = useSelector(selectTasks)
  const tests = useSelector(selectTests)
  const batchesLoading = useSelector(selectBatchesLoading)
  const tasksLoading = useSelector(selectTasksLoading)
  const testsLoading = useSelector(selectTestsLoading)

  useEffect(() => {
    dispatch(fetchBatches())
    dispatch(fetchTasks())
    dispatch(fetchTests())
  }, [dispatch])

  const dashboardCards = [
    {
      title: 'My Batches',
      value: Array.isArray(batches) ? batches.length : 0,
      subtitle: 'Assigned batches',
      icon: <BusinessIcon />,
      color: 'primary',
      onClick: () => navigate('/trainer/batches'),
      trend: `${Array.isArray(batches) ? batches.filter(b => b.status === 'ongoing').length : 0} ongoing`,
      trendColor: 'success.main',
    },
    {
      title: 'Pending Tasks',
      value: Array.isArray(tasks) ? tasks.filter(task => task.status === 'submitted').length : 0,
      subtitle: 'Need review',
      icon: <AssignmentIcon />,
      color: 'warning',
      onClick: () => navigate('/trainer/tasks'),
      trend: `${Array.isArray(tasks) ? tasks.length : 0} total tasks`,
      trendColor: 'info.main',
    },
    {
      title: 'Active Tests',
      value: Array.isArray(tests) ? tests.filter(test => test.status === 'published').length : 0,
      subtitle: 'Published tests',
      icon: <QuizIcon />,
      color: 'success',
      onClick: () => navigate('/trainer/tests'),
      trend: '+2 this week',
      trendColor: 'success.main',
    },
    {
      title: 'Doubt Sessions',
      value: 3,
      subtitle: 'Scheduled today',
      icon: <DoubtIcon />,
      color: 'secondary',
      onClick: () => navigate('/trainer/doubts'),
      trend: 'Next at 2:00 PM',
      trendColor: 'warning.main',
    },
  ]

  // Mock today's schedule
  const todaySchedule = [
    {
      id: 1,
      time: '09:00 AM',
      title: 'React Fundamentals',
      batch: 'Web Dev Batch 1',
      type: 'lecture',
    },
    {
      id: 2,
      time: '11:00 AM',
      title: 'JavaScript Advanced',
      batch: 'Web Dev Batch 2',
      type: 'lab',
    },
    {
      id: 3,
      time: '02:00 PM',
      title: 'Doubt Session',
      batch: 'All Batches',
      type: 'doubt_session',
    },
    {
      id: 4,
      time: '04:00 PM',
      title: 'Project Review',
      batch: 'Web Dev Batch 1',
      type: 'assessment',
    },
  ]

  const recentTasks = Array.isArray(tasks) ? tasks.filter(task => task.status === 'submitted').slice(0, 5) : []

  const loading = batchesLoading || tasksLoading || testsLoading

  const getScheduleIcon = (type) => {
    switch (type) {
      case 'lecture': return <ScheduleIcon color="primary" />
      case 'lab': return <PlayIcon color="success" />
      case 'doubt_session': return <DoubtIcon color="warning" />
      case 'assessment': return <QuizIcon color="error" />
      default: return <TimeIcon />
    }
  }

  const getScheduleColor = (type) => {
    switch (type) {
      case 'lecture': return 'primary'
      case 'lab': return 'success'
      case 'doubt_session': return 'warning'
      case 'assessment': return 'error'
      default: return 'default'
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Trainer Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's your training schedule and pending tasks.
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
                  onClick={() => navigate('/trainer/schedule')}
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
                              label={item.type.replace('_', ' ')}
                              size="small"
                              color={getScheduleColor(item.type)}
                              sx={{ textTransform: 'capitalize' }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="caption" color="text.secondary">
                              {item.time} • {item.batch}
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

        {/* Pending Task Reviews */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader
              title="Pending Task Reviews"
              action={
                <Button
                  onClick={() => navigate('/trainer/tasks')}
                  size="small"
                >
                  Review All
                </Button>
              }
            />
            <CardContent>
              {recentTasks.length > 0 ? (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Student</TableCell>
                        <TableCell>Task</TableCell>
                        <TableCell>Submitted</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentTasks.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell>
                            <Typography variant="body2" fontWeight="medium">
                              {task.studentName}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {task.title}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption" color="text.secondary">
                              {formatDate(task.submittedAt)}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography variant="body2" color="text.secondary" textAlign="center">
                  No pending task reviews
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* My Batches Overview */}
        <Grid item xs={12}>
          <Card>
            <CardHeader
              title="My Batches"
              action={
                <Button
                  onClick={() => navigate('/trainer/batches')}
                  size="small"
                >
                  Manage Batches
                </Button>
              }
            />
            <CardContent>
              <Grid container spacing={2}>
                {batches.map((batch) => (
                  <Grid item xs={12} sm={6} md={4} key={batch.id}>
                    <Card variant="outlined">
                      <CardContent sx={{ p: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <PeopleIcon color="primary" fontSize="small" />
                          <Typography variant="subtitle2" fontWeight="medium">
                            {batch.name}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {batch.course?.name}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Chip
                            label={batch.status || 'ongoing'}
                            size="small"
                            color={batch.status === 'ongoing' ? 'success' : 'default'}
                            sx={{ textTransform: 'capitalize' }}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {batch.studentCount || 0} students
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default TrainerDashboard
