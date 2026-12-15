import { createVNode, render } from 'vue'
import {
  getSpinGlobalConfig,
  resolveSpinBackground,
  resolveSpinLock,
  resolveSpinServiceTarget,
  resolveSpinShowIndicator,
  resolveSpinSize,
  resolveSpinTip,
  resolveSpinZIndex,
  setSpinGlobalConfig,
  spinClassName,
  type SpinGlobalConfig,
  type SpinServiceOptions,
} from 'yp-shared'
import SpinIndicator from './SpinIndicator.vue'

export interface SpinServiceInstance {
  close: () => void
  update: (options: SpinServiceOptions) => void
}

interface LiveService {
  close: () => void
  update: (options: SpinServiceOptions) => void
  holder: HTMLElement
  fullscreen: boolean
}

let fullscreenLive: LiveService | null = null
const bodyLockCount = { value: 0 }

function lockBody(on: boolean) {
  if (typeof document === 'undefined') return
  if (on) {
    bodyLockCount.value += 1
    if (bodyLockCount.value === 1) document.body.style.overflow = 'hidden'
  } else if (bodyLockCount.value > 0) {
    bodyLockCount.value -= 1
    if (bodyLockCount.value === 0) document.body.style.overflow = ''
  }
}

function renderService(holder: HTMLElement, options: SpinServiceOptions, fullscreen: boolean) {
  const size = resolveSpinSize(options.size)
  const tip = resolveSpinTip(options)
  const showIndicator = resolveSpinShowIndicator(options.indicator)
  const bg = resolveSpinBackground(options.background) ?? (fullscreen ? 'rgba(255, 255, 255, 0.72)' : undefined)
  const z = resolveSpinZIndex(options.zIndex) ?? 2000
  const style: Record<string, string | number> = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
  if (size.px != null) {
    style['--yp-spin-size'] = `${size.px}px`
  }
  style.zIndex = z
  style['--yp-spin-z-index'] = z
  if (bg) {
    style.background = bg
    style['--yp-spin-mask-bg'] = bg
  }

  holder.style.zIndex = String(z)

  const children = []
  if (showIndicator) {
    children.push(createVNode(SpinIndicator, { percent: options.percent }))
  }
  if (tip) {
    children.push(createVNode('div', { class: 'yp-spin__tip' }, tip))
  }

  const vnode = createVNode(
    'div',
    {
      class: spinClassName(
        {
          spinning: true,
          fullscreen: true,
          size: size.token,
          inheritColor: options.inheritColor,
        },
        `yp-spin--service ${options.className ?? options.customClass ?? ''}`.trim(),
      ),
      style,
      role: 'status',
      'aria-live': 'polite',
      'aria-busy': 'true',
    },
    [createVNode('div', { class: 'yp-spin__container' }, children)],
  )
  render(vnode, holder)
}

export function createSpinService(options: SpinServiceOptions = {}): SpinServiceInstance {
  if (typeof document === 'undefined') {
    return { close: () => undefined, update: () => undefined }
  }

  const isFullscreen = options.fullscreen !== false && (options.target == null || options.body === true)
  if (isFullscreen && fullscreenLive) {
    fullscreenLive.update(options)
    return fullscreenLive
  }

  const target = resolveSpinServiceTarget({
    target: options.target,
    body: options.body,
    fullscreen: options.fullscreen,
  })
  const fullscreen = isFullscreen || target === document.body

  if (target !== document.body) {
    const prev = getComputedStyle(target).position
    if (prev === 'static') target.style.position = 'relative'
  }

  const holder = document.createElement('div')
  holder.className = fullscreen
    ? 'yp-spin-service-host yp-spin-service-host--fullscreen'
    : 'yp-spin-service-host yp-spin-service-host--local'
  target.appendChild(holder)

  let current = { ...options }
  let closed = false
  const shouldLock = () =>
    resolveSpinLock({
      lock: current.lock,
      preventScrollThrough: current.preventScrollThrough,
    }) && fullscreen

  if (shouldLock()) lockBody(true)

  const update = (next: SpinServiceOptions) => {
    if (closed) return
    current = { ...current, ...next }
    renderService(holder, current, fullscreen)
  }

  const close = () => {
    if (closed) return
    if (current.beforeClose?.() === false) return
    closed = true
    if (shouldLock()) lockBody(false)
    render(null, holder)
    holder.remove()
    if (fullscreenLive === live) fullscreenLive = null
    current.closed?.()
    current.onClose?.()
  }

  const live: LiveService = { close, update, holder, fullscreen }
  if (fullscreen) fullscreenLive = live
  renderService(holder, current, fullscreen)
  return live
}

export const spinServiceApi = {
  service: createSpinService,
  config: (config: SpinGlobalConfig) => setSpinGlobalConfig(config),
  getConfig: getSpinGlobalConfig,
  destroy: () => {
    fullscreenLive?.close()
  },
}
