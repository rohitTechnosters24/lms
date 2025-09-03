import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import courseApi from '../../services/courseApi'

// Async thunks
export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async (_, { rejectWithValue }) => {
    try {
      const response = await courseApi.getCourses()
      // Handle nested response structure: response.data.data.courses
      const { data: responseData } = response.data
      return responseData.courses || []
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch courses'
      return rejectWithValue(message)
    }
  }
)

export const fetchBatches = createAsyncThunk(
  'courses/fetchBatches',
  async (courseId, { rejectWithValue }) => {
    try {
      const response = await courseApi.getBatches(courseId)
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch batches'
      return rejectWithValue(message)
    }
  }
)

export const fetchAllBatches = createAsyncThunk(
  'courses/fetchAllBatches',
  async (_, { rejectWithValue }) => {
    try {
      const response = await courseApi.getAllBatches()
      // Extract batches from nested data structure like other APIs
      return response.data.data?.batches || response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch all batches'
      return rejectWithValue(message)
    }
  }
)

export const createCourse = createAsyncThunk(
  'courses/createCourse',
  async (courseData, { rejectWithValue }) => {
    try {
      const response = await courseApi.createCourse(courseData)
      toast.success('Course created successfully!')
      // Handle nested response structure
      const { data: responseData } = response.data
      return responseData || response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create course'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createBatch = createAsyncThunk(
  'courses/createBatch',
  async (batchData, { rejectWithValue }) => {
    try {
      const response = await courseApi.createBatch(batchData)
      toast.success('Batch created successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create batch'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const assignTrainer = createAsyncThunk(
  'courses/assignTrainer',
  async ({ batchId, trainerId }, { rejectWithValue }) => {
    try {
      const response = await courseApi.assignTrainer(batchId, trainerId)
      toast.success('Trainer assigned successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to assign trainer'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const fetchSchedule = createAsyncThunk(
  'courses/fetchSchedule',
  async (batchId, { rejectWithValue }) => {
    try {
      const response = await courseApi.getSchedule(batchId)
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch schedule'
      return rejectWithValue(message)
    }
  }
)

const initialState = {
  courses: [],
  batches: [],
  selectedCourse: null,
  selectedBatch: null,
  schedule: [],
  loading: false,
  error: null,
}

const courseSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setSelectedCourse: (state, action) => {
      state.selectedCourse = action.payload
    },
    setSelectedBatch: (state, action) => {
      state.selectedBatch = action.payload
    },
    clearCourses: (state) => {
      state.courses = []
      state.batches = []
      state.selectedCourse = null
      state.selectedBatch = null
      state.schedule = []
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Courses
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false
        state.courses = action.payload
        state.error = null
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch Batches
      .addCase(fetchBatches.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBatches.fulfilled, (state, action) => {
        state.loading = false
        state.batches = action.payload
        state.error = null
      })
      .addCase(fetchBatches.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch All Batches
      .addCase(fetchAllBatches.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllBatches.fulfilled, (state, action) => {
        state.loading = false
        state.batches = action.payload
        state.error = null
      })
      .addCase(fetchAllBatches.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Create Course
      .addCase(createCourse.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading = false
        state.courses.push(action.payload)
        state.error = null
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Create Batch
      .addCase(createBatch.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createBatch.fulfilled, (state, action) => {
        state.loading = false
        state.batches.push(action.payload)
        state.error = null
      })
      .addCase(createBatch.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Assign Trainer
      .addCase(assignTrainer.fulfilled, (state, action) => {
        const batch = state.batches.find(b => b.id === action.payload.id)
        if (batch) {
          Object.assign(batch, action.payload)
        }
      })
      
      // Fetch Schedule
      .addCase(fetchSchedule.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSchedule.fulfilled, (state, action) => {
        state.loading = false
        state.schedule = action.payload
        state.error = null
      })
      .addCase(fetchSchedule.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, setSelectedCourse, setSelectedBatch, clearCourses } = courseSlice.actions

// Selectors
export const selectCourses = (state) => state.courses.courses
export const selectBatches = (state) => state.courses.batches
export const selectSelectedCourse = (state) => state.courses.selectedCourse
export const selectSelectedBatch = (state) => state.courses.selectedBatch
export const selectSchedule = (state) => state.courses.schedule
export const selectCoursesLoading = (state) => state.courses.loading
export const selectBatchesLoading = (state) => state.courses.loading
export const selectCoursesError = (state) => state.courses.error

export default courseSlice.reducer
