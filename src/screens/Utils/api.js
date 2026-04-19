import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

const api = axios.create({
   //baseURL: 'http://10.0.2.2:8000/api'
  baseURL: 'https://winter-nonalliterative-ernie.ngrok-free.dev/api'
})

api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('token')

    console.log("REQUEST URL:", config.url)
    console.log("REQUEST METHOD:", config.method)
    console.log("REQUEST DATA:", config.data)
    console.log("TOKEN:", token)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => {
    console.log("REQUEST ERROR:", error)
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  response => {
    console.log("RESPONSE STATUS:", response.status)
    console.log("RESPONSE DATA:", response.data)
    return response
  },
  error => {
    console.log("RESPONSE ERROR MESSAGE:", error.message)
    console.log("RESPONSE ERROR STATUS:", error?.response?.status)
    console.log("RESPONSE ERROR DATA:", error?.response?.data)
    return Promise.reject(error)
  }
)

export default api
