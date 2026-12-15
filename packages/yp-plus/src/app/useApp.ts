import { inject, type InjectionKey } from 'vue'
import { Message } from '../message'
import { Notification } from '../notification'
import { modalConfirm, type ModalConfirmOptions } from '../modal/confirm'
import type { MessageConfig, MessageGlobalConfig } from 'yp-shared'
import type { NotificationConfig, NotificationGlobalConfig } from 'yp-shared'

export interface AppModalApi {
  confirm: (options: ModalConfirmOptions) => void
}

export interface AppContextValue {
  message: typeof Message
  notification: typeof Notification
  modal: AppModalApi
}

export const appContextKey: InjectionKey<AppContextValue> =
  Symbol('yp-app-context')

const fallbackModal: AppModalApi = {
  confirm: modalConfirm,
}

const fallback: AppContextValue = {
  message: Message,
  notification: Notification,
  modal: fallbackModal,
}

/**
 * 获取 App 上下文中的 message / notification / modal（对齐 Ant App.useApp）
 * 未包裹 App 时回退到全局静态方法（类似 EP 静态调用）
 */
export function useApp(): AppContextValue {
  return inject(appContextKey, fallback)
}

export type { MessageConfig, MessageGlobalConfig, NotificationConfig, NotificationGlobalConfig }
