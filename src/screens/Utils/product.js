import api from './api'

export const getProducts = async (params = {}) => {
  const res = await api.get('/api/products', { params })
  // backend returns { products: [], total, page, pages }
  return res.data.products || res.data
}

export const getProductById = async (id) => {
  const res = await api.get(`/api/products/${id}`)
  return res.data
}

export const getCategories = async () => {
  const res = await api.get('/api/products/categories')
  return res.data
}

export const getOrderCharges = async () => {
  const res = await api.get('/api/order/charges')
  return res.data
}

export const getAvailableCoupons = async () => {
  const res = await api.get('/api/cart/coupons/available')
  return res.data
}

export const applyCouponApi = async (code) => {
  const res = await api.post('/api/cart/coupon/apply', { code })
  return res.data
}

export const removeCouponApi = async () => {
  const res = await api.delete('/api/cart/coupon/remove')
  return res.data
}
