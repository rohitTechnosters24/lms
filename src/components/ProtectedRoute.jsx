import React, { useEffect } from 'react'
import { Navigate, useLocation, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Box, CircularProgress, Typography } from '@mui/material'
import { handleAuthError } from '../utils/authErrorHandler'

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user, isLoading } = useAuth()
  const location = useLocation()

  // Check for valid token on component mount
  useEffect(() => {
    // If we have a token in localStorage but aren't authenticated in the app state
    const token = localStorage.getItem('token')
    if (token && !isAuthenticated && !isLoading) {
      // The token exists but isn't valid - clear auth data
      handleAuthError(null, 'Invalid session detected. Please log in again.')
    }
  }, [isAuthenticated, isLoading])

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
        gap={2}
      >
        <CircularProgress size={40} />
        <Typography variant="body2" color="text.secondary">
          Loading...
        </Typography>
      </Box>
    )
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check role-based access if roles are specified
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />
  }

  // Render children if provided, otherwise render Outlet for nested routes
  return children || <Outlet />
}

export default ProtectedRoute




