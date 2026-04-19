import api from './api'

export const getProducts = async () => {
  try {
    const response = await api.get('/products')
    return response.data
  } catch (error) {
    console.log("GET PRODUCTS ERROR:", error)
    throw error
  }
}

