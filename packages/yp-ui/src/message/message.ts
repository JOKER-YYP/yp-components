import Vue from 'vue'
import MessageItem from './MessageItem.vue'
import {
  getMessageGlobalConfig,
  messageClassName,
  messageContainerClassName,
  normalizeMessageArgs,
  resolveMessageClassName,
  resolveMessageClosable,
  resolveMessageContent,
  resolveMessageDuration,
  resolveMessageOffset,
  resolveMessagePauseOnHover,
  resolveMessagePlacement,
  resolveMessageIcon,
  resolveMessageType,
  resolveMessageVariant,
  setMessageGlobalConfig,
  type MessageConfig,
  type MessageGlobalConfig,
  type MessagePlacement,
  type MessageType,
} from 'yp-shared'

const MessageCtor = Vue.extend(MessageItem)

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

  let closed = false
  let timer: ReturnType<typeof setTimeout> | undefined
  let currentDuration = duration
  let currentOnClose = raw.onClose

  const vm = new MessageCtor({
    propsData: {
      content,
      type,
      closable,
      iconMode: iconState.mode,
      customIcon: iconState.mode === 'custom' ? iconState.value : undefined,
      variant,
      class: messageClassName(type, extraClass, variant),
    },
  })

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
    vm.$destroy()
    holder.remove()
    currentOnClose?.()
  }

  vm.$on('close', remove)
  vm.$on('mouseenter', () => {
    if (pauseOnHover) clearTimer()
  })
  vm.$on('mouseleave', () => {
    if (pauseOnHover) startTimer()
  })
  vm.$mount()
  holder.appendChild(vm.$el)
  startTimer()

  const update = (next: MessageConfig) => {
    if (closed) return
    const nextType = resolveMessageType(next)
    const nextContent = resolveMessageContent(next) || content
    variant = resolveMessageVariant(next)
    iconState = resolveMessageIcon(next)
    vm.$props.content = nextContent
    ;(vm as any).content = nextContent
    ;(vm as any).type = nextType
    ;(vm as any).closable = resolveMessageClosable(next)
    ;(vm as any).iconMode = iconState.mode
    ;(vm as any).customIcon = iconState.mode === 'custom' ? iconState.value : undefined
    ;(vm as any).variant = variant
    ;(vm as any).class = messageClassName(
      nextType,
      resolveMessageClassName(next) ?? extraClass,
      variant,
    )
    currentDuration = resolveMessageDuration(next.duration)
    if (next.onClose) currentOnClose = next.onClose
    vm.$forceUpdate()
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
