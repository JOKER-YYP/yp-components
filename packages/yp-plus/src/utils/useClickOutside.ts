import { onMounted, onUnmounted, type Ref } from 'vue'

type MaybeEl = HTMLElement | null | undefined
type Target = Ref<MaybeEl> | Ref<MaybeEl>[]

export function useClickOutside(targetRef: Target, handler: () => void) {
  function onMouseDown(event: MouseEvent) {
    const targets = Array.isArray(targetRef) ? targetRef : [targetRef]
    const node = event.target as Node
    const inside = targets.some((r) => r.value?.contains(node))
    if (inside) return
    handler()
  }

  onMounted(() => {
    document.addEventListener('mousedown', onMouseDown)
  })

  onUnmounted(() => {
    document.removeEventListener('mousedown', onMouseDown)
  })
}
