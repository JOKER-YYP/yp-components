import { cx } from './common'
import type { OverlayPlacement, OverlayTrigger } from './overlay'

/** EP / Naive 边角；Ant camelCase 别名 */
export type TooltipPlacement =
  | OverlayPlacement
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end'
  | 'left-start'
  | 'left-end'
  | 'right-start'
  | 'right-end'
  | 'topLeft'
  | 'topRight'
  | 'bottomLeft'
  | 'bottomRight'
  | 'leftTop'
  | 'leftBottom'
  | 'rightTop'
  | 'rightBottom'

export type TooltipTrigger = OverlayTrigger | 'contextmenu' | 'manual'

/** EP effect；别名 theme */
export type TooltipEffect = 'dark' | 'light'

/**
 * Tooltip 配置并集：
 * Element Plus / Ant Design / TDesign / Naive UI 文字提示常用能力。
 */
export interface TooltipBaseProps {
  /** Ant / TD / Naive；EP 常用 content */
  title?: string
  /** EP content（别名 title） */
  content?: string
  placement?: TooltipPlacement
  trigger?: TooltipTrigger
  /** 受控展开：Ant open；EP visible；Naive show */
  open?: boolean | null
  visible?: boolean | null
  show?: boolean | null
  defaultOpen?: boolean
  defaultShow?: boolean
  disabled?: boolean
  /** Ant mouseEnterDelay（秒也可传，见 resolve）；EP show-after；Naive delay（ms） */
  mouseEnterDelay?: number
  showAfter?: number
  delay?: number
  /** Ant mouseLeaveDelay；EP hide-after；Naive duration（ms） */
  mouseLeaveDelay?: number
  hideAfter?: number
  duration?: number
  /** EP effect；别名 theme */
  effect?: TooltipEffect
  theme?: TooltipEffect
  /** Ant color：自定义背景色 */
  color?: string
  /** EP show-arrow / Ant arrow / Naive showArrow */
  showArrow?: boolean
  arrow?: boolean
  /** EP enterable；Naive keep-alive-on-hover */
  enterable?: boolean
  keepAliveOnHover?: boolean
  /** 与触发器间距（px），默认 8 */
  offset?: number
  /** EP popper-class；Ant overlayClassName */
  popperClass?: string
  overlayClassName?: string
  destroyOnHide?: boolean
  destroyTooltipOnHide?: boolean
}

export function resolveTooltipTitle(
  props: Pick<TooltipBaseProps, 'title' | 'content'>,
): string {
  if (props.title != null && props.title !== '') return String(props.title)
  if (props.content != null && props.content !== '') return String(props.content)
  return ''
}

export function resolveTooltipTrigger(trigger?: TooltipTrigger): TooltipTrigger {
  return trigger ?? 'hover'
}

export function resolveTooltipEffect(
  props: Pick<TooltipBaseProps, 'effect' | 'theme'>,
): TooltipEffect {
  return props.effect ?? props.theme ?? 'dark'
}

export function resolveTooltipShowArrow(
  props: Pick<TooltipBaseProps, 'showArrow' | 'arrow'>,
): boolean {
  if (props.showArrow != null) return Boolean(props.showArrow)
  if (props.arrow != null) return Boolean(props.arrow)
  return true
}

export function resolveTooltipEnterable(
  props: Pick<TooltipBaseProps, 'enterable' | 'keepAliveOnHover'>,
): boolean {
  if (props.enterable != null) return Boolean(props.enterable)
  if (props.keepAliveOnHover != null) return Boolean(props.keepAliveOnHover)
  return true
}

export function resolveTooltipDestroyOnHide(
  props: Pick<TooltipBaseProps, 'destroyOnHide' | 'destroyTooltipOnHide'>,
): boolean {
  return Boolean(props.destroyOnHide ?? props.destroyTooltipOnHide)
}

/** 统一为毫秒；Ant 秒值（通常 < 10）自动换算 */
export function resolveTooltipEnterDelay(
  props: Pick<TooltipBaseProps, 'mouseEnterDelay' | 'showAfter' | 'delay'>,
): number {
  const raw = props.mouseEnterDelay ?? props.showAfter ?? props.delay ?? 0
  if (raw > 0 && raw < 10) return Math.round(raw * 1000)
  return Math.max(0, raw)
}

export function resolveTooltipLeaveDelay(
  props: Pick<TooltipBaseProps, 'mouseLeaveDelay' | 'hideAfter' | 'duration'>,
): number {
  const raw = props.mouseLeaveDelay ?? props.hideAfter ?? props.duration ?? 100
  if (raw > 0 && raw < 10) return Math.round(raw * 1000)
  return Math.max(0, raw)
}

export function resolveTooltipControlledOpen(
  props: Pick<TooltipBaseProps, 'open' | 'visible' | 'show'>,
): boolean | undefined {
  if (props.open != null) return Boolean(props.open)
  if (props.visible != null) return Boolean(props.visible)
  if (props.show != null) return Boolean(props.show)
  return undefined
}

/** 映射到 overlay 四向定位 */
export function resolveTooltipOverlayPlacement(
  placement?: TooltipPlacement,
): OverlayPlacement {
  const raw = placement ?? 'top'
  if (raw === 'top' || raw === 'bottom' || raw === 'left' || raw === 'right') return raw
  if (raw.startsWith('top') || raw === 'topLeft' || raw === 'topRight') return 'top'
  if (raw.startsWith('bottom') || raw === 'bottomLeft' || raw === 'bottomRight') return 'bottom'
  if (raw.startsWith('left') || raw === 'leftTop' || raw === 'leftBottom') return 'left'
  if (raw.startsWith('right') || raw === 'rightTop' || raw === 'rightBottom') return 'right'
  return 'top'
}

export function resolveTooltipOffset(props: Pick<TooltipBaseProps, 'offset'>): number {
  return props.offset ?? 8
}

export function tooltipClassName(
  props: Partial<TooltipBaseProps> & { open?: boolean } = {},
  extra?: string,
): string {
  const effect = resolveTooltipEffect(props)
  return cx(
    'yp-tooltip',
    `yp-tooltip--${effect}`,
    props.disabled && 'yp-tooltip--disabled',
    (props.open || resolveTooltipControlledOpen(props)) && 'yp-tooltip--open',
    extra,
  )
}

export function tooltipContentClassName(
  placement?: TooltipPlacement,
  extra?: string,
  effect: TooltipEffect = 'dark',
): string {
  const overlay = resolveTooltipOverlayPlacement(placement)
  return cx(
    'yp-tooltip__content',
    `yp-tooltip__content--${effect}`,
    `yp-tooltip__content--${overlay}`,
    placement && placement !== overlay && `yp-tooltip__content--align-${placement}`,
    extra,
  )
}
