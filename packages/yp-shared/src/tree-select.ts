import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'
import { type TreeNodeBase, flattenTree, findTreePath } from './tree'
import { dropdownPanelClassName } from './dropdown'

export type TreeSelectValue = string | number
export type TreeSelectModelValue = TreeSelectValue | TreeSelectValue[] | null
/** Ant SHOW_* / Naive checkStrategy */
export type TreeSelectCheckStrategy =
  | 'all'
  | 'parent'
  | 'child'
  | 'SHOW_ALL'
  | 'SHOW_PARENT'
  | 'SHOW_CHILD'

export interface TreeSelectOption extends TreeNodeBase {
  /** Ant title 别名 */
  title?: string
  /** Naive key 别名 */
  key?: TreeSelectValue
  isLeaf?: boolean
  [key: string]: unknown
}

export interface TreeSelectFieldNames {
  label?: string
  value?: string
  children?: string
  disabled?: string
  key?: string
  title?: string
}

/**
 * TreeSelect 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface TreeSelectBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  /** EP / Naive clearable；Ant allowClear；TD clearable */
  clearable?: boolean
  allowClear?: boolean
  placeholder?: string
  block?: boolean
  status?: ComponentStatus | 'error' | 'warning' | 'success'
  loading?: boolean
  /** EP / Naive / TD multiple；Ant multiple */
  multiple?: boolean
  /** EP show-checkbox；Ant treeCheckable；Naive checkable */
  showCheckbox?: boolean
  treeCheckable?: boolean
  checkable?: boolean
  /** EP check-strictly；Ant treeCheckStrictly；Naive cascade=false */
  checkStrictly?: boolean
  treeCheckStrictly?: boolean
  cascade?: boolean
  /**
   * 勾选回填策略（对标 Ant showCheckedStrategy / Naive checkStrategy）
   * - child / SHOW_CHILD：只回填子节点（默认，勾选模式下）
   * - parent / SHOW_PARENT：子全选时只回填父节点
   * - all / SHOW_ALL：父子都回填
   */
  showCheckedStrategy?: TreeSelectCheckStrategy
  checkStrategy?: TreeSelectCheckStrategy
  /** 仅可选叶子；EP */
  onlyLeaf?: boolean
  /** EP filterable；Ant showSearch；TD/Naive filterable */
  filterable?: boolean
  showSearch?: boolean
  filterMethod?: (query: string, node: NormalizedTreeSelectNode) => boolean
  filterNodeMethod?: (query: string, node: NormalizedTreeSelectNode) => boolean
  filterTreeNode?: boolean | ((query: string, node: NormalizedTreeSelectNode) => boolean)
  filter?: (query: string, node: NormalizedTreeSelectNode) => boolean
  /** EP show-line；Ant showLine；Naive show-line */
  showLine?: boolean
  treeLine?: boolean
  'show-line'?: boolean
  /** Ant bordered=false / TD·Naive borderless */
  bordered?: boolean
  borderless?: boolean
  /** 数据：EP/TD data；Ant treeData；Naive options */
  options?: TreeSelectOption[]
  data?: TreeSelectOption[]
  treeData?: TreeSelectOption[]
  fieldNames?: TreeSelectFieldNames
  /** 默认展开全部 */
  defaultExpandAll?: boolean
  treeDefaultExpandAll?: boolean
  /** 展开 keys */
  expandedKeys?: TreeSelectValue[]
  defaultExpandedKeys?: TreeSelectValue[]
  treeDefaultExpandedKeys?: TreeSelectValue[]
  treeExpandedKeys?: TreeSelectValue[]
  /** 多选标签折叠 */
  maxTagCount?: number | 'responsive'
  maxCollapseTags?: number
  collapseTags?: boolean
  /** 选后清空筛选 */
  clearFilterAfterSelect?: boolean
  /** 下拉是否与选择器同宽 */
  consistentMenuWidth?: boolean
  popupClassName?: string
  dropdownClassName?: string
  emptyText?: string
  notFoundContent?: string
  /** EP lazy */
  lazy?: boolean
  /**
   * 异步加载：
   * - Ant `loadData`：返回 Promise，可 resolve 子节点数组，或自行更新 treeData
   * - EP `load(node, resolve)`：通过 resolve(children) 回填
   * - Naive `onLoad`：返回 Promise，通常直接改 option.children
   */
  loadData?: (
    node: NormalizedTreeSelectNode,
  ) => Promise<TreeSelectOption[] | void> | TreeSelectOption[] | void
  load?: (
    node: NormalizedTreeSelectNode,
    resolve: (children: TreeSelectOption[]) => void,
  ) => void
  onLoad?: (option: TreeSelectOption) => Promise<void> | void
}

export interface NormalizedTreeSelectNode {
  value: TreeSelectValue
  label: string
  disabled: boolean
  children?: NormalizedTreeSelectNode[]
  isLeaf: boolean
  depth: number
  parentValue: TreeSelectValue | null
  raw: TreeSelectOption
}

export function resolveTreeSelectClearable(
  props: Pick<TreeSelectBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  if (props.clearable != null) return Boolean(props.clearable)
  if (props.allowClear != null) return Boolean(props.allowClear)
  return false
}

export function resolveTreeSelectMultiple(
  props: Pick<TreeSelectBaseProps, 'multiple' | 'showCheckbox' | 'treeCheckable' | 'checkable'>,
): boolean {
  if (props.multiple != null) return Boolean(props.multiple)
  // Ant: treeCheckable 时 multiple 为 true
  return resolveTreeSelectCheckable(props)
}

export function resolveTreeSelectCheckable(
  props: Pick<TreeSelectBaseProps, 'showCheckbox' | 'treeCheckable' | 'checkable'>,
): boolean {
  return Boolean(props.showCheckbox ?? props.treeCheckable ?? props.checkable)
}

export function resolveTreeSelectFilterable(
  props: Pick<TreeSelectBaseProps, 'filterable' | 'showSearch'>,
): boolean {
  return Boolean(props.filterable ?? props.showSearch)
}

export function resolveTreeSelectCheckStrictly(
  props: Pick<TreeSelectBaseProps, 'checkStrictly' | 'treeCheckStrictly' | 'cascade'>,
): boolean {
  if (props.checkStrictly != null) return Boolean(props.checkStrictly)
  if (props.treeCheckStrictly != null) return Boolean(props.treeCheckStrictly)
  if (props.cascade != null) return !props.cascade
  return false
}

/** 归一化策略名；勾选模式下默认 child（Ant SHOW_CHILD） */
export function resolveTreeSelectCheckStrategy(
  props: Pick<
    TreeSelectBaseProps,
    'showCheckedStrategy' | 'checkStrategy' | 'showCheckbox' | 'treeCheckable' | 'checkable'
  >,
): 'all' | 'parent' | 'child' {
  const raw = props.showCheckedStrategy ?? props.checkStrategy
  if (raw === 'SHOW_ALL' || raw === 'all') return 'all'
  if (raw === 'SHOW_PARENT' || raw === 'parent') return 'parent'
  if (raw === 'SHOW_CHILD' || raw === 'child') return 'child'
  return resolveTreeSelectCheckable(props) ? 'child' : 'all'
}

export function resolveTreeSelectDefaultExpandAll(
  props: Pick<TreeSelectBaseProps, 'defaultExpandAll' | 'treeDefaultExpandAll'>,
): boolean {
  return Boolean(props.defaultExpandAll ?? props.treeDefaultExpandAll)
}

export function resolveTreeSelectData(
  props: Pick<TreeSelectBaseProps, 'options' | 'data' | 'treeData'>,
): TreeSelectOption[] {
  return props.options ?? props.data ?? props.treeData ?? []
}

export function resolveTreeSelectFieldNames(
  fieldNames?: TreeSelectFieldNames,
): Required<Pick<TreeSelectFieldNames, 'label' | 'value' | 'children' | 'disabled'>> & {
  key: string
  title: string
} {
  return {
    label: fieldNames?.label ?? 'label',
    value: fieldNames?.value ?? 'value',
    children: fieldNames?.children ?? 'children',
    disabled: fieldNames?.disabled ?? 'disabled',
    key: fieldNames?.key ?? 'key',
    title: fieldNames?.title ?? 'title',
  }
}

export function normalizeTreeSelectNodes(
  nodes: TreeSelectOption[],
  fieldNames?: TreeSelectFieldNames,
  depth = 0,
  parentValue: TreeSelectValue | null = null,
): NormalizedTreeSelectNode[] {
  const fields = resolveTreeSelectFieldNames(fieldNames)
  const result: NormalizedTreeSelectNode[] = []
  for (const raw of nodes) {
    const value = (raw[fields.value] ?? raw[fields.key] ?? raw.value ?? raw.key) as TreeSelectValue
    const label = String(
      raw[fields.label] ?? raw[fields.title] ?? raw.label ?? raw.title ?? value ?? '',
    )
    const disabled = Boolean(raw[fields.disabled] ?? raw.disabled)
    const childrenRaw = (raw[fields.children] ?? raw.children) as TreeSelectOption[] | undefined
    const hasChildrenArray = Array.isArray(childrenRaw)
    const children = hasChildrenArray
      ? childrenRaw.length
        ? normalizeTreeSelectNodes(childrenRaw, fieldNames, depth + 1, value)
        : []
      : undefined
    const isLeaf =
      raw.isLeaf != null ? Boolean(raw.isLeaf) : !hasChildrenArray || childrenRaw.length === 0
    result.push({
      value,
      label,
      disabled,
      children,
      isLeaf,
      depth,
      parentValue,
      raw,
    })
  }
  return result
}

export function resolveTreeSelectHasLoader(
  props: Pick<TreeSelectBaseProps, 'lazy' | 'loadData' | 'load' | 'onLoad'>,
): boolean {
  return Boolean(props.lazy || props.loadData || props.load || props.onLoad)
}

/** 是否显示展开按钮（含未加载的非叶子节点） */
export function treeSelectNodeExpandable(
  node: NormalizedTreeSelectNode,
  hasLoader: boolean,
  loadedKeys?: Set<TreeSelectValue>,
): boolean {
  if (node.children && node.children.length > 0) return true
  if (hasLoader && !node.isLeaf && !(loadedKeys?.has(node.value))) return true
  return false
}

/** 是否需要触发异步加载 */
export function treeSelectNodeNeedsLoad(
  node: NormalizedTreeSelectNode,
  loadedKeys: Set<TreeSelectValue>,
  hasLoader: boolean,
): boolean {
  if (!hasLoader || node.isLeaf || loadedKeys.has(node.value)) return false
  return !(node.children && node.children.length > 0)
}

/** 在树数据中写入某节点的 children（不可变更新） */
export function updateTreeSelectChildren(
  nodes: TreeSelectOption[],
  parentValue: TreeSelectValue,
  children: TreeSelectOption[],
  fieldNames?: TreeSelectFieldNames,
): TreeSelectOption[] {
  const fields = resolveTreeSelectFieldNames(fieldNames)
  return nodes.map((node) => {
    const value = (node[fields.value] ?? node[fields.key] ?? node.value ?? node.key) as TreeSelectValue
    const childList = (node[fields.children] ?? node.children) as TreeSelectOption[] | undefined
    if (value === parentValue) {
      return { ...node, [fields.children]: children, children }
    }
    if (Array.isArray(childList) && childList.length) {
      const nextChildren = updateTreeSelectChildren(childList, parentValue, children, fieldNames)
      return {
        ...node,
        [fields.children]: nextChildren,
        children: nextChildren,
      }
    }
    return node
  })
}

/** 初始已有子节点的视为已加载 */
export function collectLoadedTreeSelectKeys(
  nodes: NormalizedTreeSelectNode[],
  acc: Set<TreeSelectValue> = new Set(),
): Set<TreeSelectValue> {
  for (const node of nodes) {
    if (node.children && node.children.length > 0) {
      acc.add(node.value)
      collectLoadedTreeSelectKeys(node.children, acc)
    } else if (node.isLeaf || (Array.isArray(node.children) && node.children.length === 0)) {
      // 空数组 children 也算加载过（EP resolve([])）
      if (Array.isArray(node.children)) acc.add(node.value)
    }
  }
  return acc
}

export function flattenNormalizedTree(
  nodes: NormalizedTreeSelectNode[],
): NormalizedTreeSelectNode[] {
  const out: NormalizedTreeSelectNode[] = []
  const walk = (list: NormalizedTreeSelectNode[]) => {
    for (const n of list) {
      out.push(n)
      if (n.children?.length) walk(n.children)
    }
  }
  walk(nodes)
  return out
}

export function getTreeSelectVisibleNodes(
  flat: NormalizedTreeSelectNode[],
  expanded: Set<TreeSelectValue>,
): NormalizedTreeSelectNode[] {
  return flat.filter((node) => {
    if (node.depth === 0) return true
    let parent = node.parentValue
    while (parent != null) {
      if (!expanded.has(parent)) return false
      const p = flat.find((n) => n.value === parent)
      parent = p?.parentValue ?? null
    }
    return true
  })
}

export function filterTreeSelectNodes(
  nodes: NormalizedTreeSelectNode[],
  query: string,
  matcher?: (query: string, node: NormalizedTreeSelectNode) => boolean,
): NormalizedTreeSelectNode[] {
  const q = query.trim().toLowerCase()
  if (!q) return nodes
  const match =
    matcher ??
    ((pattern, node) =>
      node.label.toLowerCase().includes(pattern) || String(node.value).toLowerCase().includes(pattern))

  const walk = (list: NormalizedTreeSelectNode[]): NormalizedTreeSelectNode[] => {
    const out: NormalizedTreeSelectNode[] = []
    for (const node of list) {
      const children = node.children?.length ? walk(node.children) : undefined
      if (match(q, node) || (children && children.length > 0)) {
        out.push({ ...node, children })
      }
    }
    return out
  }
  return walk(nodes)
}

export function resolveTreeSelectFilterFn(
  props: Pick<
    TreeSelectBaseProps,
    'filterMethod' | 'filterNodeMethod' | 'filterTreeNode' | 'filter'
  >,
): ((query: string, node: NormalizedTreeSelectNode) => boolean) | undefined {
  if (typeof props.filterMethod === 'function') return props.filterMethod
  if (typeof props.filterNodeMethod === 'function') return props.filterNodeMethod
  if (typeof props.filter === 'function') return props.filter
  if (typeof props.filterTreeNode === 'function') return props.filterTreeNode
  /**
   * Ant `filterTreeNode={false}` 表示关闭过滤。
   * 注意：Vue 会把未传的 Boolean prop 转成 false，组件侧须 default: undefined，
   * 否则会误走「全部匹配」导致过滤失效。
   */
  if (props.filterTreeNode === false) return () => true
  return undefined
}

export function findNormalizedNode(
  flat: NormalizedTreeSelectNode[],
  value: TreeSelectValue,
): NormalizedTreeSelectNode | undefined {
  return flat.find((n) => n.value === value)
}

export function getTreeSelectLabels(
  flat: NormalizedTreeSelectNode[],
  value: TreeSelectModelValue,
): string[] {
  if (value == null) return []
  const values = Array.isArray(value) ? value : [value]
  return values.map((v) => findNormalizedNode(flat, v)?.label ?? String(v))
}

export function normalizeTreeSelectValue(
  value: unknown,
  multiple: boolean,
): TreeSelectModelValue {
  if (value == null || value === '') return multiple ? [] : null
  if (multiple) {
    if (Array.isArray(value)) return value as TreeSelectValue[]
    return [value as TreeSelectValue]
  }
  if (Array.isArray(value)) return (value[0] as TreeSelectValue) ?? null
  return value as TreeSelectValue
}

export function toggleTreeSelectValue(
  current: TreeSelectModelValue,
  target: TreeSelectValue,
  multiple: boolean,
): TreeSelectModelValue {
  if (!multiple) return target
  const list = Array.isArray(current) ? [...current] : current != null ? [current as TreeSelectValue] : []
  const idx = list.indexOf(target)
  if (idx >= 0) list.splice(idx, 1)
  else list.push(target)
  return list
}

/** 勾选时级联：选中父则选中所有子孙；取消同理 */
export function cascadeToggleTreeSelectValue(
  flat: NormalizedTreeSelectNode[],
  current: TreeSelectValue[],
  target: TreeSelectValue,
  checked: boolean,
  strategy: 'all' | 'parent' | 'child' = 'all',
): TreeSelectValue[] {
  const node = findNormalizedNode(flat, target)
  if (!node) return current
  const related = collectDescendantValues(node)
  const set = new Set(current)
  if (checked) related.forEach((v) => set.add(v))
  else related.forEach((v) => set.delete(v))
  // 同步祖先：子全选时写入父（随后按 strategy 裁剪展示/回填）
  let parent = node.parentValue
  while (parent != null) {
    const p = findNormalizedNode(flat, parent)
    if (!p?.children?.length) break
    const allChecked = p.children.every((c) => isTreeSelectNodeChecked(c, set))
    if (allChecked) set.add(parent)
    else set.delete(parent)
    parent = p.parentValue
  }
  return applyTreeSelectCheckStrategy(flat, [...set], strategy)
}

export function collectDescendantValues(node: NormalizedTreeSelectNode): TreeSelectValue[] {
  const out: TreeSelectValue[] = [node.value]
  if (node.children?.length) {
    for (const child of node.children) out.push(...collectDescendantValues(child))
  }
  return out
}

/** 节点是否视为勾选：自身在集合中，或（有子时）全部子节点已勾选 */
export function isTreeSelectNodeChecked(
  node: NormalizedTreeSelectNode,
  checked: Set<TreeSelectValue>,
): boolean {
  if (checked.has(node.value)) return true
  if (!node.children?.length) return false
  return node.children.every((c) => isTreeSelectNodeChecked(c, checked))
}

export function isTreeSelectIndeterminate(
  node: NormalizedTreeSelectNode,
  checked: Set<TreeSelectValue>,
): boolean {
  if (!node.children?.length) return false
  if (isTreeSelectNodeChecked(node, checked)) return false
  return node.children.some(
    (c) => isTreeSelectNodeChecked(c, checked) || isTreeSelectIndeterminate(c, checked),
  )
}

/** 按策略裁剪回填值（标签与 v-model） */
export function applyTreeSelectCheckStrategy(
  flat: NormalizedTreeSelectNode[],
  values: TreeSelectValue[],
  strategy: 'all' | 'parent' | 'child',
): TreeSelectValue[] {
  if (strategy === 'all' || values.length === 0) return values
  const set = new Set(values)

  if (strategy === 'child') {
    // 子全选时去掉父，标签只留子项
    return values.filter((v) => {
      const node = findNormalizedNode(flat, v)
      if (!node?.children?.length) return true
      return !node.children.every((c) => isTreeSelectNodeChecked(c, set))
    })
  }

  // parent：子全选时只保留父，去掉已被父覆盖的子孙
  return values.filter((v) => {
    const node = findNormalizedNode(flat, v)
    if (!node) return true
    let parent = node.parentValue
    while (parent != null) {
      const p = findNormalizedNode(flat, parent)
      if (!p) break
      if (set.has(parent) && p.children?.every((c) => isTreeSelectNodeChecked(c, set))) {
        return false
      }
      parent = p.parentValue
    }
    return true
  })
}

export function collectExpandableValues(nodes: NormalizedTreeSelectNode[]): TreeSelectValue[] {
  const out: TreeSelectValue[] = []
  const walk = (list: NormalizedTreeSelectNode[]) => {
    for (const n of list) {
      if (n.children?.length) {
        out.push(n.value)
        walk(n.children)
      }
    }
  }
  walk(nodes)
  return out
}

export function resolveTreeSelectMaxTagCount(
  props: Pick<TreeSelectBaseProps, 'maxTagCount' | 'maxCollapseTags' | 'collapseTags'>,
): number | 'responsive' | undefined {
  if (props.maxTagCount != null) return props.maxTagCount
  if (props.maxCollapseTags != null) return props.maxCollapseTags
  if (props.collapseTags) return 1
  return undefined
}

export function resolveTreeSelectEmptyText(
  props: Pick<TreeSelectBaseProps, 'emptyText' | 'notFoundContent'>,
): string {
  return props.emptyText ?? props.notFoundContent ?? '暂无数据'
}

export function resolveTreeSelectShowLine(
  props: Pick<TreeSelectBaseProps, 'showLine' | 'treeLine'> & {
    'show-line'?: boolean
  },
): boolean {
  if (props.showLine != null) return Boolean(props.showLine)
  if (props.treeLine != null) return Boolean(props.treeLine)
  if (props['show-line'] != null) return Boolean(props['show-line'])
  return false
}

export function resolveTreeSelectBorderless(
  props: Pick<TreeSelectBaseProps, 'borderless' | 'bordered'>,
): boolean {
  if (props.borderless != null) return Boolean(props.borderless)
  if (props.bordered != null) return !props.bordered
  return false
}

export function treeSelectClassName(
  props: TreeSelectBaseProps & {
    open?: boolean
    multiple?: boolean
    filterable?: boolean
  } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  return cx(
    'yp-tree-select',
    size !== 'md' && `yp-tree-select--${size}`,
    props.disabled && 'yp-tree-select--disabled',
    props.readonly && 'yp-tree-select--readonly',
    props.block && 'yp-tree-select--block',
    props.open && 'yp-tree-select--open',
    (props.multiple || resolveTreeSelectMultiple(props)) && 'yp-tree-select--multiple',
    (props.filterable || resolveTreeSelectFilterable(props)) && 'yp-tree-select--filterable',
    resolveTreeSelectBorderless(props) && 'yp-tree-select--borderless',
    props.loading && 'yp-tree-select--loading',
    props.status && props.status !== 'default' && `yp-tree-select--${props.status}`,
    extra,
  )
}

export function treeSelectDropdownClassName(
  open?: boolean,
  extra?: string,
  options?: { showLine?: boolean },
): string {
  return cx(
    'yp-tree-select-dropdown',
    dropdownPanelClassName(),
    open && 'yp-tree-select-dropdown--open',
    options?.showLine && 'yp-tree-select-dropdown--show-line',
    extra,
  )
}

export { flattenTree, findTreePath }
