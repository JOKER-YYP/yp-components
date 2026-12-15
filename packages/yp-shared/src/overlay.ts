import { cx } from './common'

export type OverlayPlacement = 'top' | 'bottom' | 'left' | 'right'
export type OverlayTrigger = 'hover' | 'click' | 'focus'

export const YC_OVERLAY_ROOT_ID = 'yp-overlay-root'

export interface OverlayPosition {
  top: number
  left: number
}

export function overlayRootClassName(extra?: string): string {
  return cx('yp-overlay-root', extra)
}

export function overlayPopupClassName(placement?: OverlayPlacement, extra?: string): string {
  return cx('yp-overlay-popup', placement && `yp-overlay-popup--${placement}`, extra)
}

export function computeOverlayPosition(
  triggerRect: { top: number; left: number; width: number; height: number },
  overlaySize: { width: number; height: number },
  placement: OverlayPlacement = 'top',
  gap = 8,
): OverlayPosition {
  const { top, left, width, height } = triggerRect
  const { width: ow, height: oh } = overlaySize

  switch (placement) {
    case 'bottom':
      return { top: top + height + gap, left: left + width / 2 - ow / 2 }
    case 'left':
      return { top: top + height / 2 - oh / 2, left: left - ow - gap }
    case 'right':
      return { top: top + height / 2 - oh / 2, left: left + width + gap }
    case 'top':
    default:
      return { top: top - oh - gap, left: left + width / 2 - ow / 2 }
  }
}

let scrollLockDepth = 0
let savedBodyOverflow = ''

/** Ensure a teleport / portal mount node exists on document.body */
export function getOrCreateOverlayRoot(): HTMLElement | null {
  if (typeof document === 'undefined') return null
  let root = document.getElementById(YC_OVERLAY_ROOT_ID)
  if (!root) {
    root = document.createElement('div')
    root.id = YC_OVERLAY_ROOT_ID
    root.className = overlayRootClassName()
    document.body.appendChild(root)
  }
  return root
}

export function lockBodyScroll(): void {
  if (typeof document === 'undefined') return
  scrollLockDepth += 1
  if (scrollLockDepth === 1) {
    savedBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
}

export function unlockBodyScroll(): void {
  if (typeof document === 'undefined') return
  scrollLockDepth = Math.max(0, scrollLockDepth - 1)
  if (scrollLockDepth === 0) {
    document.body.style.overflow = savedBodyOverflow
  }
}