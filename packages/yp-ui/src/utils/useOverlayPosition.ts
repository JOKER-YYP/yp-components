import { computed, nextTick, ref, watch, type Ref } from 'vue'
import { computeOverlayPosition, type OverlayPlacement } from 'yp-shared'

export function useOverlayPosition(
  triggerRef: Ref<HTMLElement | null | undefined>,
  popupRef: Ref<HTMLElement | null | undefined>,
  placement: Ref<OverlayPlacement>,
  open: Ref<boolean>,
  gap?: Ref<number>,
) {
  const gapRef = gap ?? ref(8)
  const position = ref({ top: 0, left: 0 })

  const style = computed(() => ({
    top: `${position.value.top}px`,
    left: `${position.value.left}px`,
  }))

  function update() {
    const trigger = triggerRef.value
    const popup = popupRef.value
    if (!trigger || !popup) return
    const rect = trigger.getBoundingClientRect()
    const popupRect = popup.getBoundingClientRect()
    position.value = computeOverlayPosition(
      { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
      { width: popupRect.width || 1, height: popupRect.height || 1 },
      placement.value,
      gapRef.value,
    )
  }

  watch(open, (value) => {
    if (!value) return
    nextTick(() => {
      update()
      requestAnimationFrame(update)
    })
  })

  return { style, update }
}
