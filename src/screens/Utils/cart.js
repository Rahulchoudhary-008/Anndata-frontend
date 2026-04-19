import api from './api'

export const addToCart = (productId, qty) =>
  api.post('/cart/add', { productId, qty })

export const getCart = () => api.get('/cart')

export const removeFromCart = productId =>
  api.delete(`/cart/remove/${productId}`)

export const clearCart = () =>
  api.delete('/cart/clear')

export const updateCart = (productId, qty) =>
  api.put('/cart/update', { productId, qty })

