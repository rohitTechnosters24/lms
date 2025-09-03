import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import taskApi from '../../services/taskApi'

// Async thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await taskApi.getTasks()
      // Handle nested response structure
      const { data: responseData } = response.data
      return responseData.tasks || responseData || []
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch tasks'
      return rejectWithValue(message)
    }
  }
)

export const submitTask = createAsyncThunk(
  'tasks/submitTask',
  async ({ taskId, submissionData }, { rejectWithValue }) => {
    try {
      const response = await taskApi.submitTask(taskId, submissionData)
      toast.success('Task submitted successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit task'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const reviewTask = createAsyncThunk(
  'tasks/reviewTask',
  async ({ taskId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await taskApi.reviewTask(taskId, reviewData)
      toast.success('Task reviewed successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to review task'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData, { rejectWithValue }) => {
    try {
      const response = await taskApi.createTask(taskData)
      toast.success('Task created successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create task'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, ...taskData }, { rejectWithValue }) => {
    try {
      const response = await taskApi.updateTask(id, taskData)
      toast.success('Task updated successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update task'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId, { rejectWithValue }) => {
    try {
      await taskApi.deleteTask(taskId)
      toast.success('Task deleted successfully!')
      return taskId
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete task'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

const initialState = {
  tasks: [],
  selectedTask: null,
  submissions: [],
  loading: false,
  error: null,
}

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setSelectedTask: (state, action) => {
      state.selectedTask = action.payload
    },
    clearTasks: (state) => {
      state.tasks = []
      state.selectedTask = null
      state.submissions = []
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = action.payload
        state.error = null
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Submit Task
      .addCase(submitTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(submitTask.fulfilled, (state, action) => {
        state.loading = false
        const taskIndex = state.tasks.findIndex(task => task.id === action.payload.id)
        if (taskIndex !== -1) {
          state.tasks[taskIndex] = action.payload
        }
        state.error = null
      })
      .addCase(submitTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Review Task
      .addCase(reviewTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(reviewTask.fulfilled, (state, action) => {
        state.loading = false
        const taskIndex = state.tasks.findIndex(task => task.id === action.payload.id)
        if (taskIndex !== -1) {
          state.tasks[taskIndex] = action.payload
        }
        state.error = null
      })
      .addCase(reviewTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Create Task
      .addCase(createTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false
        state.tasks.push(action.payload)
        state.error = null
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update Task
      .addCase(updateTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.loading = false
        const taskIndex = state.tasks.findIndex(task => task.id === action.payload.id)
        if (taskIndex !== -1) {
          state.tasks[taskIndex] = action.payload
        }
        state.error = null
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Delete Task
      .addCase(deleteTask.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = state.tasks.filter(task => task.id !== action.payload)
        state.error = null
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, setSelectedTask, clearTasks } = taskSlice.actions

// Selectors
export const selectTasks = (state) => state.tasks.tasks
export const selectSelectedTask = (state) => state.tasks.selectedTask
export const selectSubmissions = (state) => state.tasks.submissions
export const selectTasksLoading = (state) => state.tasks.loading
export const selectTasksError = (state) => state.tasks.error

export default taskSlice.reducer
