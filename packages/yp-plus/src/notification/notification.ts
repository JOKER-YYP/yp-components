import { createVNode, render } from 'vue'
import NotificationItem from './NotificationItem.vue'
import {
  getNotificationGlobalConfig,
  notificationClassName,
  notificationContainerClassName,
  resolveNotificationClassName,
  resolveNotificationClosable,
  resolveNotificationDescription,
  resolveNotificationDuration,
  resolveNotificationIcon,
  resolveNotificationOffset,
  resolveNotificationPauseOnHover,
  resolveNotificationPlacement,
  resolveNotificationTitle,
  resolveNotificationType,
  resolveNotificationVariant,
  setNotificationGlobalConfig,
  type NotificationConfig,
  type NotificationGlobalConfig,
  type NotificationPlacement,
  type NotificationType,
  type NotificationVariant,
} from 'yp-shared'

interface LiveInstance {
  key: string | number
  close: () => void
  update: (config: NotificationConfig) => void
  holder: HTMLElement
  placement: NotificationPlacement
}

const containers = new Map<string, HTMLElement>()
const instances: LiveInstance[] = []
let seed = 0

function getContainer(placement: NotificationPlacement, offset: number) {
  const cacheKey = `${placement}:${offset}`
  if (containers.has(cacheKey)) return containers.get(cacheKey)!
  const el = document.createElement('div')
  el.className = notificationContainerClassName(placement)
  el.style.setProperty('--yp-notification-offset', `${offset}px`)
  document.body.appendChild(el)
  containers.set(cacheKey, el)
  return el
}

function removeInstance(key: string | number) {
  const idx = instances.findIndex((i) => i.key === key)
  if (idx >= 0) instances.splice(idx, 1)
}

function enforceMaxCount() {
  const max = getNotificationGlobalConfig().maxCount
  if (max == null || max <= 0) return
  while (instances.length >= max) {
    instances[0]?.close()
  }
}

function openNotification(raw: NotificationConfig) {
  const type = resolveNotificationType(raw)
  const title = resolveNotificationTitle(raw)
  const description = resolveNotificationDescription(raw)
  const placement = resolveNotificationPlacement(raw)
  const duration = resolveNotificationDuration(raw.duration)
  const closable = resolveNotificationClosable(raw)
  let iconState = resolveNotificationIcon(raw)
  const pauseOnHover = resolveNotificationPauseOnHover(raw)
  const offset = resolveNotificationOffset(raw.offset)
  const extraClass = resolveNotificationClassName(raw)
  let variant = resolveNotificationVariant(raw)
  const key = raw.key ?? `yp-ntf-${++seed}`

  const existing = instances.find((i) => i.key === key)
  if (existing) {
    existing.update(raw)
    return existing.close
  }

  enforceMaxCount()

  const container = getContainer(placement, offset)
  const holder = document.createElement('div')
  container.appendChild(holder)

  let closed = false
  let timer: ReturnType<typeof setTimeout> | undefined
  let currentDuration = duration
  let currentOnClose = raw.onClose
  let currentOnClick = raw.onClick

  const clearTimer = () => {
    if (timer != null) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  const startTimer = () => {
    clearTimer()
    if (currentDuration > 0) {
      timer = setTimeout(() => remove(), currentDuration)
    }
  }

  const remove = () => {
    if (closed) return
    closed = true
    clearTimer()
    removeInstance(key)
    render(null, holder)
    holder.remove()
    currentOnClose?.()
  }

  const renderItem = (cfg: {
    title: string
    description: string
    type?: NotificationType
    closable: boolean
    iconMode: 'none' | 'default' | 'custom'
    customIcon?: unknown
    className?: string
    variant: NotificationVariant
  }) => {
    const vnode = createVNode(NotificationItem, {
      key,
      title: cfg.title,
      description: cfg.description,
      type: cfg.type,
      closable: cfg.closable,
      iconMode: cfg.iconMode,
      customIcon: cfg.customIcon,
      variant: cfg.variant,
      class: notificationClassName(cfg.type, cfg.className, cfg.variant),
      onClose: remove,
      onClick: () => currentOnClick?.(),
      onMouseenter: () => {
        if (pauseOnHover) clearTimer()
      },
      onMouseleave: () => {
        if (pauseOnHover) startTimer()
      },
    })
    render(vnode, holder)
  }

  renderItem({
    title,
    description,
    type,
    closable,
    iconMode: iconState.mode,
    customIcon: iconState.mode === 'custom' ? iconState.value : undefined,
    className: extraClass,
    variant,
  })
  startTimer()

  const update = (next: NotificationConfig) => {
    if (closed) return
    const nextType = resolveNotificationType(next)
    const nextTitle = resolveNotificationTitle(next) || title
    const nextDesc = resolveNotificationDescription(next) || description
    iconState = resolveNotificationIcon(next)
    variant = resolveNotificationVariant(next)
    currentDuration = resolveNotificationDuration(next.duration)
    if (next.onClose) currentOnClose = next.onClose
    if (next.onClick) currentOnClick = next.onClick
    renderItem({
      title: nextTitle,
      description: nextDesc,
      type: nextType,
      closable: resolveNotificationClosable(next),
      iconMode: iconState.mode,
      customIcon: iconState.mode === 'custom' ? iconState.value : undefined,
      className: resolveNotificationClassName(next) ?? extraClass,
      variant,
    })
    startTimer()
  }

  instances.push({ key, close: remove, update, holder, placement })
  return remove
}

function createShortcut(type: NotificationType) {
  return (config: Omit<NotificationConfig, 'type'>) => openNotification({ ...config, type })
}

export const Notification = Object.assign(
  (config: NotificationConfig) => openNotification(config),
  {
    success: createShortcut('success'),
    error: createShortcut('danger'),
    info: createShortcut('info'),
    warning: createShortcut('warning'),
    primary: createShortcut('primary'),
    open: openNotification,
    closeAll: () => {
      ;[...instances].forEach((i) => i.close())
    },
    destroy: () => {
      ;[...instances].forEach((i) => i.close())
    },
    config: (cfg: NotificationGlobalConfig) => setNotificationGlobalConfig(cfg),
  },
)

export type {
  NotificationConfig,
  NotificationType,
  NotificationPlacement,
  NotificationGlobalConfig,
}
