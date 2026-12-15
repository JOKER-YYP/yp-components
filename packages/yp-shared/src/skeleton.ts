import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Skeleton 配置并集：
 * Element Plus Skeleton / Ant Design Skeleton / TDesign Skeleton / Naive UI Skeleton
 */

/** TD animation；亦兼容 boolean */
export type SkeletonAnimation = 'gradient' | 'flashed' | 'none'

/** TD theme 预设 */
export type SkeletonTheme = 'text' | 'avatar' | 'paragraph' | 'avatar-text' | 'tab' | 'article'

/** EP SkeletonItem variant；Ant Button/Input/Image 形状 */
export type SkeletonItemVariant =
  | 'text'
  | 'circle'
  | 'rect'
  | 'button'
  | 'image'
  | 'input'
  | 'h1'
  | 'h3'
  | 'caption'
  | 'p'

export type SkeletonSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'default'
  | number
  | string

export type SkeletonAvatarShape = 'circle' | 'square'

export interface SkeletonTitleConfig {
  width?: number | string
}

export interface SkeletonParagraphConfig {
  rows?: number
  width?: number | string | Array<number | string>
}

export interface SkeletonAvatarConfig {
  shape?: SkeletonAvatarShape
  size?: SkeletonSizeInput
  active?: boolean
}

/** EP throttle 对象形态 */
export interface SkeletonThrottleOptions {
  leading?: number
  trailing?: number
  initVal?: boolean
}

export interface SkeletonRowColObj {
  width?: string | number
  height?: string | number
  size?: string | number
  marginRight?: string | number
  marginLeft?: string | number
  margin?: string | number
  type?: 'rect' | 'circle' | 'text'
  content?: string
}

export type SkeletonRowColItem = number | SkeletonRowColObj | Array<number | SkeletonRowColObj>
export type SkeletonRowCol = SkeletonRowColItem[]

export interface SkeletonBaseProps {
  /**
   * 动画开关：
   * Ant active；EP·Naive animated；二者任一为 true 即开启动画
   */
  active?: boolean
  animated?: boolean
  /**
   * TD animation：gradient / flashed / none
   * 未传时由 active/animated 推导（true→gradient）
   */
  animation?: SkeletonAnimation
  /** 是否展示头像占位；Ant avatar；可为配置对象 */
  avatar?: boolean | SkeletonAvatarConfig
  /** 是否展示标题；Ant title；可为 { width } */
  title?: boolean | SkeletonTitleConfig
  /** 是否展示段落；Ant paragraph；可为 { rows, width } */
  paragraph?: boolean | SkeletonParagraphConfig
  /** 段落行数；EP rows；亦作 paragraph.rows 简写 */
  rows?: number
  /** Ant·Naive round：圆角段落/标题 */
  round?: boolean
  /** Naive sharp：直角（与 round 相反倾向） */
  sharp?: boolean
  /** TD theme 快捷预设 */
  theme?: SkeletonTheme
  /** 是否加载中显示骨架；四库 loading */
  loading?: boolean
  /**
   * EP throttle：延迟显示/隐藏，避免闪烁
   * number ≡ { leading }
   */
  throttle?: number | SkeletonThrottleOptions
  /** TD delay：延迟显示骨架（ms），等价 throttle.leading */
  delay?: number
  /** EP count：重复渲染骨架块次数 */
  count?: number
  /** Naive repeat：同 count */
  repeat?: number
  /** TD rowCol 自定义行列 */
  rowCol?: SkeletonRowCol
  /** Naive 单块：文本骨架 */
  text?: boolean
  /** Naive 单块：圆形 */
  circle?: boolean
  /** Naive / 单块宽高 */
  width?: number | string
  height?: number | string
  /** Naive size；亦用于 avatar/item */
  size?: SkeletonSizeInput
  className?: string
  customClass?: string
}

export interface SkeletonItemBaseProps {
  /** EP variant */
  variant?: SkeletonItemVariant
  width?: number | string
  height?: number | string
  size?: SkeletonSizeInput
  /** Ant Avatar/Button shape */
  shape?: SkeletonAvatarShape | 'round' | 'default' | 'square' | 'circle'
  active?: boolean
  animated?: boolean
  animation?: SkeletonAnimation
  round?: boolean
  circle?: boolean
  /** Ant Skeleton.Button block */
  block?: boolean
  className?: string
  customClass?: string
}

export interface ResolvedSkeletonAnimation {
  active: boolean
  mode: SkeletonAnimation
}

export interface ResolvedSkeletonStructure {
  mode: 'block' | 'preset' | 'rowCol' | 'classic'
  /** Naive 单块 */
  block?: {
    circle: boolean
    round: boolean
    text: boolean
    width?: string
    height?: string
    size: ComponentSize | number
  }
  theme?: SkeletonTheme
  rowCol?: SkeletonRowCol
  avatar: false | { shape: SkeletonAvatarShape; size: string }
  title: false | { width: string }
  paragraph: false | { rows: number; widths: string[] }
  round: boolean
}

export interface ResolvedSkeletonControl {
  loading: boolean
  count: number
  throttle: SkeletonThrottleOptions
}

const AVATAR_SIZE_MAP: Record<ComponentSize, string> = {
  sm: '24px',
  md: '40px',
  lg: '64px',
}

/** TD theme → rowCol */
export const SKELETON_THEME_MAP: Record<SkeletonTheme, SkeletonRowCol> = {
  text: [1],
  avatar: [{ type: 'circle', size: '56px' }],
  paragraph: [1, 1, { width: '70%' }],
  'avatar-text': [[{ type: 'circle' }, { type: 'text', height: '32px' }]],
  tab: [{ height: '30px' }, { height: '200px' }],
  article: [
    { type: 'rect', height: '30px', width: '100%' },
    { type: 'rect', height: '200px', width: '100%' },
    ...([3, 2, 2, 2] as const).map((n) => Array.from({ length: n }, () => ({ type: 'text' as const, height: '30px' }))),
  ],
}

export const SKELETON_DEFAULT_ROW_COL: SkeletonRowCol = [1, 1, 1, { width: '70%' }]

function skeletonCssSize(value?: number | string): string | undefined {
  if (value == null || value === '') return undefined
  if (typeof value === 'number') return `${value}px`
  return String(value)
}

export function resolveSkeletonAvatarSize(size?: SkeletonSizeInput): string {
  if (typeof size === 'number') return `${size}px`
  if (typeof size === 'string' && /^\d+(\.\d+)?(px|%|rem|em)?$/.test(size.trim())) {
    return /[a-z%]$/i.test(size) ? size : `${size}px`
  }
  const token = normalizeSize(size)
  return AVATAR_SIZE_MAP[token]
}

export function resolveSkeletonAnimation(props: Partial<SkeletonBaseProps | SkeletonItemBaseProps>): ResolvedSkeletonAnimation {
  const explicit = props.animation
  if (explicit === 'none') return { active: false, mode: 'none' }
  if (explicit === 'gradient' || explicit === 'flashed') return { active: true, mode: explicit }

  if (props.active === false || props.animated === false) {
    return { active: false, mode: 'none' }
  }
  // 显式开启或默认开启（对齐现有 YP：active 默认 true）
  if (props.active === true || props.animated === true || (props.active == null && props.animated == null)) {
    return { active: true, mode: 'gradient' }
  }
  return { active: false, mode: 'none' }
}

function normalizeTitle(title: SkeletonBaseProps['title']): false | { width: string } {
  if (title === false) return false
  if (title == null || title === true) return { width: '40%' }
  return { width: skeletonCssSize(title.width) || '40%' }
}

function normalizeParagraph(
  paragraph: SkeletonBaseProps['paragraph'],
  rows?: number,
): false | { rows: number; widths: string[] } {
  if (paragraph === false) return false
  const cfg = paragraph === true || paragraph == null ? {} : paragraph
  const rowCount = cfg.rows ?? rows ?? 3
  const widthOpt = cfg.width
  const widths: string[] = []
  for (let i = 0; i < rowCount; i += 1) {
    if (Array.isArray(widthOpt)) {
      const w = widthOpt[i] ?? (i === rowCount - 1 ? '60%' : '100%')
      widths.push(skeletonCssSize(w) || '100%')
    } else if (widthOpt != null && i === rowCount - 1) {
      widths.push(skeletonCssSize(widthOpt) || '60%')
    } else if (i === rowCount - 1) {
      widths.push('60%')
    } else {
      widths.push('100%')
    }
  }
  return { rows: rowCount, widths }
}

function normalizeAvatar(avatar: SkeletonBaseProps['avatar']): false | { shape: SkeletonAvatarShape; size: string } {
  if (!avatar) return false
  if (avatar === true) return { shape: 'circle', size: AVATAR_SIZE_MAP.md }
  return {
    shape: avatar.shape === 'square' ? 'square' : 'circle',
    size: resolveSkeletonAvatarSize(avatar.size),
  }
}

export function resolveSkeletonStructure(props: Partial<SkeletonBaseProps>): ResolvedSkeletonStructure {
  const sharp = props.sharp === true
  const isRound = sharp ? false : props.round === true

  // Naive 单块：显式 text / circle，或仅给了宽高尺寸且无 classic/theme/rowCol
  const hasClassicHints =
    props.avatar != null ||
    props.title != null ||
    props.paragraph != null ||
    props.rows != null ||
    props.theme != null ||
    (props.rowCol != null && props.rowCol.length > 0)

  const wantsBlock =
    props.text === true ||
    props.circle === true ||
    ((props.width != null || props.height != null || props.size != null) && !hasClassicHints)

  if (wantsBlock) {
    const sizeRaw = props.size
    const sizeNum = typeof sizeRaw === 'number' ? sizeRaw : normalizeSize(sizeRaw)
    return {
      mode: 'block',
      block: {
        circle: props.circle === true,
        round: isRound,
        text: props.text === true,
        width: skeletonCssSize(props.width),
        height: skeletonCssSize(props.height),
        size: sizeNum,
      },
      avatar: false,
      title: false,
      paragraph: false,
      round: isRound,
    }
  }

  if (props.rowCol && props.rowCol.length) {
    return {
      mode: 'rowCol',
      rowCol: props.rowCol,
      avatar: false,
      title: false,
      paragraph: false,
      round: isRound,
    }
  }

  if (props.theme) {
    return {
      mode: 'preset',
      theme: props.theme,
      rowCol: SKELETON_THEME_MAP[props.theme] || SKELETON_DEFAULT_ROW_COL,
      avatar: false,
      title: false,
      paragraph: false,
      round: isRound,
    }
  }

  // Classic Ant / EP：avatar + title + paragraph
  const avatar = normalizeAvatar(props.avatar)
  // EP 默认无 avatar，有 title+rows；我们默认 title/paragraph true 对齐现有与 Ant
  const title = normalizeTitle(props.title !== undefined ? props.title : true)
  const paragraph = normalizeParagraph(
    props.paragraph !== undefined ? props.paragraph : true,
    props.rows,
  )

  return {
    mode: 'classic',
    avatar,
    title,
    paragraph,
    round: isRound,
  }
}

export function resolveSkeletonControl(props: Partial<SkeletonBaseProps>): ResolvedSkeletonControl {
  const count = Math.max(1, Number(props.count ?? props.repeat ?? 1) || 1)
  const loading = props.loading !== false

  let throttle: SkeletonThrottleOptions = {}
  if (typeof props.throttle === 'number') {
    throttle = { leading: props.throttle }
  } else if (props.throttle && typeof props.throttle === 'object') {
    throttle = { ...props.throttle }
  }
  if (props.delay != null && props.delay > 0 && throttle.leading == null) {
    throttle.leading = props.delay
  }

  return { loading, count, throttle }
}

export function resolveSkeletonRowCol(props: Partial<SkeletonBaseProps>): SkeletonRowCol | null {
  const structure = resolveSkeletonStructure(props)
  if (structure.mode === 'rowCol' || structure.mode === 'preset') {
    return structure.rowCol || SKELETON_DEFAULT_ROW_COL
  }
  return null
}

/** 将 rowCol 项规范为对象数组 */
export function normalizeSkeletonCols(cols: SkeletonRowColItem): SkeletonRowColObj[] {
  if (typeof cols === 'number') {
    return Array.from({ length: cols }, () => ({ type: 'text' as const }))
  }
  if (Array.isArray(cols)) {
    return cols.map((c) => (typeof c === 'number' ? { type: 'text' as const } : { type: 'text' as const, ...c }))
  }
  return [{ type: 'text', ...cols }]
}

export function skeletonColStyle(obj: SkeletonRowColObj): Record<string, string> {
  const style: Record<string, string> = {}
  const size = skeletonCssSize(obj.size)
  if (size) {
    style.width = size
    style.height = size
  }
  const w = skeletonCssSize(obj.width)
  const h = skeletonCssSize(obj.height)
  if (w) style.width = w
  if (h) style.height = h
  const mr = skeletonCssSize(obj.marginRight)
  const ml = skeletonCssSize(obj.marginLeft)
  const m = skeletonCssSize(obj.margin)
  if (mr) style.marginRight = mr
  if (ml) style.marginLeft = ml
  if (m) style.margin = m
  return style
}

export function resolveSkeletonItemVariant(props: Partial<SkeletonItemBaseProps>): SkeletonItemVariant {
  if (props.circle || props.shape === 'circle') return 'circle'
  if (props.variant) return props.variant
  if (props.shape === 'round') return 'button'
  return 'text'
}

export function skeletonItemClassName(
  props?: Partial<SkeletonItemBaseProps>,
  extra?: string,
): string {
  const variant = resolveSkeletonItemVariant(props || {})
  const anim = resolveSkeletonAnimation(props || {})
  const sizeToken =
    props?.size != null && typeof props.size !== 'number' ? normalizeSize(props.size) : undefined

  return cx(
    'yp-skeleton-item',
    `yp-skeleton-item--${variant}`,
    anim.active && 'yp-skeleton-item--active',
    anim.mode !== 'none' && anim.active && `yp-skeleton-item--animation-${anim.mode}`,
    (props?.round || props?.shape === 'round') && 'yp-skeleton-item--round',
    props?.block && 'yp-skeleton-item--block',
    sizeToken && `yp-skeleton-item--${sizeToken}`,
    props?.className,
    props?.customClass,
    extra,
  )
}

export function skeletonItemStyle(props?: Partial<SkeletonItemBaseProps>): Record<string, string> {
  const style: Record<string, string> = {}
  const w = skeletonCssSize(props?.width)
  const h = skeletonCssSize(props?.height)
  if (w) style.width = w
  if (h) style.height = h
  if (typeof props?.size === 'number') {
    style.width = `${props.size}px`
    style.height = `${props.size}px`
  }
  return style
}

export function skeletonClassName(props?: Partial<SkeletonBaseProps>, extra?: string): string {
  const anim = resolveSkeletonAnimation(props || {})
  const structure = resolveSkeletonStructure(props || {})
  return cx(
    'yp-skeleton',
    anim.active && 'yp-skeleton--active',
    anim.mode !== 'none' && anim.active && `yp-skeleton--animation-${anim.mode}`,
    structure.round && 'yp-skeleton--round',
    structure.mode === 'block' && 'yp-skeleton--block',
    structure.avatar && 'yp-skeleton--with-avatar',
    props?.loading === false && 'yp-skeleton--loaded',
    props?.className,
    props?.customClass,
    extra,
  )
}

/**
 * 根据 loading + throttle 计算是否应显示骨架。
 * 调用方需在 loading 变化时配合定时器使用；此处仅做无副作用解析。
 */
export function resolveThrottleOptions(props: Partial<SkeletonBaseProps>): Required<Pick<SkeletonThrottleOptions, 'leading' | 'trailing'>> & {
  initVal: boolean
} {
  const { throttle } = resolveSkeletonControl(props)
  return {
    leading: throttle.leading ?? 0,
    trailing: throttle.trailing ?? 0,
    initVal: throttle.initVal ?? false,
  }
}
