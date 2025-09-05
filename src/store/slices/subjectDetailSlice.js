import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import topicApi from '../../services/topicApi'
import lectureApi from '../../services/lectureApi'
import testApi from '../../services/testApi'
import pdfApi from '../../services/pdfApi'

// Async thunks for Lectures
export const fetchSubjectLectures = createAsyncThunk(
  'subjectDetail/fetchLectures',
  async (subjectId, { rejectWithValue }) => {
    try {
      const response = await lectureApi.getLecturesBySubject(subjectId)
      console.log('Fetch Subject Lectures Response:', response)
      return response.data?.data?.lectures || response.data?.lectures || []
    } catch (error) {
      console.error('Fetch Subject Lectures Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch lectures'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

// Async thunks for Topics
export const fetchSubjectTopics = createAsyncThunk(
  'subjectDetail/fetchTopics',
  async (subjectId, { rejectWithValue }) => {
    try {
      const response = await topicApi.getTopicsBySubject(subjectId)
      console.log('Fetch Subject Topics Response:', response)
      return response.data?.data?.topics || response.data?.topics || []
    } catch (error) {
      console.error('Fetch Subject Topics Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch topics'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createSubjectLecture = createAsyncThunk(
  'subjectDetail/createLecture',
  async (lectureData, { rejectWithValue }) => {
    try {
      const response = await lectureApi.createLecture(lectureData)
      console.log('Create Subject Lecture Response:', response)
      toast.success('Lecture created successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Create Subject Lecture Error:', error)
      const message = error.response?.data?.message || 'Failed to create lecture'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createSubjectTopic = createAsyncThunk(
  'subjectDetail/createTopic',
  async (topicData, { rejectWithValue }) => {
    try {
      const response = await topicApi.createTopic(topicData)
      console.log('Create Subject Topic Response:', response)
      toast.success('Topic created successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Create Subject Topic Error:', error)
      const message = error.response?.data?.message || 'Failed to create topic'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateSubjectLecture = createAsyncThunk(
  'subjectDetail/updateLecture',
  async ({ id, lectureData }, { rejectWithValue }) => {
    try {
      const response = await lectureApi.updateLecture(id, lectureData)
      console.log('Update Subject Lecture Response:', response)
      toast.success('Lecture updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Subject Lecture Error:', error)
      const message = error.response?.data?.message || 'Failed to update lecture'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateSubjectTopic = createAsyncThunk(
  'subjectDetail/updateTopic',
  async ({ id, topicData }, { rejectWithValue }) => {
    try {
      const response = await topicApi.updateTopic(id, topicData)
      console.log('Update Subject Topic Response:', response)
      toast.success('Topic updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Subject Topic Error:', error)
      const message = error.response?.data?.message || 'Failed to update topic'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteSubjectLecture = createAsyncThunk(
  'subjectDetail/deleteLecture',
  async (id, { rejectWithValue }) => {
    try {
      const response = await lectureApi.deleteLecture(id)
      console.log('Delete Subject Lecture Response:', response)
      toast.success('Lecture deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Subject Lecture Error:', error)
      const message = error.response?.data?.message || 'Failed to delete lecture'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteSubjectTopic = createAsyncThunk(
  'subjectDetail/deleteTopic',
  async (id, { rejectWithValue }) => {
    try {
      const response = await topicApi.deleteTopic(id)
      console.log('Delete Subject Topic Response:', response)
      toast.success('Topic deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Subject Topic Error:', error)
      const message = error.response?.data?.message || 'Failed to delete topic'
      return rejectWithValue(message)
    }
  }
)

export const reorderSubjectLectures = createAsyncThunk(
  'subjectDetail/reorderLectures',
  async ({ subjectId, lectureOrder }, { rejectWithValue }) => {
    try {
      const response = await lectureApi.reorderLectures(subjectId, lectureOrder)
      console.log('Reorder Subject Lectures Response:', response)
      toast.success('Lectures reordered successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Reorder Subject Lectures Error:', error)
      const message = error.response?.data?.message || 'Failed to reorder lectures'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const reorderSubjectTopics = createAsyncThunk(
  'subjectDetail/reorderTopics',
  async ({ subjectId, topicOrder }, { rejectWithValue }) => {
    try {
      const response = await topicApi.reorderTopics(subjectId, topicOrder)
      console.log('Reorder Subject Topics Response:', response)
      toast.success('Topics reordered successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Reorder Subject Topics Error:', error)
      const message = error.response?.data?.message || 'Failed to reorder topics'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

// Async thunks for Tests
export const fetchSubjectTests = createAsyncThunk(
  'subjectDetail/fetchTests',
  async (subjectId, { rejectWithValue }) => {
    try {
      const response = await testApi.getTests(subjectId)
      console.log('Fetch Subject Tests Response:', response)
      return response.data?.data?.tests || response.data?.tests || []
    } catch (error) {
      console.error('Fetch Subject Tests Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch tests'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

// Async thunks for Questions (MCQ, True/False, Open-ended)
export const fetchTestQuestions = createAsyncThunk(
  'subjectDetail/fetchQuestions',
  async (testId, { rejectWithValue }) => {
    try {
      const response = await testApi.getQuestions(testId)
      console.log('Fetch Test Questions Response:', response)
      return { testId, questions: response.data?.data?.questions || response.data?.questions || [] }
    } catch (error) {
      console.error('Fetch Test Questions Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch questions'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createTestQuestion = createAsyncThunk(
  'subjectDetail/createQuestion',
  async (questionData, { rejectWithValue }) => {
    try {
      const response = await testApi.createQuestion(questionData)
      console.log('Create Test Question Response:', response)
      toast.success('Question created successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Create Test Question Error:', error)
      const message = error.response?.data?.message || 'Failed to create question'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateTestQuestion = createAsyncThunk(
  'subjectDetail/updateQuestion',
  async ({ id, questionData }, { rejectWithValue }) => {
    try {
      const response = await testApi.updateQuestion(id, questionData)
      console.log('Update Test Question Response:', response)
      toast.success('Question updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Test Question Error:', error)
      const message = error.response?.data?.message || 'Failed to update question'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteTestQuestion = createAsyncThunk(
  'subjectDetail/deleteQuestion',
  async (id, { rejectWithValue }) => {
    try {
      const response = await testApi.deleteQuestion(id)
      console.log('Delete Test Question Response:', response)
      toast.success('Question deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Test Question Error:', error)
      const message = error.response?.data?.message || 'Failed to delete question'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createSubjectTest = createAsyncThunk(
  'subjectDetail/createTest',
  async (testData, { rejectWithValue }) => {
    try {
      const response = await testApi.createTest(testData)
      console.log('Create Subject Test Response:', response)
      toast.success('Test created successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Create Subject Test Error:', error)
      const message = error.response?.data?.message || 'Failed to create test'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateSubjectTest = createAsyncThunk(
  'subjectDetail/updateTest',
  async ({ id, testData }, { rejectWithValue }) => {
    try {
      const response = await testApi.updateTest(id, testData)
      console.log('Update Subject Test Response:', response)
      toast.success('Test updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Subject Test Error:', error)
      const message = error.response?.data?.message || 'Failed to update test'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteSubjectTest = createAsyncThunk(
  'subjectDetail/deleteTest',
  async (id, { rejectWithValue }) => {
    try {
      const response = await testApi.deleteTest(id)
      console.log('Delete Subject Test Response:', response)
      toast.success('Test deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Subject Test Error:', error)
      const message = error.response?.data?.message || 'Failed to delete test'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

// Async thunks for MCQs
export const fetchSubjectMCQs = createAsyncThunk(
  'subjectDetail/fetchMCQs',
  async (testId, { rejectWithValue }) => {
    try {
      const response = await testApi.getMCQs(testId)
      console.log('Fetch Subject MCQs Response:', response)
      return { testId, mcqs: response.data?.data || response.data || [] }
    } catch (error) {
      console.error('Fetch Subject MCQs Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch MCQs'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const createSubjectMCQ = createAsyncThunk(
  'subjectDetail/createMCQ',
  async (mcqData, { rejectWithValue }) => {
    try {
      const response = await testApi.createMCQ(mcqData)
      console.log('Create Subject MCQ Response:', response)
      toast.success('Question added successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Create Subject MCQ Error:', error)
      const message = error.response?.data?.message || 'Failed to add question'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateSubjectMCQ = createAsyncThunk(
  'subjectDetail/updateMCQ',
  async ({ id, mcqData }, { rejectWithValue }) => {
    try {
      const response = await testApi.updateMCQ(id, mcqData)
      console.log('Update Subject MCQ Response:', response)
      toast.success('Question updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Subject MCQ Error:', error)
      const message = error.response?.data?.message || 'Failed to update question'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteSubjectMCQ = createAsyncThunk(
  'subjectDetail/deleteMCQ',
  async (id, { rejectWithValue }) => {
    try {
      const response = await testApi.deleteMCQ(id)
      console.log('Delete Subject MCQ Response:', response)
      toast.success('Question deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Subject MCQ Error:', error)
      const message = error.response?.data?.message || 'Failed to delete question'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

// Async thunks for PDFs
export const fetchLecturePdfs = createAsyncThunk(
  'subjectDetail/fetchPdfs',
  async (lectureId, { rejectWithValue }) => {
    try {
      const response = await pdfApi.getPdfsByLecture(lectureId)
      console.log('Fetch Lecture PDFs Response:', response)
      return { lectureId, pdfs: response.data?.data || response.data || [] }
    } catch (error) {
      console.error('Fetch Lecture PDFs Error:', error)
      const message = error.response?.data?.message || 'Failed to fetch PDFs'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const uploadLecturePdf = createAsyncThunk(
  'subjectDetail/uploadPdf',
  async (pdfData, { rejectWithValue }) => {
    try {
      const response = await pdfApi.uploadPdf(pdfData)
      console.log('Upload Lecture PDF Response:', response)
      toast.success('PDF uploaded successfully!')
      return { lectureId: pdfData.lecture_id, pdf: response.data?.data || response.data }
    } catch (error) {
      console.error('Upload Lecture PDF Error:', error)
      const message = error.response?.data?.message || 'Failed to upload PDF'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const updateLecturePdf = createAsyncThunk(
  'subjectDetail/updatePdf',
  async ({ id, pdfData }, { rejectWithValue }) => {
    try {
      const response = await pdfApi.updatePdf(id, pdfData)
      console.log('Update Lecture PDF Response:', response)
      toast.success('PDF updated successfully!')
      return response.data?.data || response.data
    } catch (error) {
      console.error('Update Lecture PDF Error:', error)
      const message = error.response?.data?.message || 'Failed to update PDF'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const deleteLecturePdf = createAsyncThunk(
  'subjectDetail/deletePdf',
  async (id, { rejectWithValue }) => {
    try {
      const response = await pdfApi.deletePdf(id)
      console.log('Delete Lecture PDF Response:', response)
      toast.success('PDF deleted successfully!')
      return id
    } catch (error) {
      console.error('Delete Lecture PDF Error:', error)
      const message = error.response?.data?.message || 'Failed to delete PDF'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

export const downloadLecturePdf = createAsyncThunk(
  'subjectDetail/downloadPdf',
  async (id, { rejectWithValue }) => {
    try {
      const response = await pdfApi.downloadPdf(id)
      console.log('Download Lecture PDF Response:', response)
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `lecture-${id}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      
      toast.success('PDF downloaded successfully!')
      return id
    } catch (error) {
      console.error('Download Lecture PDF Error:', error)
      const message = error.response?.data?.message || 'Failed to download PDF'
      toast.error(message)
      return rejectWithValue(message)
    }
  }
)

const subjectDetailSlice = createSlice({
  name: 'subjectDetail',
  initialState: {
    lectures: [],
    topics: [],
    tests: [],
    mcqs: {}, // Object with testId as key and array of MCQs as value (legacy)
    questions: {}, // Object with testId as key and array of questions as value
    pdfs: {}, // Object with lectureId as key and array of PDFs as value
    isLoading: false,
    error: null
  },
  reducers: {
    clearSubjectDetail: (state) => {
      state.topics = []
      state.tests = []
      state.mcqs = {}
      state.error = null
    },
    setLectures: (state, action) => {
      state.lectures = action.payload
    },
    setTopics: (state, action) => {
      state.topics = action.payload
    },
    setTests: (state, action) => {
      state.tests = action.payload
    },
    setMCQs: (state, action) => {
      const { testId, mcqs } = action.payload
      state.mcqs[testId] = mcqs
    },
    setQuestions: (state, action) => {
      const { testId, questions } = action.payload
      state.questions[testId] = questions
    },
    setPdfs: (state, action) => {
      const { lectureId, pdfs } = action.payload
      state.pdfs[lectureId] = pdfs
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Lectures
      .addCase(fetchSubjectLectures.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchSubjectLectures.fulfilled, (state, action) => {
        state.isLoading = false
        state.lectures = action.payload
      })
      .addCase(fetchSubjectLectures.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Create Lecture
      .addCase(createSubjectLecture.fulfilled, (state, action) => {
        state.lectures.push(action.payload)
      })
      
      // Update Lecture
      .addCase(updateSubjectLecture.fulfilled, (state, action) => {
        const index = state.lectures.findIndex(lecture => lecture.id === action.payload.id)
        if (index !== -1) {
          state.lectures[index] = action.payload
        }
      })
      
      // Delete Lecture
      .addCase(deleteSubjectLecture.fulfilled, (state, action) => {
        state.lectures = state.lectures.filter(lecture => lecture.id !== action.payload)
      })
      
      // Reorder Lectures
      .addCase(reorderSubjectLectures.fulfilled, (state, action) => {
        state.lectures = action.payload
      })
      
      // Fetch Topics
      .addCase(fetchSubjectTopics.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchSubjectTopics.fulfilled, (state, action) => {
        state.isLoading = false
        state.topics = action.payload
      })
      .addCase(fetchSubjectTopics.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Create Topic
      .addCase(createSubjectTopic.fulfilled, (state, action) => {
        state.topics.push(action.payload)
      })
      
      // Update Topic
      .addCase(updateSubjectTopic.fulfilled, (state, action) => {
        const index = state.topics.findIndex(topic => topic.id === action.payload.id)
        if (index !== -1) {
          state.topics[index] = action.payload
        }
      })
      
      // Delete Topic
      .addCase(deleteSubjectTopic.fulfilled, (state, action) => {
        state.topics = state.topics.filter(topic => topic.id !== action.payload)
      })
      
      // Reorder Topics
      .addCase(reorderSubjectTopics.fulfilled, (state, action) => {
        state.topics = action.payload
      })
      
      // Fetch Tests
      .addCase(fetchSubjectTests.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchSubjectTests.fulfilled, (state, action) => {
        state.isLoading = false
        state.tests = action.payload
      })
      .addCase(fetchSubjectTests.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      
      // Create Test
      .addCase(createSubjectTest.fulfilled, (state, action) => {
        state.tests.push(action.payload)
      })
      
      // Update Test
      .addCase(updateSubjectTest.fulfilled, (state, action) => {
        const index = state.tests.findIndex(test => test.id === action.payload.id)
        if (index !== -1) {
          state.tests[index] = action.payload
        }
      })
      
      // Delete Test
      .addCase(deleteSubjectTest.fulfilled, (state, action) => {
        state.tests = state.tests.filter(test => test.id !== action.payload)
        // Also remove MCQs for this test
        delete state.mcqs[action.payload]
      })
      
      // Fetch MCQs
      .addCase(fetchSubjectMCQs.fulfilled, (state, action) => {
        const { testId, mcqs } = action.payload
        state.mcqs[testId] = mcqs
      })
      
      // Create MCQ
      .addCase(createSubjectMCQ.fulfilled, (state, action) => {
        const testId = action.payload.testId
        if (!state.mcqs[testId]) {
          state.mcqs[testId] = []
        }
        state.mcqs[testId].push(action.payload)
      })
      
      // Update MCQ
      .addCase(updateSubjectMCQ.fulfilled, (state, action) => {
        const testId = action.payload.testId
        if (state.mcqs[testId]) {
          const index = state.mcqs[testId].findIndex(mcq => mcq.id === action.payload.id)
          if (index !== -1) {
            state.mcqs[testId][index] = action.payload
          }
        }
      })
      
      // Delete MCQ
      .addCase(deleteSubjectMCQ.fulfilled, (state, action) => {
        // Find and remove MCQ from all tests
        Object.keys(state.mcqs).forEach(testId => {
          state.mcqs[testId] = state.mcqs[testId].filter(mcq => mcq.id !== action.payload)
        })
      })
      
      // Fetch Questions
      .addCase(fetchTestQuestions.fulfilled, (state, action) => {
        const { testId, questions } = action.payload
        state.questions[testId] = questions
      })
      
      // Create Question
      .addCase(createTestQuestion.fulfilled, (state, action) => {
        const question = action.payload
        const testId = question.test_id
        if (!state.questions[testId]) {
          state.questions[testId] = []
        }
        state.questions[testId].push(question)
      })
      
      // Update Question
      .addCase(updateTestQuestion.fulfilled, (state, action) => {
        const updatedQuestion = action.payload
        const testId = updatedQuestion.test_id
        if (state.questions[testId]) {
          const index = state.questions[testId].findIndex(q => q.id === updatedQuestion.id)
          if (index !== -1) {
            state.questions[testId][index] = updatedQuestion
          }
        }
      })
      
      // Delete Question
      .addCase(deleteTestQuestion.fulfilled, (state, action) => {
        const questionId = action.payload
        Object.keys(state.questions).forEach(testId => {
          state.questions[testId] = state.questions[testId].filter(q => q.id !== questionId)
        })
      })
      
      // Fetch PDFs
      .addCase(fetchLecturePdfs.fulfilled, (state, action) => {
        const { lectureId, pdfs } = action.payload
        state.pdfs[lectureId] = pdfs
      })
      
      // Upload PDF
      .addCase(uploadLecturePdf.fulfilled, (state, action) => {
        const { lectureId, pdf } = action.payload
        if (!state.pdfs[lectureId]) {
          state.pdfs[lectureId] = []
        }
        state.pdfs[lectureId].push(pdf)
      })
      
      // Update PDF
      .addCase(updateLecturePdf.fulfilled, (state, action) => {
        const updatedPdf = action.payload
        // Find and update PDF in all lectures
        Object.keys(state.pdfs).forEach(lectureId => {
          const index = state.pdfs[lectureId].findIndex(pdf => pdf.id === updatedPdf.id)
          if (index !== -1) {
            state.pdfs[lectureId][index] = updatedPdf
          }
        })
      })
      
      // Delete PDF
      .addCase(deleteLecturePdf.fulfilled, (state, action) => {
        const pdfId = action.payload
        // Remove PDF from all lectures
        Object.keys(state.pdfs).forEach(lectureId => {
          state.pdfs[lectureId] = state.pdfs[lectureId].filter(pdf => pdf.id !== pdfId)
        })
      })
  }
})

export const { clearSubjectDetail, setLectures, setTopics, setTests, setMCQs, setPdfs } = subjectDetailSlice.actions
export default subjectDetailSlice.reducer
