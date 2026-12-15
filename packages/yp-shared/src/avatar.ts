import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Avatar / AvatarGroup 能力并集
 * - Ant Design：size / shape / src / srcSet / icon / gap(字符自适应) / alt / crossOrigin / draggable / onError / Group.maxCount
 * - Element Plus：fit(object-fit) / srcSet / error 事件 / Group.size·shape
 * - TDesign：image 别名 / hideOnLoadFailed / shape.round / Group.max·cascading
 * - Naive UI：objectFit / bordered / fallbackSrc / lazy / color / round
 * @see https://ant.design/components/avatar/
 * @see https://element-plus.org/zh-CN/component/avatar
 * @see https://tdesign.tencent.com/vue-next/components/avatar
 * @see https://www.naiveui.com/zh-CN/os-theme/components/avatar
 */

export type AvatarShape = 'circle' | 'square' | 'round'

export type AvatarObjectFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export type AvatarSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'default'
  | number
  | string

export type AvatarGroupCascading = 'left-up' | 'right-up'

export interface AvatarBaseProps {
  /** 尺寸：sm/md/lg 或数字像素 / CSS 尺寸字符串（如 100px） */
  size?: AvatarSizeInput
  /**
   * 形状：circle | square；TDesign `round` 映射为圆角方头（同 square）
   * @default 'circle'
   */
  shape?: AvatarShape
  /** 图片地址（Ant / EP / Naive） */
  src?: string
  /** TDesign 图片地址别名，等价于 src */
  image?: string
  /** 原生 srcset */
  srcSet?: string
  /** 图片 alt；无图时可作文案回退源 */
  alt?: string
  /** CORS */
  crossOrigin?: '' | 'anonymous' | 'use-credentials'
  /** 是否允许拖拽图片 */
  draggable?: boolean
  /** EP：图片 object-fit */
  fit?: AvatarObjectFit
  /** Naive：object-fit 别名 */
  objectFit?: AvatarObjectFit
  /**
   * Ant：字符头像左右留白（px），用于自动缩放计算
   * @default 4
   */
  gap?: number
  /** Naive：背景色（亦可用 style） */
  color?: string
  /** 文字色（增强） */
  textColor?: string
  /** Naive：描边 */
  bordered?: boolean
  /** Naive：主图失败后的备用图 */
  fallbackSrc?: string
  /**
   * TDesign：加载失败时隐藏图片（回退到 icon/children）
   * @default false
   */
  hideOnLoadFailed?: boolean
  /** 原生懒加载（Naive lazy 简化为 loading=lazy） */
  lazy?: boolean
}

export interface AvatarGroupBaseProps {
  /** 头像重叠间距（负值表示重叠），默认 -8 */
  gap?: number
  /** 最多展示数量；超出显示 +N（TD / EP） */
  max?: number
  /** Ant 别名，等价于 max */
  maxCount?: number
  /** 组内默认尺寸，子 Avatar 未设 size 时继承 */
  size?: AvatarSizeInput
  /** 组内默认形状 */
  shape?: AvatarShape
  /**
   * TDesign：层叠方向
   * - right-up：右侧在上（默认，后渲染的 z-index 更高）
   * - left-up：左侧在上
   */
  cascading?: AvatarGroupCascading
}

export interface AvatarGroupContextValue {
  size?: AvatarSizeInput
  shape?: AvatarShape
}

export interface ResolvedAvatarSize {
  /** 预设尺寸 token；自定义数值/字符串时为 null */
  token: ComponentSize | null
  /** 自定义宽高样式值，如 40px */
  custom: string | null
}

export function resolveAvatarSrc(props: Pick<AvatarBaseProps, 'src' | 'image'>): string | undefined {
  const v = props.src ?? props.image
  if (v == null || v === '') return undefined
  return String(v)
}

export function resolveAvatarShape(shape?: AvatarShape): 'circle' | 'square' {
  if (shape === 'square' || shape === 'round') return 'square'
  return 'circle'
}

export function resolveAvatarObjectFit(
  props: Pick<AvatarBaseProps, 'fit' | 'objectFit'>,
): AvatarObjectFit {
  return props.fit ?? props.objectFit ?? 'cover'
}

export function resolveAvatarSize(size?: AvatarSizeInput): ResolvedAvatarSize {
  if (size == null || size === '') {
    return { token: 'md', custom: null }
  }
  if (typeof size === 'number' && Number.isFinite(size)) {
    return { token: null, custom: `${size}px` }
  }
  const raw = String(size).trim()
  if (/^\d+(\.\d+)?(px|rem|em|%)$/i.test(raw)) {
    return { token: null, custom: raw }
  }
  if (/^\d+(\.\d+)?$/.test(raw)) {
    return { token: null, custom: `${raw}px` }
  }
  const token = normalizeSize(
    raw as ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default',
  )
  return { token, custom: null }
}

export function resolveAvatarGroupMax(
  props: Pick<AvatarGroupBaseProps, 'max' | 'maxCount'>,
): number | undefined {
  const n = props.max ?? props.maxCount
  if (n == null) return undefined
  const num = Number(n)
  if (!Number.isFinite(num) || num < 0) return undefined
  return Math.floor(num)
}

export function resolveAvatarCascading(
  cascading?: AvatarGroupCascading,
): AvatarGroupCascading {
  return cascading === 'left-up' ? 'left-up' : 'right-up'
}

export function avatarClassName(
  props?: Partial<AvatarBaseProps> & {
    sizeToken?: ComponentSize | null
    hasIcon?: boolean
    isImage?: boolean
  },
  extra?: string,
): string {
  const sizeToken =
    props?.sizeToken !== undefined
      ? props.sizeToken
      : resolveAvatarSize(props?.size).token
  const shape = resolveAvatarShape(props?.shape)
  return cx(
    'yp-avatar',
    sizeToken && `yp-avatar--${sizeToken}`,
    shape === 'square' && 'yp-avatar--square',
    props?.bordered && 'yp-avatar--bordered',
    props?.hasIcon && 'yp-avatar--icon',
    props?.isImage && 'yp-avatar--image',
    extra,
  )
}

export function avatarGroupClassName(
  options?: { cascading?: AvatarGroupCascading },
  extra?: string,
): string {
  const cascading = resolveAvatarCascading(options?.cascading)
  return cx(
    'yp-avatar-group',
    cascading === 'left-up' && 'yp-avatar-group--left-up',
    cascading === 'right-up' && 'yp-avatar-group--right-up',
    extra,
  )
}

/** 字符头像展示文案：短文本原样，长文本取前 2 字 */
export function avatarTextFromChildren(text?: string): string {
  if (!text) return '?'
  const t = text.trim()
  if (!t) return '?'
  if (t.length <= 2) return t
  // 中文等单字语义保留前 2；英文也取前 2（Ant 长串靠 scale）
  return t.slice(0, 2)
}

/**
 * 计算字符头像缩放比（对齐 Ant gap 逻辑）
 * @param childrenWidth 文字内容宽度
 * @param nodeWidth 头像容器宽度
 * @param gap 左右留白
 */
export function computeAvatarTextScale(
  childrenWidth: number,
  nodeWidth: number,
  gap = 4,
): number {
  if (!childrenWidth || !nodeWidth) return 1
  if (gap * 2 >= nodeWidth) return 1
  const available = nodeWidth - gap * 2
  if (available >= childrenWidth) return 1
  return available / childrenWidth
}

export function avatarSizeStyle(
  size?: AvatarSizeInput,
): Record<string, string> | undefined {
  const resolved = resolveAvatarSize(size)
  if (!resolved.custom) return undefined
  return {
    width: resolved.custom,
    height: resolved.custom,
    fontSize: `calc(${resolved.custom} / 2.5)`,
  }
}

export function avatarColorStyle(
  props: Pick<AvatarBaseProps, 'color' | 'textColor'>,
): Record<string, string> | undefined {
  const style: Record<string, string> = {}
  if (props.color) style.backgroundColor = props.color
  if (props.textColor) style.color = props.textColor
  return Object.keys(style).length ? style : undefined
}
