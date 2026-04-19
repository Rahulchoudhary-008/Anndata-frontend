import api from './api'

export const loginApi = data => api.post('/auth/login', data)
export const signupApi = data => api.post('/auth/signup', data)
