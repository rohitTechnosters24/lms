import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import userApi from '../../services/userApi'

// Async thunks
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userApi.getUsers()
      // Handle nested response structure
      const { data: responseData } = response.data
      return responseData.users || responseData || []
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch users'
      return rejectWithValue(message)
    }
  }
)

export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await userApi.createUser(userData)
      toast.success('User created successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create user'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateUserRole = createAsyncThunk(
  'users/updateUserRole',
  async ({ userId, role }, { rejectWithValue }) => {
    try {
      const response = await userApi.updateUserRole(userId, role)
      toast.success('User role updated successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update user role'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (userId, { rejectWithValue }) => {
    try {
      await userApi.deleteUser(userId)
      toast.success('User deleted successfully!')
      return userId
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete user'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const fetchTrainers = createAsyncThunk(
  'users/fetchTrainers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userApi.getTrainers()
      // Handle nested response structure
      const { data: responseData } = response.data
      return responseData.trainers || responseData || []
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch trainers'
      return rejectWithValue(message)
    }
  }
)

export const fetchStudents = createAsyncThunk(
  'users/fetchStudents',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userApi.getStudents()
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch students'
      return rejectWithValue(message)
    }
  }
)

export const updateInternshipStatus = createAsyncThunk(
  'users/updateInternshipStatus',
  async ({ studentId, internshipData }, { rejectWithValue }) => {
    try {
      const response = await userApi.updateInternshipStatus(studentId, internshipData)
      toast.success('Internship status updated successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update internship status'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

const initialState = {
  users: [],
  trainers: [],
  students: [],
  selectedUser: null,
  loading: false,
  error: null,
}

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload
    },
    clearUsers: (state) => {
      state.users = []
      state.trainers = []
      state.students = []
      state.selectedUser = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
        state.error = null
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Create User
      .addCase(createUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false
        state.users = [...state.users, action.payload]
        state.error = null
        
        // Also update appropriate role-based list
        if (action.payload.role === 'trainer') {
          state.trainers = [...state.trainers, action.payload]
        } else if (action.payload.role === 'student') {
          state.students = [...state.students, action.payload]
        }
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update User Role
      .addCase(updateUserRole.fulfilled, (state, action) => {
        const userIndex = state.users.findIndex(user => user.id === action.payload.id)
        if (userIndex !== -1) {
          state.users[userIndex] = action.payload
        }
      })
      
      // Delete User
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(user => user.id !== action.payload)
        state.trainers = state.trainers.filter(trainer => trainer.id !== action.payload)
        state.students = state.students.filter(student => student.id !== action.payload)
      })
      
      // Fetch Trainers
      .addCase(fetchTrainers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTrainers.fulfilled, (state, action) => {
        state.loading = false
        state.trainers = action.payload
        state.error = null
      })
      .addCase(fetchTrainers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch Students
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false
        state.students = action.payload
        state.error = null
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update Internship Status
      .addCase(updateInternshipStatus.fulfilled, (state, action) => {
        const studentIndex = state.students.findIndex(student => student.id === action.payload.id)
        if (studentIndex !== -1) {
          state.students[studentIndex] = action.payload
        }
      })
  },
})

export const { clearError, setSelectedUser, clearUsers } = userSlice.actions

// Selectors
export const selectUsers = (state) => state.users.users
export const selectTrainers = (state) => state.users.trainers
export const selectStudents = (state) => state.users.students
export const selectSelectedUser = (state) => state.users.selectedUser
export const selectUsersLoading = (state) => state.users.loading
export const selectUsersError = (state) => state.users.error

export default userSlice.reducer