import { cx } from './common'

/**
 * Modal 配置并集：
 * Element Plus Dialog / Ant Design Modal / TDesign Dialog / Naive UI Modal·Dialog
 */
export interface ModalBaseProps {
  title?: string
  /** Ant open；EP·TD visible；Naive show；另见 modelValue */
  open?: boolean
  visible?: boolean
  show?: boolean
  width?: string | number
  /** EP fullscreen */
  fullscreen?: boolean
  /** Ant centered；EP align-center */
  centered?: boolean
  alignCenter?: boolean
  /** EP top：非居中时的 margin-top，如 15vh */
  top?: string
  /** 是否显示遮罩；EP modal */
  mask?: boolean
  modal?: boolean
  /** Ant maskClosable；EP close-on-click-modal */
  maskClosable?: boolean
  closeOnClickModal?: boolean
  /** Ant keyboard；EP close-on-press-escape；Naive closeOnEsc */
  keyboard?: boolean
  closeOnPressEscape?: boolean
  closeOnEsc?: boolean
  /** Ant closable；EP show-close */
  closable?: boolean
  showClose?: boolean
  /** EP destroy-on-close；Ant destroyOnHidden */
  destroyOnClose?: boolean
  destroyOnHidden?: boolean
  okText?: string
  confirmButtonText?: string
  positiveText?: string
  cancelText?: string
  cancelButtonText?: string
  negativeText?: string
  /** Ant confirmLoading；Naive loading */
  confirmLoading?: boolean
  loading?: boolean
  okType?: string
  /** 是否显示默认页脚；false / null 隐藏 */
  footer?: boolean | null
  /** EP lock-scroll；Naive blockScroll */
  lockScroll?: boolean
  blockScroll?: boolean
  zIndex?: number
  maskClass?: string
  modalClass?: string
  wrapClassName?: string
  /** EP before-close：调用 done() 才关闭 */
  beforeClose?: (done: () => void) => void
}

export function resolveModalOpen(
  props: Pick<ModalBaseProps, 'open' | 'visible' | 'show'> & {
    modelValue?: boolean
  },
): boolean {
  if (props.modelValue != null) return Boolean(props.modelValue)
  if (props.open != null) return Boolean(props.open)
  if (props.visible != null) return Boolean(props.visible)
  if (props.show != null) return Boolean(props.show)
  return false
}

export function resolveModalMask(
  props: Pick<ModalBaseProps, 'mask' | 'modal'>,
): boolean {
  if (props.mask != null) return Boolean(props.mask)
  if (props.modal != null) return Boolean(props.modal)
  return true
}

export function resolveModalMaskClosable(
  props: Pick<ModalBaseProps, 'maskClosable' | 'closeOnClickModal'>,
): boolean {
  if (props.maskClosable != null) return Boolean(props.maskClosable)
  if (props.closeOnClickModal != null) return Boolean(props.closeOnClickModal)
  return true
}

export function resolveModalKeyboard(
  props: Pick<ModalBaseProps, 'keyboard' | 'closeOnPressEscape' | 'closeOnEsc'>,
): boolean {
  if (props.keyboard != null) return Boolean(props.keyboard)
  if (props.closeOnPressEscape != null) return Boolean(props.closeOnPressEscape)
  if (props.closeOnEsc != null) return Boolean(props.closeOnEsc)
  return true
}

export function resolveModalClosable(
  props: Pick<ModalBaseProps, 'closable' | 'showClose'>,
): boolean {
  if (props.closable != null) return Boolean(props.closable)
  if (props.showClose != null) return Boolean(props.showClose)
  return true
}

export function resolveModalCentered(
  props: Pick<ModalBaseProps, 'centered' | 'alignCenter'>,
): boolean {
  if (props.centered != null) return Boolean(props.centered)
  if (props.alignCenter != null) return Boolean(props.alignCenter)
  return true
}

export function resolveModalDestroyOnClose(
  props: Pick<ModalBaseProps, 'destroyOnClose' | 'destroyOnHidden'>,
): boolean {
  return Boolean(props.destroyOnClose ?? props.destroyOnHidden)
}

export function resolveModalLockScroll(
  props: Pick<ModalBaseProps, 'lockScroll' | 'blockScroll'>,
): boolean {
  if (props.lockScroll != null) return Boolean(props.lockScroll)
  if (props.blockScroll != null) return Boolean(props.blockScroll)
  return true
}

export function resolveModalOkText(
  props: Pick<ModalBaseProps, 'okText' | 'confirmButtonText' | 'positiveText'>,
): string {
  return props.okText ?? props.confirmButtonText ?? props.positiveText ?? '确定'
}

export function resolveModalCancelText(
  props: Pick<ModalBaseProps, 'cancelText' | 'cancelButtonText' | 'negativeText'>,
): string {
  return props.cancelText ?? props.cancelButtonText ?? props.negativeText ?? '取消'
}

export function resolveModalConfirmLoading(
  props: Pick<ModalBaseProps, 'confirmLoading' | 'loading'>,
): boolean {
  return Boolean(props.confirmLoading ?? props.loading)
}

export function resolveModalShowFooter(
  footer?: boolean | null,
): boolean {
  return footer !== false && footer !== null
}

export function modalClassName(
  open?: boolean,
  extra?: string,
  options?: { fullscreen?: boolean },
): string {
  return cx(
    'yp-modal',
    open && 'yp-modal--open',
    options?.fullscreen && 'yp-modal--fullscreen',
    extra,
  )
}

export function modalMaskClassName(extra?: string): string {
  return cx('yp-modal__mask', extra)
}

export function modalWrapClassName(centered?: boolean, extra?: string): string {
  return cx('yp-modal__wrap', centered && 'yp-modal__wrap--centered', extra)
}

export function modalDialogClassName(
  extra?: string,
  options?: { fullscreen?: boolean },
): string {
  return cx(
    'yp-modal__dialog',
    options?.fullscreen && 'yp-modal__dialog--fullscreen',
    extra,
  )
}

export function resolveModalWidth(width?: string | number): string {
  if (width == null) return '520px'
  return typeof width === 'number' ? `${width}px` : width
}
