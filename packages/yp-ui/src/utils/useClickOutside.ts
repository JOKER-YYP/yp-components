import { onMounted, onUnmounted, type Ref } from 'vue'

export function useClickOutside(targetRef: Ref<HTMLElement | null | undefined>, handler: () => void) {
  function onMouseDown(event: MouseEvent) {
    const el = targetRef.value
    if (!el || el.contains(event.target as Node)) return
    handler()
  }

  onMounted(() => {
    document.addEventListener('mousedown', onMouseDown)
  })

  onUnmounted(() => {
    document.removeEventListener('mousedown', onMouseDown)
  })
}