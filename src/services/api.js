import axios from 'axios'
import { toast } from 'react-toastify'

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:9789/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    // Only add Authorization header if token exists and is not undefined/null
    if (token && token !== 'undefined' && token !== 'null') {
      // Use token directly as it already contains "Bearer" prefix
      config.headers.Authorization = token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response
      
      switch (status) {
        case 401:
          // Import dynamically to avoid circular dependency
          import('../utils/authErrorHandler').then(({ handleAuthError }) => {
            handleAuthError(error, 'Your session has expired. Please log in again.');
          });
          break
        case 403:
          toast.error('Access denied. You do not have permission to perform this action.')
          break
        case 404:
          toast.error('Resource not found.')
          break
        case 422:
          // Validation errors
          if (data.errors && Array.isArray(data.errors)) {
            // Handle array of error objects with field and message
            data.errors.forEach(error => {
              toast.error(`${error.field}: ${error.message}`)
            })
          } else if (data.errors && typeof data.errors === 'object') {
            // Handle object-based errors
            Object.values(data.errors).forEach(error => {
              toast.error(Array.isArray(error) ? error[0] : error)
            })
          } else {
            toast.error(data.message || 'Validation failed.')
          }
          break
        case 500:
          toast.error('Internal server error. Please try again later.')
          break
        default:
          toast.error(data.message || 'Something went wrong.')
      }
    } else if (error.request) {
      // Network error
      toast.error('Network error. Please check your connection.')
    } else {
      // Other error
      toast.error('Something went wrong.')
    }
    
    return Promise.reject(error)
  }
)

export default api
