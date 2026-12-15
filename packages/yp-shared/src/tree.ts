import { cx } from './common'

export type TreeKey = string | number

/** TreeSelect 等复用的基础节点（value/label） */
export interface TreeNodeBase {
  value: TreeKey
  label: string
  disabled?: boolean
  children?: TreeNodeBase[]
}

/** Tree 展示组件原始节点（兼容 EP/Ant/TD/Naive 字段） */
export interface TreeDataNode {
  key?: TreeKey
  value?: TreeKey
  id?: TreeKey
  label?: string
  title?: string
  text?: string
  disabled?: boolean
  isLeaf?: boolean
  /** 子节点；`true` 表示有未加载子节点（懒加载占位） */
  children?: TreeDataNode[] | boolean
  [key: string]: unknown
}

/** 拖拽落点：前 / 内 / 后 */
export type TreeDropPosition = 'prev' | 'inner' | 'next'

export interface TreeVirtualWindow {
  start: number
  end: number
  offsetTop: number
  offsetBottom: number
  totalHeight: number
  rowHeight: number
}

export interface TreeFieldNames {
  key?: string
  value?: string
  label?: string
  title?: string
  children?: string
  disabled?: string
  isLeaf?: string
}

/**
 * Tree 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface TreeBaseProps {
  /** EP/TD data；Ant treeData；Naive options/data */
  treeData?: TreeDataNode[]
  data?: TreeDataNode[]
  options?: TreeDataNode[]
  /** EP props；Ant/Naive fieldNames；TD keys */
  fieldNames?: TreeFieldNames
  props?: TreeFieldNames
  keys?: TreeFieldNames
  labelField?: string
  keyField?: string
  valueField?: string
  childrenField?: string
  disabledField?: string
  /** EP show-checkbox；Ant/TD/Naive checkable */
  checkable?: boolean
  showCheckbox?: boolean
  /** EP check-strictly；Ant checkStrictly；Naive cascade=false；TD checkStrictly */
  checkStrictly?: boolean
  cascade?: boolean
  /** 节点可选中高亮；Ant selectable */
  selectable?: boolean
  /** Ant multiple：多选选中（非勾选） */
  multiple?: boolean
  /** EP/Ant/Naive defaultExpandAll；TD expandAll */
  defaultExpandAll?: boolean
  expandAll?: boolean
  /** 展开 keys（受控） */
  expandedKeys?: TreeKey[]
  defaultExpandedKeys?: TreeKey[]
  /** 选中 keys（受控） */
  selectedKeys?: TreeKey[]
  defaultSelectedKeys?: TreeKey[]
  currentNodeKey?: TreeKey
  /** 勾选 keys（受控） */
  checkedKeys?: TreeKey[]
  defaultCheckedKeys?: TreeKey[]
  /** EP/Naive accordion */
  accordion?: boolean
  /** EP show-line；Ant showLine；TD line；Naive show-line */
  showLine?: boolean
  line?: boolean
  /** Ant blockNode；节点标题铺满 */
  blockNode?: boolean
  /** EP highlight-current；选中高亮（默认 true） */
  highlightCurrent?: boolean
  /** EP indent；层级缩进 px，默认 18 */
  indent?: number
  /** EP expand-on-click-node；点击节点展开（默认 true） */
  expandOnClickNode?: boolean
  /** EP check-on-click-node；点击节点勾选（默认 false） */
  checkOnClickNode?: boolean
  /** Ant autoExpandParent；展开时自动展开祖先（默认 true） */
  autoExpandParent?: boolean
  /** EP empty-text；空数据文案 */
  emptyText?: string
  empty?: string
  /** Naive pattern；过滤关键字（配合 filter） */
  pattern?: string
  /** EP filter-node-method；Ant filterTreeNode；TD/Naive filter */
  filterNodeMethod?: (pattern: string, node: NormalizedTreeNode) => boolean
  filterTreeNode?: boolean | ((pattern: string, node: NormalizedTreeNode) => boolean)
  filter?: (pattern: string, node: NormalizedTreeNode) => boolean
  /** 禁用整棵树 */
  disabled?: boolean
  /**
   * 懒加载：EP lazy + load；Ant loadData；TD load/lazy；Naive onLoad
   * 节点 `children === true` 或 `isLeaf === false` 且无子列表时可触发
   */
  lazy?: boolean
  load?: (node: TreeDataNode, context: TreeLoadContext) => Promise<TreeDataNode[]> | TreeDataNode[]
  loadData?: (node: TreeDataNode, context: TreeLoadContext) => Promise<TreeDataNode[]> | TreeDataNode[]
  onLoad?: (node: TreeDataNode, context: TreeLoadContext) => Promise<TreeDataNode[]> | TreeDataNode[]
  /** 已加载过的节点 keys（受控可选） */
  loadedKeys?: TreeKey[]
  defaultLoadedKeys?: TreeKey[]
  /** 拖拽排序；EP/Ant/TD/Naive draggable */
  draggable?: boolean
  allowDrag?: (node: NormalizedTreeNode) => boolean
  allowDrop?: (options: {
    dragNode: NormalizedTreeNode
    dropNode: NormalizedTreeNode
    dropPosition: TreeDropPosition
  }) => boolean
  /** 虚拟滚动：Ant height/virtual；TD scroll.virtual；Naive virtual-scroll */
  virtual?: boolean
  virtualScroll?: boolean
  /** 虚拟列表可视高度（px）；亦可由根节点 style.height 提供 */
  height?: number
  /** 行高，默认 32 */
  rowHeight?: number
}

export interface NormalizedTreeNode {
  key: TreeKey
  label: string
  disabled: boolean
  isLeaf: boolean
  depth: number
  parentKey: TreeKey | null
  children?: NormalizedTreeNode[]
  raw: TreeDataNode
}

export interface FlatTreeNode extends NormalizedTreeNode {
  /** 同级是否为最后一个（连线用） */
  isLast: boolean
  /** 祖先 isLast 链，用于画竖线缺口 */
  ancestorLast: boolean[]
}

/** 懒加载回调上下文 */
export interface TreeLoadContext {
  key: TreeKey
  node: NormalizedTreeNode
  data: TreeDataNode
}

/** 拖拽 drop 上下文 */
export interface TreeDragDropContext {
  dragKey: TreeKey
  dropKey: TreeKey
  dropPosition: TreeDropPosition
  dragNode: NormalizedTreeNode
  dropNode: NormalizedTreeNode
  /** 重排后的完整树数据 */
  newData: TreeDataNode[]
}

/* ── resolve helpers ───────────────────────────────── */

export function resolveTreeData(
  props: Pick<TreeBaseProps, 'treeData' | 'data' | 'options'>,
): TreeDataNode[] {
  return props.treeData ?? props.data ?? props.options ?? []
}

export function resolveTreeFieldNames(
  props: Pick<
    TreeBaseProps,
    | 'fieldNames'
    | 'props'
    | 'keys'
    | 'labelField'
    | 'keyField'
    | 'valueField'
    | 'childrenField'
    | 'disabledField'
  > = {},
): Required<Pick<TreeFieldNames, 'key' | 'label' | 'children' | 'disabled' | 'isLeaf'>> &
  TreeFieldNames {
  const src = props.fieldNames ?? props.props ?? props.keys ?? {}
  const key =
    src.key ??
    src.value ??
    props.keyField ??
    props.valueField ??
    'key'
  const label = src.label ?? src.title ?? props.labelField ?? 'label'
  const children = src.children ?? props.childrenField ?? 'children'
  const disabled = src.disabled ?? props.disabledField ?? 'disabled'
  const isLeaf = src.isLeaf ?? 'isLeaf'
  return { key, label, children, disabled, isLeaf, value: src.value, title: src.title }
}

export function resolveTreeCheckable(
  props: Pick<TreeBaseProps, 'checkable' | 'showCheckbox'>,
): boolean {
  return Boolean(props.checkable ?? props.showCheckbox)
}

export function resolveTreeCheckStrictly(
  props: Pick<TreeBaseProps, 'checkStrictly' | 'cascade'>,
): boolean {
  if (props.checkStrictly != null) return Boolean(props.checkStrictly)
  if (props.cascade != null) return !props.cascade
  return false
}

export function resolveTreeDefaultExpandAll(
  props: Pick<TreeBaseProps, 'defaultExpandAll' | 'expandAll'>,
): boolean {
  return Boolean(props.defaultExpandAll ?? props.expandAll)
}

export function resolveTreeShowLine(
  props: Pick<TreeBaseProps, 'showLine' | 'line'>,
): boolean {
  return Boolean(props.showLine ?? props.line)
}

export function resolveTreeIndent(props: Pick<TreeBaseProps, 'indent'>): number {
  const n = props.indent
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : 18
}

export function resolveTreeEmptyText(
  props: Pick<TreeBaseProps, 'emptyText' | 'empty'>,
): string {
  return props.emptyText ?? props.empty ?? '暂无数据'
}

export function resolveTreeExpandOnClickNode(
  props: Pick<TreeBaseProps, 'expandOnClickNode'>,
): boolean {
  return props.expandOnClickNode !== false
}

export function resolveTreeCheckOnClickNode(
  props: Pick<TreeBaseProps, 'checkOnClickNode'>,
): boolean {
  return Boolean(props.checkOnClickNode)
}

export function resolveTreeAutoExpandParent(
  props: Pick<TreeBaseProps, 'autoExpandParent'>,
): boolean {
  return props.autoExpandParent !== false
}

export function resolveTreeHighlightCurrent(
  props: Pick<TreeBaseProps, 'highlightCurrent'>,
): boolean {
  return props.highlightCurrent !== false
}

export function resolveTreeFilterMethod(
  props: Pick<TreeBaseProps, 'filterNodeMethod' | 'filterTreeNode' | 'filter'>,
): ((pattern: string, node: NormalizedTreeNode) => boolean) | null {
  if (typeof props.filterNodeMethod === 'function') return props.filterNodeMethod
  if (typeof props.filter === 'function') return props.filter
  if (typeof props.filterTreeNode === 'function') return props.filterTreeNode
  if (props.filterTreeNode === false) return null
  return (pattern, node) => {
    if (!pattern) return true
    return node.label.toLowerCase().includes(pattern.toLowerCase())
  }
}

export function resolveTreeHasLoader(
  props: Pick<TreeBaseProps, 'lazy' | 'load' | 'loadData' | 'onLoad'>,
): boolean {
  return Boolean(props.lazy || props.load || props.loadData || props.onLoad)
}

export function resolveTreeLoadFn(
  props: Pick<TreeBaseProps, 'load' | 'loadData' | 'onLoad'>,
):
  | ((node: TreeDataNode, context: TreeLoadContext) => Promise<TreeDataNode[]> | TreeDataNode[])
  | null {
  if (typeof props.load === 'function') return props.load
  if (typeof props.loadData === 'function') return props.loadData
  if (typeof props.onLoad === 'function') return props.onLoad
  return null
}

export function resolveTreeDraggable(props: Pick<TreeBaseProps, 'draggable'>): boolean {
  return Boolean(props.draggable)
}

export function resolveTreeVirtual(
  props: Pick<TreeBaseProps, 'virtual' | 'virtualScroll' | 'height'>,
): boolean {
  if (props.virtual === false || props.virtualScroll === false) return false
  if (props.virtual || props.virtualScroll) return true
  return typeof props.height === 'number' && props.height > 0
}

export function resolveTreeRowHeight(props: Pick<TreeBaseProps, 'rowHeight'>): number {
  const n = props.rowHeight
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : 32
}

export function resolveTreeHeight(props: Pick<TreeBaseProps, 'height'>): number | undefined {
  const n = props.height
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : undefined
}

/* ── normalize / flatten ───────────────────────────── */

function readField(raw: TreeDataNode, field: string): unknown {
  return (raw as Record<string, unknown>)[field]
}

export function normalizeTreeNodes(
  nodes: TreeDataNode[],
  fieldNames?: TreeFieldNames,
  depth = 0,
  parentKey: TreeKey | null = null,
): NormalizedTreeNode[] {
  const fields = resolveTreeFieldNames({ fieldNames })
  const result: NormalizedTreeNode[] = []
  for (const raw of nodes ?? []) {
    const keyRaw = readField(raw, fields.key!) ?? raw.key ?? raw.value ?? raw.id
    if (keyRaw == null || keyRaw === '') continue
    const key = keyRaw as TreeKey
    const labelRaw =
      readField(raw, fields.label!) ?? raw.label ?? raw.title ?? raw.text ?? String(key)
    const childrenRaw = readField(raw, fields.children!) ?? raw.children
    const disabled = Boolean(readField(raw, fields.disabled!) ?? raw.disabled)
    const isLeafFlag = readField(raw, fields.isLeaf!) ?? raw.isLeaf
    const childrenIsPlaceholder = childrenRaw === true
    const hasChildrenArray = Array.isArray(childrenRaw)
    const children = hasChildrenArray
      ? normalizeTreeNodes(childrenRaw as TreeDataNode[], fieldNames, depth + 1, key)
      : undefined
    const isLeaf =
      typeof isLeafFlag === 'boolean'
        ? isLeafFlag
        : childrenIsPlaceholder
          ? false
          : !(children && children.length > 0)
    result.push({
      key,
      label: String(labelRaw),
      disabled,
      isLeaf,
      depth,
      parentKey,
      children: children?.length ? children : undefined,
      raw,
    })
  }
  return result
}

export function flattenTreeNodes(
  nodes: NormalizedTreeNode[],
  ancestorLast: boolean[] = [],
): FlatTreeNode[] {
  const result: FlatTreeNode[] = []
  const len = nodes.length
  nodes.forEach((node, index) => {
    const isLast = index === len - 1
    result.push({ ...node, isLast, ancestorLast: [...ancestorLast] })
    if (node.children?.length) {
      result.push(...flattenTreeNodes(node.children, [...ancestorLast, isLast]))
    }
  })
  return result
}

export function collectTreeKeys(nodes: NormalizedTreeNode[], acc: TreeKey[] = []): TreeKey[] {
  for (const node of nodes) {
    acc.push(node.key)
    if (node.children?.length) collectTreeKeys(node.children, acc)
  }
  return acc
}

export function collectExpandableKeys(
  nodes: NormalizedTreeNode[],
  acc: TreeKey[] = [],
  options?: { includeUnloadable?: boolean },
): TreeKey[] {
  for (const node of nodes) {
    if (node.children?.length) {
      acc.push(node.key)
      collectExpandableKeys(node.children, acc, options)
    } else if (options?.includeUnloadable && !node.isLeaf) {
      acc.push(node.key)
    }
  }
  return acc
}

/** 是否显示展开按钮（含未加载的非叶子节点） */
export function treeNodeExpandable(
  node: NormalizedTreeNode,
  hasLoader: boolean,
  loadedKeys?: Set<TreeKey>,
): boolean {
  if (node.children && node.children.length > 0) return true
  if (hasLoader && !node.isLeaf && !(loadedKeys?.has(node.key))) return true
  return false
}

/** 是否需要触发异步加载 */
export function treeNodeNeedsLoad(
  node: NormalizedTreeNode,
  loadedKeys: Set<TreeKey>,
  hasLoader: boolean,
): boolean {
  if (!hasLoader || node.isLeaf || loadedKeys.has(node.key)) return false
  return !(node.children && node.children.length > 0)
}

/** 在树数据中写入某节点的 children（不可变更新） */
export function mergeTreeChildrenByKey(
  nodes: TreeDataNode[],
  parentKey: TreeKey,
  children: TreeDataNode[],
  fieldNames?: TreeFieldNames,
): TreeDataNode[] {
  const fields = resolveTreeFieldNames({ fieldNames })
  return nodes.map((node) => {
    const keyRaw = readField(node, fields.key!) ?? node.key ?? node.value ?? node.id
    const childList = readField(node, fields.children!) ?? node.children
    if (keyRaw === parentKey) {
      return { ...node, [fields.children!]: children, children }
    }
    if (Array.isArray(childList) && childList.length) {
      const nextChildren = mergeTreeChildrenByKey(
        childList as TreeDataNode[],
        parentKey,
        children,
        fieldNames,
      )
      return {
        ...node,
        [fields.children!]: nextChildren,
        children: nextChildren,
      }
    }
    return node
  })
}

/** 初始已有子节点的视为已加载 */
export function collectLoadedTreeKeys(
  nodes: NormalizedTreeNode[],
  acc: Set<TreeKey> = new Set(),
): Set<TreeKey> {
  for (const node of nodes) {
    if (node.children && node.children.length > 0) {
      acc.add(node.key)
      collectLoadedTreeKeys(node.children, acc)
    } else if (Array.isArray(node.raw.children) && node.raw.children.length === 0) {
      acc.add(node.key)
    }
  }
  return acc
}

export function findNormalizedTreeNode(
  nodes: NormalizedTreeNode[],
  key: TreeKey,
): NormalizedTreeNode | null {
  for (const node of nodes) {
    if (node.key === key) return node
    if (node.children?.length) {
      const found = findNormalizedTreeNode(node.children, key)
      if (found) return found
    }
  }
  return null
}

export function findFlatTreeNode(flat: FlatTreeNode[], key: TreeKey): FlatTreeNode | undefined {
  return flat.find((n) => n.key === key)
}

export function getTreeAncestorKeys(
  flat: FlatTreeNode[],
  key: TreeKey,
): TreeKey[] {
  const keys: TreeKey[] = []
  let parentKey = findFlatTreeNode(flat, key)?.parentKey ?? null
  while (parentKey != null) {
    keys.push(parentKey)
    parentKey = findFlatTreeNode(flat, parentKey)?.parentKey ?? null
  }
  return keys
}

export function withAutoExpandParents(
  flat: FlatTreeNode[],
  expanded: Iterable<TreeKey>,
  autoExpandParent: boolean,
): Set<TreeKey> {
  const next = new Set(expanded)
  if (!autoExpandParent) return next
  for (const key of [...next]) {
    for (const p of getTreeAncestorKeys(flat, key)) next.add(p)
  }
  return next
}

/* ── visibility / filter ───────────────────────────── */

/** 基于 flat 列表判断展开可见性 */
export function isFlatTreeNodeVisible(
  node: FlatTreeNode,
  flat: FlatTreeNode[],
  expandedKeys: Set<TreeKey>,
): boolean {
  if (node.depth === 0) return true
  let parentKey = node.parentKey
  while (parentKey != null) {
    if (!expandedKeys.has(parentKey)) return false
    const parent = flat.find((n) => n.key === parentKey)
    parentKey = parent?.parentKey ?? null
  }
  return true
}

/**
 * 过滤：命中节点及其祖先、子孙均保留（对齐 EP/Naive/TD）
 * 返回应显示的 key 集合；空 pattern 返回 null 表示不过滤
 */
export function computeTreeFilterVisibleKeys(
  roots: NormalizedTreeNode[],
  flat: FlatTreeNode[],
  pattern: string | undefined | null,
  filterMethod: ((pattern: string, node: NormalizedTreeNode) => boolean) | null,
): Set<TreeKey> | null {
  const q = (pattern ?? '').trim()
  if (!q || !filterMethod) return null

  const matched = new Set<TreeKey>()
  for (const node of flat) {
    if (filterMethod(q, node)) matched.add(node.key)
  }
  if (matched.size === 0) return new Set()

  const visible = new Set<TreeKey>()
  for (const key of matched) {
    visible.add(key)
    for (const p of getTreeAncestorKeys(flat, key)) visible.add(p)
    const node = findNormalizedTreeNode(roots, key)
    if (node) {
      for (const d of collectTreeKeys([node])) visible.add(d)
    }
  }
  return visible
}

export function getVisibleFlatTreeNodes(
  flat: FlatTreeNode[],
  expandedKeys: Set<TreeKey>,
  filterVisible: Set<TreeKey> | null,
): FlatTreeNode[] {
  return flat.filter((node) => {
    if (filterVisible && !filterVisible.has(node.key)) return false
    return isFlatTreeNodeVisible(node, flat, expandedKeys)
  })
}

/* ── expand / accordion ────────────────────────────── */

export function toggleTreeExpandKey(
  current: Iterable<TreeKey>,
  key: TreeKey,
  options: {
    accordion?: boolean
    flat?: FlatTreeNode[]
  } = {},
): TreeKey[] {
  const set = new Set(current)
  const expanding = !set.has(key)
  if (!expanding) {
    set.delete(key)
    return [...set]
  }
  if (options.accordion && options.flat) {
    const node = findFlatTreeNode(options.flat, key)
    const parentKey = node?.parentKey ?? null
    for (const n of options.flat) {
      if (n.depth === (node?.depth ?? 0) && (n.parentKey ?? null) === parentKey) {
        set.delete(n.key)
      }
    }
  }
  set.add(key)
  return [...set]
}

/* ── check / indeterminate ─────────────────────────── */

export function collectDescendantTreeKeys(node: NormalizedTreeNode): TreeKey[] {
  const out: TreeKey[] = [node.key]
  if (node.children?.length) {
    for (const child of node.children) out.push(...collectDescendantTreeKeys(child))
  }
  return out
}

export function isTreeNodeChecked(
  node: NormalizedTreeNode,
  checked: Set<TreeKey>,
): boolean {
  if (checked.has(node.key)) return true
  if (!node.children?.length) return false
  return node.children.every((c) => isTreeNodeChecked(c, checked))
}

export function isTreeNodeIndeterminate(
  node: NormalizedTreeNode,
  checked: Set<TreeKey>,
): boolean {
  if (!node.children?.length) return false
  if (isTreeNodeChecked(node, checked)) return false
  return node.children.some(
    (c) => isTreeNodeChecked(c, checked) || isTreeNodeIndeterminate(c, checked),
  )
}

/**
 * 切换勾选；非 checkStrictly 时级联子孙并同步祖先
 */
export function toggleTreeCheckedKey(
  roots: NormalizedTreeNode[],
  current: Iterable<TreeKey>,
  target: TreeKey,
  nextChecked: boolean,
  checkStrictly: boolean,
): TreeKey[] {
  const set = new Set(current)
  const node = findNormalizedTreeNode(roots, target)
  if (!node) {
    if (nextChecked) set.add(target)
    else set.delete(target)
    return [...set]
  }

  if (checkStrictly) {
    if (nextChecked) set.add(target)
    else set.delete(target)
    return [...set]
  }

  const related = collectDescendantTreeKeys(node)
  if (nextChecked) related.forEach((k) => set.add(k))
  else related.forEach((k) => set.delete(k))

  let parentKey = node.parentKey
  while (parentKey != null) {
    const parent = findNormalizedTreeNode(roots, parentKey)
    if (!parent?.children?.length) break
    const allChecked = parent.children.every((c) => isTreeNodeChecked(c, set))
    if (allChecked) set.add(parentKey)
    else set.delete(parentKey)
    parentKey = parent.parentKey
  }

  return [...set]
}

export function getTreeHalfCheckedKeys(
  roots: NormalizedTreeNode[],
  checked: Set<TreeKey>,
): TreeKey[] {
  const half: TreeKey[] = []
  const walk = (nodes: NormalizedTreeNode[]) => {
    for (const n of nodes) {
      if (isTreeNodeIndeterminate(n, checked)) half.push(n.key)
      if (n.children?.length) walk(n.children)
    }
  }
  walk(roots)
  return half
}

/* ── select ────────────────────────────────────────── */

export function toggleTreeSelectedKey(
  current: Iterable<TreeKey>,
  key: TreeKey,
  multiple: boolean,
): TreeKey[] {
  if (!multiple) return [key]
  const set = new Set(current)
  if (set.has(key)) set.delete(key)
  else set.add(key)
  return [...set]
}

/* ── drag reorder ──────────────────────────────────── */

function readTreeNodeKey(node: TreeDataNode, fieldNames?: TreeFieldNames): TreeKey | null {
  const fields = resolveTreeFieldNames({ fieldNames })
  const keyRaw = readField(node, fields.key!) ?? node.key ?? node.value ?? node.id
  if (keyRaw == null || keyRaw === '') return null
  return keyRaw as TreeKey
}

function getTreeNodeChildrenList(
  node: TreeDataNode,
  fieldNames?: TreeFieldNames,
): TreeDataNode[] {
  const fields = resolveTreeFieldNames({ fieldNames })
  const raw = readField(node, fields.children!) ?? node.children
  return Array.isArray(raw) ? (raw as TreeDataNode[]) : []
}

function cloneTreeData(nodes: TreeDataNode[]): TreeDataNode[] {
  return nodes.map((n) => {
    const children = Array.isArray(n.children)
      ? cloneTreeData(n.children)
      : n.children
    return { ...n, children }
  })
}

function removeTreeNodeByKey(
  nodes: TreeDataNode[],
  key: TreeKey,
  fieldNames?: TreeFieldNames,
): { next: TreeDataNode[]; removed: TreeDataNode | null } {
  let removed: TreeDataNode | null = null
  const next: TreeDataNode[] = []
  for (const node of nodes) {
    const k = readTreeNodeKey(node, fieldNames)
    if (k === key) {
      removed = node
      continue
    }
    const children = getTreeNodeChildrenList(node, fieldNames)
    if (children.length) {
      const res = removeTreeNodeByKey(children, key, fieldNames)
      if (res.removed) removed = res.removed
      const fields = resolveTreeFieldNames({ fieldNames })
      next.push({
        ...node,
        [fields.children!]: res.next,
        children: res.next,
      })
    } else {
      next.push(node)
    }
  }
  return { next, removed }
}

function containsTreeKey(
  nodes: TreeDataNode[],
  key: TreeKey,
  fieldNames?: TreeFieldNames,
): boolean {
  for (const n of nodes) {
    if (readTreeNodeKey(n, fieldNames) === key) return true
    if (containsTreeKey(getTreeNodeChildrenList(n, fieldNames), key, fieldNames)) return true
  }
  return false
}

/** dragKey 的子孙是否包含 targetKey（禁止拖入自身子树） */
function isTreeKeyDescendant(
  nodes: TreeDataNode[],
  dragKey: TreeKey,
  targetKey: TreeKey,
  fieldNames?: TreeFieldNames,
): boolean {
  const findChildren = (list: TreeDataNode[]): TreeDataNode[] | null => {
    for (const n of list) {
      if (readTreeNodeKey(n, fieldNames) === dragKey) {
        return getTreeNodeChildrenList(n, fieldNames)
      }
      const found = findChildren(getTreeNodeChildrenList(n, fieldNames))
      if (found) return found
    }
    return null
  }
  const children = findChildren(nodes)
  if (!children) return false
  return containsTreeKey(children, targetKey, fieldNames)
}

/**
 * 拖拽重排：将 dragKey 移到 dropKey 的 prev / inner / next
 * 禁止拖到自身或子孙节点
 */
export function reorderTreeNodes(
  treeData: TreeDataNode[],
  dragKey: TreeKey,
  dropKey: TreeKey,
  dropPosition: TreeDropPosition,
  fieldNames?: TreeFieldNames,
): TreeDataNode[] | null {
  if (dragKey === dropKey) return null
  const cloned = cloneTreeData(treeData)
  if (isTreeKeyDescendant(cloned, dragKey, dropKey, fieldNames)) return null

  const { next: withoutDrag, removed } = removeTreeNodeByKey(cloned, dragKey, fieldNames)
  if (!removed) return null

  const fields = resolveTreeFieldNames({ fieldNames })

  const insert = (list: TreeDataNode[]): TreeDataNode[] | null => {
    const out: TreeDataNode[] = []
    let done = false
    for (const node of list) {
      const k = readTreeNodeKey(node, fieldNames)
      if (k === dropKey) {
        if (dropPosition === 'prev') {
          out.push(removed, node)
          done = true
          continue
        }
        if (dropPosition === 'next') {
          out.push(node, removed)
          done = true
          continue
        }
        // inner
        const children = [...getTreeNodeChildrenList(node, fieldNames), removed]
        out.push({
          ...node,
          [fields.children!]: children,
          children,
        })
        done = true
        continue
      }
      const children = getTreeNodeChildrenList(node, fieldNames)
      if (children.length) {
        const childRes = insert(children)
        if (childRes) {
          out.push({
            ...node,
            [fields.children!]: childRes,
            children: childRes,
          })
          done = true
          continue
        }
      }
      out.push(node)
    }
    return done ? out : null
  }

  return insert(withoutDrag)
}

/** 根据指针在节点内的相对位置推断落点 */
export function resolveTreeDropPosition(
  offsetY: number,
  nodeHeight: number,
  allowInner = true,
): TreeDropPosition {
  const h = Math.max(1, nodeHeight)
  const ratio = offsetY / h
  if (!allowInner) {
    return ratio < 0.5 ? 'prev' : 'next'
  }
  if (ratio < 0.25) return 'prev'
  if (ratio > 0.75) return 'next'
  return 'inner'
}

/* ── virtual window ────────────────────────────────── */

export function computeTreeVirtualWindow(options: {
  scrollTop: number
  viewportHeight: number
  rowCount: number
  rowHeight: number
  overscan?: number
}): TreeVirtualWindow {
  const { scrollTop, viewportHeight, rowCount, rowHeight } = options
  const overscan = options.overscan ?? 5
  const rh = Math.max(1, rowHeight)
  const totalHeight = rowCount * rh
  if (rowCount <= 0) {
    return { start: 0, end: 0, offsetTop: 0, offsetBottom: 0, totalHeight: 0, rowHeight: rh }
  }
  const start = Math.max(0, Math.floor(scrollTop / rh) - overscan)
  const visible = Math.ceil(viewportHeight / rh) + overscan * 2
  const end = Math.min(rowCount, start + visible)
  const offsetTop = start * rh
  const offsetBottom = Math.max(0, (rowCount - end) * rh)
  return { start, end, offsetTop, offsetBottom, totalHeight, rowHeight: rh }
}

/* ── expand / collapse motion（对齐 Naive fade-in-height-expand） ── */

export const TREE_NODE_MOTION_MS = 300

/** 动画中的子树块：整块 max-height 展开/收起，而非逐行淡出 */
export interface TreeMotionBlock {
  __motion: true
  mode: 'expand' | 'collapse'
  /** 被展开/收起的父节点 key */
  key: TreeKey
  nodes: FlatTreeNode[]
}

export type TreeRenderItem = FlatTreeNode | TreeMotionBlock

export function isTreeMotionBlock(item: TreeRenderItem): item is TreeMotionBlock {
  return (item as TreeMotionBlock).__motion === true
}

/**
 * 父节点在指定 expanded 下可见的子孙扁平行（不含自身）。
 * 利用扁平序：子孙紧跟父节点，直到 depth <= 父 depth。
 */
export function getTreeVisibleDescendants(
  flat: FlatTreeNode[],
  parentKey: TreeKey,
  expandedKeys: Iterable<TreeKey>,
  filterVisible: Set<TreeKey> | null = null,
): FlatTreeNode[] {
  const keys = new Set(expandedKeys)
  keys.add(parentKey)
  const visible = getVisibleFlatTreeNodes(flat, keys, filterVisible)
  const parentIdx = visible.findIndex((n) => n.key === parentKey)
  if (parentIdx < 0) return []
  const parent = visible[parentIdx]!
  const out: FlatTreeNode[] = []
  for (let i = parentIdx + 1; i < visible.length; i++) {
    const n = visible[i]!
    if (n.depth <= parent.depth) break
    out.push(n)
  }
  return out
}

export interface TreeExpandMotionState {
  items: TreeRenderItem[]
  /** 本次需要等待完成的 motion 块（手风琴时可能同时有 expand + collapse） */
  motionKeys: TreeKey[]
}

/**
 * 构造带 MotionBlock 的渲染列表（对齐 Naive Tree aip/afNodes）。
 * - 支持单次 expand / collapse
 * - 支持手风琴：1 个 expand + N 个 collapse 同时播放
 * - 多开、或无 expand 时的多关 → 返回 null（瞬时切换）
 */
export function createTreeExpandMotion(
  flat: FlatTreeNode[],
  prevExpanded: Iterable<TreeKey>,
  nextExpanded: Iterable<TreeKey>,
  filterVisible: Set<TreeKey> | null = null,
): TreeExpandMotionState | null {
  const prev = new Set(prevExpanded)
  const next = new Set(nextExpanded)

  let added: TreeKey | null = null
  const removed: TreeKey[] = []
  for (const k of next) {
    if (!prev.has(k)) {
      if (added != null) return null
      added = k
    }
  }
  for (const k of prev) {
    if (!next.has(k)) removed.push(k)
  }
  if (added == null && removed.length === 0) return null
  // 非手风琴的「只收起多个」不做动画，避免大段列表误触发
  if (added == null && removed.length > 1) return null

  // Naive：base = (有 added ? prev : next)，再去掉全部 removed
  // 手风琴时双方子树都不进 base，各自用 motion 块播动画
  const baseKeys = new Set(added != null ? prev : next)
  for (const key of removed) baseKeys.delete(key)

  const items: TreeRenderItem[] = [
    ...getVisibleFlatTreeNodes(flat, baseKeys, filterVisible),
  ]
  const motionKeys: TreeKey[] = []

  const insertAfter = (parentKey: TreeKey, block: TreeMotionBlock): boolean => {
    const idx = items.findIndex(
      (it) => !isTreeMotionBlock(it) && (it as FlatTreeNode).key === parentKey,
    )
    if (idx < 0) return false
    items.splice(idx + 1, 0, block)
    return true
  }

  // 按树序插入：先处理靠前的 collapse，再 expand，减少同帧 splice 后的视觉错位
  const motionParents: { key: TreeKey; mode: 'expand' | 'collapse' }[] = [
    ...removed.map((key) => ({ key, mode: 'collapse' as const })),
    ...(added != null ? [{ key: added, mode: 'expand' as const }] : []),
  ]
  motionParents.sort((a, b) => {
    const ia = flat.findIndex((n) => n.key === a.key)
    const ib = flat.findIndex((n) => n.key === b.key)
    return ia - ib
  })

  for (const { key, mode } of motionParents) {
    const expandedForNodes = mode === 'expand' ? next : prev
    const nodes = getTreeVisibleDescendants(
      flat,
      key,
      expandedForNodes,
      filterVisible,
    )
    if (
      nodes.length &&
      insertAfter(key, { __motion: true, mode, key, nodes })
    ) {
      motionKeys.push(key)
    }
  }

  if (!motionKeys.length) return null
  return { items, motionKeys }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Naive FadeInExpandTransition enter：
 * - expand：maxHeight 0 → scrollHeight
 * - collapse（reverse）：maxHeight scrollHeight → 0
 */
export function treeMotionBlockEnter(el: HTMLElement, mode: 'expand' | 'collapse'): void {
  if (prefersReducedMotion()) {
    if (mode === 'collapse') el.style.maxHeight = '0'
    return
  }
  el.style.transition = 'none'
  if (mode === 'collapse') {
    el.style.maxHeight = `${el.offsetHeight}px`
    void el.offsetHeight
    el.style.transition = ''
    el.style.maxHeight = '0'
  } else {
    const memorized = el.offsetHeight
    el.style.maxHeight = '0'
    void el.offsetWidth
    el.style.transition = ''
    el.style.maxHeight = `${memorized}px`
  }
  void el.offsetWidth
}

export function treeMotionBlockAfterEnter(el: HTMLElement, mode: 'expand' | 'collapse'): void {
  // 手风琴时 collapse 可能先于 expand 结束；保持 maxHeight:0，
  // 避免块尚未卸载时内容突然撑开造成衔接跳动
  if (mode === 'expand') el.style.maxHeight = ''
  else el.style.maxHeight = '0'
}

/* ── class names ───────────────────────────────────── */

export function treeClassName(
  extra?: string,
  options?: {
    showLine?: boolean
    blockNode?: boolean
    checkable?: boolean
    disabled?: boolean
    virtual?: boolean
    draggable?: boolean
  },
): string {
  return cx(
    'yp-tree',
    options?.showLine && 'yp-tree--show-line',
    options?.blockNode && 'yp-tree--block-node',
    options?.checkable && 'yp-tree--checkable',
    options?.disabled && 'yp-tree--disabled',
    options?.virtual && 'yp-tree--virtual',
    options?.draggable && 'yp-tree--draggable',
    extra,
  )
}

export function treeNodeClassName(options?: {
  selected?: boolean
  disabled?: boolean
  leaf?: boolean
  expanded?: boolean
  loading?: boolean
  dragging?: boolean
  dropBefore?: boolean
  dropAfter?: boolean
  dropInner?: boolean
  /** 同级最后一个（连接线截断） */
  last?: boolean
  /** 整棵树第一个根节点（无向上连接线） */
  rootFirst?: boolean
}): string {
  return cx(
    'yp-tree__node',
    options?.selected && 'yp-tree__node--selected',
    options?.disabled && 'yp-tree__node--disabled',
    options?.leaf && 'yp-tree__node--leaf',
    options?.expanded && 'yp-tree__node--expanded',
    options?.loading && 'yp-tree__node--loading',
    options?.dragging && 'yp-tree__node--dragging',
    options?.dropBefore && 'yp-tree__node--drop-before',
    options?.dropAfter && 'yp-tree__node--drop-after',
    options?.dropInner && 'yp-tree__node--drop-inner',
    options?.last && 'yp-tree__node--last',
    options?.rootFirst && 'yp-tree__node--root-first',
  )
}

/* ── legacy helpers（TreeSelect / 旧 API 兼容） ─────── */

/** @deprecated 使用 NormalizedTreeNode.label */
export function treeNodeLabel(node: { label?: string; title?: string; key: TreeKey }): string {
  return node.label ?? node.title ?? String(node.key)
}

/** @deprecated 使用 flattenTreeNodes */
export interface FlatTreeDataNode extends TreeDataNode {
  depth: number
  parentKey: TreeKey | null
  key: TreeKey
}

/** @deprecated */
export function flattenTreeData(
  nodes: TreeDataNode[],
  depth = 0,
  parentKey: TreeKey | null = null,
): FlatTreeDataNode[] {
  const normalized = normalizeTreeNodes(nodes, undefined, depth, parentKey)
  return flattenTreeNodes(normalized).map((n) => ({
    ...n.raw,
    key: n.key,
    label: n.label,
    title: n.label,
    disabled: n.disabled,
    children: n.raw.children,
    depth: n.depth,
    parentKey: n.parentKey,
  }))
}

/** @deprecated 使用 isFlatTreeNodeVisible */
export function isTreeNodeVisible(
  node: FlatTreeDataNode,
  flat: FlatTreeDataNode[],
  expandedKeys: Set<TreeKey>,
): boolean {
  if (node.depth === 0) return true
  let parentKey = node.parentKey
  while (parentKey != null) {
    if (!expandedKeys.has(parentKey)) return false
    const parent = flat.find((n) => n.key === parentKey)
    parentKey = parent?.parentKey ?? null
  }
  return true
}

/** @deprecated 使用 collectDescendantTreeKeys */
export function collectCheckedDescendantKeys(node: TreeDataNode): TreeKey[] {
  const keys: TreeKey[] = [node.key as TreeKey]
  if (Array.isArray(node.children) && node.children.length) {
    for (const child of node.children) {
      keys.push(...collectCheckedDescendantKeys(child))
    }
  }
  return keys
}

export function flattenTree<T extends TreeNodeBase>(
  nodes: T[],
  depth = 0,
): Array<T & { depth: number }> {
  const result: Array<T & { depth: number }> = []
  for (const node of nodes) {
    result.push({ ...node, depth })
    if (node.children?.length) {
      result.push(...flattenTree(node.children as T[], depth + 1))
    }
  }
  return result
}

export function findTreePath<T extends TreeNodeBase>(
  nodes: T[],
  target: TreeKey,
  path: TreeKey[] = [],
): TreeKey[] | null {
  for (const node of nodes) {
    const next = [...path, node.value]
    if (node.value === target) return next
    if (node.children?.length) {
      const found = findTreePath(node.children as T[], target, next)
      if (found) return found
    }
  }
  return null
}
