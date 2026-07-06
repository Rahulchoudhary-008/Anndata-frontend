import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

const BASE_URL = __DEV__
  ? 'http://10.0.2.2:8000'
  : 'https://z28iexf0zf.execute-api.ap-south-1.amazonaws.com';

const api = axios.create({
  baseURL: BASE_URL,
})

api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

api.interceptors.response.use(
  response => response,
  error => Promise.reject(error)
)

export default api
