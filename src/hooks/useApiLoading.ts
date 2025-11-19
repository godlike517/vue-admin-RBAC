export function useApiLoading<T extends Recordable>(api: T) {
  const apis = reactive({})

  const loading = ref(false)
  const loadingCount = ref(0)

  function startLoading() {
    loading.value = true

    loadingCount.value++
  }

  function stopLoading() {
    loadingCount.value--

    setTimeout(() => {
      if (loadingCount.value === 0)
        loading.value = false
    }, 0)
  }

  function requestHandler(fn, ...args) {
    startLoading()

    return fn(...args)
      .then((res) => {
        stopLoading()

        return Promise.resolve(res)
      })
      .catch((err) => {
        stopLoading()

        return Promise.reject(err)
      })
  }

  Object.keys(api ?? {}).forEach((k) => {
    apis[k] = (...args) => requestHandler(api[k], ...args)
  })

  return reactive({
    loading,
    ...apis as T,
  })
}
