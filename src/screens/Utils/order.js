import api from './api'

export const createOrder = data =>
  api.post('/order/create', data)

export const getOrders = () =>
  api.get('/order')
