import type { ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import {
  MESSAGE_ICON_PATHS,
  getMessageGlobalConfig,
  messageClassName,
  messageContainerClassName,
  normalizeMessageArgs,
  resolveMessageClassName,
  resolveMessageClosable,
  resolveMessageContent,
  resolveMessageDuration,
  resolveMessageIcon,
  resolveMessageOffset,
  resolveMessagePauseOnHover,
  resolveMessagePlacement,
  resolveMessageType,
  resolveMessageVariant,
  setMessageGlobalConfig,
  type MessageConfig,
  type MessageGlobalConfig,
  type MessagePlacement,
  type MessageType,
  type MessageVariant,
  type ResolvedMessageIcon,
} from 'yp-shared'

interface LiveInstance {
  key: string | number
  close: () => void
  update: (config: MessageConfig) => void
  holder: HTMLElement
  placement: MessagePlacement
}

const containers = new Map<string, HTMLElement>()
const instances: LiveInstance[] = []
let seed = 0

function getContainer(placement: MessagePlacement, offset: number) {
  const cacheKey = `${placement}:${offset}`
  if (containers.has(cacheKey)) return containers.get(cacheKey)!
  const el = document.createElement('div')
  el.className = messageContainerClassName(placement)
  el.style.setProperty('--yp-message-offset', `${offset}px`)
  document.body.appendChild(el)
  containers.set(cacheKey, el)
  return el
}

function removeInstance(key: string | number) {
  const idx = instances.findIndex((i) => i.key === key)
  if (idx >= 0) instances.splice(idx, 1)
}

function enforceMaxCount() {
  const max = getMessageGlobalConfig().maxCount
  if (max == null || max <= 0) return
  while (instances.length >= max) {
    instances[0]?.close()
  }
}

function DefaultIcon({ type }: { type?: MessageType }) {
  if (!type || type === 'loading') {
    return <span className="yp-message__spinner" />
  }
  const d = MESSAGE_ICON_PATHS[type] ?? MESSAGE_ICON_PATHS.info
  return (
    <svg
      className="yp-message__svg"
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

function MessageView(props: {
  content?: string
  type?: MessageType
  closable?: boolean
  iconState: ResolvedMessageIcon
  className?: string
  onClose: () => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}) {
  const { content, type, closable, iconState, className, onClose, onMouseEnter, onMouseLeave } =
    props

  let iconNode: ReactNode = null
  if (iconState.mode === 'default') {
    iconNode = <DefaultIcon type={type} />
  } else if (iconState.mode === 'custom') {
    iconNode = iconState.value as ReactNode
  }

  return (
    <div
      className={className || messageClassName(type)}
      role="status"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {iconState.mode !== 'none' ? (
        <span className="yp-message__icon" aria-hidden="true">
          {iconNode}
        </span>
      ) : null}
      <span className="yp-message__content">{content}</span>
      {closable ? (
        <button type="button" className="yp-message__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      ) : null}
    </div>
  )
}

function openMessage(raw: MessageConfig) {
  const type = resolveMessageType(raw)
  const content = resolveMessageContent(raw)
  const placement = resolveMessagePlacement(raw.placement)
  const duration = resolveMessageDuration(raw.duration)
  const closable = resolveMessageClosable(raw)
  let iconState = resolveMessageIcon(raw)
  const pauseOnHover = resolveMessagePauseOnHover(raw)
  const offset = resolveMessageOffset(raw)
  const extraClass = resolveMessageClassName(raw)
  let variant = resolveMessageVariant(raw)
  const key = raw.key ?? `yp-msg-${++seed}`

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
  let view: {
    content: string
    type: MessageType
    closable: boolean
    iconState: ResolvedMessageIcon
    className?: string
    variant: MessageVariant
  } = {
    content,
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
    if (currentDuration > 0) {
      timer = setTimeout(() => remove(), currentDuration)
    }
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
      <MessageView
        key={String(key)}
        content={view.content}
        type={view.type}
        closable={view.closable}
        iconState={view.iconState}
        className={messageClassName(view.type, view.className, view.variant)}
        onClose={remove}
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

  const update = (next: MessageConfig) => {
    if (closed) return
    variant = resolveMessageVariant(next)
    iconState = resolveMessageIcon(next)
    view = {
      content: resolveMessageContent(next) || view.content,
      type: resolveMessageType(next),
      closable: resolveMessageClosable(next),
      iconState,
      className: resolveMessageClassName(next) ?? view.className,
      variant,
    }
    currentDuration = resolveMessageDuration(next.duration)
    if (next.onClose) currentOnClose = next.onClose
    paint()
    startTimer()
  }

  instances.push({ key, close: remove, update, holder, placement })
  return remove
}

type ContentOrConfig = string | MessageConfig

function createShortcut(type: MessageType) {
  return (contentOrConfig: ContentOrConfig, config?: Omit<MessageConfig, 'content' | 'message' | 'type'>) => {
    const normalized = normalizeMessageArgs(contentOrConfig, config)
    return openMessage({ ...normalized, type })
  }
}

export const Message = Object.assign(
  (contentOrConfig: ContentOrConfig, config?: Omit<MessageConfig, 'content' | 'message'>) => {
    const normalized = normalizeMessageArgs(contentOrConfig, config)
    return openMessage({
      ...normalized,
      type: normalized.type ?? normalized.theme ?? normalized.status ?? 'info',
    })
  },
  {
    success: createShortcut('success'),
    error: createShortcut('danger'),
    info: createShortcut('info'),
    warning: createShortcut('warning'),
    loading: createShortcut('loading'),
    primary: createShortcut('primary'),
    open: (config: MessageConfig) => openMessage(config),
    closeAll: () => {
      ;[...instances].forEach((i) => i.close())
    },
    destroy: () => {
      ;[...instances].forEach((i) => i.close())
    },
    config: (cfg: MessageGlobalConfig) => setMessageGlobalConfig(cfg),
  },
)

export type { MessageConfig, MessageType, MessagePlacement, MessageGlobalConfig }
