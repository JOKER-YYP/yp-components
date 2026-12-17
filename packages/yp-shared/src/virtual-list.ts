import { cx } from './common'

/**
 * VirtualList 虚拟列表（定高）
 */

export interface VirtualListBaseProps {
  /** 预估/固定行高 px @default 48 */
  itemHeight?: number
  /** 可视区上下额外渲染条数 @default 4 */
  overscan?: number
  /** 列表高度；数字视为 px；不传则 100% 填满父级 */
  height?: number | string
  /** 容器最大高度 */
  maxHeight?: number | string
  className?: string
  customClass?: string
}

export interface VirtualWindow {
  start: number
  end: number
  offset: number
  totalHeight: number
}

export function resolveVirtualItemHeight(
  props: Pick<VirtualListBaseProps, 'itemHeight'>,
): number {
  const n = Number(props.itemHeight ?? 48)
  return Number.isFinite(n) && n > 0 ? n : 48
}

export function resolveVirtualOverscan(
  props: Pick<VirtualListBaseProps, 'overscan'>,
): number {
  const n = Number(props.overscan ?? 4)
  if (!Number.isFinite(n) || n < 0) return 4
  return Math.floor(n)
}

export function toVirtualCssSize(value?: number | string): string | undefined {
  if (value == null || value === '') return undefined
  if (typeof value === 'number') return `${value}px`
  return String(value)
}

export function computeVirtualListWindow(options: {
  scrollTop: number
  viewportHeight: number
  itemCount: number
  itemHeight: number
  overscan: number
}): VirtualWindow {
  const itemHeight = Math.max(1, options.itemHeight)
  const count = Math.max(0, Math.floor(options.itemCount))
  const totalHeight = count * itemHeight
  if (count === 0) {
    return { start: 0, end: 0, offset: 0, totalHeight: 0 }
  }
  const viewport = Math.max(0, options.viewportHeight)
  const rawStart = Math.floor(Math.max(0, options.scrollTop) / itemHeight)
  const visible = Math.ceil(viewport / itemHeight) + 1
  const start = Math.max(0, rawStart - options.overscan)
  const end = Math.min(count, rawStart + visible + options.overscan)
  return {
    start,
    end,
    offset: start * itemHeight,
    totalHeight,
  }
}

export function virtualListClassName(
  options?: { className?: string },
  extra?: string,
): string {
  return cx('yp-virtual-list', options?.className, extra)
}
