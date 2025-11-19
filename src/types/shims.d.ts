declare interface ImportMetaEnv {
  readonly VITE_PUBLIC_PATH: string
  readonly VITE_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare interface Window {
  axios: any
  http: any
  baseService: any
  getToken: any
}

declare type Writable<T> = {
  -readonly [P in keyof T]: T[P];
}
declare type Nullable<T> = T | null
declare type NonNullable<T> = T extends null | undefined ? never : T
declare type Recordable<T = any> = Record<string, T>
declare type Arrayable<T> = T | T[]
declare type Awaitable<T> = Promise<T> | T
declare interface ReadonlyRecordable<T = any> {
  readonly [key: string]: T
}
declare type DeepPartial<T> = {
  [P in keyof T]?: DeepPartial<T[P]>;
}
