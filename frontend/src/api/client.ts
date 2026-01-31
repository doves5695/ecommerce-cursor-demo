/**
 * Axios 客户端 - 统一配置与错误拦截
 */
import axios, { AxiosError } from 'axios'
import toast from 'react-hot-toast'

const API_BASE = import.meta.env.VITE_API_URL || ''

export const apiClient = axios.create({
  baseURL: API_BASE ? `${API_BASE}/api` : '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 响应拦截器 - 统一错误处理
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ error?: string }>) => {
    const status = error.response?.status
    const message = error.response?.data?.error || error.message || '请求失败'

    switch (status) {
      case 401:
        toast.error('未授权，请登录')
        break
      case 500:
        toast.error('服务器错误，请稍后重试')
        break
      default:
        toast.error(message)
    }

    return Promise.reject(error)
  }
)
