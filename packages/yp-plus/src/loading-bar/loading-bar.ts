import { getLoadingBarApi, type LoadingBarApi, type LoadingBarConfig } from 'yp-shared'

/** 命令式顶栏加载条（Naive start/finish/error + NProgress set/inc/done/configure） */
export const loadingBar: LoadingBarApi = getLoadingBarApi()

export type { LoadingBarApi, LoadingBarConfig }
