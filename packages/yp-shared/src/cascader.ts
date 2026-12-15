import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

export interface CascaderOption {
  value: string | number
  label: string
  disabled?: boolean
  children?: CascaderOption[]
  [key: string]: unknown
}
export type CascaderPath = Array<string | number>
/** 单选为路径；多选为路径数组 */
export type CascaderValue = CascaderPath | CascaderPath[] | null

export type CascaderExpandTrigger = 'click' | 'hover'

export interface CascaderFieldNames {
  label?: string
  value?: string
  children?: string
  disabled?: string
}

/**
 * Cascader 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface CascaderBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  /** EP / Naive / TD；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  placeholder?: string
  block?: boolean
  /** EP change-on-select / Ant changeOnSelect / TD|EP checkStrictly（任一级可选） */
  changeOnSelect?: boolean
  checkStrictly?: boolean
  /** EP / Ant / Naive：展开方式 */
  expandTrigger?: CascaderExpandTrigger
  /** EP / Naive / TD filterable；Ant showSearch */
  filterable?: boolean
  showSearch?: boolean
  /** EP / Ant / Naive / TD 多选 */
  multiple?: boolean
  /** 显示完整路径；Naive show-path；EP show-all-levels，默认 true */
  showAllLevels?: boolean
  showPath?: boolean
  /** 路径分隔符，默认 ' / ' */
  separator?: string
  /** 是否显示箭头 */
  showArrow?: boolean
  loading?: boolean
  loadingText?: string
  status?: ComponentStatus
  bordered?: boolean
  borderless?: boolean
  /** 多选折叠 */
  collapseTags?: boolean
  maxTagCount?: number
  /** 字段映射 */
  fieldNames?: CascaderFieldNames
  keys?: CascaderFieldNames
  labelField?: string
  valueField?: string
  childrenField?: string
  /** 下拉 class */
  popupClassName?: string
  popperClass?: string
  overlayClassName?: string
  empty?: string
  noMatchText?: string
  notFoundContent?: string
  id?: string
}

export function resolveCascaderClearable(
  props: Pick<CascaderBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveCascaderFilterable(
  props: Pick<CascaderBaseProps, 'filterable' | 'showSearch'>,
): boolean {
  return Boolean(props.filterable ?? props.showSearch)
}

/** 任一级可选：changeOnSelect / checkStrictly */
export function resolveCascaderChangeOnSelect(
  props: Pick<CascaderBaseProps, 'changeOnSelect' | 'checkStrictly'>,
): boolean {
  return Boolean(props.changeOnSelect ?? props.checkStrictly)
}

export function resolveCascaderShowPath(
  props: Pick<CascaderBaseProps, 'showAllLevels' | 'showPath'>,
): boolean {
  if (props.showAllLevels != null) return props.showAllLevels
  if (props.showPath != null) return props.showPath
  return true
}

export function resolveCascaderSeparator(
  props: Pick<CascaderBaseProps, 'separator'>,
): string {
  return props.separator ?? ' / '
}

export function resolveCascaderExpandTrigger(
  props: Pick<CascaderBaseProps, 'expandTrigger'>,
): CascaderExpandTrigger {
  return props.expandTrigger === 'hover' ? 'hover' : 'click'
}

export function resolveCascaderBorderless(
  props: Pick<CascaderBaseProps, 'borderless' | 'bordered'>,
): boolean {
  if (props.borderless != null) return props.borderless
  if (props.bordered != null) return !props.bordered
  return false
}

export function resolveCascaderFieldNames(
  props: Pick<
    CascaderBaseProps,
    'fieldNames' | 'keys' | 'labelField' | 'valueField' | 'childrenField'
  >,
): Required<CascaderFieldNames> {
  const src = props.fieldNames ?? props.keys ?? {}
  return {
    label: props.labelField ?? src.label ?? 'label',
    value: props.valueField ?? src.value ?? 'value',
    children: props.childrenField ?? src.children ?? 'children',
    disabled: src.disabled ?? 'disabled',
  }
}

export function resolveCascaderPopupClass(
  props: Pick<CascaderBaseProps, 'popupClassName' | 'popperClass' | 'overlayClassName'>,
): string | undefined {
  return props.popupClassName ?? props.popperClass ?? props.overlayClassName
}

export function resolveCascaderCollapseCount(
  props: Pick<CascaderBaseProps, 'collapseTags' | 'maxTagCount'>,
): number | false {
  if (typeof props.maxTagCount === 'number') return props.maxTagCount
  if (props.collapseTags) return 1
  return false
}

export function resolveCascaderEmptyText(
  props: Pick<CascaderBaseProps, 'empty' | 'noMatchText' | 'notFoundContent'>,
  hasQuery: boolean,
): string {
  if (hasQuery) {
    return props.noMatchText ?? props.notFoundContent ?? props.empty ?? '无匹配数据'
  }
  return props.empty ?? props.notFoundContent ?? '暂无数据'
}

function normalizeOne(
  raw: unknown,
  keys: Required<CascaderFieldNames>,
): CascaderOption | null {
  if (raw == null || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const value = (o[keys.value] ?? o.value) as string | number
  const label = String(o[keys.label] ?? o.label ?? value)
  const disabled = Boolean(o[keys.disabled] ?? o.disabled)
  const childrenRaw = (o[keys.children] ?? o.children) as unknown[] | undefined
  const children = childrenRaw?.length
    ? (childrenRaw.map((c) => normalizeOne(c, keys)).filter(Boolean) as CascaderOption[])
    : undefined
  return { ...o, value, label, disabled, children }
}

export function normalizeCascaderOptions(
  options: unknown[] | undefined,
  fieldNames?: CascaderFieldNames,
): CascaderOption[] {
  if (!options?.length) return []
  const keys: Required<CascaderFieldNames> = {
    label: fieldNames?.label ?? 'label',
    value: fieldNames?.value ?? 'value',
    children: fieldNames?.children ?? 'children',
    disabled: fieldNames?.disabled ?? 'disabled',
  }
  return options.map((o) => normalizeOne(o, keys)).filter(Boolean) as CascaderOption[]
}

export function getCascaderLabelPath(
  options: CascaderOption[],
  path: CascaderPath,
  separator = ' / ',
  showPath = true,
): string {
  const labels: string[] = []
  let current = options
  for (const v of path) {
    const node = current.find((o) => o.value === v)
    if (!node) break
    labels.push(node.label)
    current = node.children ?? []
  }
  if (!labels.length) return ''
  if (!showPath) return labels[labels.length - 1] ?? ''
  return labels.join(separator)
}

export function getCascaderNodesByPath(
  options: CascaderOption[],
  path: CascaderPath,
): CascaderOption[] {
  const nodes: CascaderOption[] = []
  let current = options
  for (const v of path) {
    const node = current.find((o) => o.value === v)
    if (!node) break
    nodes.push(node)
    current = node.children ?? []
  }
  return nodes
}

export interface CascaderFlatOption {
  path: CascaderPath
  labels: string[]
  option: CascaderOption
  disabled: boolean
}

/** 扁平化所有叶子（及可选中间节点）路径，用于过滤 */
export function flattenCascaderOptions(
  options: CascaderOption[],
  changeOnSelect = false,
  parentPath: CascaderPath = [],
  parentLabels: string[] = [],
  parentDisabled = false,
): CascaderFlatOption[] {
  const out: CascaderFlatOption[] = []
  for (const opt of options) {
    const path = [...parentPath, opt.value]
    const labels = [...parentLabels, opt.label]
    const disabled = parentDisabled || Boolean(opt.disabled)
    const hasChildren = Boolean(opt.children?.length)
    if (!hasChildren || changeOnSelect) {
      out.push({ path, labels, option: opt, disabled })
    }
    if (hasChildren) {
      out.push(
        ...flattenCascaderOptions(opt.children!, changeOnSelect, path, labels, disabled),
      )
    }
  }
  return out
}

export function filterCascaderFlatOptions(
  list: CascaderFlatOption[],
  query: string,
  filterMethod?: (query: string, option: CascaderFlatOption) => boolean,
): CascaderFlatOption[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  if (filterMethod) return list.filter((o) => filterMethod(query, o))
  return list.filter(
    (o) =>
      o.labels.some((l) => l.toLowerCase().includes(q)) ||
      o.path.some((v) => String(v).toLowerCase().includes(q)),
  )
}

export function isCascaderValueEmpty(
  value: CascaderValue | undefined,
  multiple?: boolean,
): boolean {
  if (value == null) return true
  if (multiple) return !Array.isArray(value) || value.length === 0
  return !Array.isArray(value) || value.length === 0
}

export function cascaderClassName(props: CascaderBaseProps = {}, extra?: string): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  return cx(
    'yp-cascader',
    size !== 'md' && `yp-cascader--${size}`,
    props.disabled && 'yp-cascader--disabled',
    props.readonly && 'yp-cascader--readonly',
    props.loading && 'yp-cascader--loading',
    props.block && 'yp-cascader--block',
    props.multiple && 'yp-cascader--multiple',
    resolveCascaderBorderless(props) && 'yp-cascader--borderless',
    props.status && props.status !== 'default' && `yp-cascader--${props.status}`,
    extra,
  )
}

export function cascaderDropdownClassName(open?: boolean, extra?: string): string {
  // 不叠加 yp-dropdown__menu，避免透明背景
  return cx('yp-cascader-dropdown', open && 'yp-cascader-dropdown--open', extra)
}
