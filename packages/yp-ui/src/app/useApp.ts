import { getCurrentInstance, inject } from 'vue'
import { Message } from '../message'
import { Notification } from '../notification'
import { modalConfirm, type ModalConfirmOptions } from '../modal'

export interface AppModalApi {
  confirm: (options: ModalConfirmOptions) => void
}

export interface AppContextValue {
  message: typeof Message
  notification: typeof Notification
  modal: AppModalApi
}

const fallback: AppContextValue = {
  message: Message,
  notification: Notification,
  modal: { confirm: modalConfirm },
}

/**
 * 获取 App 上下文（对齐 Ant useApp）；未包裹时回退静态 API
 */
export function useApp(): AppContextValue {
  try {
    const injected = inject<AppContextValue | null>('ypApp', null)
    if (injected) return injected
  } catch {
    /* not in setup */
  }
  const inst = getCurrentInstance()
  const fromProxy = (inst?.proxy as { ypApp?: AppContextValue } | null)?.ypApp
  if (fromProxy) return fromProxy
  return fallback
}
