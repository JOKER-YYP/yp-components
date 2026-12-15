import { useEffect, useState, type RefObject } from 'react'
import { computeOverlayPosition, type OverlayPlacement } from 'yp-shared'

export function useOverlayPosition(
  triggerRef: RefObject<HTMLElement | null>,
  popupRef: RefObject<HTMLElement | null>,
  placement: OverlayPlacement,
  open: boolean,
  gap = 8,
) {
  const [style, setStyle] = useState<React.CSSProperties>({ top: 0, left: 0 })

  useEffect(() => {
    if (!open) return
    const update = () => {
      const trigger = triggerRef.current
      const popup = popupRef.current
      if (!trigger || !popup) return
      const rect = trigger.getBoundingClientRect()
      const popupRect = popup.getBoundingClientRect()
      const pos = computeOverlayPosition(
        { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
        { width: popupRect.width || 1, height: popupRect.height || 1 },
        placement,
        gap,
      )
      setStyle({ top: pos.top, left: pos.left, position: 'fixed' })
    }
    update()
    requestAnimationFrame(update)
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [open, placement, gap, triggerRef, popupRef])

  return style
}
