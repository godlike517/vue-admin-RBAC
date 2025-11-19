
export interface Upload {
  /**
 * 文件地址
 */
url: string

}

export interface SmsCheck {
  /**
 * 验证码是否正确 0=不正确 1=正确
 */
isCheckRight: number
checkRightBool: boolean

}