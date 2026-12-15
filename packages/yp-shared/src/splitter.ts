import { cx } from './common'

/**
 * Splitter 分隔面板能力并集
 * - Ant Design：layout / orientation / vertical / lazy / Panel(size|defaultSize|min|max|resizable|collapsible) /
 *   onResize / onResizeStart / onResizeEnd / onCollapse
 * - Element Plus：layout / lazy / Panel(v-model:size|min|max|resizable|collapsible) /
 *   resize-start|resize|resize-end|collapse
 * - TDesign Split：direction / lazy / panelSize / splitSize / draggerIcon /
 *   resize* / getSizes|setSizes|reset / Panel(defaultSize|min|max|resizable)
 * - Naive UI Split：仅双面板；direction / size|defaultSize(0~1 或 px) / min / max / disabled /
 *   resize-trigger-size / slots 1|2|resize-trigger
 * @see https://ant.design/components/splitter
 * @see https://element-plus.org/zh-CN/component/splitter
 * @see https://tdesign.tencent.com/vue-next/components/split
 * @see https://www.naiveui.com/zh-CN/os-theme/components/split
 */

export type SplitterLayout = 'horizontal' | 'vertical'
export type SplitterSizeValue = number | string

export interface SplitterPanelSizeLimit {
  min?: number
  max?: number
}

export interface SplitterBaseProps {
  /**
   * 布局方向（Ant layout / EP layout）
   * @default 'horizontal'
   */
  layout?: SplitterLayout
  /** TD / Naive direction 别名 */
  direction?: SplitterLayout
  /** Ant orientation 别名 */
  orientation?: SplitterLayout
  /** Ant：true 时等同 vertical */
  vertical?: boolean
  /**
   * 拖拽时延迟更新面板尺寸（Ant / EP / TD）
   * @default false
   */
  lazy?: boolean
  /**
   * 禁用拖拽（Naive）
   * @default false
   */
  disabled?: boolean
  /** 双面板模式：首面板受控尺寸 */
  size?: SplitterSizeValue
  /** 双面板 / 首面板默认尺寸；number∈(0,1] 为比例 */
  defaultSize?: SplitterSizeValue
  /** 双面板共享 / 首面板最小 */
  min?: SplitterSizeValue
  /** 双面板共享 / 首面板最大 */
  max?: SplitterSizeValue
  /**
   * 是否可拖拽（双面板根级）
   * @default true
   */
  resizable?: boolean
  /** 分隔条厚度 px（TD splitSize / Naive resizeTriggerSize） */
  splitSize?: number
  resizeTriggerSize?: number
  /** TD：各面板共享 min/max */
  panelSize?: SplitterPanelSizeLimit
}

export interface SplitterPanelBaseProps {
  size?: SplitterSizeValue
  defaultSize?: SplitterSizeValue
  min?: SplitterSizeValue
  max?: SplitterSizeValue
  /**
   * @default true
   */
  resizable?: boolean
  /**
   * 快速折叠（Ant / EP）
   * @default false
   */
  collapsible?: boolean | { start?: boolean; end?: boolean }
}

export interface SplitterPanelConfig {
  size?: SplitterSizeValue
  defaultSize?: SplitterSizeValue
  min?: SplitterSizeValue
  max?: SplitterSizeValue
  resizable?: boolean
  collapsible?: boolean | { start?: boolean; end?: boolean }
}

export function resolveSplitterLayout(
  props: Pick<
    SplitterBaseProps,
    'layout' | 'direction' | 'orientation' | 'vertical'
  >,
): SplitterLayout {
  if (props.orientation === 'horizontal' || props.orientation === 'vertical') {
    return props.orientation
  }
  if (props.direction === 'horizontal' || props.direction === 'vertical') {
    return props.direction
  }
  if (props.vertical === true) return 'vertical'
  if (props.layout === 'vertical') return 'vertical'
  return 'horizontal'
}

export function resolveSplitterHandleSize(
  props: Pick<SplitterBaseProps, 'splitSize' | 'resizeTriggerSize'>,
): number {
  const raw = props.splitSize ?? props.resizeTriggerSize
  if (raw == null || !Number.isFinite(raw)) return 4
  return Math.max(2, raw)
}

/** 将 size 解析为像素；number∈(0,1] 视为比例 */
export function parseSplitterSize(
  value: SplitterSizeValue | undefined,
  containerSize: number,
  fallbackPx: number,
): number {
  if (containerSize <= 0) return Math.max(0, fallbackPx)
  if (value == null || value === '') return Math.max(0, fallbackPx)
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return Math.max(0, fallbackPx)
    if (value > 0 && value <= 1) return containerSize * value
    return Math.max(0, value)
  }
  const s = String(value).trim()
  if (s.endsWith('%')) {
    const n = parseFloat(s)
    return Number.isFinite(n) ? (containerSize * n) / 100 : fallbackPx
  }
  if (s.endsWith('px')) {
    const n = parseFloat(s)
    return Number.isFinite(n) ? Math.max(0, n) : fallbackPx
  }
  const n = parseFloat(s)
  if (!Number.isFinite(n)) return Math.max(0, fallbackPx)
  if (n > 0 && n <= 1) return containerSize * n
  return Math.max(0, n)
}

export function resolvePanelCollapsible(
  collapsible?: boolean | { start?: boolean; end?: boolean },
): { start: boolean; end: boolean } {
  if (collapsible === true) return { start: true, end: true }
  if (collapsible && typeof collapsible === 'object') {
    return {
      start: !!collapsible.start,
      end: !!collapsible.end,
    }
  }
  return { start: false, end: false }
}

export function initSplitterSizes(
  containerSize: number,
  handleSize: number,
  panels: SplitterPanelConfig[],
  root?: Pick<SplitterBaseProps, 'defaultSize' | 'size' | 'panelSize'>,
): number[] {
  const n = Math.max(1, panels.length)
  const gap = handleSize * Math.max(0, n - 1)
  const available = Math.max(0, containerSize - gap)

  if (n === 1) return [available]

  const explicit: Array<number | null> = panels.map((p, i) => {
    const raw = p.size ?? p.defaultSize ?? (i === 0 ? root?.size ?? root?.defaultSize : undefined)
    if (raw == null) return null
    return parseSplitterSize(raw, available, available / n)
  })

  const known = explicit.reduce<number>((s, v) => s + (v ?? 0), 0)
  const unknown = explicit.filter((v) => v == null).length
  const rest = Math.max(0, available - known)
  const each = unknown > 0 ? rest / unknown : 0

  let sizes = explicit.map((v) => (v == null ? each : v))
  const sum = sizes.reduce((a, b) => a + b, 0)
  if (sum > 0 && Math.abs(sum - available) > 0.5) {
    const scale = available / sum
    sizes = sizes.map((v) => v * scale)
  }
  return sizes.map((v) => Math.max(0, v))
}

export function clampSplitterPair(
  sizes: number[],
  index: number,
  nextPrimary: number,
  panels: SplitterPanelConfig[],
  containerSize: number,
  handleSize: number,
  root?: Pick<SplitterBaseProps, 'min' | 'max' | 'panelSize'>,
): number[] {
  const n = sizes.length
  if (index < 0 || index >= n - 1) return sizes.slice()
  const gap = handleSize * Math.max(0, n - 1)
  const available = Math.max(0, containerSize - gap)
  const pairTotal = sizes[index] + sizes[index + 1]

  const minA = parseSplitterSize(
    panels[index]?.min ?? root?.panelSize?.min ?? root?.min,
    available,
    0,
  )
  const maxA = parseSplitterSize(
    panels[index]?.max ?? root?.panelSize?.max ?? root?.max,
    available,
    pairTotal,
  )
  const minB = parseSplitterSize(
    panels[index + 1]?.min ?? root?.panelSize?.min,
    available,
    0,
  )
  const maxB = parseSplitterSize(
    panels[index + 1]?.max ?? root?.panelSize?.max,
    available,
    pairTotal,
  )

  let a = nextPrimary
  a = Math.max(minA, Math.min(maxA, a))
  a = Math.max(pairTotal - maxB, Math.min(pairTotal - minB, a))
  a = Math.max(0, Math.min(pairTotal, a))
  const next = sizes.slice()
  next[index] = a
  next[index + 1] = pairTotal - a
  return next
}

export function isSplitterHandleResizable(
  panels: SplitterPanelConfig[],
  index: number,
  rootResizable = true,
  disabled = false,
): boolean {
  if (disabled || rootResizable === false) return false
  const a = panels[index]
  const b = panels[index + 1]
  if (a?.resizable === false || b?.resizable === false) return false
  return true
}

export function splitterClassName(
  options?: {
    layout?: SplitterLayout
    disabled?: boolean
    lazy?: boolean
    dragging?: boolean
  },
  extra?: string,
): string {
  const layout = options?.layout ?? 'horizontal'
  return cx(
    'yp-splitter',
    `yp-splitter--${layout}`,
    options?.disabled && 'yp-splitter--disabled',
    options?.lazy && 'yp-splitter--lazy',
    options?.dragging && 'yp-splitter--dragging',
    extra,
  )
}

export function splitterPaneClassName(
  options?: { collapsed?: boolean; rest?: boolean },
  extra?: string,
): string {
  return cx(
    'yp-splitter__pane',
    options?.rest && 'yp-splitter__pane--rest',
    options?.collapsed && 'yp-splitter__pane--collapsed',
    extra,
  )
}

export function splitterHandleClassName(
  options?: { disabled?: boolean; active?: boolean },
  extra?: string,
): string {
  return cx(
    'yp-splitter__handle',
    options?.disabled && 'yp-splitter__handle--disabled',
    options?.active && 'yp-splitter__handle--active',
    extra,
  )
}
