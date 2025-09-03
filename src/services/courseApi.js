import api from './api'

const courseApi = {
  // Courses
  getCourses: () => {
    return api.get('/courses')
  },

  getCourse: (id) => {
    return api.get(`/courses/${id}`)
  },

  createCourse: (courseData) => {
    return api.post('/courses', courseData)
  },

  updateCourse: (id, courseData) => {
    return api.put(`/courses/${id}`, courseData)
  },

  deleteCourse: (id) => {
    return api.delete(`/courses/${id}`)
  },

  // Batches
  getBatches: (courseId) => {
    return api.get(`/courses/${courseId}/batches`)
  },

  getAllBatches: () => {
    return api.get('/batches')
  },

  getBatch: (id) => {
    return api.get(`/batches/${id}`)
  },

  createBatch: (batchData) => {
    return api.post('/batches', batchData)
  },

  updateBatch: (id, batchData) => {
    return api.put(`/batches/${id}`, batchData)
  },

  deleteBatch: (id) => {
    return api.delete(`/batches/${id}`)
  },

  // Trainer Assignment
  assignTrainer: (batchId, trainerId) => {
    return api.post(`/batches/${batchId}/assign-trainer`, { trainerId })
  },

  removeTrainer: (batchId) => {
    return api.delete(`/batches/${batchId}/trainer`)
  },

  // Student Enrollment
  enrollStudent: (batchId, studentId) => {
    return api.post(`/batches/${batchId}/enroll`, { studentId })
  },

  unenrollStudent: (batchId, studentId) => {
    return api.delete(`/batches/${batchId}/students/${studentId}`)
  },

  // Schedule
  getSchedule: (batchId) => {
    return api.get(`/batches/${batchId}/schedule`)
  },

  createSchedule: (batchId, scheduleData) => {
    return api.post(`/batches/${batchId}/schedule`, scheduleData)
  },

  updateSchedule: (scheduleId, scheduleData) => {
    return api.put(`/schedule/${scheduleId}`, scheduleData)
  },

  deleteSchedule: (scheduleId) => {
    return api.delete(`/schedule/${scheduleId}`)
  },

  // Reports
  getCourseReports: (courseId) => {
    return api.get(`/courses/${courseId}/reports`)
  },

  getBatchReports: (batchId) => {
    return api.get(`/batches/${batchId}/reports`)
  }
}

export default courseApi




