import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  applyWatermarkLayerStyle,
  buildWatermarkDataUrl,
  watermarkClassName,
  type WatermarkBaseProps,
} from 'yp-shared'

export interface WatermarkProps
  extends WatermarkBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  children?: ReactNode
  onRemove?: () => void
}

export interface WatermarkRef {
  paint: () => Promise<void>
}

export const Watermark = forwardRef<WatermarkRef, WatermarkProps>(
  function Watermark(props, ref) {
    const {
      content = 'YP',
      watermarkContent,
      image,
      width,
      height,
      gap = [100, 100],
      x,
      y,
      xGap,
      yGap,
      offset,
      xOffset,
      yOffset,
      rotate = -22,
      globalRotate,
      font,
      fontSize,
      fontColor,
      fontFamily,
      fontStyle,
      fontWeight,
      textAlign,
      lineHeight,
      lineSpace,
      alpha,
      imageOpacity,
      zIndex = 9,
      inherit = true,
      fullscreen = false,
      cross = false,
      isRepeat = true,
      removable = true,
      selectable = true,
      className,
      style,
      children,
      onRemove,
      ...rest
    } = props

    const rootRef = useRef<HTMLDivElement>(null)
    const layerRef = useRef<HTMLDivElement>(null)
    const paintingRef = useRef(false)
    const suppressMoRef = useRef(false)

    const paintOptions = useMemo(
      (): WatermarkBaseProps => ({
        content,
        watermarkContent,
        image,
        width,
        height,
        gap,
        x,
        y,
        xGap,
        yGap,
        offset,
        xOffset,
        yOffset,
        rotate,
        globalRotate,
        font,
        fontSize,
        fontColor,
        fontFamily,
        fontStyle,
        fontWeight,
        textAlign,
        lineHeight,
        lineSpace,
        alpha,
        imageOpacity,
        zIndex,
        fullscreen,
        cross,
        isRepeat,
      }),
      [
        content,
        watermarkContent,
        image,
        width,
        height,
        gap,
        x,
        y,
        xGap,
        yGap,
        offset,
        xOffset,
        yOffset,
        rotate,
        globalRotate,
        font,
        fontSize,
        fontColor,
        fontFamily,
        fontStyle,
        fontWeight,
        textAlign,
        lineHeight,
        lineSpace,
        alpha,
        imageOpacity,
        zIndex,
        fullscreen,
        cross,
        isRepeat,
      ],
    )

    const paint = useCallback(async () => {
      if (paintingRef.current) return
      paintingRef.current = true
      suppressMoRef.current = true
      try {
        const el = layerRef.current
        if (!el) return
        const result = await buildWatermarkDataUrl(paintOptions)
        if (!result) {
          el.style.backgroundImage = 'none'
          return
        }
        applyWatermarkLayerStyle(el, result, paintOptions)
      } finally {
        paintingRef.current = false
        requestAnimationFrame(() => {
          suppressMoRef.current = false
        })
      }
    }, [paintOptions])

    const ensureLayer = useCallback(() => {
      const root = rootRef.current
      if (!root) return
      suppressMoRef.current = true
      let layer = layerRef.current
      if (!layer || !root.contains(layer)) {
        layer = document.createElement('div')
        layer.className = 'yp-watermark__layer'
        layer.setAttribute('aria-hidden', 'true')
        root.appendChild(layer)
        layerRef.current = layer
      }
      void paint()
    }, [paint])

    useImperativeHandle(ref, () => ({ paint }), [paint])

    useEffect(() => {
      void paint()
    }, [paint])

    useEffect(() => {
      const root = rootRef.current
      if (!root || typeof MutationObserver === 'undefined') return
      let timer: ReturnType<typeof setTimeout> | undefined
      const mo = new MutationObserver((mutations) => {
        if (suppressMoRef.current || paintingRef.current) return
        let hit = false
        for (const m of mutations) {
          if (m.type === 'childList') {
            for (const node of Array.from(m.removedNodes)) {
              if (
                node === layerRef.current ||
                (node as HTMLElement)?.classList?.contains('yp-watermark__layer')
              ) {
                hit = true
              }
            }
          }
          if (
            m.type === 'attributes' &&
            m.target === layerRef.current &&
            m.attributeName === 'style'
          ) {
            const el = layerRef.current
            if (
              el &&
              (!el.style.backgroundImage || el.style.backgroundImage === 'none')
            ) {
              hit = true
            }
          }
        }
        if (!hit) return
        onRemove?.()
        if (removable === false) {
          if (timer) clearTimeout(timer)
          timer = setTimeout(() => ensureLayer(), 16)
        }
      })
      mo.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class'],
      })
      return () => {
        mo.disconnect()
        if (timer) clearTimeout(timer)
      }
    }, [ensureLayer, onRemove, removable])

    const rootCls = watermarkClassName(
      { fullscreen, selectable, inherit },
      className,
    )

    const rootStyle: CSSProperties = {
      overflow: 'hidden',
      position: fullscreen ? 'fixed' : 'relative',
      ...(fullscreen
        ? {
            inset: 0,
            width: '100vw',
            height: '100vh',
            zIndex: zIndex ?? 9,
          }
        : null),
      ...style,
    }

    const contentStyle: CSSProperties = {
      position: 'relative',
      zIndex: 0,
      userSelect: selectable === false ? 'none' : undefined,
    }

    return (
      <div {...rest} ref={rootRef} className={rootCls} style={rootStyle}>
        <div className="yp-watermark__content" style={contentStyle}>
          {children}
        </div>
        <div ref={layerRef} className="yp-watermark__layer" aria-hidden="true" />
      </div>
    )
  },
)

Watermark.displayName = 'YpWatermark'
export default Watermark
