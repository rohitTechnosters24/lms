import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import topicApi from '../../services/topicApi'

// Async thunks
export const fetchTopics = createAsyncThunk(
  'topics/fetchTopics',
  async (subjectId, { rejectWithValue }) => {
    try {
      const response = await topicApi.getTopics(subjectId)
      console.log('Fetch Topics Response:', response)
      return response.data?.data || response.data || []
    } catch (error) {
      console.error('Fetch Topics Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch topics'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createTopic = createAsyncThunk(
  'topics/createTopic',
  async (topicData, { rejectWithValue }) => {
    try {
      const response = await topicApi.createTopic(topicData)
      console.log('Create Topic Response:', response)
      toast.success('Topic created successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Create Topic Error:', error)
      const message = error.response?.data?.message || 'Failed to create topic'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateTopic = createAsyncThunk(
  'topics/updateTopic',
  async ({ id, topicData }, { rejectWithValue }) => {
    try {
      const response = await topicApi.updateTopic(id, topicData)
      console.log('Update Topic Response:', response)
      toast.success('Topic updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Topic Error:', error)
      const message = error.response?.data?.message || 'Failed to update topic'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteTopic = createAsyncThunk(
  'topics/deleteTopic',
  async (id, { rejectWithValue }) => {
    try {
      const response = await topicApi.deleteTopic(id)
      console.log('Delete Topic Response:', response)
      toast.success('Topic deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Topic Error:', error)
      const message = error.response?.data?.message || 'Failed to delete topic'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const reorderTopics = createAsyncThunk(
  'topics/reorderTopics',
  async ({ subjectId, topicOrder }, { rejectWithValue }) => {
    try {
      const response = await topicApi.reorderTopics(subjectId, topicOrder)
      console.log('Reorder Topics Response:', response)
      toast.success('Topics reordered successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Reorder Topics Error:', error)
      const message = error.response?.data?.message || 'Failed to reorder topics'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

const topicSlice = createSlice({
  name: 'topics',
  initialState: {
    topics: [],
    isLoading: false,
    error: null
  },
  reducers: {
    clearTopics: (state) => {
      state.topics = []
      state.error = null
    },
    setTopics: (state, action) => {
      state.topics = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Topics
      .addCase(fetchTopics.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTopics.fulfilled, (state, action) => {
        state.isLoading = false
        state.topics = action.payload
      })
      .addCase(fetchTopics.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Create Topic
      .addCase(createTopic.fulfilled, (state, action) => {
        state.topics.push(action.payload)
      })
      
      // Update Topic
      .addCase(updateTopic.fulfilled, (state, action) => {
        const index = state.topics.findIndex(topic => topic.id === action.payload.id)
        if (index !== -1) {
          state.topics[index] = action.payload
        }
      })
      
      // Delete Topic
      .addCase(deleteTopic.fulfilled, (state, action) => {
        state.topics = state.topics.filter(topic => topic.id !== action.payload)
      })
      
      // Reorder Topics
      .addCase(reorderTopics.fulfilled, (state, action) => {
        state.topics = action.payload
      })
  }
})

export const { clearTopics, setTopics } = topicSlice.actions
export default topicSlice.reducer
