import api from './api'

const topicApi = {
  // Get all topics
  getTopics: () => {
    return api.get('/read/topic')
  },

  // Get specific topic by ID
  getTopic: (id) => {
    return api.get(`/read/topic/${id}`)
  },

  // Get topics by lecture using query parameters
  getTopicsByLecture: (lectureId) => {
    return api.get('/read/topic', { params: { lecture_id: lectureId } })
  },

  // Get topics by subject using query parameters
  getTopicsBySubject: (subjectId) => {
    return api.get('/read/topic', { params: { subject_id: subjectId } })
  },

  // Search topics
  searchTopics: (searchParams) => {
    return api.get('/read/topic', { params: searchParams })
  },

  // Create new topic
  createTopic: (topicData) => {
    return api.post('/create/topic', topicData)
  },

  // Update topic
  updateTopic: (id, topicData) => {
    return api.put(`/update/topic/${id}`, topicData)
  },

  // Delete topic
  deleteTopic: (id) => {
    return api.delete(`/delete/topic/${id}`)
  },

  // Reorder topics
  reorderTopics: (subjectId, topicOrder) => {
    return api.put(`/update/topics/reorder/${subjectId}`, { topicOrder })
  }
}

export default topicApi
