import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Empty 配置并集：
 * Element Plus Empty / Ant Design Empty / TDesign Empty / Naive UI Empty
 */
export type EmptyImagePreset = 'default' | 'simple'
/** 场景类型；error → fail */
export type EmptySceneType = 'empty' | 'success' | 'fail'
export type EmptySceneTypeInput = EmptySceneType | 'error'
export type EmptySizeInput =
  | ComponentSize
  | 'tiny'
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'huge'
  | 'default'
  | number
  | string

export interface EmptyBaseProps {
  /** 描述；EP·Ant·Naive description */
  description?: string
  /** TD title */
  title?: string
  /**
   * 插图：
   * - 'default' | 'simple'：内置（Ant PRESENTED_IMAGE_*）
   * - false：不显示（Naive showIcon=false）
   * - string：图片 URL（EP·Ant·TD）
   * - 其他：框架自定义节点
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: EmptyImagePreset | false | string | any
  /** EP image-size：插图宽度 px */
  imageSize?: number
  /** Ant·TD imageStyle */
  imageStyle?: Record<string, string | number>
  /** Naive showIcon；false 隐藏插图 */
  showIcon?: boolean
  showImage?: boolean
  /** Naive showDescription */
  showDescription?: boolean
  /** Naive·TD size */
  size?: EmptySizeInput
  /** TD 场景类型，影响默认插图 */
  type?: EmptySceneTypeInput
  className?: string
  customClass?: string
}

/** Ant Empty.PRESENTED_IMAGE_DEFAULT */
export const EMPTY_IMAGE_DEFAULT: EmptyImagePreset = 'default'
/** Ant Empty.PRESENTED_IMAGE_SIMPLE */
export const EMPTY_IMAGE_SIMPLE: EmptyImagePreset = 'simple'

export const EMPTY_DEFAULT_DESCRIPTION = '暂无数据'

export function resolveEmptySceneType(type?: EmptySceneTypeInput): EmptySceneType {
  if (type === 'error') return 'fail'
  if (type === 'empty' || type === 'success' || type === 'fail') return type
  return 'empty'
}

export function resolveEmptySize(size?: EmptySizeInput): ComponentSize {
  if (size === 'tiny' || size === 'huge') {
    return size === 'tiny' ? 'sm' : 'lg'
  }
  return normalizeSize(size as ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default')
}

export function resolveEmptyDescription(
  props: Pick<EmptyBaseProps, 'description'>,
  fallback = EMPTY_DEFAULT_DESCRIPTION,
): string {
  if (props.description === '') return ''
  return props.description ?? fallback
}

export function resolveEmptyShowDescription(
  props: Pick<EmptyBaseProps, 'showDescription' | 'description'>,
): boolean {
  if (props.showDescription != null) return Boolean(props.showDescription)
  return true
}

export function resolveEmptyShowImage(
  props: Pick<EmptyBaseProps, 'image' | 'showIcon' | 'showImage'>,
): boolean {
  if (props.image === false) return false
  if (props.showImage != null) return Boolean(props.showImage)
  if (props.showIcon != null) return Boolean(props.showIcon)
  return true
}

export type ResolvedEmptyImage =
  | { mode: 'none' }
  | { mode: 'preset'; preset: EmptyImagePreset | EmptySceneType }
  | { mode: 'url'; url: string }
  | { mode: 'custom'; value: unknown }

export function resolveEmptyImage(
  props: Pick<EmptyBaseProps, 'image' | 'showIcon' | 'showImage' | 'type'>,
): ResolvedEmptyImage {
  if (!resolveEmptyShowImage(props)) return { mode: 'none' }
  const scene = resolveEmptySceneType(props.type)
  if (props.image == null || props.image === true) {
    if (scene !== 'empty') return { mode: 'preset', preset: scene }
    return { mode: 'preset', preset: 'default' }
  }
  if (props.image === false) return { mode: 'none' }
  if (props.image === 'default' || props.image === 'simple') {
    return { mode: 'preset', preset: props.image }
  }
  if (typeof props.image === 'string') {
    return { mode: 'url', url: props.image }
  }
  return { mode: 'custom', value: props.image }
}

export function resolveEmptyImageSize(
  props: Pick<EmptyBaseProps, 'imageSize' | 'size'>,
): number | undefined {
  if (props.imageSize != null) return Number(props.imageSize)
  const size = resolveEmptySize(props.size)
  if (size === 'sm') return 80
  if (size === 'lg') return 160
  return undefined
}

export function resolveEmptyClassName(
  props: Pick<EmptyBaseProps, 'className' | 'customClass'>,
): string {
  return props.className ?? props.customClass ?? ''
}

export function emptyClassName(
  props: { size?: ComponentSize; scene?: EmptySceneType } = {},
  extra?: string,
): string {
  return cx(
    'yp-empty',
    props.size && `yp-empty--${props.size}`,
    props.scene && props.scene !== 'empty' && `yp-empty--${props.scene}`,
    extra,
  )
}

/** 内置 SVG（viewBox 0 0 120 80） */
export function emptyPresetSvg(preset: EmptyImagePreset | EmptySceneType = 'default'): string {
  if (preset === 'simple') {
    return `<svg class="yp-empty__svg" viewBox="0 0 64 41" aria-hidden="true"><g fill="none" fill-rule="evenodd"><g transform="translate(0 1)" fill="var(--yp-color-fill-secondary, #f5f5f5)"><ellipse cx="32" cy="33" rx="32" ry="7"/><g fill-rule="nonzero" fill="var(--yp-color-border, #d9d9d9)"><path d="M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z"/><path d="M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z" fill="var(--yp-color-bg-container, #fafafa)"/></g></g></g></svg>`
  }
  if (preset === 'fail') {
    return `<svg class="yp-empty__svg yp-empty__svg--scene" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 6C14.0589 6 6 14.0589 6 24C6 33.9411 14.0589 42 24 42C33.9411 42 42 33.9411 42 24C42 14.0589 33.9411 6 24 6ZM2 24C2 11.8497 11.8497 2 24 2C36.1503 2 46 11.8497 46 24C46 36.1503 36.1503 46 24 46C11.8497 46 2 36.1503 2 24ZM26 13V28H22V13H26ZM22 31H26.0078V35.0078H22V31Z" fill="#D54941"/></svg>`
  }
  if (preset === 'success') {
    return `<svg class="yp-empty__svg yp-empty__svg--scene" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M24 42C33.9411 42 42 33.9411 42 24C42 14.0589 33.9411 6 24 6C14.0589 6 6 14.0589 6 24C6 33.9411 14.0589 42 24 42ZM46 24C46 36.1503 36.1503 46 24 46C11.8497 46 2 36.1503 2 24C2 11.8497 11.8497 2 24 2C36.1503 2 46 11.8497 46 24ZM21 32.8284L12.1716 24L15 21.1716L21 27.1716L33 15.1716L35.8284 18L21 32.8284Z" fill="#2BA471"/></svg>`
  }
  // default / empty：对齐 Ant Design 默认空状态插画（文档板 + 气泡）
  return `<svg class="yp-empty__svg" viewBox="0 0 184 152" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" fill-rule="evenodd"><g transform="translate(24 31.67)"><ellipse fill-opacity=".8" fill="#F5F5F7" cx="67.797" cy="106.89" rx="67.797" ry="12.668"/><path d="M122.034 69.674L98.109 40.229c-1.148-1.386-2.826-2.225-4.593-2.225h-51.44c-1.766 0-3.444.839-4.592 2.225L13.56 69.674v15.383h108.475V69.674z" fill="#AEB8C2"/><path d="M101.537 86.214L80.63 61.102c-1.001-1.207-2.507-1.867-4.048-1.867H31.724c-1.54 0-3.047.66-4.048 1.867L6.769 86.214v13.792h94.768V86.214z" fill="#DCE0E6" transform="translate(13.56)"/><path d="M33.83 0h67.933a4 4 0 0 1 4 4v93.344a4 4 0 0 1-4 4H33.83a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#F5F5F7"/><path d="M42.678 9.953h50.237a2 2 0 0 1 2 2V36.91a2 2 0 0 1-2 2H42.678a2 2 0 0 1-2-2V11.953a2 2 0 0 1 2-2zM42.94 49.767h49.713a2.262 2.262 0 1 1 0 4.524H42.94a2.262 2.262 0 0 1 0-4.524zM42.94 61.53h49.713a2.262 2.262 0 1 1 0 4.525H42.94a2.262 2.262 0 0 1 0-4.525zM121.813 105.032c-.775 3.071-3.497 5.36-6.735 5.36H20.515c-3.238 0-5.96-2.29-6.734-5.36a7.309 7.309 0 0 1-.222-1.79V69.675h26.318c2.907 0 5.25 2.448 5.25 5.42v.04c0 2.971 2.37 5.37 5.277 5.37h34.785c2.907 0 5.277-2.421 5.277-5.393V75.1c0-2.972 2.343-5.426 5.25-5.426h26.318v33.569c0 .617-.077 1.216-.221 1.789z" fill="#DCE0E6"/></g><path d="M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.534-4.109-10.408C138.802 8.102 148.92 0 161.402 0 173.881 0 184 8.102 184 18.097c0 9.995-10.118 18.097-22.599 18.097-4.528 0-8.744-1.066-12.28-2.902z" fill="#DCE0E6"/><g transform="translate(149.65 15.383)" fill="#FFF"><ellipse cx="20.654" cy="3.167" rx="2.849" ry="2.815"/><path d="M5.698 5.63H0L2.898.704zM9.259.704h4.985V5.63H9.259z"/></g></g></svg>`
}
