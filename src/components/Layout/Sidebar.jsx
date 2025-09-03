import React, { useMemo, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Avatar,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  Schedule as ScheduleIcon,
  ReportProblem as DoubtIcon,
  Assessment as TestIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Business as BusinessIcon,
  Book as BookIcon,
} from '@mui/icons-material'
import { useAuth } from '../../hooks/useAuth'
import { USER_ROLES } from '../../utils/constants'

const Sidebar = ({ onItemClick }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  const menuItems = useMemo(() => {
    const commonItems = [
      { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    ]

    const roleBasedItems = {
      [USER_ROLES.ADMIN]: [
        { text: 'Users Management', icon: <PeopleIcon />, path: '/admin/users' },
        { text: 'Subjects', icon: <BookIcon />, path: '/admin/subjects' },
        { text: 'Courses', icon: <SchoolIcon />, path: '/admin/courses' },
        { text: 'Batches', icon: <BusinessIcon />, path: '/admin/batches' },
        { text: 'MCQs & Tests', icon: <QuizIcon />, path: '/admin/tests' },
        { text: 'Reports', icon: <AssignmentIcon />, path: '/admin/reports' },
      ],
      [USER_ROLES.TRAINER]: [
        { text: 'My Batches', icon: <BusinessIcon />, path: '/trainer/batches' },
        { text: 'Schedule', icon: <ScheduleIcon />, path: '/trainer/schedule' },
        { text: 'Tasks', icon: <AssignmentIcon />, path: '/trainer/tasks' },
        { text: 'MCQs & Tests', icon: <QuizIcon />, path: '/trainer/tests' },
        { text: 'Doubt Sessions', icon: <DoubtIcon />, path: '/trainer/doubts' },
      ],
      [USER_ROLES.STUDENT]: [
        { text: 'My Courses', icon: <SchoolIcon />, path: '/student/courses' },
        { text: 'Schedule', icon: <ScheduleIcon />, path: '/student/schedule' },
        { text: 'Tasks', icon: <AssignmentIcon />, path: '/student/tasks' },
        { text: 'Tests', icon: <TestIcon />, path: '/student/tests' },
        { text: 'Doubt Sessions', icon: <DoubtIcon />, path: '/student/doubts' },
        { text: 'Internship', icon: <PersonIcon />, path: '/student/internship' },
      ],
    }

    const settingsItems = [
      { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
      { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
    ]

    return [
      ...commonItems,
      ...(roleBasedItems[user?.role] || []),
      ...settingsItems,
    ]
  }, [user?.role])

  const handleItemClick = useCallback((path) => {
    navigate(path)
    if (onItemClick) {
      onItemClick()
    }
  }, [navigate, onItemClick])

  const isActive = useCallback((path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }, [location.pathname])

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* User Info */}
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Avatar
          sx={{
            width: 64,
            height: 64,
            mx: 'auto',
            mb: 2,
            bgcolor: 'primary.main',
            fontSize: '1.5rem',
          }}
        >
          {user?.name?.charAt(0)?.toUpperCase()}
        </Avatar>
        <Typography variant="h6" component="div">
          {user?.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
          {user?.role}
        </Typography>
      </Box>

      <Divider />

      {/* Navigation Menu */}
      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        <List>
          {menuItems.map((item, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton
                onClick={() => handleItemClick(item.path)}
                selected={isActive(item.path)}
                sx={{
                  mx: 1,
                  borderRadius: 1,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                    },
                    '& .MuiListItemIcon-root': {
                      color: 'primary.contrastText',
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: isActive(item.path) ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider />

      {/* Footer */}
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          LMS v1.0.0
        </Typography>
      </Box>
    </Box>
  )
}

export default Sidebar
