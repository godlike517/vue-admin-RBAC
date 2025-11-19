import type { MaybeRef } from 'vue'

/**
 * 确认密码
 */
export function useConfirmPassword(data: MaybeRef<Recordable>, key: string) {
  return {
    validator: (rule, value, callback) => {
      if (value !== unref(data)[key])
        callback(new Error('两次密码不一致'))
      else
        callback()
    },
    trigger: 'blur',
  }
}
