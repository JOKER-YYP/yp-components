import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { GridCompactType, GridLayoutItem } from 'yp-shared'

export type GridItemRegisterPayload = Omit<GridLayoutItem, 'i'>

export interface GridLayoutContext {
  cols: ComputedRef<number>
  rowHeight: ComputedRef<number>
  margin: ComputedRef<[number, number]>
  containerPadding: ComputedRef<[number, number]>
  colWidth: ComputedRef<number>
  layout: Ref<GridLayoutItem[]>
  isDraggable: ComputedRef<boolean>
  isResizable: ComputedRef<boolean>
  dragHandle: ComputedRef<string>
  compactType: ComputedRef<GridCompactType>
  registerItem: (i: string, item: GridItemRegisterPayload) => void
  unregisterItem: (i: string) => void
  moveItem: (i: string, x: number, y: number) => void
  resizeItem: (i: string, w: number, h: number) => void
  setDragging: (dragging: boolean, id: string | null) => void
  setResizing: (resizing: boolean, id: string | null) => void
  commitLayout: () => void
}

/** Symbol.for：避免 Vite HMR 后 GridLayout / GridItem 各持一份 Symbol 导致 inject 失败 */
export const gridLayoutContextKey: InjectionKey<GridLayoutContext> =
  Symbol.for('yp-grid-layout') as InjectionKey<GridLayoutContext>
