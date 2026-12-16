import { cx } from './common'

/**
 * GridLayout 可拖拽栅格布局（禅道首页式仪表盘）
 * - 能力对齐 react-grid-layout / vue-grid-layout：cols / rowHeight / margin / layout / compact
 * - 项：{ i, x, y, w, h }；支持拖拽换位与垂直压缩
 */

export interface GridLayoutItem {
  /** 唯一键 */
  i: string
  /** 列起点（0-based） */
  x: number
  /** 行起点（0-based） */
  y: number
  /** 占列数 */
  w: number
  /** 占行数 */
  h: number
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
  /** 不可拖拽 / 移动 */
  static?: boolean
  /** 单独关闭拖拽 */
  isDraggable?: boolean
  /** 单独关闭缩放 */
  isResizable?: boolean
}

export type GridCompactType = 'vertical' | 'horizontal' | null

export interface GridLayoutBaseProps {
  /** 列数 @default 12 */
  cols?: number
  /** 单行高度 px @default 48 */
  rowHeight?: number
  /** [水平, 垂直] 间距 px @default [16, 16] */
  margin?: [number, number] | number
  /** 容器左右上下内边距；默认等于 margin */
  containerPadding?: [number, number] | number | null
  /** 布局数据；支持 v-model:layout */
  layout?: GridLayoutItem[]
  /** 垂直 / 水平压缩；null 不压缩 @default 'vertical' */
  compactType?: GridCompactType
  /** 全局可拖拽 @default true */
  isDraggable?: boolean
  /** 全局可缩放 @default false */
  isResizable?: boolean
  /** 拖拽手柄选择器；空则整卡可拖 */
  dragHandle?: string
  /** 防止碰撞（默认 true） */
  preventCollision?: boolean
  /** 最大行数；0 不限 */
  maxRows?: number
  /** 自动高度适配内容行数 */
  autoSize?: boolean
}

export interface GridPixelRect {
  left: number
  top: number
  width: number
  height: number
}

export function resolveGridCols(props: Pick<GridLayoutBaseProps, 'cols'>): number {
  const n = Number(props.cols ?? 12)
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 12
}

export function resolveGridRowHeight(props: Pick<GridLayoutBaseProps, 'rowHeight'>): number {
  const n = Number(props.rowHeight ?? 48)
  return Number.isFinite(n) && n > 0 ? n : 48
}

export function resolveGridMargin(
  props: Pick<GridLayoutBaseProps, 'margin'>,
): [number, number] {
  const m = props.margin
  if (typeof m === 'number') return [m, m]
  if (Array.isArray(m) && m.length >= 2) return [Number(m[0]) || 0, Number(m[1]) || 0]
  return [16, 16]
}

export function resolveGridContainerPadding(
  props: Pick<GridLayoutBaseProps, 'containerPadding' | 'margin'>,
): [number, number] {
  const p = props.containerPadding
  if (p === null) return [0, 0]
  if (typeof p === 'number') return [p, p]
  if (Array.isArray(p) && p.length >= 2) return [Number(p[0]) || 0, Number(p[1]) || 0]
  return resolveGridMargin(props)
}

export function resolveGridCompactType(
  props: Pick<GridLayoutBaseProps, 'compactType'>,
): GridCompactType {
  if (props.compactType === null) return null
  if (props.compactType === 'horizontal') return 'horizontal'
  return 'vertical'
}

export function resolveGridDraggable(
  props: Pick<GridLayoutBaseProps, 'isDraggable'>,
): boolean {
  return props.isDraggable !== false
}

export function resolveGridResizable(
  props: Pick<GridLayoutBaseProps, 'isResizable'>,
): boolean {
  return props.isResizable === true
}

export function cloneGridLayout(layout: GridLayoutItem[]): GridLayoutItem[] {
  return layout.map((item) => ({ ...item }))
}

export function normalizeGridItem(
  item: GridLayoutItem,
  cols: number,
): GridLayoutItem {
  const minW = Math.max(1, item.minW ?? 1)
  const minH = Math.max(1, item.minH ?? 1)
  const maxW = item.maxW ?? cols
  const maxH = item.maxH ?? Infinity
  let w = Math.max(minW, Math.min(item.w, maxW, cols))
  let h = Math.max(minH, Math.min(item.h, maxH))
  let x = Math.max(0, Math.min(item.x, cols - w))
  let y = Math.max(0, item.y)
  return { ...item, x, y, w, h, minW, minH, maxW: maxW === Infinity ? undefined : maxW }
}

export function normalizeGridLayout(
  layout: GridLayoutItem[],
  cols: number,
): GridLayoutItem[] {
  return layout.map((item) => normalizeGridItem(item, cols))
}

export function calcGridColWidth(
  containerWidth: number,
  cols: number,
  margin: [number, number],
  containerPadding: [number, number],
): number {
  const [mx] = margin
  const [px] = containerPadding
  const totalMargin = mx * (cols - 1) + px * 2
  return Math.max(1, (containerWidth - totalMargin) / cols)
}

export function calcGridItemPosition(
  item: Pick<GridLayoutItem, 'x' | 'y' | 'w' | 'h'>,
  colWidth: number,
  rowHeight: number,
  margin: [number, number],
  containerPadding: [number, number],
): GridPixelRect {
  const [mx, my] = margin
  const [px, py] = containerPadding
  return {
    left: Math.round(px + item.x * (colWidth + mx)),
    top: Math.round(py + item.y * (rowHeight + my)),
    width: Math.round(item.w * colWidth + Math.max(0, item.w - 1) * mx),
    height: Math.round(item.h * rowHeight + Math.max(0, item.h - 1) * my),
  }
}

export function calcGridContainerHeight(
  layout: GridLayoutItem[],
  rowHeight: number,
  margin: [number, number],
  containerPadding: [number, number],
): number {
  if (!layout.length) return containerPadding[1] * 2
  let bottom = 0
  for (const item of layout) {
    bottom = Math.max(bottom, item.y + item.h)
  }
  const [, my] = margin
  const [, py] = containerPadding
  return Math.round(py * 2 + bottom * rowHeight + Math.max(0, bottom - 1) * my)
}

/** 像素坐标 → 栅格坐标 */
export function calcGridXY(
  left: number,
  top: number,
  colWidth: number,
  rowHeight: number,
  margin: [number, number],
  containerPadding: [number, number],
  cols: number,
  w: number,
): { x: number; y: number } {
  const [mx, my] = margin
  const [px, py] = containerPadding
  const x = Math.round((left - px) / (colWidth + mx))
  const y = Math.round((top - py) / (rowHeight + my))
  return {
    x: Math.max(0, Math.min(x, cols - w)),
    y: Math.max(0, y),
  }
}

export function calcGridWH(
  width: number,
  height: number,
  colWidth: number,
  rowHeight: number,
  margin: [number, number],
  cols: number,
  item: GridLayoutItem,
): { w: number; h: number } {
  const [mx, my] = margin
  let w = Math.round((width + mx) / (colWidth + mx))
  let h = Math.round((height + my) / (rowHeight + my))
  const minW = item.minW ?? 1
  const minH = item.minH ?? 1
  const maxW = item.maxW ?? cols
  const maxH = item.maxH ?? Infinity
  w = Math.max(minW, Math.min(w, maxW, cols - item.x))
  h = Math.max(minH, Math.min(h, maxH))
  return { w, h }
}

export function gridItemsCollide(a: GridLayoutItem, b: GridLayoutItem): boolean {
  if (a.i === b.i) return false
  if (a.x + a.w <= b.x) return false
  if (b.x + b.w <= a.x) return false
  if (a.y + a.h <= b.y) return false
  if (b.y + b.h <= a.y) return false
  return true
}

export function getFirstCollision(
  layout: GridLayoutItem[],
  item: GridLayoutItem,
): GridLayoutItem | undefined {
  for (const l of layout) {
    if (gridItemsCollide(item, l)) return l
  }
  return undefined
}

export function getAllCollisions(
  layout: GridLayoutItem[],
  item: GridLayoutItem,
): GridLayoutItem[] {
  return layout.filter((l) => gridItemsCollide(item, l))
}

/** 重叠面积（栅格单元格），用于挑选主碰撞块 */
function gridOverlapArea(a: GridLayoutItem, b: GridLayoutItem): number {
  const xOverlap = Math.max(
    0,
    Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x),
  )
  const yOverlap = Math.max(
    0,
    Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y),
  )
  return xOverlap * yOverlap
}

function sortLayoutByYThenX(layout: GridLayoutItem[]): GridLayoutItem[] {
  return [...layout].sort((a, b) => a.y - b.y || a.x - b.x)
}

function sortLayoutByXThenY(layout: GridLayoutItem[]): GridLayoutItem[] {
  return [...layout].sort((a, b) => a.x - b.x || a.y - b.y)
}

function itemsShareRow(a: GridLayoutItem, b: GridLayoutItem): boolean {
  return !(a.y + a.h <= b.y || b.y + b.h <= a.y)
}

/** 将 item 下移直至无碰撞 */
export function resolveGridCollisions(
  layout: GridLayoutItem[],
  item: GridLayoutItem,
): GridLayoutItem[] {
  const next = cloneGridLayout(layout)
  const moving = next.find((l) => l.i === item.i)
  if (!moving) return next
  Object.assign(moving, item)

  const queue = [moving]
  while (queue.length) {
    const current = queue.shift()!
    for (const other of next) {
      if (other.i === current.i || other.static) continue
      if (!gridItemsCollide(current, other)) continue
      other.y = current.y + current.h
      queue.push(other)
    }
  }
  return next
}

/**
 * 同行水平拖拽时与主碰撞块整格换位，实现 A B C → 拖 C 到 B 上 → A C B。
 * 垂直拖拽或换位后仍冲突时回退为向下挤开。
 */
function resolveMoveCollisions(
  layout: GridLayoutItem[],
  movingId: string,
  prevX: number,
  prevY: number,
): GridLayoutItem[] {
  const next = cloneGridLayout(layout)
  const moving = next.find((l) => l.i === movingId)
  if (!moving) return next

  const movedX = moving.x - prevX
  const movedY = moving.y - prevY
  const horizontalPreferred = Math.abs(movedX) >= Math.abs(movedY)

  const collisions = getAllCollisions(next, moving).filter((l) => !l.static)
  if (!collisions.length) return next

  if (horizontalPreferred) {
    const rowCollisions = collisions.filter((l) => itemsShareRow(moving, l))
    const pool = rowCollisions.length ? rowCollisions : collisions
    pool.sort(
      (a, b) => gridOverlapArea(moving, b) - gridOverlapArea(moving, a),
    )
    const primary = next.find((l) => l.i === pool[0]?.i)
    if (primary) {
      const slotX = primary.x
      const slotY = primary.y
      primary.x = prevX
      primary.y = prevY
      moving.x = slotX
      moving.y = slotY

      const stillHit = getAllCollisions(next, moving).filter((l) => !l.static)
      const primaryHit = getAllCollisions(next, primary).filter(
        (l) => !l.static && l.i !== moving.i,
      )
      if (!stillHit.length) {
        // 被换位的块若撞到别人，再垂直挤开
        return primaryHit.length ? resolveGridCollisions(next, primary) : next
      }

      // 换位失败：恢复并垂直推挤
      primary.x = slotX
      primary.y = slotY
      moving.x = Math.max(0, prevX + movedX)
      moving.y = Math.max(0, prevY + movedY)
    }
  }

  return resolveGridCollisions(next, moving)
}

export function compactGridItemVertical(
  layout: GridLayoutItem[],
  item: GridLayoutItem,
): GridLayoutItem {
  if (item.static) return item
  let y = 0
  while (y < item.y) {
    const probe = { ...item, y }
    if (!getFirstCollision(layout, probe)) {
      return { ...item, y }
    }
    y += 1
  }
  return item
}

export function compactGridLayout(
  layout: GridLayoutItem[],
  compactType: GridCompactType,
  cols: number,
): GridLayoutItem[] {
  const normalized = normalizeGridLayout(layout, cols)
  if (!compactType) return sortLayoutByYThenX(normalized)

  const compare =
    compactType === 'horizontal' ? sortLayoutByXThenY : sortLayoutByYThenX
  const sorted = compare(normalized)
  const out: GridLayoutItem[] = []

  for (const item of sorted) {
    let next = { ...item }
    if (!item.static) {
      if (compactType === 'vertical') {
        next = compactGridItemVertical(out, next)
      } else {
        // horizontal: 尽量靠左再上
        let x = 0
        let placed = false
        while (!placed && x <= cols - next.w) {
          let y = 0
          while (y <= next.y + next.h + 20) {
            const probe = { ...next, x, y }
            if (!getFirstCollision(out, probe)) {
              next = probe
              placed = true
              break
            }
            y += 1
          }
          if (placed) break
          x += 1
        }
      }
    }
    out.push(next)
  }
  return sortLayoutByYThenX(out)
}

export function moveGridItem(
  layout: GridLayoutItem[],
  itemId: string,
  x: number,
  y: number,
  cols: number,
  compactType: GridCompactType,
  preventCollision = false,
): GridLayoutItem[] {
  const next = cloneGridLayout(layout)
  const item = next.find((l) => l.i === itemId)
  if (!item || item.static) return layout

  const prevX = item.x
  const prevY = item.y
  const nx = Math.max(0, Math.min(x, cols - item.w))
  const ny = Math.max(0, y)
  if (prevX === nx && prevY === ny) return layout

  if (preventCollision) {
    const probe = { ...item, x: nx, y: ny }
    if (getFirstCollision(next, probe)) return layout
    item.x = nx
    item.y = ny
    return compactGridLayout(next, compactType, cols)
  }

  item.x = nx
  item.y = ny
  const withCollisions = resolveMoveCollisions(next, itemId, prevX, prevY)
  return compactGridLayout(withCollisions, compactType, cols)
}

export function resizeGridItem(
  layout: GridLayoutItem[],
  itemId: string,
  w: number,
  h: number,
  cols: number,
  compactType: GridCompactType,
): GridLayoutItem[] {
  const next = cloneGridLayout(layout)
  const item = next.find((l) => l.i === itemId)
  if (!item || item.static) return layout
  const resized = normalizeGridItem({ ...item, w, h }, cols)
  Object.assign(item, resized)
  const withCollisions = resolveGridCollisions(next, item)
  return compactGridLayout(withCollisions, compactType, cols)
}

export function findGridItem(
  layout: GridLayoutItem[],
  id: string,
): GridLayoutItem | undefined {
  return layout.find((l) => l.i === id)
}

export function gridLayoutEqual(a: GridLayoutItem[], b: GridLayoutItem[]): boolean {
  if (a.length !== b.length) return false
  const map = new Map(b.map((item) => [item.i, item]))
  for (const item of a) {
    const other = map.get(item.i)
    if (!other) return false
    if (
      item.x !== other.x ||
      item.y !== other.y ||
      item.w !== other.w ||
      item.h !== other.h
    ) {
      return false
    }
  }
  return true
}

export function gridLayoutClassName(options?: {
  dragging?: boolean
  resizing?: boolean
  className?: string
}): string {
  return cx(
    'yp-grid-layout',
    options?.dragging && 'yp-grid-layout--dragging',
    options?.resizing && 'yp-grid-layout--resizing',
    options?.className,
  )
}

export function gridItemClassName(options?: {
  dragging?: boolean
  resizing?: boolean
  static?: boolean
  placeholder?: boolean
  className?: string
}): string {
  return cx(
    'yp-grid-item',
    options?.dragging && 'yp-grid-item--dragging',
    options?.resizing && 'yp-grid-item--resizing',
    options?.static && 'yp-grid-item--static',
    options?.placeholder && 'yp-grid-item--placeholder',
    options?.className,
  )
}
