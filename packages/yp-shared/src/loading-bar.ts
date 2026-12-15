import { cx } from './common'

/**
 * LoadingBar 配置并集：
 * Naive UI LoadingBar（主参考）
 * + 社区 NProgress（Element Plus / Ant Design / TDesign 项目常用）
 *
 * EP / Ant / TD 无独立顶栏加载条，能力对齐 Naive + NProgress。
 */

export type LoadingBarStatus = 'idle' | 'loading' | 'success' | 'error' | 'finishing'

export type LoadingBarStyleValue = string | Record<string, string | number>

export interface LoadingBarStyleMap {
  loading?: LoadingBarStyleValue
  error?: LoadingBarStyleValue
  success?: LoadingBarStyleValue
}

/** 全局 / Provider 配置 */
export interface LoadingBarConfig {
  /**
   * 起始最小进度：
   * NProgress minimum（0–1）；亦支持 0–100（>1 时按百分比）
   */
  minimum?: number
  /** 最小进度百分比 0–100；优先于 minimum 的百分比语义 */
  minPercent?: number
  /** 动画时长 ms；NProgress speed */
  speed?: number
  /** CSS easing */
  easing?: string
  /** 是否自动缓慢推进；NProgress trickle */
  trickle?: boolean
  /** 自动推进间隔 ms；NProgress trickleSpeed */
  trickleSpeed?: number
  /** 每次推进比例 0–1；NProgress trickleRate */
  trickleRate?: number
  /** 加载中假进度上限（百分），Naive 约 80 */
  maxTricklePercent?: number
  /** 是否显示角落 spinner；NProgress showSpinner */
  showSpinner?: boolean
  /**
   * 挂载容器：
   * NProgress parent；Naive to；false 表示不 Teleport（由组件自行渲染）
   */
  parent?: string | HTMLElement | false
  to?: string | HTMLElement | false
  /** 条高度 */
  height?: number | string
  /** 加载色 / 成功色 / 错误色 */
  color?: string
  successColor?: string
  errorColor?: string
  /** z-index */
  zIndex?: number
  /** Naive container-class / container-style */
  containerClass?: string
  containerStyle?: LoadingBarStyleValue
  /** Naive loading-bar-style */
  loadingBarStyle?: LoadingBarStyleMap
  className?: string
  customClass?: string
}

export interface LoadingBarBaseProps extends LoadingBarConfig {
  /** 声明式状态 */
  status?: LoadingBarStatus | 'loading' | 'success' | 'error'
  /** 进度 0–100 */
  percent?: number
  /** 进度 0–1（NProgress）；与 percent 二选一 */
  progress?: number
}

export interface LoadingBarApi {
  start: (from?: number) => void
  finish: () => void
  /** NProgress done；force=true 时即使未 start 也完成一次 */
  done: (force?: boolean) => void
  error: () => void
  /**
   * 设置进度：
   * 0–1 → 按小数；>1 → 按百分比 0–100
   */
  set: (n: number) => void
  /** 递增；NProgress inc */
  inc: (amount?: number) => void
  configure: (options: Partial<LoadingBarConfig>) => LoadingBarApi
  isStarted: () => boolean
  getStatus: () => LoadingBarStatus
  getPercent: () => number
  remove: () => void
}

export const LOADING_BAR_ID = 'yp-loading-bar-root'
export const LOADING_BAR_DEFAULTS: Required<
  Pick<
    LoadingBarConfig,
    | 'minimum'
    | 'speed'
    | 'easing'
    | 'trickle'
    | 'trickleSpeed'
    | 'trickleRate'
    | 'maxTricklePercent'
    | 'showSpinner'
    | 'zIndex'
  >
> = {
  minimum: 0.08,
  speed: 200,
  easing: 'ease',
  trickle: true,
  trickleSpeed: 800,
  trickleRate: 0.02,
  maxTricklePercent: 80,
  showSpinner: false,
  zIndex: 2000,
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

/** 将 0–1 或 0–100 统一为 0–100 */
export function normalizeLoadingBarPercent(n?: number | null): number {
  if (n == null || Number.isNaN(n)) return 0
  if (n >= 0 && n <= 1) return n * 100
  return clamp(n, 0, 100)
}

export function resolveLoadingBarMinimum(config: Partial<LoadingBarConfig> = {}): number {
  if (config.minPercent != null) return clamp(config.minPercent, 0, 100)
  const m = config.minimum ?? LOADING_BAR_DEFAULTS.minimum
  return normalizeLoadingBarPercent(m)
}

export function resolveLoadingBarHeight(height?: number | string): string {
  if (height == null) return '2px'
  if (typeof height === 'number') return `${height}px`
  return height
}

export function styleValueToObject(style?: LoadingBarStyleValue): Record<string, string> {
  if (!style) return {}
  if (typeof style === 'string') {
    const out: Record<string, string> = {}
    style.split(';').forEach((part) => {
      const [k, ...rest] = part.split(':')
      if (!k || !rest.length) return
      out[k.trim()] = rest.join(':').trim()
    })
    return out
  }
  const out: Record<string, string> = {}
  Object.entries(style).forEach(([k, v]) => {
    if (v == null) return
    out[k] = String(v)
  })
  return out
}

export function resolveLoadingBarMountTarget(
  config: Partial<LoadingBarConfig> = {},
): HTMLElement | null {
  if (typeof document === 'undefined') return null
  const target = config.to !== undefined ? config.to : config.parent
  if (target === false) return null
  if (!target) return document.body
  if (typeof target === 'string') return document.querySelector(target) as HTMLElement | null
  return target
}

export function loadingBarClassName(props?: Partial<LoadingBarBaseProps>, extra?: string): string {
  const status = props?.status && props.status !== 'idle' ? props.status : undefined
  return cx(
    'yp-loading-bar',
    status && `yp-loading-bar--${status}`,
    status === 'loading' && 'yp-loading-bar--loading',
    props?.className,
    props?.customClass,
    props?.containerClass,
    extra,
  )
}

export function resolveLoadingBarPercent(props: Partial<LoadingBarBaseProps>): number {
  if (props.percent != null) return clamp(props.percent, 0, 100)
  if (props.progress != null) return normalizeLoadingBarPercent(props.progress)
  if (props.status === 'loading') return 70
  if (props.status === 'success' || props.status === 'error' || props.status === 'finishing') return 100
  return 0
}

type Listener = (state: { status: LoadingBarStatus; percent: number }) => void

export interface LoadingBarController extends LoadingBarApi {
  subscribe: (listener: Listener) => () => void
  getConfig: () => LoadingBarConfig
}

function applyInlineStyles(el: HTMLElement, styles: Record<string, string>) {
  Object.entries(styles).forEach(([k, v]) => {
    el.style.setProperty(k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`), v)
  })
}

/** 创建命令式 LoadingBar 控制器（DOM） */
export function createLoadingBarController(
  initial: Partial<LoadingBarConfig> = {},
): LoadingBarController {
  let config: LoadingBarConfig = { ...LOADING_BAR_DEFAULTS, ...initial }
  let status: LoadingBarStatus = 'idle'
  let percent = 0
  let barEl: HTMLElement | null = null
  let innerEl: HTMLElement | null = null
  let pegEl: HTMLElement | null = null
  let spinnerEl: HTMLElement | null = null
  let trickleTimer: ReturnType<typeof setInterval> | null = null
  let hideTimer: ReturnType<typeof setTimeout> | null = null
  const listeners = new Set<Listener>()

  function emit() {
    const snapshot = { status, percent }
    listeners.forEach((fn) => fn(snapshot))
  }

  function clearTrickle() {
    if (trickleTimer) {
      clearInterval(trickleTimer)
      trickleTimer = null
    }
  }

  function clearHide() {
    if (hideTimer) {
      clearTimeout(hideTimer)
      hideTimer = null
    }
  }

  function ensureElements() {
    if (typeof document === 'undefined') return false
    const mount = resolveLoadingBarMountTarget(config)
    if (!mount) return false

    if (barEl && barEl.isConnected) {
      innerEl = barEl.querySelector('.yp-loading-bar__inner') as HTMLElement
      pegEl = barEl.querySelector('.yp-loading-bar__peg') as HTMLElement
      spinnerEl = barEl.querySelector('.yp-loading-bar__spinner') as HTMLElement
      return true
    }

    barEl = document.getElementById(LOADING_BAR_ID)
    if (!barEl) {
      barEl = document.createElement('div')
      barEl.id = LOADING_BAR_ID
      innerEl = document.createElement('div')
      innerEl.className = 'yp-loading-bar__inner'
      pegEl = document.createElement('div')
      pegEl.className = 'yp-loading-bar__peg'
      innerEl.appendChild(pegEl)
      barEl.appendChild(innerEl)
      spinnerEl = document.createElement('div')
      spinnerEl.className = 'yp-loading-bar__spinner'
      spinnerEl.innerHTML = '<div class="yp-loading-bar__spinner-icon"></div>'
      barEl.appendChild(spinnerEl)
      mount.appendChild(barEl)
    } else {
      innerEl = barEl.querySelector('.yp-loading-bar__inner') as HTMLElement
      pegEl = barEl.querySelector('.yp-loading-bar__peg') as HTMLElement
      spinnerEl = barEl.querySelector('.yp-loading-bar__spinner') as HTMLElement
      if (!innerEl) {
        innerEl = document.createElement('div')
        innerEl.className = 'yp-loading-bar__inner'
        barEl.appendChild(innerEl)
      }
      if (!pegEl) {
        pegEl = document.createElement('div')
        pegEl.className = 'yp-loading-bar__peg'
        innerEl.appendChild(pegEl)
      }
      if (!spinnerEl) {
        spinnerEl = document.createElement('div')
        spinnerEl.className = 'yp-loading-bar__spinner'
        spinnerEl.innerHTML = '<div class="yp-loading-bar__spinner-icon"></div>'
        barEl.appendChild(spinnerEl)
      }
      if (barEl.parentElement !== mount) mount.appendChild(barEl)
    }
    if (mount !== document.body) {
      mount.classList.add('yp-loading-bar-custom-parent')
    }
    return true
  }

  function paint() {
    if (!ensureElements() || !barEl || !innerEl) return
    const speed = config.speed ?? LOADING_BAR_DEFAULTS.speed
    const easing = config.easing ?? LOADING_BAR_DEFAULTS.easing
    const height = resolveLoadingBarHeight(config.height)
    const z = config.zIndex ?? LOADING_BAR_DEFAULTS.zIndex

    barEl.className = loadingBarClassName({
      status,
      className: config.className,
      customClass: config.customClass,
      containerClass: config.containerClass,
    })
    applyInlineStyles(barEl, styleValueToObject(config.containerStyle))
    barEl.style.zIndex = String(z)
    barEl.style.setProperty('--yp-loading-bar-height', height)
    barEl.style.height = height

    if (config.color) barEl.style.setProperty('--yp-loading-bar-color', config.color)
    if (config.successColor) barEl.style.setProperty('--yp-loading-bar-success', config.successColor)
    if (config.errorColor) barEl.style.setProperty('--yp-loading-bar-error', config.errorColor)

    const statusStyle =
      status === 'error'
        ? config.loadingBarStyle?.error
        : status === 'success' || status === 'finishing'
          ? config.loadingBarStyle?.success
          : config.loadingBarStyle?.loading
    applyInlineStyles(innerEl, styleValueToObject(statusStyle))

    innerEl.style.transition = `width ${speed}ms ${easing}`
    innerEl.style.width = `${percent}%`

    const showSpinner = config.showSpinner ?? LOADING_BAR_DEFAULTS.showSpinner
    if (spinnerEl) {
      spinnerEl.style.display = showSpinner && status === 'loading' ? 'block' : 'none'
    }

    // 可见性：loading / finishing / error / success 短时可见
    const visible = status === 'loading' || status === 'finishing' || status === 'error' || status === 'success'
    barEl.style.opacity = visible ? '1' : '0'
    if (!visible) barEl.style.pointerEvents = 'none'
  }

  function scheduleHide(delay: number) {
    clearHide()
    hideTimer = setTimeout(() => {
      status = 'idle'
      percent = 0
      paint()
      hideTimer = null
      emit()
    }, delay)
  }

  function startTrickle() {
    clearTrickle()
    const enabled = config.trickle ?? LOADING_BAR_DEFAULTS.trickle
    if (!enabled) return
    const speed = config.trickleSpeed ?? LOADING_BAR_DEFAULTS.trickleSpeed
    trickleTimer = setInterval(() => {
      if (status !== 'loading') {
        clearTrickle()
        return
      }
      api.inc()
    }, speed)
  }

  const api: LoadingBarController = {
    configure(options) {
      config = { ...config, ...options }
      paint()
      return api
    },
    getConfig() {
      return { ...config }
    },
    start(from) {
      clearHide()
      clearTrickle()
      const min = resolveLoadingBarMinimum(config)
      const startAt =
        from != null ? normalizeLoadingBarPercent(from) : min
      status = 'loading'
      percent = clamp(startAt, 0, (config.maxTricklePercent ?? LOADING_BAR_DEFAULTS.maxTricklePercent) - 1)
      paint()
      emit()
      startTrickle()
    },
    set(n) {
      clearHide()
      const next = normalizeLoadingBarPercent(n)
      if (next >= 100) {
        api.done(true)
        return
      }
      if (status !== 'loading') status = 'loading'
      percent = clamp(next, resolveLoadingBarMinimum(config), 99.4)
      paint()
      emit()
    },
    inc(amount) {
      if (status !== 'loading') {
        api.start()
        return
      }
      const max = config.maxTricklePercent ?? LOADING_BAR_DEFAULTS.maxTricklePercent
      let delta = amount
      if (delta == null) {
        const rate = config.trickleRate ?? LOADING_BAR_DEFAULTS.trickleRate
        // NProgress 风格：越接近上限增量越小
        const rest = Math.max(0, max - percent)
        delta = normalizeLoadingBarPercent(rate) * (rest / 100) * (0.5 + Math.random())
        if (delta < 0.5) delta = 0.5 + Math.random()
      } else {
        delta = normalizeLoadingBarPercent(delta)
      }
      percent = clamp(percent + delta, 0, Math.min(max, 99.4))
      paint()
      emit()
    },
    finish() {
      api.done(false)
    },
    done(force) {
      if (status !== 'loading' && status !== 'finishing' && !force) return
      clearTrickle()
      clearHide()
      status = 'finishing'
      // 先标 success 语义色；完成态用 success
      status = 'success'
      percent = 100
      paint()
      emit()
      const speed = config.speed ?? LOADING_BAR_DEFAULTS.speed
      scheduleHide(speed + 200)
    },
    error() {
      clearTrickle()
      clearHide()
      // 未 start 也可直接 error（Naive）
      status = 'error'
      percent = 100
      paint()
      emit()
      const speed = config.speed ?? LOADING_BAR_DEFAULTS.speed
      scheduleHide(speed + 400)
    },
    isStarted() {
      return status === 'loading' || status === 'finishing'
    },
    getStatus() {
      return status
    },
    getPercent() {
      return percent
    },
    remove() {
      clearTrickle()
      clearHide()
      status = 'idle'
      percent = 0
      if (barEl?.parentElement) barEl.parentElement.removeChild(barEl)
      barEl = null
      innerEl = null
      pegEl = null
      spinnerEl = null
      emit()
    },
    subscribe(listener) {
      listeners.add(listener)
      listener({ status, percent })
      return () => listeners.delete(listener)
    },
  }

  return api
}

/** 全局单例（命令式 API） */
let singleton: LoadingBarController | null = null

export function getLoadingBarSingleton(): LoadingBarController {
  if (!singleton) singleton = createLoadingBarController()
  return singleton
}

/** 返回稳定的 API 对象（方法绑定到单例） */
export function getLoadingBarApi(): LoadingBarApi {
  const s = getLoadingBarSingleton()
  return {
    start: (from) => s.start(from),
    finish: () => s.finish(),
    done: (force) => s.done(force),
    error: () => s.error(),
    set: (n) => s.set(n),
    inc: (amount) => s.inc(amount),
    configure: (options) => {
      s.configure(options)
      return getLoadingBarApi()
    },
    isStarted: () => s.isStarted(),
    getStatus: () => s.getStatus(),
    getPercent: () => s.getPercent(),
    remove: () => s.remove(),
  }
}

/** 兼容旧导出名 */
export const loadingBarApi = getLoadingBarApi()
