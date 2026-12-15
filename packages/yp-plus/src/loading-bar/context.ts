import { inject, type InjectionKey } from 'vue'
import { getLoadingBarApi, type LoadingBarApi } from 'yp-shared'

export const loadingBarApiKey: InjectionKey<LoadingBarApi> = Symbol('yp-loading-bar-api')

/**
 * Naive 风格 useLoadingBar：
 * 优先取 LoadingBarProvider 注入；否则回退全局单例（便于路由守卫等非 Provider 场景）
 */
export function useLoadingBar(): LoadingBarApi {
  return inject(loadingBarApiKey, null) ?? getLoadingBarApi()
}
