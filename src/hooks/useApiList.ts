interface Config {
  immediate?: boolean
}

export function useApiList<T = any>(api: HttpHandler, body?: any, config?: Config) {
  config = {
    immediate: true,
    ...config,
  }

  const httpHandler = ref<HttpHandler>(api)

  const list = ref<T[]>([])

  async function getList(data?: any) {
    const res = await httpHandler.value?.(data)

    list.value = data?.limit ? res.data.list : res.data

    return res
  }

  if (config.immediate && !!api)
    getList(body)

  return {
    list,
    getList,
  }
}
