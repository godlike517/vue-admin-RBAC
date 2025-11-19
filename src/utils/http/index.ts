import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import Axios from 'axios'
import { ElMessage } from 'element-plus'
import { throttle } from 'xe-utils'
import { useUserStoreWithOut } from '~/store/user'

export const axiosInstance: AxiosInstance = Axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
})

axiosInstance.interceptors.request.use((config) => {
  const userStore = useUserStoreWithOut()

  const token = userStore.getToken()
  if (token)
    config.headers.token = token

  return config
})

interface AxiosConfig {
  /**
   * 隐藏错误消息
   */
  hideErrorMessage?: boolean
}

const errorCodeMap: Recordable = {

}

axiosInstance.interceptors.response.use(
  (response) => {
    const { data, status, config }: AxiosResponse & { config: InternalAxiosRequestConfig & AxiosConfig } = response

    const userStore = useUserStoreWithOut()

    if (status !== 200)
      return Promise.reject(response)

    if (data.code !== 0) {
      if (!config.hideErrorMessage) {
        if (!errorCodeMap[data.code])
          errorCodeMap[data.code] = throttle (text => ElMessage.error(text), 500)

        errorCodeMap[data.code](data.message)
      }

      if ([2000000, 1400104].includes(data.code))
        userStore.logout()

      console.error('Response Error: ', data)
      return Promise.reject(data)
    }

    return data
  },
  (error) => {
    ElMessage.error(error)
  },
)

export const http = function <T = any, R = HttpResponse<T>, D = any>(config: AxiosRequestConfig<D> & AxiosConfig): Promise<R> {
  return axiosInstance(config)
}

http.get = function<T = any, R = HttpResponse<T>, D = any>(url: string, config?: AxiosRequestConfig<D> & AxiosConfig): Promise<R> {
  return axiosInstance.get(url, config)
}

http.post = function<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: AxiosRequestConfig<D> & AxiosConfig): Promise<R> {
  return axiosInstance.post(url, data, config)
}
