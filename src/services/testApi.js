import api from './api'

const testApi = {
  // Tests
  getTests: (subjectId) => {
    return api.get(`/read/tests/${subjectId}`)
  },

  getTest: (id) => {
    return api.get(`/read/test/${id}`)
  },

  createTest: (testData) => {
    return api.post('/create/test', testData)
  },

  updateTest: (id, testData) => {
    return api.put(`/update/test/${id}`, testData)
  },

  deleteTest: (id) => {
    return api.delete(`/delete/test/${id}`)
  },

  // MCQs
  getMCQs: (testId) => {
    return api.get(`/read/mcqs/${testId}`)
  },

  getMCQ: (id) => {
    return api.get(`/read/mcq/${id}`)
  },

  createMCQ: (mcqData) => {
    return api.post('/create/mcq', mcqData)
  },

  updateMCQ: (id, mcqData) => {
    return api.put(`/update/mcq/${id}`, mcqData)
  },

  deleteMCQ: (id) => {
    return api.delete(`/delete/mcq/${id}`)
  },

  // Test Generation
  generateRandomTest: (criteria) => {
    return api.post('/create/test/generate', criteria)
  },

  // Test Attempts
  startTest: (testId) => {
    return api.post(`/create/test-attempt/${testId}`)
  },

  submitTest: (testId, answers) => {
    return api.post(`/create/test-submission/${testId}`, { answers })
  },

  getTestAttempt: (attemptId) => {
    return api.get(`/read/test-attempt/${attemptId}`)
  },

  // Test Results
  getTestResults: (testId) => {
    return api.get(`/read/test-results/${testId}`)
  },

  getMyTestResults: () => {
    return api.get('/read/my/test-results')
  },

  getStudentTestResults: (studentId) => {
    return api.get(`/read/student/test-results/${studentId}`)
  },

  // Batch Tests
  getBatchTests: (batchId) => {
    return api.get(`/read/batch/tests/${batchId}`)
  },

  assignTestToBatch: (batchId, testId) => {
    return api.post(`/create/batch-test-assignment`, { batchId, testId })
  },

  removeTestFromBatch: (batchId, testId) => {
    return api.delete(`/delete/batch-test-assignment/${batchId}/${testId}`)
  },

  // Test Statistics
  getTestStats: (testId) => {
    return api.get(`/read/test-stats/${testId}`)
  }
}

export default testApi




