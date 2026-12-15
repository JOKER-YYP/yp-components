import type { ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import {
  NOTIFICATION_ICON_PATHS,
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
  type ResolvedNotificationIcon,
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

function DefaultIcon({ type }: { type?: NotificationType }) {
  if (!type) return null
  const d = NOTIFICATION_ICON_PATHS[type] ?? NOTIFICATION_ICON_PATHS.info
  return (
    <svg
      className="yp-notification__svg"
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      focusable="false"
      aria-hidden="true"
    >
      <path fill="currentColor" d={d} />
    </svg>
  )
}

function NotificationView(props: {
  title?: string
  description?: string
  type?: NotificationType
  closable?: boolean
  iconState: ResolvedNotificationIcon
  className?: string
  onClose: () => void
  onClick?: () => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}) {
  const {
    title,
    description,
    type,
    closable = true,
    iconState,
    className,
    onClose,
    onClick,
    onMouseEnter,
    onMouseLeave,
  } = props

  let iconNode: ReactNode = null
  if (iconState.mode === 'default') iconNode = <DefaultIcon type={type} />
  else if (iconState.mode === 'custom') iconNode = iconState.value as ReactNode

  return (
    <div
      className={className || notificationClassName(type)}
      role="alert"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {iconState.mode !== 'none' ? (
        <span className="yp-notification__icon" aria-hidden="true">
          {iconNode}
        </span>
      ) : null}
      <div className="yp-notification__body">
        {title ? <div className="yp-notification__title">{title}</div> : null}
        {description ? <div className="yp-notification__description">{description}</div> : null}
      </div>
      {closable ? (
        <button
          type="button"
          className="yp-notification__close"
          aria-label="Close"
          onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}
        >
          ×
        </button>
      ) : null}
    </div>
  )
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
  const root: Root = createRoot(holder)

  let closed = false
  let timer: ReturnType<typeof setTimeout> | undefined
  let currentDuration = duration
  let currentOnClose = raw.onClose
  let currentOnClick = raw.onClick
  let view = {
    title,
    description,
    type,
    closable,
    iconState,
    className: extraClass,
    variant,
  }

  const clearTimer = () => {
    if (timer != null) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  const startTimer = () => {
    clearTimer()
    if (currentDuration > 0) timer = setTimeout(() => remove(), currentDuration)
  }

  const remove = () => {
    if (closed) return
    closed = true
    clearTimer()
    removeInstance(key)
    root.unmount()
    holder.remove()
    currentOnClose?.()
  }

  const paint = () => {
    root.render(
      <NotificationView
        key={String(key)}
        title={view.title}
        description={view.description}
        type={view.type}
        closable={view.closable}
        iconState={view.iconState}
        className={notificationClassName(view.type, view.className, view.variant)}
        onClose={remove}
        onClick={() => currentOnClick?.()}
        onMouseEnter={() => {
          if (pauseOnHover) clearTimer()
        }}
        onMouseLeave={() => {
          if (pauseOnHover) startTimer()
        }}
      />,
    )
  }

  paint()
  startTimer()

  const update = (next: NotificationConfig) => {
    if (closed) return
    variant = resolveNotificationVariant(next)
    iconState = resolveNotificationIcon(next)
    view = {
      title: resolveNotificationTitle(next) || view.title,
      description: resolveNotificationDescription(next) || view.description,
      type: resolveNotificationType(next),
      closable: resolveNotificationClosable(next),
      iconState,
      className: resolveNotificationClassName(next) ?? view.className,
      variant,
    }
    currentDuration = resolveNotificationDuration(next.duration)
    if (next.onClose) currentOnClose = next.onClose
    if (next.onClick) currentOnClick = next.onClick
    paint()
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
