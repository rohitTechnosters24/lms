import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import api from '../../services/api'

// Async thunks
export const fetchSubjects = createAsyncThunk(
  'subjects/fetchSubjects',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/read/subjects')
      // Log response for debugging
      console.log('Fetch Subjects API Response:', response)
      
      // Extract subjects based on different possible API response structures
      const subjects = response.data?.data?.subjects || 
                     response.data?.subjects || 
                     response.data?.data || 
                     [];
      
      return subjects;
    } catch (error) {
      console.error('Fetch Subjects Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch subjects'
      return rejectWithValue(message)
    }
  }
)

export const fetchSubjectById = createAsyncThunk(
  'subjects/fetchSubjectById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/read/subjects/${id}`)
      console.log('Fetch Subject By ID Response:', response)
      return response.data?.data || response.data
    } catch (error) {
      console.error(`Fetch Subject ${id} Error:`, error)
      const message = error.response?.data?.message || `Failed to fetch subject with id ${id}`
      return rejectWithValue(message)
    }
  }
)

export const createSubject = createAsyncThunk(
  'subjects/createSubject',
  async (subjectData, { rejectWithValue }) => {
    try {
      const response = await api.post('/create/subject', subjectData)
      console.log('Create Subject Response:', response)
      toast.success('Subject created successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Create Subject Error:', error)
      const message = error.response?.data?.message || 'Failed to create subject'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateSubject = createAsyncThunk(
  'subjects/updateSubject',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/update/subject/${id}`, data)
      console.log('Update Subject Response:', response)
      toast.success('Subject updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Subject Error:', error)
      const message = error.response?.data?.message || 'Failed to update subject'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteSubject = createAsyncThunk(
  'subjects/deleteSubject',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/delete/subject/${id}`)
      console.log('Delete Subject Response:', response)
      toast.success('Subject deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Subject Error:', error)
      const message = error.response?.data?.message || 'Failed to delete subject'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

const initialState = {
  items: [],
  selectedSubject: null,
  loading: false,
  error: null,
}

const subjectSlice = createSlice({
  name: 'subjects',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setSelectedSubject: (state, action) => {
      state.selectedSubject = action.payload
    },
    clearSelectedSubject: (state) => {
      state.selectedSubject = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all subjects
      .addCase(fetchSubjects.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSubjects.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchSubjects.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch subject by id
      .addCase(fetchSubjectById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchSubjectById.fulfilled, (state, action) => {
        state.loading = false
        state.selectedSubject = action.payload
      })
      .addCase(fetchSubjectById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Create subject
      .addCase(createSubject.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createSubject.fulfilled, (state, action) => {
        state.loading = false
        state.items.push(action.payload)
      })
      .addCase(createSubject.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update subject
      .addCase(updateSubject.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateSubject.fulfilled, (state, action) => {
        state.loading = false
        const updatedSubject = action.payload
        const index = state.items.findIndex(item => item.id === updatedSubject.id)
        if (index !== -1) {
          state.items[index] = updatedSubject
        }
        if (state.selectedSubject?.id === updatedSubject.id) {
          state.selectedSubject = updatedSubject
        }
      })
      .addCase(updateSubject.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Delete subject
      .addCase(deleteSubject.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.filter(item => item.id !== action.payload)
        if (state.selectedSubject?.id === action.payload) {
          state.selectedSubject = null
        }
      })
      .addCase(deleteSubject.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, setSelectedSubject, clearSelectedSubject } = subjectSlice.actions

// Selectors
export const selectSubjects = (state) => state.subjects.items
export const selectSelectedSubject = (state) => state.subjects.selectedSubject
export const selectSubjectsLoading = (state) => state.subjects.loading
export const selectSubjectsError = (state) => state.subjects.error

export default subjectSlice.reducer