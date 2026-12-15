import { cx } from './common'

export type TransferKey = string | number
export type TransferDirection = 'left' | 'right'
export type TransferTargetOrder = 'original' | 'push' | 'unshift'
/** 两列：目标 key 扁平数组；多列：第 1..N-1 列各自的 key 列表 */
export type TransferValue = TransferKey[] | TransferKey[][]

export interface TransferItem {
  /** Ant / 通用 key */
  key?: TransferKey
  /** EP value 别名 */
  value?: TransferKey
  title?: string
  /** EP / TD / Naive label */
  label?: string
  description?: string
  disabled?: boolean
  [key: string]: unknown
}

export interface TransferFieldNames {
  key?: string
  value?: string
  title?: string
  label?: string
  disabled?: string
}

export interface NormalizedTransferItem {
  key: TransferKey
  title: string
  disabled: boolean
  description?: string
  raw: TransferItem
}

/**
 * Transfer 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface TransferBaseProps {
  disabled?: boolean
  /** EP data；Ant dataSource；TD data；Naive options */
  data?: TransferItem[]
  dataSource?: TransferItem[]
  options?: TransferItem[]
  /** EP / Ant titles；TD title；Naive source-title / target-title；length≥3 启用多级 */
  titles?: string[]
  title?: string[]
  sourceTitle?: string
  targetTitle?: string
  /**
   * 搜索：
   * - EP filterable
   * - Ant showSearch
   * - TD search
   * - Naive source-filterable / target-filterable
   */
  filterable?: boolean
  showSearch?: boolean
  search?: boolean
  sourceFilterable?: boolean
  targetFilterable?: boolean
  filterPlaceholder?: string
  filterMethod?: (query: string, item: NormalizedTransferItem) => boolean
  filterOption?: (query: string, item: NormalizedTransferItem) => boolean
  filter?: (query: string, item: NormalizedTransferItem) => boolean
  /** EP button-texts；Ant operations；TD operation */
  buttonTexts?: [string, string]
  operations?: [string, string]
  operation?: [string, string]
  /** Ant oneWay；TD direction=right 近似单向 */
  oneWay?: boolean
  direction?: 'left' | 'right' | 'both'
  /** EP target-order；TD targetSort */
  targetOrder?: TransferTargetOrder
  targetSort?: TransferTargetOrder
  /** Ant showSelectAll；TD showCheckAll */
  showSelectAll?: boolean
  showCheckAll?: boolean
  /** EP props；TD keys；通用 fieldNames */
  fieldNames?: TransferFieldNames
  props?: TransferFieldNames
  keys?: { label?: string; value?: string; disabled?: string }
  emptyText?: string | string[]
  empty?: string | string[]
  notFoundContent?: string
}

/** 是否为多列目标矩阵（至少一项是数组） */
export function isTransferKeyMatrix(value: unknown): value is TransferKey[][] {
  return Array.isArray(value) && value.some((item) => Array.isArray(item))
}

export function resolveTransferData(
  props: Pick<TransferBaseProps, 'data' | 'dataSource' | 'options'>,
): TransferItem[] {
  return props.data ?? props.dataSource ?? props.options ?? []
}

export function resolveTransferFieldNames(
  props: Pick<TransferBaseProps, 'fieldNames' | 'props' | 'keys'>,
): Required<Pick<TransferFieldNames, 'key' | 'title' | 'disabled'>> & {
  label?: string
  value?: string
} {
  const fromKeys = props.keys
    ? {
        key: props.keys.value,
        value: props.keys.value,
        title: props.keys.label,
        label: props.keys.label,
        disabled: props.keys.disabled,
      }
    : undefined
  const merged = {
    ...fromKeys,
    ...props.props,
    ...props.fieldNames,
  }
  return {
    key: merged.key ?? merged.value ?? 'key',
    value: merged.value,
    title: merged.title ?? merged.label ?? 'title',
    label: merged.label,
    disabled: merged.disabled ?? 'disabled',
  }
}

export function normalizeTransferItems(
  items: TransferItem[],
  props: Pick<TransferBaseProps, 'fieldNames' | 'props' | 'keys'> = {},
): NormalizedTransferItem[] {
  const names = resolveTransferFieldNames(props)

  return items.map((raw) => {
    const keyRaw = raw[names.key] ?? raw.key ?? raw.value
    const titleRaw = raw[names.title] ?? raw.title ?? raw.label ?? String(keyRaw ?? '')
    const disabled = Boolean(raw[names.disabled] ?? raw.disabled)
    return {
      key: keyRaw as TransferKey,
      title: String(titleRaw),
      disabled,
      description: typeof raw.description === 'string' ? raw.description : undefined,
      raw,
    }
  })
}

export function resolveTransferTitles(
  props: Pick<TransferBaseProps, 'titles' | 'title' | 'sourceTitle' | 'targetTitle'>,
): string[] {
  if (props.sourceTitle != null || props.targetTitle != null) {
    return [props.sourceTitle ?? '源列表', props.targetTitle ?? '目标列表']
  }
  const t = props.titles ?? props.title
  if (Array.isArray(t) && t.length >= 2) return t.map((item) => String(item))
  return ['源列表', '目标列表']
}

/** 面板数量：titles.length，至少 2 */
export function resolveTransferPanelCount(
  props: Pick<TransferBaseProps, 'titles' | 'title' | 'sourceTitle' | 'targetTitle'>,
): number {
  return Math.max(2, resolveTransferTitles(props).length)
}

/**
 * 将 v-model / targetKeys / value 规范为长度 = panelCount-1 的目标矩阵。
 * 两列时扁平数组写入 targets[0]；多列时期望 TransferKey[][]。
 */
export function normalizeTransferTargets(
  value: TransferValue | undefined | null,
  panelCount: number,
): TransferKey[][] {
  const targetCount = Math.max(1, panelCount - 1)
  if (!Array.isArray(value)) {
    return Array.from({ length: targetCount }, () => [])
  }
  if (panelCount <= 2) {
    if (isTransferKeyMatrix(value)) return [[...(value[0] ?? [])]]
    return [[...(value as TransferKey[])]]
  }
  if (isTransferKeyMatrix(value) || value.length === 0) {
    return Array.from({ length: targetCount }, (_, i) => [
      ...((value as TransferKey[][])[i] ?? []),
    ])
  }
  // 多列却传入扁平数组：放入第一目标列，避免静默丢数据
  return Array.from({ length: targetCount }, (_, i) =>
    i === 0 ? [...(value as TransferKey[])] : [],
  )
}

/** 提交给外部的值：两列扁平，多列矩阵 */
export function toTransferEmittedValue(
  targets: TransferKey[][],
  panelCount: number,
): TransferValue {
  if (panelCount <= 2) return [...(targets[0] ?? [])]
  return targets.map((keys) => [...keys])
}

export function resolveTransferFilterable(
  props: Pick<
    TransferBaseProps,
    'filterable' | 'showSearch' | 'search' | 'sourceFilterable' | 'targetFilterable'
  >,
): { left: boolean; right: boolean } {
  if (props.sourceFilterable != null || props.targetFilterable != null) {
    return {
      left: Boolean(props.sourceFilterable),
      right: Boolean(props.targetFilterable),
    }
  }
  const on = Boolean(props.filterable ?? props.showSearch ?? props.search)
  return { left: on, right: on }
}

export function resolveTransferFilterFn(
  props: Pick<TransferBaseProps, 'filterMethod' | 'filterOption' | 'filter'>,
): ((query: string, item: NormalizedTransferItem) => boolean) | undefined {
  if (typeof props.filterMethod === 'function') return props.filterMethod
  if (typeof props.filterOption === 'function') return props.filterOption
  if (typeof props.filter === 'function') return props.filter
  return undefined
}

export function filterTransferItems(
  items: NormalizedTransferItem[],
  query: string,
  matcher?: (query: string, item: NormalizedTransferItem) => boolean,
): NormalizedTransferItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return items
  const match =
    matcher ??
    ((pattern, item) =>
      item.title.toLowerCase().includes(pattern) ||
      String(item.key).toLowerCase().includes(pattern) ||
      (item.description?.toLowerCase().includes(pattern) ?? false))
  return items.filter((item) => match(q, item))
}

export function resolveTransferButtonTexts(
  props: Pick<TransferBaseProps, 'buttonTexts' | 'operations' | 'operation'>,
): [string, string] {
  const t = props.buttonTexts ?? props.operations ?? props.operation
  if (Array.isArray(t) && t.length >= 2) return [String(t[0] || '›'), String(t[1] || '‹')]
  return ['›', '‹']
}

export function resolveTransferOneWay(
  props: Pick<TransferBaseProps, 'oneWay' | 'direction'>,
): boolean {
  if (props.oneWay != null) return Boolean(props.oneWay)
  if (props.direction === 'right') return true
  return false
}

export function resolveTransferTargetOrder(
  props: Pick<TransferBaseProps, 'targetOrder' | 'targetSort'>,
): TransferTargetOrder {
  return props.targetOrder ?? props.targetSort ?? 'original'
}

export function resolveTransferShowSelectAll(
  props: Pick<TransferBaseProps, 'showSelectAll' | 'showCheckAll'>,
): boolean {
  if (props.showSelectAll != null) return Boolean(props.showSelectAll)
  if (props.showCheckAll != null) return Boolean(props.showCheckAll)
  return true
}

export function resolveTransferEmptyText(
  props: Pick<TransferBaseProps, 'emptyText' | 'empty' | 'notFoundContent'>,
  side: 'left' | 'right' | number,
): string {
  const raw = props.emptyText ?? props.empty ?? props.notFoundContent
  if (Array.isArray(raw)) {
    const idx = typeof side === 'number' ? side : side === 'left' ? 0 : 1
    return String(raw[idx] ?? raw[raw.length - 1] ?? '暂无数据')
  }
  return raw != null ? String(raw) : '暂无数据'
}

/** 各面板是否可搜索；多列时全局开关作用于每一列 */
export function resolveTransferFilterablePanels(
  props: Pick<
    TransferBaseProps,
    'filterable' | 'showSearch' | 'search' | 'sourceFilterable' | 'targetFilterable'
  >,
  panelCount: number,
): boolean[] {
  const sides = resolveTransferFilterable(props)
  if (panelCount <= 2) return [sides.left, sides.right]
  const on = Boolean(props.filterable ?? props.showSearch ?? props.search)
  return Array.from({ length: panelCount }, (_, i) => {
    if (i === 0 && props.sourceFilterable != null) return Boolean(props.sourceFilterable)
    if (i === panelCount - 1 && props.targetFilterable != null) {
      return Boolean(props.targetFilterable)
    }
    return on
  })
}

export function resolveTransferFilterPlaceholder(
  props: Pick<TransferBaseProps, 'filterPlaceholder'>,
): string {
  return props.filterPlaceholder ?? '请输入搜索内容'
}

function mergeKeysByOrder(
  current: TransferKey[],
  moveKeys: TransferKey[],
  order: TransferTargetOrder,
  dataOrder: TransferKey[],
): TransferKey[] {
  const withoutDup = current.filter((k) => !moveKeys.includes(k))
  if (order === 'unshift') return [...moveKeys, ...withoutDup]
  if (order === 'push') return [...withoutDup, ...moveKeys]
  const nextSet = new Set([...withoutDup, ...moveKeys])
  return dataOrder.filter((k) => nextSet.has(k))
}

/**
 * 相邻面板移动：fromPanel / toPanel 为 0..N-1（0=候选列）。
 * 返回更新后的目标矩阵（不含第 0 列）。
 */
export function applyTransferPanelMove(options: {
  targets: TransferKey[][]
  fromPanel: number
  toPanel: number
  moveKeys: TransferKey[]
  order: TransferTargetOrder
  dataOrder: TransferKey[]
}): TransferKey[][] {
  const { targets, fromPanel, toPanel, moveKeys, order, dataOrder } = options
  if (!moveKeys.length || fromPanel === toPanel) {
    return targets.map((keys) => [...keys])
  }
  const moveSet = new Set(moveKeys)
  const next = targets.map((keys) => keys.filter((k) => !moveSet.has(k)))

  // 移入候选列：仅从各目标列移除即可
  if (toPanel <= 0) return next

  const ti = toPanel - 1
  next[ti] = mergeKeysByOrder(next[ti] ?? [], moveKeys, order, dataOrder)
  // fromPanel>0 时已在 map 中剔除；fromPanel===0 无需额外处理
  void fromPanel
  return next
}

/** 按 targetOrder 合并移动后的目标 keys（两列兼容） */
export function applyTransferMove(options: {
  currentTarget: TransferKey[]
  moveKeys: TransferKey[]
  direction: TransferDirection
  order: TransferTargetOrder
  /** original 排序时的全量 key 顺序 */
  dataOrder: TransferKey[]
}): TransferKey[] {
  const { currentTarget, moveKeys, direction, order, dataOrder } = options
  const next = applyTransferPanelMove({
    targets: [currentTarget],
    fromPanel: direction === 'right' ? 0 : 1,
    toPanel: direction === 'right' ? 1 : 0,
    moveKeys,
    order,
    dataOrder,
  })
  return next[0] ?? []
}

/**
 * 按目标矩阵划分各面板项；返回长度 = targets.length+1，[0] 为候选列。
 * 每个 key 只出现在一列（靠前的目标列优先占用）。
 */
export function partitionTransferPanels(
  items: NormalizedTransferItem[],
  targets: TransferKey[][],
): NormalizedTransferItem[][] {
  const byKey = new Map(items.map((i) => [i.key, i]))
  const claimed = new Set<TransferKey>()
  const targetPanels = targets.map((keys) => {
    const panel: NormalizedTransferItem[] = []
    for (const key of keys) {
      if (claimed.has(key)) continue
      const item = byKey.get(key)
      if (item) {
        claimed.add(key)
        panel.push(item)
      }
    }
    return panel
  })
  const source: NormalizedTransferItem[] = []
  for (const item of items) {
    if (!claimed.has(item.key)) source.push(item)
  }
  return [source, ...targetPanels]
}

export function partitionTransferItems(
  items: NormalizedTransferItem[],
  targetKeys: TransferKey[],
): { source: NormalizedTransferItem[]; target: NormalizedTransferItem[] } {
  const [source, target = []] = partitionTransferPanels(items, [targetKeys])
  return { source, target }
}

export function getTransferCheckableKeys(items: NormalizedTransferItem[]): TransferKey[] {
  return items.filter((i) => !i.disabled).map((i) => i.key)
}

export function transferClassName(
  props: TransferBaseProps & { oneWay?: boolean; panelCount?: number } = {},
  extra?: string,
): string {
  const panels = props.panelCount ?? resolveTransferPanelCount(props)
  return cx(
    'yp-transfer',
    props.disabled && 'yp-transfer--disabled',
    resolveTransferOneWay(props) && 'yp-transfer--one-way',
    panels > 2 && 'yp-transfer--multi',
    extra,
  )
}
