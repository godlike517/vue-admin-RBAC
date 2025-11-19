
import type { AxiosRequestConfig } from 'axios'
import { Upload, SmsCheck } from './types'
    export * from './types'
import { http } from '~/utils/http'

export enum API {
  UPLOAD = '/admin/upload',
  SMS_SEND = '/admin/sms/send',
  SMS_CHECK = '/admin/sms/check',
  CAPTCHA_GET = '/admin/captcha/get'
}

/**
 * 上传文件
 */
export function uploadApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<Upload>(API.UPLOAD, data, config)
}
      

/**
 * 发送短信验证码接口
 */
export function smsSendApi(data?: any, config?: AxiosRequestConfig) {
  return http.post(API.SMS_SEND, data, config)
}
      

/**
 * 校验短信验证码接口
 */
export function smsCheckApi(data?: any, config?: AxiosRequestConfig) {
  return http.post<SmsCheck>(API.SMS_CHECK, data, config)
}
      

/**
 * 获取图形验证码
 */
export function captchaGetApi(data?: any, config?: AxiosRequestConfig) {
  return http.get(API.CAPTCHA_GET, data, config)
}
      