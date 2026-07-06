import api from './api'

export const addToCart = (productId, qty) =>
  api.post('/api/cart/add', { productId, qty })

export const getCart = () => api.get('/api/cart/')

export const removeFromCart = productId =>
  api.delete(`/api/cart/remove/${productId}`)

export const clearCart = () =>
  api.delete('/api/cart/clear')

export const updateCart = (productId, qty) =>
  api.put('/api/cart/update', { productId, qty })

