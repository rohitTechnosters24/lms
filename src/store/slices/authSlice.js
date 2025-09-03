import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import authApi from '../../services/authApi'

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials)
      // Handle the nested response structure
      const { data } = response.data
      
      // Extract the correct token field from response
      const accessToken = data.accessToken
      const { user } = data
      
      // Make sure token is valid before storing
      if (accessToken && accessToken !== 'undefined' && accessToken !== 'null') {
        // Store the token with the correct format
        localStorage.setItem('token', accessToken)
        localStorage.setItem('user', JSON.stringify(user))
        toast.success('Login successful!')
        
        return {
          user,
          token: accessToken
        }
      } else {
        throw new Error('Invalid token received from server')
      }
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Login failed'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authApi.register(userData)
      toast.success('Registration successful! Please login.')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      toast.success('Logged out successfully!')
      return null
    } catch (error) {
      return rejectWithValue('Logout failed')
    }
  }
)

export const verifyToken = createAsyncThunk(
  'auth/verifyToken',
  async (_, { rejectWithValue }) => {
    try {
      const accessToken = localStorage.getItem('token')
      const user = localStorage.getItem('user')
      
      // Check if token is valid
      if (!accessToken || accessToken === 'undefined' || accessToken === 'null' || !user) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        throw new Error('No valid token found')
      }
      
      // Try to verify token with API, but if it fails, still use stored data
      try {
        const response = await authApi.verifyToken()
        return {
          token: accessToken,
          user: JSON.parse(user)
        }
      } catch (apiError) {
        // Check if API error is due to invalid token
        if (apiError.response?.status === 401) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          throw apiError
        }
        
        // If API verification fails but we have stored data, use it anyway
        // This allows offline usage or API downtime tolerance
        return {
          token: accessToken,
          user: JSON.parse(user)
        }
      }
    } catch (error) {
      // Import and use the auth error handler
      import('../../utils/authErrorHandler').then(({ handleAuthError }) => {
        handleAuthError(error, 'Authentication failed. Please log in again.');
      });
      return rejectWithValue('Token verification failed')
    }
  }
)

// Check for existing login data in localStorage
const getInitialState = () => {
  try {
    const accessToken = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    
    if (accessToken && accessToken !== 'undefined' && accessToken !== 'null' && user) {
      try {
        // Make sure user data is valid JSON
        const parsedUser = JSON.parse(user)
        return {
          user: parsedUser,
          token: accessToken,
          isAuthenticated: true,
          loading: false,
          error: null,
        }
      } catch (parseError) {
        // If user data is corrupted JSON, clear it
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        throw parseError
      }
    } else {
      // If token is invalid or missing, clear storage
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  } catch (error) {
    // If stored data is corrupted, clear it
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    console.error('Error initializing auth state:', error)
  }
  
  return {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  }
}

const initialState = getInitialState()

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearAuth: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.loading = false
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
        state.user = null
        state.token = null
      })
      
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false
        state.error = null
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.loading = false
        state.error = null
      })
      
      // Verify Token
      .addCase(verifyToken.pending, (state) => {
        state.loading = true
      })
      .addCase(verifyToken.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
        state.error = null
      })
      .addCase(verifyToken.rejected, (state) => {
        state.loading = false
        state.isAuthenticated = false
        state.user = null
        state.token = null
        state.error = null
      })
  },
})

export const { clearError, clearAuth } = authSlice.actions

// Selectors
export const selectAuth = (state) => state.auth
export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectAuthLoading = (state) => state.auth.loading
export const selectAuthError = (state) => state.auth.error

export default authSlice.reducer
