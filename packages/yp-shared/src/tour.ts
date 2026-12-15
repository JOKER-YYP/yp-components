import { cx } from './common'

/**
 * Tour 漫游引导能力并集
 * - Ant Design Tour：open / current / steps / mask / arrow / placement / type / gap /
 *   scrollIntoViewOptions / onClose / onFinish / onChange / indicatorsRender…
 * - Element Plus Tour：v-model / v-model:current / show-arrow / mask / gap / type /
 *   show-close / close-on-press-escape / target-area-clickable / TourStep
 * - TDesign Guide：current / steps / mode(popup|dialog) / showOverlay /
 *   highlightPadding / hidePrev|Skip|Counter / onSkip / onFinish…
 * - Naive UI：暂无正式发布（社区 Guide PR）；本库以 Ant/EP/TD 为主
 * @see https://ant.design/components/tour
 * @see https://element-plus.org/zh-CN/component/tour
 * @see https://tdesign.tencent.com/vue-next/components/guide
 */

export type TourPlacement =
  | 'center'
  | 'top'
  | 'topLeft'
  | 'topRight'
  | 'bottom'
  | 'bottomLeft'
  | 'bottomRight'
  | 'left'
  | 'leftTop'
  | 'leftBottom'
  | 'right'
  | 'rightTop'
  | 'rightBottom'

export type TourType = 'default' | 'primary'
export type TourMode = 'popup' | 'dialog'

export type TourTarget =
  | string
  | HTMLElement
  | (() => HTMLElement | null | undefined)
  | null
  | undefined

export interface TourGap {
  offset?: number | [number, number]
  radius?: number
}

export interface TourButtonProps {
  children?: string
  disabled?: boolean
}

export interface TourStepBase {
  /** 目标元素（Ant / EP）；空则居中 */
  target?: TourTarget
  /** TD element 别名 */
  element?: TourTarget
  title?: string
  description?: string
  /** TD body 别名 → description */
  body?: string
  placement?: TourPlacement
  mask?: boolean | { color?: string }
  type?: TourType
  arrow?: boolean
  showArrow?: boolean
  /** 封面图 URL */
  cover?: string
  nextButtonProps?: TourButtonProps
  prevButtonProps?: TourButtonProps
  skipButtonProps?: TourButtonProps
  finishButtonProps?: TourButtonProps
  mode?: TourMode
  highlightPadding?: number
}

export interface TourBaseProps {
  steps?: TourStepBase[]
  /**
   * 是否打开（Ant open / EP v-model）
   * @default false
   */
  open?: boolean
  /** EP v-model 别名 */
  modelValue?: boolean
  /** 可见别名 */
  visible?: boolean
  /** 当前步骤（受控） */
  current?: number
  /** 非受控默认步骤（TD defaultCurrent） */
  defaultCurrent?: number
  /**
   * 遮罩（Ant / EP）；TD showOverlay
   * @default true
   */
  mask?: boolean | { color?: string }
  showOverlay?: boolean
  /**
   * 箭头
   * @default true
   */
  arrow?: boolean
  showArrow?: boolean
  placement?: TourPlacement
  type?: TourType
  /**
   * TD：popup 跟随目标；dialog 居中弹层
   * @default 'popup'
   */
  mode?: TourMode
  zIndex?: number
  gap?: number | TourGap
  highlightPadding?: number
  scrollIntoViewOptions?: boolean | ScrollIntoViewOptions
  /**
   * 显示关闭按钮
   * @default true
   */
  showClose?: boolean
  closeIcon?: boolean | string
  /**
   * ESC 关闭
   * @default true
   */
  closeOnPressEscape?: boolean
  keyboard?: boolean
  /**
   * 高亮区是否可点击（EP）；Ant disabledInteraction 取反
   * @default true
   */
  targetAreaClickable?: boolean
  disabledInteraction?: boolean
  hidePrev?: boolean
  hideSkip?: boolean
  hideCounter?: boolean
  nextButtonProps?: TourButtonProps
  prevButtonProps?: TourButtonProps
  skipButtonProps?: TourButtonProps
  finishButtonProps?: TourButtonProps
}

export function resolveTourOpen(
  props: Pick<TourBaseProps, 'open' | 'modelValue' | 'visible'>,
): boolean {
  if (props.open != null) return !!props.open
  if (props.modelValue != null) return !!props.modelValue
  if (props.visible != null) return !!props.visible
  return false
}

export function resolveTourMask(
  props: Pick<TourBaseProps, 'mask' | 'showOverlay'>,
  step?: Pick<TourStepBase, 'mask'>,
): boolean {
  if (step?.mask === false) return false
  if (step?.mask === true || typeof step?.mask === 'object') return true
  // mask / showOverlay 同义；默认开启。showOverlay 需在组件 withDefaults 里设为 undefined，
  // 否则 Vue 会把未传的 Boolean prop 推导成 false 而误关遮罩。
  if (props.mask === false || props.showOverlay === false) return false
  return true
}

export function resolveTourMaskColor(
  props: Pick<TourBaseProps, 'mask'>,
  step?: Pick<TourStepBase, 'mask'>,
): string {
  if (step?.mask && typeof step.mask === 'object' && step.mask.color) {
    return step.mask.color
  }
  if (props.mask && typeof props.mask === 'object' && props.mask.color) {
    return props.mask.color
  }
  return 'rgba(0, 0, 0, 0.45)'
}

export function resolveTourArrow(
  props: Pick<TourBaseProps, 'arrow' | 'showArrow'>,
  step?: Pick<TourStepBase, 'arrow' | 'showArrow'>,
): boolean {
  if (step?.arrow === false || step?.showArrow === false) return false
  if (step?.arrow === true || step?.showArrow === true) return true
  if (props.arrow === false || props.showArrow === false) return false
  return true
}

export function resolveTourType(
  props: Pick<TourBaseProps, 'type'>,
  step?: Pick<TourStepBase, 'type'>,
): TourType {
  return step?.type ?? props.type ?? 'default'
}

export function resolveTourMode(
  props: Pick<TourBaseProps, 'mode'>,
  step?: Pick<TourStepBase, 'mode'>,
): TourMode {
  return step?.mode ?? props.mode ?? 'popup'
}

export function resolveTourPlacement(
  props: Pick<TourBaseProps, 'placement'>,
  step?: Pick<TourStepBase, 'placement'>,
  hasTarget = true,
): TourPlacement {
  if (!hasTarget) return 'center'
  return step?.placement ?? props.placement ?? 'bottom'
}

export function resolveTourGap(
  props: Pick<TourBaseProps, 'gap' | 'highlightPadding'>,
  step?: Pick<TourStepBase, 'highlightPadding'>,
): { offsetX: number; offsetY: number; radius: number } {
  const padding = step?.highlightPadding ?? props.highlightPadding
  if (typeof props.gap === 'number') {
    return { offsetX: props.gap, offsetY: props.gap, radius: 2 }
  }
  if (props.gap && typeof props.gap === 'object') {
    const off = props.gap.offset
    if (Array.isArray(off)) {
      return {
        offsetX: off[0] ?? 6,
        offsetY: off[1] ?? 6,
        radius: props.gap.radius ?? 2,
      }
    }
    const n = off ?? padding ?? 6
    return { offsetX: n, offsetY: n, radius: props.gap.radius ?? 2 }
  }
  const n = padding ?? 6
  return { offsetX: n, offsetY: n, radius: 2 }
}

export function resolveTourTargetClickable(
  props: Pick<TourBaseProps, 'targetAreaClickable' | 'disabledInteraction'>,
): boolean {
  if (props.disabledInteraction === true) return false
  if (props.targetAreaClickable === false) return false
  return true
}

export function resolveTourStepDescription(
  step?: Pick<TourStepBase, 'description' | 'body'>,
): string | undefined {
  return step?.description ?? step?.body
}

export function resolveTourTargetEl(step?: TourStepBase): HTMLElement | null {
  if (!step || typeof document === 'undefined') return null
  const raw = step.target ?? step.element
  if (!raw) return null
  if (typeof raw === 'string') {
    try {
      return document.querySelector(raw)
    } catch {
      return null
    }
  }
  if (typeof raw === 'function') {
    try {
      return raw() ?? null
    } catch {
      return null
    }
  }
  if (raw instanceof HTMLElement) return raw
  return null
}

export interface TourRect {
  top: number
  left: number
  width: number
  height: number
  bottom: number
  right: number
}

export function getTourTargetRect(
  el: HTMLElement | null,
  gap: { offsetX: number; offsetY: number },
): TourRect | null {
  if (!el) return null
  const r = el.getBoundingClientRect()
  if (r.width <= 0 && r.height <= 0) return null
  return {
    top: r.top - gap.offsetY,
    left: r.left - gap.offsetX,
    width: r.width + gap.offsetX * 2,
    height: r.height + gap.offsetY * 2,
    bottom: r.bottom + gap.offsetY,
    right: r.right + gap.offsetX,
  }
}

/**
 * 全屏遮罩镂空：用 clip-path 挖掉目标区域，避免 box-shadow 被裁切
 */
export function computeTourMaskClipPath(
  hole: TourRect | null,
  radius = 2,
): string | undefined {
  if (!hole) return undefined
  const { top, left, width, height } = hole
  const right = left + width
  const bottom = top + height
  // 外框顺时针，内框逆时针形成洞
  // 圆角用近似直线洞即可（引导高亮以矩形为主）
  void radius
  return [
    'polygon(evenodd,',
    '0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%,',
    `${left}px ${top}px,`,
    `${left}px ${bottom}px,`,
    `${right}px ${bottom}px,`,
    `${right}px ${top}px,`,
    `${left}px ${top}px`,
    ')',
  ].join(' ')
}

const PANEL_GAP = 12

export function computeTourPanelPosition(
  placement: TourPlacement,
  target: TourRect | null,
  panel: { width: number; height: number },
): { top: number; left: number; transform?: string } {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768
  const pw = panel.width || 280
  const ph = panel.height || 140

  if (!target || placement === 'center') {
    return {
      top: Math.max(16, (vh - ph) / 2),
      left: Math.max(16, (vw - pw) / 2),
    }
  }

  let top = target.bottom + PANEL_GAP
  let left = target.left

  switch (placement) {
    case 'top':
      top = target.top - ph - PANEL_GAP
      left = target.left + target.width / 2 - pw / 2
      break
    case 'topLeft':
      top = target.top - ph - PANEL_GAP
      left = target.left
      break
    case 'topRight':
      top = target.top - ph - PANEL_GAP
      left = target.right - pw
      break
    case 'bottom':
      top = target.bottom + PANEL_GAP
      left = target.left + target.width / 2 - pw / 2
      break
    case 'bottomLeft':
      top = target.bottom + PANEL_GAP
      left = target.left
      break
    case 'bottomRight':
      top = target.bottom + PANEL_GAP
      left = target.right - pw
      break
    case 'left':
      top = target.top + target.height / 2 - ph / 2
      left = target.left - pw - PANEL_GAP
      break
    case 'leftTop':
      top = target.top
      left = target.left - pw - PANEL_GAP
      break
    case 'leftBottom':
      top = target.bottom - ph
      left = target.left - pw - PANEL_GAP
      break
    case 'right':
      top = target.top + target.height / 2 - ph / 2
      left = target.right + PANEL_GAP
      break
    case 'rightTop':
      top = target.top
      left = target.right + PANEL_GAP
      break
    case 'rightBottom':
      top = target.bottom - ph
      left = target.right + PANEL_GAP
      break
    default:
      break
  }

  top = Math.min(Math.max(8, top), vh - ph - 8)
  left = Math.min(Math.max(8, left), vw - pw - 8)
  return { top, left }
}

export function tourArrowPlacementClass(placement: TourPlacement): string {
  if (placement === 'center') return ''
  if (placement.startsWith('top')) return 'yp-tour__arrow--bottom'
  if (placement.startsWith('bottom')) return 'yp-tour__arrow--top'
  if (placement.startsWith('left')) return 'yp-tour__arrow--right'
  if (placement.startsWith('right')) return 'yp-tour__arrow--left'
  return 'yp-tour__arrow--top'
}

export function tourClassName(
  options?: {
    type?: TourType
    mode?: TourMode
    open?: boolean
  },
  extra?: string,
): string {
  return cx(
    'yp-tour',
    options?.open && 'yp-tour--open',
    options?.type === 'primary' && 'yp-tour--primary',
    options?.mode === 'dialog' && 'yp-tour--dialog',
    extra,
  )
}

export function clampTourCurrent(current: number, total: number): number {
  if (total <= 0) return 0
  return Math.min(Math.max(0, current), total - 1)
}
