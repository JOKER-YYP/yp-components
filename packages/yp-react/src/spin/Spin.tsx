import {
  createElement,
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { createRoot, type Root } from 'react-dom/client'
import {
  getSpinGlobalConfig,
  resolveSpinBackground,
  resolveSpinClassName,
  resolveSpinContentClass,
  resolveSpinDelay,
  resolveSpinLock,
  resolveSpinPercent,
  resolveSpinServiceTarget,
  resolveSpinShowIndicator,
  resolveSpinShowOverlay,
  resolveSpinSize,
  resolveSpinSpinning,
  resolveSpinTip,
  resolveSpinZIndex,
  setSpinGlobalConfig,
  spinClassName,
  SPIN_PROGRESS_CIRCUMFERENCE,
  spinProgressDashoffset,
  type SpinBaseProps,
  type SpinGlobalConfig,
  type SpinServiceOptions,
  type SpinSizeInput,
} from 'yp-shared'

export interface SpinProps
  extends Omit<SpinBaseProps, 'indicator' | 'tip' | 'description'>,
    HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  indicator?: boolean | ReactNode
  tip?: ReactNode
  text?: string
  description?: ReactNode
}

function SpinIndicator({ percent }: { percent?: number | 'auto' }) {
  if (percent != null) {
    const isAuto = percent === 'auto'
    const offset = typeof percent === 'number' ? spinProgressDashoffset(percent) : 0
    return (
      <svg
        className={`yp-spin__indicator yp-spin__indicator--progress yp-spin__progress${isAuto ? ' yp-spin__progress--auto' : ''}`}
        viewBox="0 0 24 24"
        aria-hidden
      >
        <circle className="yp-spin__progress-track" cx="12" cy="12" r="10" />
        <circle
          className="yp-spin__progress-bar"
          cx="12"
          cy="12"
          r="10"
          style={
            isAuto
              ? undefined
              : {
                  strokeDasharray: `${SPIN_PROGRESS_CIRCUMFERENCE}`,
                  strokeDashoffset: `${offset}`,
                }
          }
          strokeDasharray={isAuto ? undefined : SPIN_PROGRESS_CIRCUMFERENCE}
          strokeDashoffset={isAuto ? undefined : offset}
        />
      </svg>
    )
  }
  return <div className="yp-spin__indicator" aria-hidden />
}

function useDelayedSpinning(wanted: boolean, delay?: number) {
  const [visible, setVisible] = useState(() => wanted && resolveSpinDelay(delay) <= 0)
  useEffect(() => {
    const ms = resolveSpinDelay(delay)
    if (!wanted) {
      setVisible(false)
      return
    }
    if (ms <= 0) {
      setVisible(true)
      return
    }
    const timer = window.setTimeout(() => setVisible(true), ms)
    return () => window.clearTimeout(timer)
  }, [wanted, delay])
  return visible
}

function useBodyLock(active: boolean) {
  useEffect(() => {
    if (!active || typeof document === 'undefined') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [active])
}

function SpinBody({
  showIndicator,
  indicator,
  percent,
  tipNode,
}: {
  showIndicator: boolean
  indicator?: boolean | ReactNode
  percent?: number | 'auto'
  tipNode?: ReactNode
}) {
  const customIndicator = indicator !== true && indicator !== false && indicator != null
  return (
    <div className="yp-spin__container">
      {showIndicator ? (
        customIndicator ? (
          <div className="yp-spin__indicator yp-spin__indicator--custom">{indicator}</div>
        ) : (
          <SpinIndicator percent={percent} />
        )
      ) : null}
      {tipNode ? <div className="yp-spin__tip">{tipNode}</div> : null}
    </div>
  )
}

const SpinRoot = forwardRef<HTMLDivElement, SpinProps>(function Spin(props, ref) {
  const {
    spinning,
    loading,
    show,
    delay,
    size,
    tip,
    text,
    description,
    fullscreen = false,
    lock,
    preventScrollThrough,
    showOverlay,
    background,
    inheritColor,
    indicator = true,
    wrapperClassName,
    contentClass,
    className,
    customClass,
    zIndex,
    percent,
    style,
    children,
    ...rest
  } = props

  const wanted = resolveSpinSpinning({ spinning, loading, show })
  const delayed = useDelayedSpinning(wanted, delay)
  const sizeResolved = resolveSpinSize(size as SpinSizeInput)
  const tipText = resolveSpinTip({
    tip: typeof tip === 'string' ? tip : undefined,
    text,
    description: typeof description === 'string' ? description : undefined,
  })
  const tipNode = tip ?? description ?? (tipText || undefined)
  const showIndicator = indicator !== false
  const overlayVisible = resolveSpinShowOverlay(showOverlay)
  const maskBg = resolveSpinBackground(background)
  const lockEnabled = resolveSpinLock({ lock, preventScrollThrough })
  const resolvedPercent = resolveSpinPercent(percent)
  const extraClass = resolveSpinClassName({ className, customClass, wrapperClassName })
  const contentClassName = resolveSpinContentClass({ contentClass, wrapperClassName })
  const hasChildren = children != null && children !== false

  useBodyLock(Boolean(delayed && fullscreen && lockEnabled))

  const rootStyle = useMemo(() => {
    const next: CSSProperties = { ...(style as CSSProperties) }
    if (sizeResolved.px != null) {
      ;(next as Record<string, string>)['--yp-spin-size'] = `${sizeResolved.px}px`
      ;(next as Record<string, string>)['--yp-spin-border'] =
        `${Math.max(2, Math.round(sizeResolved.px / 10))}px`
    }
    const z = resolveSpinZIndex(zIndex)
    if (fullscreen && z != null) {
      ;(next as Record<string, string>)['--yp-spin-z-index'] = String(z)
      next.zIndex = z
    }
    if (fullscreen && maskBg) {
      ;(next as Record<string, string>)['--yp-spin-mask-bg'] = maskBg
      next.background = maskBg
    }
    return next
  }, [style, sizeResolved.px, fullscreen, zIndex, maskBg])

  const klass = spinClassName(
    {
      spinning: delayed,
      // 仅在实际展示时挂 fullscreen，避免未 spinning 时固定蒙层盖住整页
      fullscreen: fullscreen && delayed,
      size: sizeResolved.token,
      inheritColor,
      hasChildren,
      nested: hasChildren && delayed,
    },
    extraClass,
  )

  const body = (
    <SpinBody
      showIndicator={showIndicator}
      indicator={indicator}
      percent={resolvedPercent}
      tipNode={tipNode}
    />
  )

  if (fullscreen) {
    if (!delayed || typeof document === 'undefined') return null
    return createPortal(
      <div
        {...rest}
        ref={ref}
        className={klass}
        style={rootStyle}
        role="status"
        aria-live="polite"
        aria-busy
      >
        {body}
      </div>,
      document.body,
    )
  }

  return (
    <div
      {...rest}
      ref={ref}
      className={klass}
      style={rootStyle}
      role="status"
      aria-busy={delayed || undefined}
      aria-live={delayed ? 'polite' : undefined}
    >
      {hasChildren ? (
        <div
          className={['yp-spin__content', contentClassName, delayed ? 'yp-spin__blur' : '']
            .filter(Boolean)
            .join(' ')}
        >
          {children}
        </div>
      ) : null}
      {delayed ? (
        <>
          {hasChildren ? (
            <div
              className={`yp-spin__mask${overlayVisible ? '' : ' yp-spin__mask--transparent'}`}
              style={overlayVisible && maskBg ? { background: maskBg } : undefined}
            />
          ) : null}
          {body}
        </>
      ) : null}
    </div>
  )
})

SpinRoot.displayName = 'YpSpin'

export interface SpinServiceInstance {
  close: () => void
  update: (options: SpinServiceOptions & { indicator?: ReactNode; tip?: ReactNode }) => void
}

type ServiceOptions = SpinServiceOptions & { indicator?: ReactNode; tip?: ReactNode; description?: ReactNode }

let fullscreenLive: SpinServiceInstance | null = null
let bodyLockCount = 0

function lockBody(on: boolean) {
  if (typeof document === 'undefined') return
  if (on) {
    bodyLockCount += 1
    if (bodyLockCount === 1) document.body.style.overflow = 'hidden'
  } else if (bodyLockCount > 0) {
    bodyLockCount -= 1
    if (bodyLockCount === 0) document.body.style.overflow = ''
  }
}

function ServiceView({ options }: { options: ServiceOptions }) {
  const size = resolveSpinSize(options.size)
  const tip =
    options.tip ??
    options.description ??
    resolveSpinTip({ tip: typeof options.tip === 'string' ? options.tip : undefined, text: options.text })
  const showIndicator = resolveSpinShowIndicator(options.indicator === false ? false : true)
  const bg = resolveSpinBackground(options.background) ?? 'rgba(255, 255, 255, 0.72)'
  const z = resolveSpinZIndex(options.zIndex) ?? 2000
  const style: CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: z,
    background: bg,
  }
  if (size.px != null) (style as Record<string, string>)['--yp-spin-size'] = `${size.px}px`
  ;(style as Record<string, string>)['--yp-spin-z-index'] = String(z)
  ;(style as Record<string, string>)['--yp-spin-mask-bg'] = bg
  return (
    <div
      className={spinClassName(
        {
          spinning: true,
          fullscreen: true,
          size: size.token,
          inheritColor: options.inheritColor,
        },
        `yp-spin--service ${options.className ?? options.customClass ?? ''}`.trim(),
      )}
      style={style}
      role="status"
      aria-live="polite"
      aria-busy
    >
      <SpinBody
        showIndicator={showIndicator}
        indicator={options.indicator}
        percent={resolveSpinPercent(options.percent)}
        tipNode={tip}
      />
    </div>
  )
}

function createSpinService(options: ServiceOptions = {}): SpinServiceInstance {
  if (typeof document === 'undefined') {
    return { close: () => undefined, update: () => undefined }
  }

  const isFullscreen =
    options.fullscreen !== false && (options.target == null || options.body === true)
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
  const root: Root = createRoot(holder)

  let current: ServiceOptions = { ...options }
  let closed = false
  const shouldLock = () =>
    resolveSpinLock({
      lock: current.lock,
      preventScrollThrough: current.preventScrollThrough,
    }) && fullscreen

  if (shouldLock()) lockBody(true)

  const update = (next: ServiceOptions) => {
    if (closed) return
    current = { ...current, ...next }
    root.render(createElement(ServiceView, { options: current }))
  }

  const close = () => {
    if (closed) return
    if (current.beforeClose?.() === false) return
    closed = true
    if (shouldLock()) lockBody(false)
    root.unmount()
    holder.remove()
    if (fullscreenLive === api) fullscreenLive = null
    current.closed?.()
    current.onClose?.()
  }

  const api: SpinServiceInstance = { close, update }
  if (fullscreen) fullscreenLive = api
  root.render(createElement(ServiceView, { options: current }))
  return api
}

type SpinComponent = typeof SpinRoot & {
  service: typeof createSpinService
  config: (config: SpinGlobalConfig) => void
  getConfig: typeof getSpinGlobalConfig
  destroy: () => void
}

const Spin = SpinRoot as SpinComponent
Spin.service = createSpinService
Spin.config = (config: SpinGlobalConfig) => setSpinGlobalConfig(config)
Spin.getConfig = getSpinGlobalConfig
Spin.destroy = () => {
  fullscreenLive?.close()
}

export { Spin, createSpinService }
export { createSpinService as Loading }
export default Spin
