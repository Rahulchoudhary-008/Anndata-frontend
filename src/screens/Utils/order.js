import api from './api'

export const createOrder = data => api.post('/api/order/create', data)
export const verifyPayment = data => api.post('/api/order/verify-payment', data)
export const getOrders = () => api.get('/api/order/')
export const getOrderById = id => api.get(`/api/order/${id}`)
export const cancelOrder = id => api.put(`/api/order/${id}/cancel`)
