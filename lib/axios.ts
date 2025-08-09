import axios from "axios"
import { BASE_API } from "./constants"
import { getAccessToken } from "./auth"
import { refreshAccessToken } from "./token-refresh"

export const api = axios.create({
  baseURL: `${BASE_API}/api/v1`,
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config
    const status = error?.response?.status

    if (status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true
      const newAuthHeader = await refreshAccessToken()
      if (newAuthHeader) {
        originalRequest.headers = originalRequest.headers ?? {}
        originalRequest.headers.Authorization = newAuthHeader
        return api(originalRequest)
      }
      // No refresh flow; bubble up so UI can logout/redirect.
    }

    return Promise.reject(error)
  },
)
