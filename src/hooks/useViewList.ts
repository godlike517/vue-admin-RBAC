import { merge } from 'xe-utils'
import { ref } from 'vue'

export interface ViewList<T = Recordable> {
  loading: boolean
  dataList: any[]
  page: number
  limit: number
  total: number
  dataForm: T
  dataListIsPage: boolean
  autoQuery: boolean
  dataListApi: (data: Recordable) => Promise<HttpResponse<any>>
  query: <T>() => Promise<T>
  getDataList: () => Promise<unknown>
  dataListSortChangeHandler: (data: { prop: string, order: string }) => Promise<unknown>
  pageCurrentChangeHandler: (value: number) => Promise<unknown>
  pageSizeChangeHandler: (value: number) => Promise<unknown>
}

export function useViewList(config?: Partial<ViewList>): ViewList {
  const dataList = ref([])
  const dataListApi = ref()
  const dataListIsPage = ref(true)
  const loading = ref(false)
  const page = ref(1)
  const limit = ref(10)
  const dataForm = ref({
    sortInfo: {},
  })
  const total = ref(0)
  const autoQuery = ref(true)

  async function query() {
    loading.value = true

    const data = {
      ...unref(dataForm),
    }

    if (dataListIsPage.value) {
      Object.assign(data, {
        page: page.value,
        limit: limit.value,
      })
    }

    const res = await unref(dataListApi)?.(data)

    if (dataListIsPage.value) {
      dataList.value = res.data.list
      total.value = res.data.total
    }
    else {
      dataList.value = res.data
    }

    loading.value = false

    return res
  }

  function getDataList(): Promise<unknown> {
    page.value = 1

    return query()
  }

  function dataListSortChangeHandler({ prop, order }): Promise<unknown> {
    dataForm.value.sortInfo = {
      sort: order,
      field: prop,
    }

    return getDataList()
  }

  function pageSizeChangeHandler(value: number): Promise<unknown> {
    page.value = 1
    limit.value = value

    return query()
  }

  function pageCurrentChangeHandler(value: number): Promise<unknown> {
    page.value = value

    return query()
  }

  const returnData = reactive({
    dataListApi,
    dataList,
    dataListIsPage,
    dataForm,
    loading,
    page,
    limit,
    total,
    autoQuery,

    query,
    getDataList,
    dataListSortChangeHandler,
    pageCurrentChangeHandler,
    pageSizeChangeHandler,
  },

  ) as unknown as ViewList<typeof dataForm>

  if (config)
    merge(returnData, config)

  watch(
    page,
    () => {
      if (autoQuery.value)
        pageCurrentChangeHandler(page.value)
    },
  )

  watch(
    limit,
    () => {
      if (autoQuery.value)
        pageSizeChangeHandler(limit.value)
    },
  )

  return returnData
}
