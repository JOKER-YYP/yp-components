import type Vue from 'vue'

type Handler = () => void
type GetEl = () => HTMLElement | null | undefined

interface VmWithOutside extends Vue {
  _ycClickOutsideHandler?: (e: MouseEvent) => void
}

export function bindClickOutside(
  vm: VmWithOutside,
  getEl: GetEl | GetEl[],
  handler: Handler,
) {
  const getters = Array.isArray(getEl) ? getEl : [getEl]
  const onMouseDown = (e: MouseEvent) => {
    const node = e.target as Node
    const inside = getters.some((get) => get()?.contains(node))
    if (inside) return
    handler()
  }
  vm._ycClickOutsideHandler = onMouseDown
  document.addEventListener('mousedown', onMouseDown)
}

export function unbindClickOutside(vm: VmWithOutside) {
  if (vm._ycClickOutsideHandler) {
    document.removeEventListener('mousedown', vm._ycClickOutsideHandler)
    delete vm._ycClickOutsideHandler
  }
}
