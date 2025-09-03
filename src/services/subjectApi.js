import api from './api'

const subjectApi = {
  // Subjects
  getSubjects: () => {
    return api.get('/subjects')
  },

  getSubject: (id) => {
    return api.get(`/subjects/${id}`)
  },

  createSubject: (subjectData) => {
    return api.post('/subjects', subjectData)
  },

  updateSubject: (id, subjectData) => {
    return api.put(`/subjects/${id}`, subjectData)
  },

  deleteSubject: (id) => {
    return api.delete(`/subjects/${id}`)
  },

  // Courses in subject
  getSubjectCourses: (subjectId) => {
    return api.get(`/subjects/${subjectId}/courses`)
  },

  // Additional endpoints as needed
  getCategories: () => {
    return api.get('/categories')
  },
  
  assignCourseToSubject: (subjectId, courseId) => {
    return api.post(`/subjects/${subjectId}/courses/${courseId}`)
  },
  
  removeCourseFromSubject: (subjectId, courseId) => {
    return api.delete(`/subjects/${subjectId}/courses/${courseId}`)
  }
}

export default subjectApi

