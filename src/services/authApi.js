import api from './api'

const authApi = {
  login: (credentials) => {
    return api.post('/auth/login', credentials)
  },

  register: (userData) => {
    return api.post('/auth/register', userData)
  },

  logout: () => {
    return api.post('/auth/logout')
  },

  verifyToken: () => {
    return api.get('/auth/verify')
  },

  refreshToken: () => {
    return api.post('/auth/refresh')
  },

  forgotPassword: (email) => {
    return api.post('/auth/forgot-password', { email })
  },

  resetPassword: (token, password) => {
    return api.post('/auth/reset-password', { token, password })
  },

  changePassword: (currentPassword, newPassword) => {
    return api.post('/auth/change-password', {
      currentPassword,
      newPassword
    })
  }
}

export default authApi




