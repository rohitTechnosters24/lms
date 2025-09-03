import api from './api'

const lectureApi = {
  // Get all lectures
  getLectures: () => {
    return api.get('/read/lecture')
  },

  // Get specific lecture by ID
  getLecture: (id) => {
    return api.get(`/read/lecture/${id}`)
  },

  // Get lectures by subject using query parameters
  getLecturesBySubject: (subjectId) => {
    return api.get('/read/lecture', { params: { subject_id: subjectId } })
  },

  // Search lectures
  searchLectures: (searchParams) => {
    return api.get('/read/lecture', { params: searchParams })
  },

  // Create new lecture
  createLecture: (lectureData) => {
    return api.post('/create/lecture', lectureData)
  },

  // Update lecture
  updateLecture: (id, lectureData) => {
    return api.put(`/update/lecture/${id}`, lectureData)
  },

  // Delete lecture
  deleteLecture: (id) => {
    return api.delete(`/delete/lecture/${id}`)
  },

  // Reorder lectures
  reorderLectures: (subjectId, lectureOrder) => {
    return api.put(`/update/lectures/reorder/${subjectId}`, { lectureOrder })
  }
}

export default lectureApi

