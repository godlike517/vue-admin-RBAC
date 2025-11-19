declare interface HttpResponse<T = any> {
  code: number
  data: T
  msg: string | null
  requestId: string
}

declare interface DataList<T = any[]> {
  list: T[]
  total: number
}

declare type HttpHandler<T = any> = (body?: any) => Promise<HttpResponse<T>>
