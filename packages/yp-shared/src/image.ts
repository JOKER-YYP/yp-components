import { cx } from './common'

/**
 * Image 能力并集（视觉主对齐 TDesign）
 * - TD：fit / shape / position / gallery / lazy / placeholder / loading / error / fallback / overlayContent / overlayTrigger / ImageViewer
 * - Ant：preview(bool|config) / fallback / placeholder / PreviewGroup / previewMask
 * - EP：fit / lazy / preview-src-list / initial-index / hide-on-click-modal / close-on-press-escape / z-index
 * - Naive：object-fit / fallback-src / preview-disabled / preview-src / ImageGroup / show-toolbar
 */

export type ImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
export type ImageShape = 'square' | 'round' | 'circle'
export type ImageOverlayTrigger = 'always' | 'hover'

export interface ImagePreviewConfig {
  /** 预览大图地址；默认用 src */
  src?: string
  visible?: boolean
  open?: boolean
  show?: boolean
  /** 预览图列表（EP preview-src-list / 组图） */
  images?: string[]
  previewSrcList?: string[]
  initialIndex?: number
  zIndex?: number
  closeOnEsc?: boolean
  closeOnEscKeydown?: boolean
  closeOnPressEscape?: boolean
  closeOnOverlay?: boolean
  /** EP：true 才允许点遮罩关闭（语义与 closeOnOverlay 相反） */
  hideOnClickModal?: boolean
  maskClosable?: boolean
  minScale?: number
  maxScale?: number
  zoomRate?: number
  showToolbar?: boolean
}

export interface ImageBaseProps {
  src?: string
  alt?: string
  fit?: ImageFit
  /** Naive object-fit 别名 */
  objectFit?: ImageFit
  position?: string
  shape?: ImageShape
  /** 图集角标（TD） */
  gallery?: boolean
  preview?: boolean | ImagePreviewConfig
  /** Naive：禁用预览 */
  previewDisabled?: boolean
  /** 预览图 / 列表 */
  previewSrc?: string
  previewSrcList?: string[]
  initialIndex?: number
  width?: number | string
  height?: number | string
  lazy?: boolean
  /** 原生 img loading；与 TD loading 插槽内容区分 */
  imgLoading?: 'lazy' | 'eager'
  nativeLoading?: 'lazy' | 'eager'
  /** TD fallback；Ant fallback；Naive fallback-src */
  fallback?: string
  fallbackSrc?: string
  placeholder?: string
  referrerpolicy?: string
  referrerPolicy?: string
  crossorigin?: '' | 'anonymous' | 'use-credentials'
  crossOrigin?: '' | 'anonymous' | 'use-credentials'
  overlayContent?: string
  overlayTrigger?: ImageOverlayTrigger
  /** 遮罩点击关闭；默认 true */
  closeOnOverlay?: boolean
  closeOnEsc?: boolean
  zIndex?: number
}

/** Image 专用尺寸转换（避免与 layout.toCssSize 星号导出冲突） */
export function toImageCssSize(value?: number | string): string | undefined {
  if (value == null || value === '') return undefined
  if (typeof value === 'number') return `${value}px`
  return String(value)
}

export function resolveImageFit(
  props: Pick<ImageBaseProps, 'fit' | 'objectFit'>,
): ImageFit {
  return props.fit ?? props.objectFit ?? 'fill'
}

export function resolveImageFallbackSrc(
  props: Pick<ImageBaseProps, 'fallback' | 'fallbackSrc'>,
): string | undefined {
  return props.fallback ?? props.fallbackSrc
}

export function resolveImageNativeLoading(
  props: Pick<ImageBaseProps, 'lazy' | 'imgLoading' | 'nativeLoading'>,
): 'lazy' | 'eager' | undefined {
  if (props.imgLoading) return props.imgLoading
  if (props.nativeLoading) return props.nativeLoading
  if (props.lazy) return 'lazy'
  return undefined
}

export function resolveImageReferrerPolicy(
  props: Pick<ImageBaseProps, 'referrerpolicy' | 'referrerPolicy'>,
): string | undefined {
  return props.referrerPolicy ?? props.referrerpolicy
}

export function resolveImageCrossOrigin(
  props: Pick<ImageBaseProps, 'crossorigin' | 'crossOrigin'>,
): '' | 'anonymous' | 'use-credentials' | undefined {
  return props.crossOrigin ?? props.crossorigin
}

export function normalizePreviewConfig(
  preview?: boolean | ImagePreviewConfig | null,
): ImagePreviewConfig | false {
  if (preview === false || preview == null) return false
  if (preview === true) return {}
  return preview
}

export function resolvePreviewEnabled(
  props: Pick<ImageBaseProps, 'preview' | 'previewDisabled' | 'previewSrcList'>,
): boolean {
  if (props.previewDisabled) return false
  const list = props.previewSrcList
  if (Array.isArray(list) && list.length > 0) return true
  const cfg = normalizePreviewConfig(props.preview)
  if (cfg === false) return false
  return true
}

export function resolvePreviewImages(
  props: Pick<
    ImageBaseProps,
    'src' | 'preview' | 'previewSrc' | 'previewSrcList'
  >,
): string[] {
  const cfg = normalizePreviewConfig(props.preview)
  const fromCfg =
    cfg && Array.isArray(cfg.images)
      ? cfg.images
      : cfg && Array.isArray(cfg.previewSrcList)
        ? cfg.previewSrcList
        : null
  if (fromCfg?.length) return fromCfg.filter(Boolean)
  if (props.previewSrcList?.length) return props.previewSrcList.filter(Boolean)
  const single =
    (cfg && cfg.src) || props.previewSrc || props.src || ''
  return single ? [single] : []
}

export function resolvePreviewInitialIndex(
  props: Pick<ImageBaseProps, 'preview' | 'initialIndex'>,
): number {
  const cfg = normalizePreviewConfig(props.preview)
  const idx = cfg ? cfg.initialIndex : undefined
  return Math.max(0, props.initialIndex ?? idx ?? 0)
}

export function resolveCloseOnEsc(
  props: Pick<ImageBaseProps, 'closeOnEsc' | 'preview'>,
): boolean {
  const cfg = normalizePreviewConfig(props.preview)
  if (props.closeOnEsc != null) return Boolean(props.closeOnEsc)
  if (cfg) {
    if (cfg.closeOnEsc != null) return Boolean(cfg.closeOnEsc)
    if (cfg.closeOnEscKeydown != null) return Boolean(cfg.closeOnEscKeydown)
    if (cfg.closeOnPressEscape != null) return Boolean(cfg.closeOnPressEscape)
  }
  return true
}

export function resolveCloseOnOverlay(
  props: Pick<ImageBaseProps, 'closeOnOverlay' | 'preview'>,
): boolean {
  const cfg = normalizePreviewConfig(props.preview)
  if (props.closeOnOverlay != null) return Boolean(props.closeOnOverlay)
  if (cfg) {
    if (cfg.closeOnOverlay != null) return Boolean(cfg.closeOnOverlay)
    if (cfg.maskClosable != null) return Boolean(cfg.maskClosable)
    // EP hideOnClickModal：true 才允许点遮罩关（与 closeOnOverlay 相反）
    if (cfg.hideOnClickModal != null) return Boolean(cfg.hideOnClickModal)
  }
  return true
}

export function resolvePreviewShowToolbar(
  props: Pick<ImageBaseProps, 'preview'>,
): boolean {
  const cfg = normalizePreviewConfig(props.preview)
  if (cfg && cfg.showToolbar != null) return Boolean(cfg.showToolbar)
  return true
}

export function resolvePreviewZIndex(
  props: Pick<ImageBaseProps, 'zIndex' | 'preview'>,
): number {
  const cfg = normalizePreviewConfig(props.preview)
  const fromCfg = cfg === false ? undefined : cfg.zIndex
  return props.zIndex ?? fromCfg ?? 3000
}

export function resolvePreviewScaleBounds(
  props: Pick<ImageBaseProps, 'preview'>,
): { min: number; max: number; step: number } {
  const cfg = normalizePreviewConfig(props.preview)
  if (cfg === false) {
    return { min: 0.2, max: 5, step: 0.2 }
  }
  return {
    min: cfg.minScale ?? 0.2,
    max: cfg.maxScale ?? 5,
    step: cfg.zoomRate ?? 0.2,
  }
}

export function imageClassName(
  props?: Partial<ImageBaseProps> & {
    previewable?: boolean
    status?: 'loading' | 'error' | 'loaded'
  },
  extra?: string,
): string {
  const shape = props?.shape ?? 'square'
  return cx(
    'yp-image',
    shape !== 'square' && `yp-image--${shape}`,
    props?.gallery && 'yp-image--gallery',
    props?.previewable && 'yp-image--previewable',
    props?.status === 'error' && 'yp-image--error',
    props?.status === 'loading' && 'yp-image--loading',
    props?.overlayTrigger === 'hover' && 'yp-image--overlay-hover',
    extra,
  )
}

export function imagePreviewClassName(visible?: boolean): string {
  return cx('yp-image-preview', visible && 'yp-image-preview--visible')
}
