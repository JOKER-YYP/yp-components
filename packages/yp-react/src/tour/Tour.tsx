import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  clampTourCurrent,
  computeTourMaskClipPath,
  computeTourPanelPosition,
  getTourTargetRect,
  resolveTourArrow,
  resolveTourGap,
  resolveTourMask,
  resolveTourMaskColor,
  resolveTourMode,
  resolveTourOpen,
  resolveTourPlacement,
  resolveTourStepDescription,
  resolveTourTargetClickable,
  resolveTourTargetEl,
  resolveTourType,
  tourArrowPlacementClass,
  tourClassName,
  type TourBaseProps,
  type TourPlacement,
  type TourStepBase,
} from 'yp-shared'

export interface TourProps extends TourBaseProps {
  children?: ReactNode
  indicators?: (info: { current: number; total: number }) => ReactNode
  onOpenChange?: (open: boolean) => void
  onModelValueChange?: (open: boolean) => void
  onCurrentChange?: (current: number) => void
  onChange?: (current: number) => void
  onClose?: (current: number) => void
  onFinish?: (payload: { current: number; total: number }) => void
  onSkip?: (payload: { current: number; total: number }) => void
  onNextStepClick?: (payload: {
    current: number
    next: number
    total: number
  }) => void
  onPrevStepClick?: (payload: {
    current: number
    prev: number
    total: number
  }) => void
}

export function Tour({
  steps = [],
  open,
  modelValue,
  visible,
  current,
  defaultCurrent = 0,
  mask = true,
  showOverlay,
  arrow = true,
  showArrow,
  placement,
  type = 'default',
  mode = 'popup',
  zIndex = 1001,
  gap,
  highlightPadding,
  scrollIntoViewOptions,
  showClose = true,
  closeIcon,
  closeOnPressEscape = true,
  keyboard = true,
  targetAreaClickable = true,
  disabledInteraction,
  hidePrev = false,
  hideSkip = false,
  hideCounter = false,
  nextButtonProps,
  prevButtonProps,
  skipButtonProps,
  finishButtonProps,
  indicators,
  onOpenChange,
  onModelValueChange,
  onCurrentChange,
  onChange,
  onClose,
  onFinish,
  onSkip,
  onNextStepClick,
  onPrevStepClick,
}: TourProps) {
  const props = {
    open,
    modelValue,
    visible,
    mask,
    showOverlay,
    arrow,
    showArrow,
    placement,
    type,
    mode,
    gap,
    highlightPadding,
    targetAreaClickable,
    disabledInteraction,
  }
  const mergedOpen = resolveTourOpen(props)
  const total = steps.length
  const [uncontrolled, setUncontrolled] = useState(defaultCurrent)
  const cur = clampTourCurrent(
    current !== undefined ? current : uncontrolled,
    total,
  )
  const activeStep: TourStepBase | undefined = steps[cur]
  const panelRef = useRef<HTMLDivElement | null>(null)
  const [panelSize, setPanelSize] = useState({ width: 280, height: 140 })
  const [spotlight, setSpotlight] =
    useState<ReturnType<typeof getTourTargetRect>>(null)
  const [panelPos, setPanelPos] = useState({ top: 80, left: 80 })

  const tourType = resolveTourType(props, activeStep)
  const tourMode = resolveTourMode(props, activeStep)
  const maskEnabled = resolveTourMask(props, activeStep)
  const maskColor = resolveTourMaskColor(props, activeStep)
  const showArrowFlag = resolveTourArrow(props, activeStep)
  const gapVal = resolveTourGap(props, activeStep)
  const targetClickable = resolveTourTargetClickable(props)
  const description = resolveTourStepDescription(activeStep)

  const placementMode: TourPlacement = useMemo(() => {
    if (tourMode === 'dialog') return 'center'
    const el = resolveTourTargetEl(activeStep)
    return resolveTourPlacement(props, activeStep, !!el)
  }, [activeStep, props, tourMode])

  const setOpen = useCallback(
    (next: boolean) => {
      onOpenChange?.(next)
      onModelValueChange?.(next)
    },
    [onModelValueChange, onOpenChange],
  )

  const setCurrent = useCallback(
    (next: number) => {
      const clamped = clampTourCurrent(next, total)
      if (current === undefined) setUncontrolled(clamped)
      onCurrentChange?.(clamped)
      onChange?.(clamped)
    },
    [current, onChange, onCurrentChange, total],
  )

  const measureAndPlace = useCallback(() => {
    const el =
      tourMode === 'dialog' ? null : resolveTourTargetEl(activeStep)
    const rect = getTourTargetRect(el, gapVal)
    setSpotlight(maskEnabled ? rect : null)
    if (el && scrollIntoViewOptions !== false) {
      const opts =
        typeof scrollIntoViewOptions === 'object'
          ? scrollIntoViewOptions
          : { block: 'nearest' as const, inline: 'nearest' as const }
      el.scrollIntoView(opts)
    }
    requestAnimationFrame(() => {
      const panel = panelRef.current
      const size = panel
        ? { width: panel.offsetWidth, height: panel.offsetHeight }
        : panelSize
      if (panel) setPanelSize(size)
      const place = computeTourPanelPosition(placementMode, rect, size)
      setPanelPos({ top: place.top, left: place.left })
    })
  }, [
    activeStep,
    gapVal,
    maskEnabled,
    panelSize,
    placementMode,
    scrollIntoViewOptions,
    tourMode,
  ])

  useEffect(() => {
    if (!mergedOpen) return
    measureAndPlace()
    const onKey = (e: KeyboardEvent) => {
      if (
        (closeOnPressEscape !== false || keyboard !== false) &&
        e.key === 'Escape'
      ) {
        onClose?.(cur)
        setOpen(false)
        return
      }
      if (keyboard === false) return
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (cur < total - 1) setCurrent(cur + 1)
        else {
          onFinish?.({ current: cur, total })
          setOpen(false)
        }
      } else if (e.key === 'ArrowLeft' && cur > 0) {
        setCurrent(cur - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', measureAndPlace)
    window.addEventListener('scroll', measureAndPlace, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', measureAndPlace)
      window.removeEventListener('scroll', measureAndPlace, true)
    }
  }, [
    closeOnPressEscape,
    cur,
    keyboard,
    measureAndPlace,
    mergedOpen,
    onClose,
    onFinish,
    setCurrent,
    setOpen,
    total,
  ])

  if (!mergedOpen || typeof document === 'undefined') return null

  const nextLabel = activeStep?.nextButtonProps?.children ?? nextButtonProps?.children ?? '下一步'
  const prevLabel = activeStep?.prevButtonProps?.children ?? prevButtonProps?.children ?? '上一步'
  const skipLabel = activeStep?.skipButtonProps?.children ?? skipButtonProps?.children ?? '跳过'
  const finishLabel =
    activeStep?.finishButtonProps?.children ?? finishButtonProps?.children ?? '完成'

  return createPortal(
    <div
      className={tourClassName({
        type: tourType,
        mode: tourMode,
        open: true,
      })}
      style={{ zIndex } as CSSProperties}
      role="dialog"
      aria-modal
    >
      {maskEnabled ? (
        <div
          className="yp-tour__mask"
          style={{
            background: maskColor,
            clipPath: computeTourMaskClipPath(spotlight, gapVal.radius),
          }}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
        />
      ) : null}
      {maskEnabled && spotlight && !targetClickable ? (
        <div
          className="yp-tour__spotlight"
          style={{
            top: spotlight.top,
            left: spotlight.left,
            width: spotlight.width,
            height: spotlight.height,
            borderRadius: gapVal.radius,
          }}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
        />
      ) : null}

      <div
        ref={panelRef}
        className={[
          'yp-tour__panel',
          `yp-tour__panel--${tourType}`,
          showArrowFlag && placementMode !== 'center'
            ? 'yp-tour__panel--arrow'
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          top: panelPos.top,
          left: panelPos.left,
          zIndex: zIndex + 1,
        }}
      >
        {showClose !== false ? (
          <button
            type="button"
            className="yp-tour__close"
            aria-label="close"
            onClick={() => {
              onClose?.(cur)
              setOpen(false)
            }}
          >
            {typeof closeIcon === 'string' ? closeIcon : '×'}
          </button>
        ) : null}

        {activeStep?.cover ? (
          <div className="yp-tour__cover">
            <img src={activeStep.cover} alt="" />
          </div>
        ) : null}

        {activeStep?.title ? (
          <div className="yp-tour__title">{activeStep.title}</div>
        ) : null}
        {description ? (
          <div className="yp-tour__description">{description}</div>
        ) : null}

        <div className="yp-tour__footer">
          {!hideCounter ? (
            <div className="yp-tour__indicators">
              {indicators?.({ current: cur, total }) ?? (
                <>
                  {Array.from({ length: total }, (_, i) => (
                    <span
                      key={i}
                      className={
                        i === cur
                          ? 'yp-tour__dot yp-tour__dot--active'
                          : 'yp-tour__dot'
                      }
                    />
                  ))}
                  <span className="yp-tour__counter">
                    {cur + 1} / {total}
                  </span>
                </>
              )}
            </div>
          ) : (
            <span />
          )}

          <div className="yp-tour__actions">
            {!hideSkip && cur < total - 1 ? (
              <button
                type="button"
                className="yp-tour__btn yp-tour__btn--skip"
                onClick={() => {
                  onSkip?.({ current: cur, total })
                  setOpen(false)
                }}
              >
                {skipLabel}
              </button>
            ) : null}
            {!hidePrev && cur > 0 ? (
              <button
                type="button"
                className="yp-tour__btn yp-tour__btn--prev"
                onClick={() => {
                  onPrevStepClick?.({
                    current: cur,
                    prev: cur - 1,
                    total,
                  })
                  setCurrent(cur - 1)
                }}
              >
                {prevLabel}
              </button>
            ) : null}
            {cur < total - 1 ? (
              <button
                type="button"
                className="yp-tour__btn yp-tour__btn--next"
                onClick={() => {
                  onNextStepClick?.({
                    current: cur,
                    next: cur + 1,
                    total,
                  })
                  setCurrent(cur + 1)
                }}
              >
                {nextLabel}
              </button>
            ) : (
              <button
                type="button"
                className="yp-tour__btn yp-tour__btn--finish"
                onClick={() => {
                  onFinish?.({ current: cur, total })
                  setOpen(false)
                }}
              >
                {finishLabel}
              </button>
            )}
          </div>
        </div>

        {showArrowFlag && placementMode !== 'center' ? (
          <span
            className={`yp-tour__arrow ${tourArrowPlacementClass(placementMode)}`}
          />
        ) : null}
      </div>
    </div>,
    document.body,
  )
}

export default Tour
