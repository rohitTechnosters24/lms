import api from './api'

const taskApi = {
  // Tasks
  getTasks: () => {
    return api.get('/tasks')
  },

  getTask: (id) => {
    return api.get(`/tasks/${id}`)
  },

  createTask: (taskData) => {
    return api.post('/tasks', taskData)
  },

  updateTask: (id, taskData) => {
    return api.put(`/tasks/${id}`, taskData)
  },

  deleteTask: (id) => {
    return api.delete(`/tasks/${id}`)
  },

  // Task Submissions
  submitTask: (taskId, submissionData) => {
    return api.post(`/tasks/${taskId}/submit`, submissionData)
  },

  getSubmissions: (taskId) => {
    return api.get(`/tasks/${taskId}/submissions`)
  },

  getSubmission: (submissionId) => {
    return api.get(`/submissions/${submissionId}`)
  },

  // Task Reviews
  reviewTask: (submissionId, reviewData) => {
    return api.post(`/submissions/${submissionId}/review`, reviewData)
  },

  updateReview: (reviewId, reviewData) => {
    return api.put(`/reviews/${reviewId}`, reviewData)
  },

  // Batch Tasks
  getBatchTasks: (batchId) => {
    return api.get(`/batches/${batchId}/tasks`)
  },

  assignTaskToBatch: (batchId, taskId) => {
    return api.post(`/batches/${batchId}/tasks`, { taskId })
  },

  removeTaskFromBatch: (batchId, taskId) => {
    return api.delete(`/batches/${batchId}/tasks/${taskId}`)
  },

  // Student Tasks
  getStudentTasks: (studentId) => {
    return api.get(`/students/${studentId}/tasks`)
  },

  getMyTasks: () => {
    return api.get('/my/tasks')
  },

  // Task Statistics
  getTaskStats: (taskId) => {
    return api.get(`/tasks/${taskId}/stats`)
  },

  getBatchTaskStats: (batchId) => {
    return api.get(`/batches/${batchId}/task-stats`)
  }
}

export default taskApi




