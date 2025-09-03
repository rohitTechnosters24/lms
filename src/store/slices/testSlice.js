import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import testApi from '../../services/testApi'

// Async thunks
export const fetchTests = createAsyncThunk(
  'tests/fetchTests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await testApi.getTests()
      // Handle nested response structure
      const { data: responseData } = response.data
      return responseData.tests || responseData || []
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch tests'
      return rejectWithValue(message)
    }
  }
)

export const fetchMCQs = createAsyncThunk(
  'tests/fetchMCQs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await testApi.getMCQs()
      // Handle nested response structure
      const { data: responseData } = response.data
      return responseData.mcqs || responseData || []
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch MCQs'
      return rejectWithValue(message)
    }
  }
)

export const createMCQ = createAsyncThunk(
  'tests/createMCQ',
  async (mcqData, { rejectWithValue }) => {
    try {
      const response = await testApi.createMCQ(mcqData)
      toast.success('MCQ created successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create MCQ'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createTest = createAsyncThunk(
  'tests/createTest',
  async (testData, { rejectWithValue }) => {
    try {
      const response = await testApi.createTest(testData)
      toast.success('Test created successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create test'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const submitTest = createAsyncThunk(
  'tests/submitTest',
  async ({ testId, answers }, { rejectWithValue }) => {
    try {
      const response = await testApi.submitTest(testId, answers)
      toast.success('Test submitted successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit test'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const fetchTestResults = createAsyncThunk(
  'tests/fetchTestResults',
  async (testId, { rejectWithValue }) => {
    try {
      const response = await testApi.getTestResults(testId)
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch test results'
      return rejectWithValue(message)
    }
  }
)

export const updateTest = createAsyncThunk(
  'tests/updateTest',
  async ({ id, ...testData }, { rejectWithValue }) => {
    try {
      const response = await testApi.updateTest(id, testData)
      toast.success('Test updated successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update test'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteTest = createAsyncThunk(
  'tests/deleteTest',
  async (testId, { rejectWithValue }) => {
    try {
      await testApi.deleteTest(testId)
      toast.success('Test deleted successfully!')
      return testId
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete test'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateMCQ = createAsyncThunk(
  'tests/updateMCQ',
  async ({ id, ...mcqData }, { rejectWithValue }) => {
    try {
      const response = await testApi.updateMCQ(id, mcqData)
      toast.success('MCQ updated successfully!')
      return response.data
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update MCQ'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteMCQ = createAsyncThunk(
  'tests/deleteMCQ',
  async (mcqId, { rejectWithValue }) => {
    try {
      await testApi.deleteMCQ(mcqId)
      toast.success('MCQ deleted successfully!')
      return mcqId
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete MCQ'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

const initialState = {
  tests: [],
  mcqs: [],
  selectedTest: null,
  testResults: [],
  currentTestAnswers: {},
  loading: false,
  error: null,
}

const testSlice = createSlice({
  name: 'tests',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setSelectedTest: (state, action) => {
      state.selectedTest = action.payload
    },
    updateTestAnswer: (state, action) => {
      const { questionId, answer } = action.payload
      state.currentTestAnswers[questionId] = answer
    },
    clearTestAnswers: (state) => {
      state.currentTestAnswers = {}
    },
    clearTests: (state) => {
      state.tests = []
      state.mcqs = []
      state.selectedTest = null
      state.testResults = []
      state.currentTestAnswers = {}
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tests
      .addCase(fetchTests.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTests.fulfilled, (state, action) => {
        state.loading = false
        state.tests = action.payload
        state.error = null
      })
      .addCase(fetchTests.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch MCQs
      .addCase(fetchMCQs.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMCQs.fulfilled, (state, action) => {
        state.loading = false
        state.mcqs = action.payload
        state.error = null
      })
      .addCase(fetchMCQs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Create MCQ
      .addCase(createMCQ.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createMCQ.fulfilled, (state, action) => {
        state.loading = false
        state.mcqs.push(action.payload)
        state.error = null
      })
      .addCase(createMCQ.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Create Test
      .addCase(createTest.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createTest.fulfilled, (state, action) => {
        state.loading = false
        state.tests.push(action.payload)
        state.error = null
      })
      .addCase(createTest.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Submit Test
      .addCase(submitTest.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(submitTest.fulfilled, (state, action) => {
        state.loading = false
        state.testResults.push(action.payload)
        state.currentTestAnswers = {}
        state.error = null
      })
      .addCase(submitTest.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch Test Results
      .addCase(fetchTestResults.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTestResults.fulfilled, (state, action) => {
        state.loading = false
        state.testResults = action.payload
        state.error = null
      })
      .addCase(fetchTestResults.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update Test
      .addCase(updateTest.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateTest.fulfilled, (state, action) => {
        state.loading = false
        const testIndex = state.tests.findIndex(test => test.id === action.payload.id)
        if (testIndex !== -1) {
          state.tests[testIndex] = action.payload
        }
        state.error = null
      })
      .addCase(updateTest.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Delete Test
      .addCase(deleteTest.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteTest.fulfilled, (state, action) => {
        state.loading = false
        state.tests = state.tests.filter(test => test.id !== action.payload)
        state.error = null
      })
      .addCase(deleteTest.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update MCQ
      .addCase(updateMCQ.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateMCQ.fulfilled, (state, action) => {
        state.loading = false
        const mcqIndex = state.mcqs.findIndex(mcq => mcq.id === action.payload.id)
        if (mcqIndex !== -1) {
          state.mcqs[mcqIndex] = action.payload
        }
        state.error = null
      })
      .addCase(updateMCQ.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Delete MCQ
      .addCase(deleteMCQ.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteMCQ.fulfilled, (state, action) => {
        state.loading = false
        state.mcqs = state.mcqs.filter(mcq => mcq.id !== action.payload)
        state.error = null
      })
      .addCase(deleteMCQ.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { 
  clearError, 
  setSelectedTest, 
  updateTestAnswer, 
  clearTestAnswers, 
  clearTests 
} = testSlice.actions

// Selectors
export const selectTests = (state) => state.tests.tests
export const selectMCQs = (state) => state.tests.mcqs
export const selectSelectedTest = (state) => state.tests.selectedTest
export const selectTestResults = (state) => state.tests.testResults
export const selectCurrentTestAnswers = (state) => state.tests.currentTestAnswers
export const selectTestsLoading = (state) => state.tests.loading
export const selectMCQsLoading = (state) => state.tests.loading
export const selectTestsError = (state) => state.tests.error

export default testSlice.reducer
