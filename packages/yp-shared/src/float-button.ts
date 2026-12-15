import { cx, type ComponentTheme } from './common'

/**
 * FloatButton 悬浮按钮能力并集
 * - Ant Design：shape / type / icon / description|content / tooltip / href / target /
 *   badge / disabled / htmlType / Group(trigger/open/placement/closeIcon)
 * - Element Plus：无独立 FloatButton（可用 Affix+Button；本库以 Ant/Naive 为主）
 * - TDesign Mobile Fab：icon / text / style 定位 / draggable(可选)
 * - Naive UI：shape / type / width/height / left|right|top|bottom / position /
 *   menuTrigger / showMenu / description / menu 插槽
 * @see https://ant.design/components/float-button
 * @see https://www.naiveui.com/zh-CN/os-theme/components/float-button
 * @see https://tdesign.tencent.com/mobile-vue/components/fab
 */

export type FloatButtonShape = 'circle' | 'square'
export type FloatButtonType = 'default' | 'primary' | ComponentTheme
export type FloatButtonTrigger = 'click' | 'hover'
export type FloatButtonPlacement = 'top' | 'bottom' | 'left' | 'right'
export type FloatButtonPosition = 'fixed' | 'absolute' | 'relative'
/** 贴边吸附模式：默认左右；可配上下或四边 */
export type FloatButtonMagnet =
  | boolean
  | 'x'
  | 'y'
  | 'xy'
  | 'both'
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'

export interface FloatButtonBaseProps {
  /**
   * 形状
   * @default 'circle'
   */
  shape?: FloatButtonShape
  /**
   * 类型 / 主题
   * @default 'default'
   */
  type?: FloatButtonType
  href?: string
  target?: string
  /** Ant：描述文案（方形时展示）；也作无障碍 title */
  description?: string
  /** Ant：content 别名 → description */
  content?: string
  /** TD：text 别名 → description */
  text?: string
  tooltip?: string
  /** 徽标数字；true 表示圆点 */
  badge?: number | boolean
  disabled?: boolean
  htmlType?: 'button' | 'submit' | 'reset'
  /**
   * 定位方式（Naive）
   * @default 'fixed'
   */
  position?: FloatButtonPosition
  left?: number | string
  right?: number | string
  top?: number | string
  bottom?: number | string
  width?: number | string
  height?: number | string
  /**
   * 是否可拖拽（TD Fab）
   * - true / 'all'：自由拖动
   * - 'horizontal' / 'vertical'：单轴
   * - false：不可拖
   * @default false
   */
  draggable?: boolean | 'all' | 'horizontal' | 'vertical'
  /**
   * 松手后贴边吸附（可开关）
   * - true / 'x'：左右贴边（默认）
   * - 'y'：上下贴边
   * - 'xy' / 'both'：左右 + 上下同时吸附
   * - 'left' | 'right' | 'top' | 'bottom'：只吸指定边
   * - false：不吸附
   * @default true（开启 draggable 时，等同 'x'）
   */
  magnet?: FloatButtonMagnet
  /** magnet 别名 */
  adsorb?: FloatButtonMagnet
  /**
   * 贴边距离（px）
   * @default 16
   */
  magnetDistance?: number
  adsorbOffset?: number
  edgeOffset?: number
  /**
   * 内容区内边距限制，避免拖出容器
   * number：四边同距；[x,y]；或 { left,right,top,bottom }
   * @default 0
   */
  bounds?: number | [number, number] | FloatButtonBounds
  xBounds?: [number, number]
  yBounds?: [number, number]
}

export interface FloatButtonBounds {
  left?: number
  right?: number
  top?: number
  bottom?: number
}

export interface FloatButtonGroupBaseProps {
  shape?: FloatButtonShape
  type?: FloatButtonType
  /**
   * 菜单触发（Ant trigger / Naive menuTrigger）
   * 未设置时为平铺按钮组
   */
  trigger?: FloatButtonTrigger
  menuTrigger?: FloatButtonTrigger
  /** Ant：受控展开 */
  open?: boolean
  /** Naive：受控展开别名 */
  showMenu?: boolean
  /**
   * 子菜单弹出方向（Ant placement）
   * @default 'top'
   */
  placement?: FloatButtonPlacement
  position?: FloatButtonPosition
  left?: number | string
  right?: number | string
  top?: number | string
  bottom?: number | string
}

export const FLOAT_BUTTON_GROUP_KEY = 'ypFloatButtonGroup'

export interface FloatButtonGroupContext {
  shape: FloatButtonShape
  type: FloatButtonType
}

export function resolveFloatButtonShape(shape?: FloatButtonShape): FloatButtonShape {
  return shape === 'square' ? 'square' : 'circle'
}

export function resolveFloatButtonType(type?: FloatButtonType): string {
  if (!type || type === 'default') return 'default'
  return type
}

export function resolveFloatButtonTrigger(
  props: Pick<FloatButtonGroupBaseProps, 'trigger' | 'menuTrigger'>,
): FloatButtonTrigger | undefined {
  return props.trigger ?? props.menuTrigger
}

export function resolveFloatButtonPlacement(
  placement?: FloatButtonPlacement,
): FloatButtonPlacement {
  if (
    placement === 'left' ||
    placement === 'right' ||
    placement === 'bottom' ||
    placement === 'top'
  ) {
    return placement
  }
  return 'top'
}

export function resolveFloatButtonPosition(
  position?: FloatButtonPosition,
): FloatButtonPosition {
  if (position === 'absolute' || position === 'relative' || position === 'fixed') {
    return position
  }
  return 'fixed'
}

export function resolveFloatButtonDescription(
  props: Pick<FloatButtonBaseProps, 'description' | 'content' | 'text'>,
): string | undefined {
  const raw = props.description ?? props.content ?? props.text
  if (raw == null || raw === '') return undefined
  return String(raw)
}

export function formatCssLength(value?: number | string): string | undefined {
  if (value == null || value === '') return undefined
  return typeof value === 'number' ? `${value}px` : String(value)
}

export function floatButtonPositionStyle(
  props: Pick<
    FloatButtonBaseProps,
    'position' | 'left' | 'right' | 'top' | 'bottom' | 'width' | 'height'
  >,
  options?: { inGroup?: boolean },
): Record<string, string> {
  const style: Record<string, string> = {}
  if (!options?.inGroup) {
    style.position = resolveFloatButtonPosition(props.position)
    const left = formatCssLength(props.left)
    const right = formatCssLength(props.right)
    const top = formatCssLength(props.top)
    const bottom = formatCssLength(props.bottom)
    if (left != null) style.left = left
    if (right != null) style.right = right
    if (top != null) style.top = top
    if (bottom != null) style.bottom = bottom
    // 未指定四周时给默认右下角（对齐 Ant / Naive 常见用法）
    if (left == null && right == null && top == null && bottom == null) {
      style.right = '24px'
      style.bottom = '48px'
    }
  } else {
    style.position = 'relative'
  }
  const width = formatCssLength(props.width)
  const height = formatCssLength(props.height)
  if (width != null) style.width = width
  if (height != null) {
    style.height = height
    style.minHeight = height
  }
  return style
}

export function floatButtonGroupPositionStyle(
  props: Pick<
    FloatButtonGroupBaseProps,
    'position' | 'left' | 'right' | 'top' | 'bottom'
  >,
): Record<string, string> {
  const style: Record<string, string> = {
    position: resolveFloatButtonPosition(props.position),
  }
  const left = formatCssLength(props.left)
  const right = formatCssLength(props.right)
  const top = formatCssLength(props.top)
  const bottom = formatCssLength(props.bottom)
  if (left != null) style.left = left
  if (right != null) style.right = right
  if (top != null) style.top = top
  if (bottom != null) style.bottom = bottom
  if (left == null && right == null && top == null && bottom == null) {
    style.right = '24px'
    style.bottom = '48px'
  }
  return style
}

/** 判断是否显式传入 open / showMenu（避免 Boolean prop 默认 false） */
export function isFloatButtonOpenControlled(
  vnodeProps: Record<string, unknown> | null | undefined,
): boolean {
  if (!vnodeProps) return false
  return (
    'open' in vnodeProps ||
    'showMenu' in vnodeProps ||
    'onUpdate:open' in vnodeProps ||
    'onUpdate:showMenu' in vnodeProps
  )
}

export function isFloatButtonMenuOpen(
  props: Pick<FloatButtonGroupBaseProps, 'open' | 'showMenu'>,
  uncontrolled: boolean,
  controlled?: boolean,
): boolean {
  if (controlled) {
    if (props.open !== undefined) return !!props.open
    if (props.showMenu !== undefined) return !!props.showMenu
  } else if (controlled === undefined) {
    // 兼容旧调用：仅当值真正传入时（非 Boolean 假默认）——优先 uncontrolled
    if (props.open === true || props.showMenu === true) return true
    if (props.open === false || props.showMenu === false) {
      // 可能是受控关闭，也可能是 Boolean 默认；调用方应传 controlled
    }
  }
  return uncontrolled
}

export function resolveFloatButtonDraggable(
  draggable?: FloatButtonBaseProps['draggable'],
): false | 'all' | 'horizontal' | 'vertical' {
  if (draggable === false || draggable == null) return false
  if (draggable === 'horizontal' || draggable === 'vertical') return draggable
  return 'all'
}

export type FloatButtonMagnetMode =
  | false
  | 'x'
  | 'y'
  | 'xy'
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'

export function resolveFloatButtonMagnet(
  props: Pick<FloatButtonBaseProps, 'magnet' | 'adsorb' | 'draggable'>,
): FloatButtonMagnetMode {
  const raw = props.magnet ?? props.adsorb
  if (raw === false) return false
  if (
    raw === 'left' ||
    raw === 'right' ||
    raw === 'top' ||
    raw === 'bottom' ||
    raw === 'x' ||
    raw === 'y'
  ) {
    return raw
  }
  if (raw === 'xy' || raw === 'both') return 'xy'
  if (raw === true) return 'x'
  // 开启拖拽时默认左右吸附
  return resolveFloatButtonDraggable(props.draggable) ? 'x' : false
}

export function resolveFloatButtonMagnetDistance(
  props: Pick<FloatButtonBaseProps, 'magnetDistance' | 'adsorbOffset' | 'edgeOffset'>,
): number {
  const raw = props.magnetDistance ?? props.adsorbOffset ?? props.edgeOffset
  if (raw == null || !Number.isFinite(raw)) return 16
  return Math.max(0, raw)
}

export function resolveFloatButtonBounds(
  props: Pick<FloatButtonBaseProps, 'bounds' | 'xBounds' | 'yBounds'>,
): Required<FloatButtonBounds> {
  let left = 0
  let right = 0
  let top = 0
  let bottom = 0
  const b = props.bounds
  if (typeof b === 'number' && Number.isFinite(b)) {
    left = right = top = bottom = Math.max(0, b)
  } else if (Array.isArray(b)) {
    left = right = Math.max(0, Number(b[0]) || 0)
    top = bottom = Math.max(0, Number(b[1]) || 0)
  } else if (b && typeof b === 'object') {
    left = Math.max(0, b.left ?? 0)
    right = Math.max(0, b.right ?? 0)
    top = Math.max(0, b.top ?? 0)
    bottom = Math.max(0, b.bottom ?? 0)
  }
  if (props.xBounds) {
    left = Math.max(0, Number(props.xBounds[0]) || 0)
    right = Math.max(0, Number(props.xBounds[1]) || 0)
  }
  if (props.yBounds) {
    top = Math.max(0, Number(props.yBounds[0]) || 0)
    bottom = Math.max(0, Number(props.yBounds[1]) || 0)
  }
  return { left, right, top, bottom }
}

export interface FloatButtonDragPoint {
  left: number
  top: number
}

export interface FloatButtonDragArea {
  width: number
  height: number
}

/** 将按钮左上角坐标限制在容器内（含 bounds） */
export function clampFloatButtonPoint(
  point: FloatButtonDragPoint,
  button: { width: number; height: number },
  area: FloatButtonDragArea,
  bounds: Required<FloatButtonBounds>,
): FloatButtonDragPoint {
  const minX = bounds.left
  const maxX = Math.max(minX, area.width - button.width - bounds.right)
  const minY = bounds.top
  const maxY = Math.max(minY, area.height - button.height - bounds.bottom)
  return {
    left: Math.min(maxX, Math.max(minX, point.left)),
    top: Math.min(maxY, Math.max(minY, point.top)),
  }
}

/** 松手后贴边：默认左右；可配上下或四边 */
export function magnetFloatButtonPoint(
  point: FloatButtonDragPoint,
  button: { width: number; height: number },
  area: FloatButtonDragArea,
  magnet: FloatButtonMagnetMode,
  distance: number,
  bounds: Required<FloatButtonBounds>,
): FloatButtonDragPoint {
  if (!magnet) {
    return clampFloatButtonPoint(point, button, area, bounds)
  }

  const snapX =
    magnet === 'x' ||
    magnet === 'xy' ||
    magnet === 'left' ||
    magnet === 'right'
  const snapY =
    magnet === 'y' ||
    magnet === 'xy' ||
    magnet === 'top' ||
    magnet === 'bottom'

  let left = point.left
  let top = point.top
  const nextBounds = { ...bounds }

  if (snapX) {
    const edgeX = Math.max(distance, bounds.left, bounds.right)
    const centerX = point.left + button.width / 2
    if (magnet === 'left') left = edgeX
    else if (magnet === 'right') left = area.width - button.width - edgeX
    else {
      left =
        centerX < area.width / 2 ? edgeX : area.width - button.width - edgeX
    }
    nextBounds.left = Math.max(
      bounds.left,
      magnet === 'right' ? bounds.left : edgeX,
    )
    nextBounds.right = Math.max(
      bounds.right,
      magnet === 'left' ? bounds.right : edgeX,
    )
  }

  if (snapY) {
    const edgeY = Math.max(distance, bounds.top, bounds.bottom)
    const centerY = point.top + button.height / 2
    if (magnet === 'top') top = edgeY
    else if (magnet === 'bottom') top = area.height - button.height - edgeY
    else {
      top =
        centerY < area.height / 2
          ? edgeY
          : area.height - button.height - edgeY
    }
    nextBounds.top = Math.max(
      bounds.top,
      magnet === 'bottom' ? bounds.top : edgeY,
    )
    nextBounds.bottom = Math.max(
      bounds.bottom,
      magnet === 'top' ? bounds.bottom : edgeY,
    )
  }

  return clampFloatButtonPoint({ left, top }, button, area, nextBounds)
}

export function getFloatButtonDragArea(
  el: HTMLElement,
  position: FloatButtonPosition,
): FloatButtonDragArea {
  if (position === 'fixed' || typeof document === 'undefined') {
    return {
      width: window.innerWidth || document.documentElement.clientWidth,
      height: window.innerHeight || document.documentElement.clientHeight,
    }
  }
  const parent = el.offsetParent as HTMLElement | null
  if (parent) {
    return { width: parent.clientWidth, height: parent.clientHeight }
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

export function floatButtonClassName(
  options?: {
    shape?: FloatButtonShape
    type?: FloatButtonType
    disabled?: boolean
    hasDescription?: boolean
    draggable?: boolean
    dragging?: boolean
  },
  extra?: string,
): string {
  const shape = resolveFloatButtonShape(options?.shape)
  const type = resolveFloatButtonType(options?.type)
  return cx(
    'yp-float-btn',
    shape === 'square' && 'yp-float-btn--square',
    type !== 'default' && `yp-float-btn--${type}`,
    options?.disabled && 'yp-float-btn--disabled',
    options?.hasDescription && 'yp-float-btn--desc',
    options?.draggable && 'yp-float-btn--draggable',
    options?.dragging && 'yp-float-btn--dragging',
    extra,
  )
}

export function floatButtonGroupClassName(
  options?: {
    shape?: FloatButtonShape
    placement?: FloatButtonPlacement
    open?: boolean
    menuMode?: boolean
  },
  extra?: string,
): string {
  const placement = resolveFloatButtonPlacement(options?.placement)
  return cx(
    'yp-float-btn-group',
    options?.shape === 'square' && 'yp-float-btn-group--square',
    options?.menuMode && 'yp-float-btn-group--menu',
    options?.menuMode && `yp-float-btn-group--${placement}`,
    options?.open && 'yp-float-btn-group--open',
    extra,
  )
}
