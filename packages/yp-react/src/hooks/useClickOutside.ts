import { useEffect, type RefObject } from 'react'

type Target = RefObject<HTMLElement | null> | RefObject<HTMLElement | null>[]

export function useClickOutside(target: Target, handler: () => void, active = true) {
  useEffect(() => {
    if (!active) return
    function onMouseDown(e: MouseEvent) {
      const refs = Array.isArray(target) ? target : [target]
      const node = e.target as Node
      const inside = refs.some((r) => r.current?.contains(node))
      if (inside) return
      handler()
    }
    document.addEventListener('mousedown', onMouseDown)
    return () => document.removeEventListener('mousedown', onMouseDown)
  }, [target, handler, active])
}
