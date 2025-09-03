import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { verifyToken, selectAuth } from '../store/slices/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const auth = useSelector(selectAuth)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    
    // Auto-login if token and user data exist but user is not authenticated
    if (token && user && !auth.isAuthenticated && !auth.loading) {
      try {
        const userData = JSON.parse(user)
        // Directly set the user as authenticated if we have valid stored data
        dispatch(verifyToken())
      } catch (error) {
        // If stored user data is corrupted, clear it
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
  }, [dispatch, auth.isAuthenticated, auth.loading])

  return {
    ...auth,
    isLoading: auth.loading,
    hasRole: (role) => auth.user?.role === role,
    hasAnyRole: (roles) => roles.includes(auth.user?.role),
  }
}
