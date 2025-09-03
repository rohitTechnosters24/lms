import api from './api'

const userApi = {
  // Users
  getUsers: () => {
    return api.get('/read/users')
  },

  getUser: (id) => {
    return api.get(`/read/users/${id}`)
  },

  createUser: (userData) => {
    return api.post('/create/users', userData)
  },

  updateUser: (id, userData) => {
    return api.put(`/update/users/${id}`, userData)
  },

  deleteUser: (id) => {
    return api.delete(`/delete/users/${id}`)
  },

  // Role Management
  updateUserRole: (userId, role) => {
    return api.put(`/users/${userId}/role`, { role })
  },

  // Trainers
  getTrainers: () => {
    return api.get('/users/trainers')
  },

  getTrainerBatches: (trainerId) => {
    return api.get(`/trainers/${trainerId}/batches`)
  },

  // Students
  getStudents: () => {
    return api.get('/users/students')
  },

  getStudentBatches: (studentId) => {
    return api.get(`/students/${studentId}/batches`)
  },

  // Internship Management
  updateInternshipStatus: (studentId, internshipData) => {
    return api.put(`/students/${studentId}/internship`, internshipData)
  },

  getInternshipStatus: (studentId) => {
    return api.get(`/students/${studentId}/internship`)
  },

  // Profile
  getProfile: () => {
    return api.get('/profile')
  },

  updateProfile: (profileData) => {
    return api.put('/profile', profileData)
  },

  uploadAvatar: (formData) => {
    return api.post('/profile/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // Doubt Sessions
  getDoubtSessions: () => {
    return api.get('/doubt-sessions')
  },

  createDoubtSession: (sessionData) => {
    return api.post('/doubt-sessions', sessionData)
  },

  joinDoubtSession: (sessionId) => {
    return api.post(`/doubt-sessions/${sessionId}/join`)
  },

  endDoubtSession: (sessionId) => {
    return api.post(`/doubt-sessions/${sessionId}/end`)
  },

  // Notifications
  getNotifications: () => {
    return api.get('/notifications')
  },

  markNotificationAsRead: (notificationId) => {
    return api.put(`/notifications/${notificationId}/read`)
  },

  markAllNotificationsAsRead: () => {
    return api.put('/notifications/mark-all-read')
  }
}

export default userApi