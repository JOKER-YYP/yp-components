import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

export type SelectValue = string | number | boolean | null
export type SelectValueMultiple = Array<string | number>
export type SelectModelValue = string | number | Array<string | number> | null
export type SelectSize = ComponentSize | 'small' | 'medium' | 'large' | 'default'
/** Ant mode；tags ≈ allowCreate + multiple */
export type SelectMode = 'default' | 'multiple' | 'tags'

export interface SelectOption {
  value: string | number
  label: string
  disabled?: boolean
  /** 分组标题（扁平扩展） */
  group?: string
  [key: string]: unknown
}

/** Naive SelectGroupOption：`type: 'group'` + children */
export interface SelectGroupOption {
  type: 'group'
  label: string
  key?: string | number
  children?: Array<SelectOption | Record<string, unknown>>
  [key: string]: unknown
}

export type SelectRawOption = SelectOption | SelectGroupOption | Record<string, unknown>

/** 下拉渲染项 */
export type SelectListItem =
  | { kind: 'group'; key: string | number; label: string }
  | { kind: 'option'; option: SelectOption }

/** 字段映射：EP props / TD keys / Naive label-field */
export interface SelectFieldNames {
  label?: string
  value?: string
  disabled?: string
  options?: string
  children?: string
}

/**
 * Select 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface SelectBaseProps {
  size?: SelectSize
  disabled?: boolean
  readonly?: boolean
  /** EP / Naive / TD；Ant `allowClear` */
  clearable?: boolean
  allowClear?: boolean
  /** EP / Naive；Ant `showSearch`；TD `filterable` */
  filterable?: boolean
  showSearch?: boolean
  multiple?: boolean
  /** Ant `mode`；tags 视为 multiple + allowCreate */
  mode?: SelectMode
  placeholder?: string
  block?: boolean
  /** 远程/异步加载中 */
  loading?: boolean
  loadingText?: string
  /** EP / Naive：远程搜索 */
  remote?: boolean
  /** EP `allow-create` / Naive `tag` / Ant mode=tags */
  allowCreate?: boolean
  tag?: boolean
  /** EP：多选最多可选数量，0 不限制 */
  multipleLimit?: number
  max?: number
  /** EP collapse-tags / Ant maxTagCount / Naive max-tag-count */
  collapseTags?: boolean
  maxTagCount?: number | 'responsive'
  /** 折叠后是否展示剩余数量 */
  collapseTagsTooltip?: boolean
  /** Naive：多选过滤后选中是否清空关键词，默认 true */
  clearFilterAfterSelect?: boolean
  /** 无匹配 / 无数据文案；Ant notFoundContent */
  noMatchText?: string
  noDataText?: string
  notFoundContent?: string
  empty?: string
  /** 是否显示下拉箭头；默认 true */
  showArrow?: boolean
  /** Ant / TD / Naive：校验态描边 */
  status?: ComponentStatus
  /** Ant bordered=false / TD borderless */
  bordered?: boolean
  borderless?: boolean
  /** 下拉 class；EP popper-class / Ant popupClassName / TD popupProps */
  popupClassName?: string
  popperClass?: string
  overlayClassName?: string
  /** 字段映射对象 */
  fieldNames?: SelectFieldNames
  keys?: SelectFieldNames
  /** Naive `label-field` / `value-field` / `children-field` */
  labelField?: string
  valueField?: string
  childrenField?: string
  /** 原生 */
  id?: string
  name?: string
  autofocus?: boolean
  /** 下拉最大高度 */
  maxHeight?: number | string
}

export function resolveSelectClearable(props: Pick<SelectBaseProps, 'clearable' | 'allowClear'>): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveSelectFilterable(
  props: Pick<SelectBaseProps, 'filterable' | 'showSearch' | 'remote'>,
): boolean {
  if (props.remote) return true
  return Boolean(props.filterable ?? props.showSearch)
}

export function resolveSelectMultiple(
  props: Pick<SelectBaseProps, 'multiple' | 'mode'>,
): boolean {
  if (props.multiple) return true
  return props.mode === 'multiple' || props.mode === 'tags'
}

export function resolveSelectAllowCreate(
  props: Pick<SelectBaseProps, 'allowCreate' | 'tag' | 'mode'>,
): boolean {
  return Boolean(props.allowCreate ?? props.tag ?? props.mode === 'tags')
}

export function resolveSelectMultipleLimit(
  props: Pick<SelectBaseProps, 'multipleLimit' | 'max'>,
): number {
  const n = props.multipleLimit ?? props.max ?? 0
  return typeof n === 'number' && n > 0 ? n : 0
}

export function resolveSelectCollapseCount(
  props: Pick<SelectBaseProps, 'collapseTags' | 'maxTagCount'>,
): number | false {
  if (props.maxTagCount === 'responsive') return 1
  if (typeof props.maxTagCount === 'number') return props.maxTagCount
  if (props.collapseTags) return 1
  return false
}

export function resolveSelectClearFilterAfterSelect(
  props: Pick<SelectBaseProps, 'clearFilterAfterSelect'>,
): boolean {
  return props.clearFilterAfterSelect !== false
}

export function resolveSelectEmptyText(
  props: Pick<SelectBaseProps, 'noMatchText' | 'noDataText' | 'notFoundContent' | 'empty'>,
  hasQuery: boolean,
): string {
  if (hasQuery) {
    return props.noMatchText ?? props.notFoundContent ?? props.empty ?? '无匹配数据'
  }
  return props.noDataText ?? props.notFoundContent ?? props.empty ?? '暂无数据'
}

export function resolveSelectPopupClass(
  props: Pick<SelectBaseProps, 'popupClassName' | 'popperClass' | 'overlayClassName'>,
): string | undefined {
  return props.popupClassName ?? props.popperClass ?? props.overlayClassName
}

export function resolveSelectBorderless(
  props: Pick<SelectBaseProps, 'borderless' | 'bordered'>,
): boolean {
  if (props.borderless != null) return props.borderless
  if (props.bordered != null) return !props.bordered
  return false
}

export function resolveSelectFieldNames(
  props: Pick<
    SelectBaseProps,
    'fieldNames' | 'keys' | 'labelField' | 'valueField' | 'childrenField'
  >,
): Required<Pick<SelectFieldNames, 'label' | 'value' | 'disabled' | 'children'>> {
  const src = props.fieldNames ?? props.keys ?? {}
  return {
    label: props.labelField ?? src.label ?? 'label',
    value: props.valueField ?? src.value ?? 'value',
    disabled: src.disabled ?? 'disabled',
    children: props.childrenField ?? src.children ?? src.options ?? 'children',
  }
}

function normalizeOneOption(
  raw: unknown,
  keys: Required<Pick<SelectFieldNames, 'label' | 'value' | 'disabled'>>,
): SelectOption {
  if (raw == null || typeof raw !== 'object') {
    return { value: raw as string | number, label: String(raw) }
  }
  const o = raw as Record<string, unknown>
  const value = (o[keys.value] ?? o.value) as string | number
  const label = String(o[keys.label] ?? o.label ?? value)
  const disabled = Boolean(o[keys.disabled] ?? o.disabled)
  return { ...o, value, label, disabled }
}

/** 扁平化选项（忽略分组），用于选中回显与过滤值查找 */
export function normalizeSelectOptions(
  options: unknown[] | undefined,
  fieldNames?: SelectFieldNames,
): SelectOption[] {
  if (!options?.length) return []
  const keys = {
    label: fieldNames?.label ?? 'label',
    value: fieldNames?.value ?? 'value',
    disabled: fieldNames?.disabled ?? 'disabled',
    children: fieldNames?.children ?? 'children',
  }
  const out: SelectOption[] = []
  for (const raw of options) {
    if (raw == null || typeof raw !== 'object') {
      out.push(normalizeOneOption(raw, keys))
      continue
    }
    const o = raw as Record<string, unknown>
    if (o.type === 'group') {
      const children = (o[keys.children] ?? o.children) as unknown[] | undefined
      if (children?.length) {
        for (const child of children) out.push(normalizeOneOption(child, keys))
      }
      continue
    }
    out.push(normalizeOneOption(raw, keys))
  }
  return out
}

/** 带分组的下拉列表（Naive group） */
export function flattenSelectList(
  options: unknown[] | undefined,
  fieldNames?: SelectFieldNames,
): SelectListItem[] {
  if (!options?.length) return []
  const keys = {
    label: fieldNames?.label ?? 'label',
    value: fieldNames?.value ?? 'value',
    disabled: fieldNames?.disabled ?? 'disabled',
    children: fieldNames?.children ?? 'children',
  }
  const out: SelectListItem[] = []
  for (const raw of options) {
    if (raw == null || typeof raw !== 'object') {
      out.push({ kind: 'option', option: normalizeOneOption(raw, keys) })
      continue
    }
    const o = raw as Record<string, unknown>
    if (o.type === 'group') {
      const label = String(o[keys.label] ?? o.label ?? '')
      const key = (o.key as string | number | undefined) ?? label
      out.push({ kind: 'group', key, label })
      const children = (o[keys.children] ?? o.children) as unknown[] | undefined
      if (children?.length) {
        for (const child of children) {
          out.push({ kind: 'option', option: normalizeOneOption(child, keys) })
        }
      }
      continue
    }
    out.push({ kind: 'option', option: normalizeOneOption(raw, keys) })
  }
  return out
}

/** 过滤时保留仍有匹配子项的分组头 */
export function filterSelectList(
  list: SelectListItem[],
  query: string,
  filterMethod?: (query: string, option: SelectOption) => boolean,
): SelectListItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  const out: SelectListItem[] = []
  let pendingGroup: SelectListItem | null = null
  for (const item of list) {
    if (item.kind === 'group') {
      pendingGroup = item
      continue
    }
    const match = filterMethod
      ? filterMethod(query, item.option)
      : String(item.option.label ?? '').toLowerCase().includes(q)
    if (!match) continue
    if (pendingGroup) {
      out.push(pendingGroup)
      pendingGroup = null
    }
    out.push(item)
  }
  return out
}

export function selectClassName(props: SelectBaseProps = {}, extra?: string): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  return cx(
    'yp-select',
    size !== 'md' && `yp-select--${size}`,
    props.disabled && 'yp-select--disabled',
    props.readonly && 'yp-select--readonly',
    props.loading && 'yp-select--loading',
    props.block && 'yp-select--block',
    resolveSelectMultiple(props) && 'yp-select--multiple',
    resolveSelectBorderless(props) && 'yp-select--borderless',
    props.status && props.status !== 'default' && `yp-select--${props.status}`,
    extra,
  )
}

export function selectDropdownClassName(open?: boolean, extra?: string): string {
  return cx('yp-select-dropdown', open && 'yp-select-dropdown--open', extra)
}

export function filterOptions(
  options: SelectOption[],
  query: string,
  filterMethod?: (query: string, option: SelectOption) => boolean,
): SelectOption[] {
  const q = query.trim().toLowerCase()
  if (!q) return options
  if (filterMethod) return options.filter((o) => filterMethod(query, o))
  return options.filter((o) => String(o.label ?? '').toLowerCase().includes(q))
}

export function isSelectValueEmpty(
  value: SelectModelValue | undefined,
  multiple?: boolean,
): boolean {
  if (multiple) return !Array.isArray(value) || value.length === 0
  return value == null || value === ''
}
