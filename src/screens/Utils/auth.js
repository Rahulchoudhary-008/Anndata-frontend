import api from './api'

export const loginApi = data => api.post('/api/auth/login', data)
export const signupApi = data => api.post('/api/auth/signup', data)
export const googleAuthApi = data => api.post('/api/auth/google', data)
export const getMeApi = () => api.get('/api/auth/me')
export const updateProfileApi = data => api.put('/api/auth/profile', data)
export const addAddressApi = data => api.post('/api/auth/address', data)
export const deleteAddressApi = id => api.delete(`/api/auth/address/${id}`)
