import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from 'react'
import { createPortal } from 'react-dom'
import {
  imageClassName,
  imagePreviewClassName,
  resolveCloseOnEsc,
  resolveCloseOnOverlay,
  resolveImageCrossOrigin,
  resolveImageFit,
  resolveImageFallbackSrc,
  resolveImageNativeLoading,
  resolveImageReferrerPolicy,
  resolvePreviewEnabled,
  resolvePreviewImages,
  resolvePreviewInitialIndex,
  resolvePreviewScaleBounds,
  resolvePreviewShowToolbar,
  resolvePreviewZIndex,
  toImageCssSize,
  type ImageBaseProps,
} from 'yp-shared'

export interface ImageProps
  extends Omit<ImageBaseProps, 'overlayContent' | 'placeholder'>,
    Omit<HTMLAttributes<HTMLSpanElement>, 'onError' | 'onLoad'> {
  overlayContent?: ReactNode
  placeholder?: ReactNode
  error?: ReactNode
  loading?: ReactNode
  onLoad?: (e: SyntheticEvent<HTMLImageElement>) => void
  onError?: (e: SyntheticEvent<HTMLImageElement>) => void
  onPreviewOpen?: () => void
  onPreviewClose?: () => void
}

export const Image = forwardRef<HTMLSpanElement, ImageProps>(function Image(
  {
    src,
    alt,
    fit = 'fill',
    objectFit,
    position,
    shape = 'square',
    gallery = false,
    preview = false,
    previewDisabled,
    previewSrc,
    previewSrcList,
    initialIndex,
    width,
    height,
    lazy,
    imgLoading,
    nativeLoading,
    fallback,
    fallbackSrc,
    placeholder,
    referrerpolicy,
    referrerPolicy,
    crossorigin,
    crossOrigin,
    overlayContent,
    overlayTrigger = 'always',
    closeOnOverlay,
    closeOnEsc,
    zIndex,
    error,
    loading,
    className,
    style,
    onLoad,
    onError,
    onPreviewOpen,
    onPreviewClose,
    onClick,
    ...rest
  },
  ref,
) {
  const propsBag = {
    src,
    fit,
    objectFit,
    preview,
    previewDisabled,
    previewSrc,
    previewSrcList,
    initialIndex,
    lazy,
    imgLoading,
    nativeLoading,
    fallback,
    fallbackSrc,
    referrerpolicy,
    referrerPolicy,
    crossorigin,
    crossOrigin,
    closeOnOverlay,
    closeOnEsc,
    zIndex,
  }

  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    src ? 'loading' : 'error',
  )
  const [usedFallback, setUsedFallback] = useState(false)
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [scale, setScale] = useState(1)
  const [rotate, setRotate] = useState(0)

  const fitResolved = resolveImageFit(propsBag)
  const fallbackResolved = resolveImageFallbackSrc(propsBag)
  const loadingAttr = resolveImageNativeLoading(propsBag)
  const referrer = resolveImageReferrerPolicy(propsBag)
  const cross = resolveImageCrossOrigin(propsBag)
  const previewable = resolvePreviewEnabled(propsBag) && Boolean(src)
  const images = useMemo(() => resolvePreviewImages(propsBag), [
    src,
    preview,
    previewSrc,
    previewSrcList,
  ])
  const z = resolvePreviewZIndex(propsBag)
  const showToolbar = resolvePreviewShowToolbar(propsBag)
  const bounds = resolvePreviewScaleBounds(propsBag)
  const canOverlay = resolveCloseOnOverlay(propsBag)
  const canEsc = resolveCloseOnEsc(propsBag)

  const displaySrc = usedFallback && fallbackResolved ? fallbackResolved : src

  useEffect(() => {
    setUsedFallback(false)
    setStatus(src ? 'loading' : 'error')
  }, [src])

  const resetTransform = useCallback(() => {
    setScale(1)
    setRotate(0)
  }, [])

  const closePreview = useCallback(() => {
    setOpen(false)
    document.body.style.overflow = ''
    onPreviewClose?.()
  }, [onPreviewClose])

  const openPreview = useCallback(() => {
    if (!previewable || !images.length) return
    setIndex(Math.min(resolvePreviewInitialIndex(propsBag), images.length - 1))
    resetTransform()
    setOpen(true)
    document.body.style.overflow = 'hidden'
    onPreviewOpen?.()
  }, [previewable, images, propsBag, resetTransform, onPreviewOpen])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && canEsc) closePreview()
      if (e.key === 'ArrowLeft') {
        setIndex((i) => {
          const n = images.length
          return n > 1 ? (i - 1 + n) % n : i
        })
        resetTransform()
      }
      if (e.key === 'ArrowRight') {
        setIndex((i) => {
          const n = images.length
          return n > 1 ? (i + 1) % n : i
        })
        resetTransform()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, canEsc, closePreview, images.length, resetTransform])

  const rootClass = imageClassName(
    {
      shape,
      gallery,
      previewable,
      status,
      overlayTrigger,
    },
    className,
  )

  const wrapperStyle: CSSProperties = {
    width: toImageCssSize(width),
    height: toImageCssSize(height),
    ...style,
  }

  const imgStyle: CSSProperties = {
    objectFit: fitResolved,
    objectPosition: position,
    width: width != null ? '100%' : undefined,
    height: height != null ? '100%' : undefined,
  }

  return (
    <>
      <span
        {...rest}
        ref={ref}
        className={rootClass}
        style={wrapperStyle}
        onClick={(e) => {
          onClick?.(e)
          if (previewable) openPreview()
        }}
      >
        {status !== 'error' ? (
          <img
            className="yp-image__img"
            src={displaySrc}
            alt={alt}
            style={imgStyle}
            loading={loadingAttr}
            referrerPolicy={referrer as CSSProperties['referrerPolicy']}
            crossOrigin={cross}
            onLoad={(e) => {
              setStatus('loaded')
              onLoad?.(e)
            }}
            onError={(e) => {
              if (
                !usedFallback &&
                fallbackResolved &&
                src !== fallbackResolved
              ) {
                setUsedFallback(true)
                setStatus('loading')
                return
              }
              setStatus('error')
              onError?.(e)
            }}
          />
        ) : null}
        {status === 'loading' ? (
          <span className="yp-image__loading">
            {loading ?? placeholder ?? '加载中'}
          </span>
        ) : null}
        {status === 'error' ? (
          <span className="yp-image__error">{error ?? '加载失败'}</span>
        ) : null}
        {overlayContent ? (
          <span className="yp-image__overlay" onClick={(e) => e.stopPropagation()}>
            {overlayContent}
          </span>
        ) : null}
        {gallery ? <span className="yp-image__gallery-icon" aria-hidden /> : null}
      </span>

      {open && images.length
        ? createPortal(
            <div
              className={imagePreviewClassName(true)}
              style={{ zIndex: z }}
              role="dialog"
              aria-modal="true"
              onClick={(e) => {
                if (e.target === e.currentTarget && canOverlay) closePreview()
              }}
            >
              <button
                type="button"
                className="yp-image-preview__close"
                aria-label="关闭"
                onClick={closePreview}
              >
                ×
              </button>
              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="yp-image-preview__nav yp-image-preview__nav--prev"
                    aria-label="上一张"
                    onClick={(e) => {
                      e.stopPropagation()
                      setIndex((i) => (i - 1 + images.length) % images.length)
                      resetTransform()
                    }}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="yp-image-preview__nav yp-image-preview__nav--next"
                    aria-label="下一张"
                    onClick={(e) => {
                      e.stopPropagation()
                      setIndex((i) => (i + 1) % images.length)
                      resetTransform()
                    }}
                  >
                    ›
                  </button>
                </>
              ) : null}
              <div className="yp-image-preview__stage" onClick={(e) => e.stopPropagation()}>
                <img
                  className="yp-image-preview__img"
                  src={images[index]}
                  alt={alt}
                  style={{ transform: `scale(${scale}) rotate(${rotate}deg)` }}
                />
              </div>
              {showToolbar ? (
                <div
                  className="yp-image-preview__toolbar"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    title="放大"
                    onClick={() =>
                      setScale((s) =>
                        Math.min(bounds.max, +(s + bounds.step).toFixed(2)),
                      )
                    }
                  >
                    ＋
                  </button>
                  <button
                    type="button"
                    title="缩小"
                    onClick={() =>
                      setScale((s) =>
                        Math.max(bounds.min, +(s - bounds.step).toFixed(2)),
                      )
                    }
                  >
                    －
                  </button>
                  <button type="button" title="左转" onClick={() => setRotate((r) => r - 90)}>
                    ↺
                  </button>
                  <button type="button" title="右转" onClick={() => setRotate((r) => r + 90)}>
                    ↻
                  </button>
                  <button type="button" title="重置" onClick={resetTransform}>
                    ⟳
                  </button>
                  <span className="yp-image-preview__counter">
                    {index + 1} / {images.length}
                  </span>
                </div>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  )
})

Image.displayName = 'YpImage'
export default Image
