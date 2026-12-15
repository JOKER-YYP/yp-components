import { cx } from './common'

export type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom'
/** EP direction 别名 */
export type DrawerDirection = DrawerPlacement | 'rtl' | 'ltr' | 'ttb' | 'btt'
/** TD / Ant 预设尺寸 */
export type DrawerSizePreset = 'default' | 'small' | 'medium' | 'large'
/** TD 展开方式：覆盖 / 推开内容 */
export type DrawerMode = 'overlay' | 'push'
/** TD attach：选择器、节点或返回节点的函数 */
export type DrawerAttach = string | HTMLElement | (() => HTMLElement | null | undefined)

/**
 * Drawer 配置并集：
 * Element Plus Drawer / Ant Design Drawer / TDesign Drawer / Naive UI Drawer
 */
export interface DrawerBaseProps {
  title?: string
  open?: boolean
  visible?: boolean
  show?: boolean
  placement?: DrawerPlacement
  /** EP direction：rtl/ltr/ttb/btt */
  direction?: DrawerDirection
  width?: string | number
  height?: string | number
  /** EP size；Ant size preset；同时可作宽/高 */
  size?: string | number | DrawerSizePreset
  /** TD mode：overlay 覆盖 / push 推开内容区 */
  mode?: DrawerMode
  /** TD attach：挂载节点，整页 push 需为 body */
  attach?: DrawerAttach
  /** TD showInAttachedElement：在挂载容器内绝对定位展示 */
  showInAttachedElement?: boolean
  closable?: boolean
  showClose?: boolean
  closeBtn?: boolean
  /** 是否展示头部；EP with-header；TD header */
  withHeader?: boolean
  header?: boolean
  mask?: boolean
  modal?: boolean
  showOverlay?: boolean
  showMask?: boolean
  maskClosable?: boolean
  closeOnClickModal?: boolean
  closeOnOverlayClick?: boolean
  keyboard?: boolean
  closeOnPressEscape?: boolean
  closeOnEsc?: boolean
  closeOnEscKeydown?: boolean
  destroyOnClose?: boolean
  destroyOnHidden?: boolean
  lockScroll?: boolean
  blockScroll?: boolean
  preventScrollThrough?: boolean
  zIndex?: number
  maskClass?: string
  modalClass?: string
  footer?: boolean | null
  okText?: string
  confirmButtonText?: string
  cancelText?: string
  cancelButtonText?: string
  confirmLoading?: boolean
  loading?: boolean
  beforeClose?: (done: () => void) => void
}

export function resolveDrawerPlacement(
  props: Pick<DrawerBaseProps, 'placement' | 'direction'>,
): DrawerPlacement {
  const raw = props.placement ?? props.direction ?? 'right'
  if (raw === 'rtl') return 'right'
  if (raw === 'ltr') return 'left'
  if (raw === 'ttb') return 'top'
  if (raw === 'btt') return 'bottom'
  if (raw === 'left' || raw === 'right' || raw === 'top' || raw === 'bottom') return raw
  return 'right'
}

export function resolveDrawerOpen(
  props: Pick<DrawerBaseProps, 'open' | 'visible' | 'show'> & {
    modelValue?: boolean
  },
): boolean {
  if (props.modelValue != null) return Boolean(props.modelValue)
  if (props.open != null) return Boolean(props.open)
  if (props.visible != null) return Boolean(props.visible)
  if (props.show != null) return Boolean(props.show)
  return false
}

export function resolveDrawerMask(
  props: Pick<DrawerBaseProps, 'mask' | 'modal' | 'showOverlay' | 'showMask'>,
): boolean {
  if (props.mask != null) return Boolean(props.mask)
  if (props.modal != null) return Boolean(props.modal)
  if (props.showOverlay != null) return Boolean(props.showOverlay)
  if (props.showMask != null) return Boolean(props.showMask)
  return true
}

export function resolveDrawerMaskClosable(
  props: Pick<
    DrawerBaseProps,
    'maskClosable' | 'closeOnClickModal' | 'closeOnOverlayClick'
  >,
): boolean {
  if (props.maskClosable != null) return Boolean(props.maskClosable)
  if (props.closeOnClickModal != null) return Boolean(props.closeOnClickModal)
  if (props.closeOnOverlayClick != null) return Boolean(props.closeOnOverlayClick)
  return true
}

export function resolveDrawerKeyboard(
  props: Pick<
    DrawerBaseProps,
    'keyboard' | 'closeOnPressEscape' | 'closeOnEsc' | 'closeOnEscKeydown'
  >,
): boolean {
  if (props.keyboard != null) return Boolean(props.keyboard)
  if (props.closeOnPressEscape != null) return Boolean(props.closeOnPressEscape)
  if (props.closeOnEsc != null) return Boolean(props.closeOnEsc)
  if (props.closeOnEscKeydown != null) return Boolean(props.closeOnEscKeydown)
  return true
}

export function resolveDrawerClosable(
  props: Pick<DrawerBaseProps, 'closable' | 'showClose' | 'closeBtn'>,
): boolean {
  if (props.closable != null) return Boolean(props.closable)
  if (props.showClose != null) return Boolean(props.showClose)
  if (props.closeBtn != null) return Boolean(props.closeBtn)
  return true
}

export function resolveDrawerWithHeader(
  props: Pick<DrawerBaseProps, 'withHeader' | 'header'>,
): boolean {
  if (props.withHeader != null) return Boolean(props.withHeader)
  if (props.header != null) return Boolean(props.header)
  return true
}

export function resolveDrawerDestroyOnClose(
  props: Pick<DrawerBaseProps, 'destroyOnClose' | 'destroyOnHidden'>,
): boolean {
  return Boolean(props.destroyOnClose ?? props.destroyOnHidden)
}

export function resolveDrawerLockScroll(
  props: Pick<DrawerBaseProps, 'lockScroll' | 'blockScroll' | 'preventScrollThrough'>,
): boolean {
  if (props.lockScroll != null) return Boolean(props.lockScroll)
  if (props.blockScroll != null) return Boolean(props.blockScroll)
  if (props.preventScrollThrough != null) return Boolean(props.preventScrollThrough)
  return true
}

export function resolveDrawerShowFooter(footer?: boolean | null): boolean {
  return footer !== false && footer !== null
}

export function resolveDrawerOkText(
  props: Pick<DrawerBaseProps, 'okText' | 'confirmButtonText'>,
): string {
  return props.okText ?? props.confirmButtonText ?? '确定'
}

export function resolveDrawerCancelText(
  props: Pick<DrawerBaseProps, 'cancelText' | 'cancelButtonText'>,
): string {
  return props.cancelText ?? props.cancelButtonText ?? '取消'
}

export function resolveDrawerConfirmLoading(
  props: Pick<DrawerBaseProps, 'confirmLoading' | 'loading'>,
): boolean {
  return Boolean(props.confirmLoading ?? props.loading)
}

const SIZE_PRESETS: Record<DrawerSizePreset, { width: string; height: string }> = {
  small: { width: '378px', height: '256px' },
  default: { width: '378px', height: '256px' },
  medium: { width: '520px', height: '378px' },
  large: { width: '736px', height: '520px' },
}

export function resolveDrawerSize(
  placement?: DrawerPlacement,
  width?: string | number,
  height?: string | number,
  size?: string | number | DrawerSizePreset,
): string {
  const p = placement ?? 'right'
  const isVertical = p === 'top' || p === 'bottom'

  if (isVertical) {
    if (height != null) return typeof height === 'number' ? `${height}px` : height
  } else if (width != null) {
    return typeof width === 'number' ? `${width}px` : width
  }

  if (size != null) {
    if (typeof size === 'number') return `${size}px`
    if (size === 'small' || size === 'default' || size === 'medium' || size === 'large') {
      return isVertical ? SIZE_PRESETS[size].height : SIZE_PRESETS[size].width
    }
    // 纯数字字符串按 px（对齐 TD size=200）
    if (/^\d+(\.\d+)?$/.test(size)) return `${size}px`
    // EP size 字符串如 30%
    return size
  }

  return isVertical ? '256px' : '378px'
}

/** 抽屉进出动画时长（与主题 CSS 一致） */
export const DRAWER_MOTION_MS = 300

const PUSH_MARGIN_TRANSITION = `margin ${DRAWER_MOTION_MS}ms cubic-bezier(0.7, 0.3, 0.1, 1)`

export function resolveDrawerMode(mode?: DrawerMode): DrawerMode {
  return mode === 'push' ? 'push' : 'overlay'
}

/** 解析 TD attach，默认 body */
export function resolveDrawerAttach(attach?: DrawerAttach | null): HTMLElement {
  if (typeof document === 'undefined') {
    return null as unknown as HTMLElement
  }
  if (typeof attach === 'function') {
    return attach() || document.body
  }
  if (typeof attach === 'string' && attach) {
    const el = document.querySelector(attach)
    if (el instanceof HTMLElement) return el
  }
  if (typeof HTMLElement !== 'undefined' && attach instanceof HTMLElement) {
    return attach
  }
  return document.body
}

export function resolveDrawerAttachTarget(
  attach?: DrawerAttach | null,
): string | HTMLElement {
  if (typeof attach === 'function') {
    return attach() || 'body'
  }
  if (typeof attach === 'string' && attach) return attach
  if (typeof HTMLElement !== 'undefined' && attach instanceof HTMLElement) {
    return attach
  }
  return 'body'
}

export function getDrawerPushMargin(
  placement: DrawerPlacement,
  size: string,
): { name: 'margin-left' | 'margin-top'; value: string } {
  if (placement === 'left') return { name: 'margin-left', value: size }
  if (placement === 'top') return { name: 'margin-top', value: size }
  if (placement === 'bottom') return { name: 'margin-top', value: `-${size}` }
  return { name: 'margin-left', value: `-${size}` }
}

/** TD push：通过父节点 margin 推开内容区 */
export function applyDrawerPush(
  parent: HTMLElement | null | undefined,
  placement: DrawerPlacement,
  size: string,
  open: boolean,
): void {
  if (!parent) return
  parent.style.transition = PUSH_MARGIN_TRANSITION
  const { name, value } = getDrawerPushMargin(placement, size)
  if (open) parent.style.setProperty(name, value)
  else parent.style.removeProperty(name)
}

export function clearDrawerPush(parent: HTMLElement | null | undefined): void {
  if (!parent) return
  parent.style.removeProperty('margin-left')
  parent.style.removeProperty('margin-top')
}

export function drawerClassName(
  open?: boolean,
  placement?: DrawerPlacement,
  extra?: string,
  options?: {
    mode?: DrawerMode
    attached?: boolean
    withoutMask?: boolean
  },
): string {
  const p = placement ?? 'right'
  return cx(
    'yp-drawer',
    open && 'yp-drawer--open',
    `yp-drawer--${p}`,
    options?.mode === 'push' && 'yp-drawer--push',
    options?.attached && 'yp-drawer--attach',
    options?.withoutMask && 'yp-drawer--without-mask',
    extra,
  )
}

export function drawerMaskClassName(extra?: string): string {
  return cx('yp-drawer__mask', extra)
}

export function drawerPanelClassName(placement?: DrawerPlacement, extra?: string): string {
  const p = placement ?? 'right'
  return cx('yp-drawer__panel', `yp-drawer__panel--${p}`, extra)
}
