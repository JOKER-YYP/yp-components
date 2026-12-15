import { getLoadingBarApi, type LoadingBarApi, type LoadingBarConfig } from 'yp-shared'

export const loadingBar: LoadingBarApi = getLoadingBarApi()

export type { LoadingBarApi, LoadingBarConfig }
