import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
  type HTMLAttributes,
  type ReactNode,
  type UIEvent,
} from 'react'
import {
  collectExpandableKeys,
  collectLoadedTreeKeys,
  computeTreeFilterVisibleKeys,
  computeTreeVirtualWindow,
  findNormalizedTreeNode,
  flattenTreeNodes,
  getVisibleFlatTreeNodes,
  isTreeNodeChecked,
  isTreeNodeIndeterminate,
  mergeTreeChildrenByKey,
  normalizeTreeNodes,
  reorderTreeNodes,
  resolveTreeAutoExpandParent,
  resolveTreeCheckOnClickNode,
  resolveTreeCheckStrictly,
  resolveTreeCheckable,
  resolveTreeData,
  resolveTreeDefaultExpandAll,
  resolveTreeDraggable,
  resolveTreeDropPosition,
  resolveTreeEmptyText,
  resolveTreeExpandOnClickNode,
  resolveTreeFieldNames,
  resolveTreeFilterMethod,
  resolveTreeHasLoader,
  resolveTreeHeight,
  resolveTreeHighlightCurrent,
  resolveTreeIndent,
  resolveTreeLoadFn,
  resolveTreeRowHeight,
  resolveTreeShowLine,
  resolveTreeVirtual,
  toggleTreeCheckedKey,
  toggleTreeExpandKey,
  toggleTreeSelectedKey,
  createTreeExpandMotion,
  isTreeMotionBlock,
  treeClassName,
  treeMotionBlockAfterEnter,
  treeMotionBlockEnter,
  treeNodeClassName,
  treeNodeExpandable,
  treeNodeNeedsLoad,
  withAutoExpandParents,
  type FlatTreeNode,
  type NormalizedTreeNode,
  type TreeBaseProps,
  type TreeDataNode,
  type TreeDragDropContext,
  type TreeDropPosition,
  type TreeKey,
  type TreeMotionBlock,
  type TreeRenderItem,
} from 'yp-shared'
import { Checkbox } from '../checkbox'

function TreeMotionBlockView({
  block,
  onComplete,
  children,
}: {
  block: TreeMotionBlock
  onComplete: () => void
  children: (node: FlatTreeNode) => ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const { mode } = block
    const prefix = `yp-tree-motion-${mode}`
    let done = false
    const finish = () => {
      if (done) return
      done = true
      treeMotionBlockAfterEnter(el, mode)
      onComplete()
    }
    el.classList.add(`${prefix}-enter-from`, `${prefix}-enter-active`)
    treeMotionBlockEnter(el, mode)
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      el.classList.remove(`${prefix}-enter-from`)
      el.classList.add(`${prefix}-enter-to`)
      finish()
      return
    }
    const raf = window.requestAnimationFrame(() => {
      el.classList.remove(`${prefix}-enter-from`)
      el.classList.add(`${prefix}-enter-to`)
    })
    // opacity / max-height 都会触发 transitionend；只认 max-height，避免手风琴计数提前归零
    const onEnd = (e: TransitionEvent) => {
      if (e.target !== el) return
      if (e.propertyName && e.propertyName !== 'max-height') return
      finish()
    }
    el.addEventListener('transitionend', onEnd)
    return () => {
      window.cancelAnimationFrame(raf)
      el.removeEventListener('transitionend', onEnd)
    }
  }, [block, onComplete])
  return (
    <div ref={ref} className="yp-tree__motion-block">
      {block.nodes.map((node: FlatTreeNode) => children(node))}
    </div>
  )
}

export interface TreeProps
  extends TreeBaseProps,
    Omit<
      HTMLAttributes<HTMLDivElement>,
      'onSelect' | 'onCheck' | 'onExpand' | 'onLoad' | 'onDrop' | 'draggable'
    > {
  onExpandedKeysChange?: (keys: TreeKey[]) => void
  onSelectedKeysChange?: (keys: TreeKey[]) => void
  onCheckedKeysChange?: (keys: TreeKey[]) => void
  onLoadedKeysChange?: (keys: TreeKey[]) => void
  onTreeDataChange?: (data: TreeDataNode[]) => void
  onExpand?: (
    keys: TreeKey[],
    extra: { key: TreeKey; expanded: boolean; node: NormalizedTreeNode },
  ) => void
  onSelect?: (
    keys: TreeKey[],
    extra: { key: TreeKey; selected: boolean; node: NormalizedTreeNode },
  ) => void
  onCheck?: (
    keys: TreeKey[],
    extra: {
      key: TreeKey
      checked: boolean
      node: NormalizedTreeNode
      halfCheckedKeys: TreeKey[]
    },
  ) => void
  /** 懒加载完成（与 props.onLoad 加载函数区分） */
  onLoadSuccess?: (
    keys: TreeKey[],
    extra: { key: TreeKey; node: NormalizedTreeNode; children: TreeDataNode[] },
  ) => void
  onDrop?: (context: TreeDragDropContext) => void
  titleRender?: (node: NormalizedTreeNode) => ReactNode
  iconRender?: (node: NormalizedTreeNode) => ReactNode
  switcherIconRender?: (options: {
    node: NormalizedTreeNode
    expanded: boolean
    loading: boolean
  }) => ReactNode
}

export interface TreeRef {
  filter: (pattern: string) => void
  getCheckedKeys: () => TreeKey[]
  getHalfCheckedKeys: () => TreeKey[]
  getSelectedKeys: () => TreeKey[]
  getExpandedKeys: () => TreeKey[]
  getLoadedKeys: () => TreeKey[]
  getNode: (key: TreeKey) => NormalizedTreeNode | null
  getCheckedNodes: () => NormalizedTreeNode[]
  setExpandedKeys: (keys: TreeKey[]) => void
  setCheckedKeys: (keys: TreeKey[]) => void
  setSelectedKeys: (keys: TreeKey[]) => void
}

function toSet(keys?: TreeKey[]): Set<TreeKey> {
  return new Set(keys ?? [])
}

export const Tree = forwardRef<TreeRef, TreeProps>(function Tree(props, ref) {
  const {
    treeData,
    data,
    options,
    fieldNames,
    props: fieldProps,
    keys,
    labelField,
    keyField,
    valueField,
    childrenField,
    disabledField,
    checkable,
    showCheckbox,
    checkStrictly,
    cascade,
    selectable = true,
    multiple = false,
    defaultExpandAll,
    expandAll,
    expandedKeys: expandedKeysProp,
    defaultExpandedKeys,
    selectedKeys: selectedKeysProp,
    defaultSelectedKeys,
    currentNodeKey,
    checkedKeys: checkedKeysProp,
    defaultCheckedKeys,
    accordion = false,
    showLine,
    line,
    blockNode = false,
    highlightCurrent,
    indent,
    expandOnClickNode,
    checkOnClickNode,
    autoExpandParent,
    emptyText,
    empty,
    pattern = '',
    filterNodeMethod,
    filterTreeNode,
    filter: filterFn,
    disabled = false,
    lazy = false,
    load,
    loadData,
    onLoad,
    loadedKeys: loadedKeysProp,
    defaultLoadedKeys,
    draggable = false,
    allowDrag,
    allowDrop,
    virtual,
    virtualScroll,
    height,
    rowHeight,
    className,
    style,
    onExpandedKeysChange,
    onSelectedKeysChange,
    onCheckedKeysChange,
    onLoadedKeysChange,
    onTreeDataChange,
    onExpand,
    onSelect,
    onCheck,
    onLoadSuccess,
    onDrop,
    titleRender,
    iconRender,
    switcherIconRender,
    ...rest
  } = props

  const base = {
    treeData,
    data,
    options,
    fieldNames,
    props: fieldProps,
    keys,
    labelField,
    keyField,
    valueField,
    childrenField,
    disabledField,
    checkable,
    showCheckbox,
    checkStrictly,
    cascade,
    defaultExpandAll,
    expandAll,
    showLine,
    line,
    indent,
    expandOnClickNode,
    checkOnClickNode,
    autoExpandParent,
    emptyText,
    empty,
    filterNodeMethod,
    filterTreeNode,
    filter: filterFn,
    highlightCurrent,
    lazy,
    load,
    loadData,
    onLoad,
    draggable,
    virtual,
    virtualScroll,
    height,
    rowHeight,
  }

  const resolvedFieldNames = useMemo(
    () => resolveTreeFieldNames(base),
    [fieldNames, fieldProps, keys, labelField, keyField, valueField, childrenField, disabledField],
  )
  const propRawData = useMemo(() => resolveTreeData(base), [treeData, data, options])
  const [localData, setLocalData] = useState<TreeDataNode[] | null>(null)

  useEffect(() => {
    setLocalData(null)
  }, [propRawData])

  const rawData = localData ?? propRawData
  const roots = useMemo(
    () => normalizeTreeNodes(rawData, resolvedFieldNames),
    [rawData, resolvedFieldNames],
  )
  const flat = useMemo(() => flattenTreeNodes(roots), [roots])

  const isCheckable = resolveTreeCheckable(base)
  const isCheckStrictly = resolveTreeCheckStrictly(base)
  const isShowLine = resolveTreeShowLine(base)
  const indentPx = resolveTreeIndent(base)
  const resolvedEmpty = resolveTreeEmptyText(base)
  const expandOnClick = resolveTreeExpandOnClickNode(base)
  const checkOnClick = resolveTreeCheckOnClickNode(base)
  const autoExpand = resolveTreeAutoExpandParent(base)
  const highlight = resolveTreeHighlightCurrent(base)
  const filterMethod = resolveTreeFilterMethod(base)
  const hasLoader = resolveTreeHasLoader(base)
  const loadFn = resolveTreeLoadFn(base)
  const isDraggable = resolveTreeDraggable(base)
  const isVirtual = resolveTreeVirtual(base)
  const rowHeightPx = resolveTreeRowHeight(base)
  const treeHeightPx = resolveTreeHeight(base)

  const [expanded, setExpanded] = useState<Set<TreeKey>>(() => {
    if (expandedKeysProp) return withAutoExpandParents(flat, expandedKeysProp, autoExpand)
    if (defaultExpandedKeys) return withAutoExpandParents(flat, defaultExpandedKeys, autoExpand)
    if (resolveTreeDefaultExpandAll(base)) {
      return new Set(collectExpandableKeys(roots, [], { includeUnloadable: hasLoader }))
    }
    return new Set()
  })
  const [selected, setSelected] = useState<Set<TreeKey>>(() => {
    if (selectedKeysProp) return toSet(selectedKeysProp)
    if (defaultSelectedKeys) return toSet(defaultSelectedKeys)
    if (currentNodeKey != null) return new Set([currentNodeKey])
    return new Set()
  })
  const [checked, setChecked] = useState<Set<TreeKey>>(() => {
    if (checkedKeysProp) return toSet(checkedKeysProp)
    if (defaultCheckedKeys) return toSet(defaultCheckedKeys)
    return new Set()
  })
  const [loadedKeys, setLoadedKeys] = useState<Set<TreeKey>>(() => {
    if (loadedKeysProp) return toSet(loadedKeysProp)
    if (defaultLoadedKeys) return toSet(defaultLoadedKeys)
    return collectLoadedTreeKeys(roots)
  })
  const [loadingKeys, setLoadingKeys] = useState<Set<TreeKey>>(new Set())
  const [methodFilterPattern, setMethodFilterPattern] = useState<string | null>(null)
  const [dragKey, setDragKey] = useState<TreeKey | null>(null)
  const [dropKey, setDropKey] = useState<TreeKey | null>(null)
  const [dropPosition, setDropPosition] = useState<TreeDropPosition | null>(null)
  const [scrollTop, setScrollTop] = useState(0)
  const defaultExpandDone = useRef(false)

  useEffect(() => {
    if (expandedKeysProp) {
      setExpanded(withAutoExpandParents(flat, expandedKeysProp, autoExpand))
      return
    }
    if (defaultExpandedKeys && !defaultExpandDone.current) {
      setExpanded(withAutoExpandParents(flat, defaultExpandedKeys, autoExpand))
    }
    if (!defaultExpandDone.current && resolveTreeDefaultExpandAll(base)) {
      setExpanded(
        new Set(collectExpandableKeys(roots, [], { includeUnloadable: hasLoader })),
      )
      defaultExpandDone.current = true
    }
  }, [expandedKeysProp, defaultExpandedKeys, defaultExpandAll, expandAll, roots, flat, autoExpand, hasLoader])

  useEffect(() => {
    if (selectedKeysProp) setSelected(toSet(selectedKeysProp))
  }, [selectedKeysProp])

  useEffect(() => {
    if (checkedKeysProp) setChecked(toSet(checkedKeysProp))
  }, [checkedKeysProp])

  useEffect(() => {
    if (loadedKeysProp) setLoadedKeys(toSet(loadedKeysProp))
    else if (!defaultLoadedKeys) setLoadedKeys(collectLoadedTreeKeys(roots))
  }, [loadedKeysProp, defaultLoadedKeys, roots])

  const activePattern = methodFilterPattern != null ? methodFilterPattern : pattern
  const filterVisible = useMemo(
    () => computeTreeFilterVisibleKeys(roots, flat, activePattern, filterMethod),
    [roots, flat, activePattern, filterMethod],
  )

  useEffect(() => {
    if (!filterVisible) return
    setExpanded((prev) => {
      const next = new Set(prev)
      for (const key of filterVisible) {
        const node = flat.find((n) => n.key === key)
        if (node && (!node.isLeaf || node.children?.length)) next.add(key)
        let p = node?.parentKey ?? null
        while (p != null) {
          next.add(p)
          p = flat.find((n) => n.key === p)?.parentKey ?? null
        }
      }
      return next
    })
  }, [filterVisible, flat])

  const visibleNodes = useMemo(
    () => getVisibleFlatTreeNodes(flat, expanded, filterVisible),
    [flat, expanded, filterVisible],
  )

  const virtualWindow = useMemo(
    () =>
      computeTreeVirtualWindow({
        scrollTop,
        viewportHeight: treeHeightPx ?? 300,
        rowCount: visibleNodes.length,
        rowHeight: rowHeightPx,
      }),
    [scrollTop, treeHeightPx, visibleNodes.length, rowHeightPx],
  )

  const renderNodes = useMemo(() => {
    if (!isVirtual) return visibleNodes
    return visibleNodes.slice(virtualWindow.start, virtualWindow.end)
  }, [isVirtual, visibleNodes, virtualWindow.start, virtualWindow.end])

  const [motionState, setMotionState] =
    useState<ReturnType<typeof createTreeExpandMotion>>(null)
  const motionReadyRef = useRef(false)
  const prevExpandedKeysRef = useRef<TreeKey[]>([])
  const motionActiveRef = useRef(false)
  const pendingMotionRef = useRef(0)
  const expandedKeyList = useMemo(() => [...expanded], [expanded])

  // defaultExpandAll 等初始展开在首帧就完成；挂载后再启用动画，
  // 避免第一次用户收缩被「首帧跳过」吃掉
  useEffect(() => {
    prevExpandedKeysRef.current = [...expanded]
    motionReadyRef.current = true
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 仅挂载时同步
  }, [])

  useLayoutEffect(() => {
    const next = expandedKeyList
    if (!motionReadyRef.current) {
      prevExpandedKeysRef.current = next
      return
    }
    if (isVirtual) {
      setMotionState(null)
      pendingMotionRef.current = 0
      prevExpandedKeysRef.current = next
      return
    }
    if (motionActiveRef.current) {
      prevExpandedKeysRef.current = next
      return
    }
    // 与上次相同则不处理（挂载 effect 同步后的首次 layout）
    const prev = prevExpandedKeysRef.current
    if (
      prev.length === next.length &&
      prev.every((k, i) => k === next[i])
    ) {
      return
    }
    const state = createTreeExpandMotion(flat, prev, next, filterVisible)
    if (state) {
      motionActiveRef.current = true
      pendingMotionRef.current = state.motionKeys.length
      setMotionState(state)
    }
    prevExpandedKeysRef.current = next
  }, [expandedKeyList, flat, filterVisible, isVirtual])

  const onMotionComplete = useCallback(() => {
    pendingMotionRef.current = Math.max(0, pendingMotionRef.current - 1)
    if (pendingMotionRef.current <= 0) {
      motionActiveRef.current = false
      setMotionState(null)
    }
  }, [])

  const displayItems = useMemo((): TreeRenderItem[] => {
    if (motionState) return motionState.items
    return visibleNodes
  }, [motionState, visibleNodes])

  const commitData = (next: TreeDataNode[]) => {
    setLocalData(next)
    onTreeDataChange?.(next)
  }

  const ensureLoaded = async (node: FlatTreeNode) => {
    if (!treeNodeNeedsLoad(node, loadedKeys, hasLoader)) return
    if (loadingKeys.has(node.key)) return
    if (!loadFn) return
    setLoadingKeys((prev) => new Set(prev).add(node.key))
    try {
      const context = { key: node.key, node, data: node.raw }
      const children = (await loadFn(node.raw, context)) ?? []
      const next = mergeTreeChildrenByKey(rawData, node.key, children, resolvedFieldNames)
      commitData(next)
      const nextLoaded = new Set(loadedKeys)
      nextLoaded.add(node.key)
      setLoadedKeys(nextLoaded)
      onLoadedKeysChange?.([...nextLoaded])
      onLoadSuccess?.([...nextLoaded], { key: node.key, node, children })
    } finally {
      setLoadingKeys((prev) => {
        const n = new Set(prev)
        n.delete(node.key)
        return n
      })
    }
  }

  useImperativeHandle(ref, () => ({
    filter: (p: string) => setMethodFilterPattern(p ?? ''),
    getCheckedKeys: () => [...checked],
    getHalfCheckedKeys: () =>
      flat.filter((n) => isTreeNodeIndeterminate(n, checked)).map((n) => n.key),
    getSelectedKeys: () => [...selected],
    getExpandedKeys: () => [...expanded],
    getLoadedKeys: () => [...loadedKeys],
    getNode: (key: TreeKey) => findNormalizedTreeNode(roots, key),
    getCheckedNodes: () =>
      flat.filter((n) =>
        isCheckStrictly ? checked.has(n.key) : isTreeNodeChecked(n, checked),
      ),
    setExpandedKeys: (keys: TreeKey[]) => {
      const next = withAutoExpandParents(flat, keys, autoExpand)
      setExpanded(next)
      onExpandedKeysChange?.([...next])
    },
    setCheckedKeys: (keys: TreeKey[]) => {
      setChecked(new Set(keys))
      onCheckedKeysChange?.(keys)
    },
    setSelectedKeys: (keys: TreeKey[]) => {
      setSelected(new Set(keys))
      onSelectedKeysChange?.(keys)
    },
  }))

  const isExpandable = (node: FlatTreeNode) =>
    treeNodeExpandable(node, hasLoader, loadedKeys)

  const nodeIsChecked = (node: NormalizedTreeNode) =>
    isCheckStrictly ? checked.has(node.key) : isTreeNodeChecked(node, checked)

  const toggleExpand = async (key: TreeKey) => {
    const willExpand = !expanded.has(key)
    const node = flat.find((n) => n.key === key)
    if (willExpand && node) await ensureLoaded(node)
    const nextKeys = toggleTreeExpandKey(expanded, key, { accordion, flat })
    setExpanded(new Set(nextKeys))
    onExpandedKeysChange?.(nextKeys)
    const latest = flat.find((n) => n.key === key) ?? node
    if (latest) onExpand?.(nextKeys, { key, expanded: willExpand, node: latest })
  }

  const handleCheck = (node: NormalizedTreeNode, nextChecked: boolean) => {
    if (disabled || node.disabled) return
    const nextKeys = toggleTreeCheckedKey(
      roots,
      checked,
      node.key,
      nextChecked,
      isCheckStrictly,
    )
    const nextSet = new Set(nextKeys)
    setChecked(nextSet)
    const half = isCheckStrictly
      ? []
      : flat.filter((n) => isTreeNodeIndeterminate(n, nextSet)).map((n) => n.key)
    onCheckedKeysChange?.(nextKeys)
    onCheck?.(nextKeys, {
      key: node.key,
      checked: nextChecked,
      node,
      halfCheckedKeys: half,
    })
  }

  const handleSelect = (node: NormalizedTreeNode) => {
    if (!selectable || disabled || node.disabled) return
    const nextKeys = toggleTreeSelectedKey(selected, node.key, multiple)
    setSelected(new Set(nextKeys))
    onSelectedKeysChange?.(nextKeys)
    onSelect?.(nextKeys, {
      key: node.key,
      selected: nextKeys.includes(node.key),
      node,
    })
  }

  const onNodeClick = (node: FlatTreeNode) => {
    if (disabled || node.disabled) return
    if (isCheckable && checkOnClick) handleCheck(node, !nodeIsChecked(node))
    if (isExpandable(node) && expandOnClick) void toggleExpand(node.key)
    handleSelect(node)
  }

  const canDrag = (node: FlatTreeNode) => {
    if (!isDraggable || disabled || node.disabled) return false
    if (typeof allowDrag === 'function') return allowDrag(node)
    return true
  }

  const handleDragStart = (node: FlatTreeNode, e: DragEvent<HTMLDivElement>) => {
    if (!canDrag(node)) {
      e.preventDefault()
      return
    }
    setDragKey(node.key)
    e.dataTransfer.setData('text/plain', String(node.key))
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (node: FlatTreeNode, e: DragEvent<HTMLDivElement>) => {
    if (dragKey == null || dragKey === node.key) return
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    const pos = resolveTreeDropPosition(e.clientY - rect.top, rect.height, true)
    const dragNode = flat.find((n) => n.key === dragKey)
    if (!dragNode) return
    if (typeof allowDrop === 'function') {
      if (!allowDrop({ dragNode, dropNode: node, dropPosition: pos })) {
        setDropKey(null)
        setDropPosition(null)
        return
      }
    }
    setDropKey(node.key)
    setDropPosition(pos)
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDragLeave = (node: FlatTreeNode) => {
    if (dropKey === node.key) {
      setDropKey(null)
      setDropPosition(null)
    }
  }

  const handleDrop = (node: FlatTreeNode, e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const from = dragKey
    const pos = dropPosition
    if (from == null || pos == null) {
      setDragKey(null)
      setDropKey(null)
      setDropPosition(null)
      return
    }
    const dragNode = flat.find((n) => n.key === from)
    if (!dragNode) {
      setDragKey(null)
      setDropKey(null)
      setDropPosition(null)
      return
    }
    if (typeof allowDrop === 'function') {
      if (!allowDrop({ dragNode, dropNode: node, dropPosition: pos })) {
        setDragKey(null)
        setDropKey(null)
        setDropPosition(null)
        return
      }
    }
    const next = reorderTreeNodes(rawData, from, node.key, pos, resolvedFieldNames)
    if (next) {
      commitData(next)
      onDrop?.({
        dragKey: from,
        dropKey: node.key,
        dropPosition: pos,
        dragNode,
        dropNode: node,
        newData: next,
      })
    }
    setDragKey(null)
    setDropKey(null)
    setDropPosition(null)
  }

  const handleDragEnd = () => {
    setDragKey(null)
    setDropKey(null)
    setDropPosition(null)
  }

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!isVirtual) return
    setScrollTop(e.currentTarget.scrollTop)
  }

  const rootStyle: CSSProperties = {
    ...(typeof style === 'object' && style ? style : {}),
    ...(isVirtual && treeHeightPx
      ? { height: treeHeightPx, overflow: 'auto' }
      : {}),
  }

  const renderNode = (node: FlatTreeNode) => {
    const expandable = isExpandable(node)
    const loading = loadingKeys.has(node.key)
    const nodeExpanded = expanded.has(node.key)
    const key = String(node.key)
    return (
      <div
        key={key}
        className={treeNodeClassName({
          selected: highlight && selected.has(node.key),
          disabled: disabled || node.disabled,
          leaf: !expandable,
          expanded: nodeExpanded,
          loading,
          dragging: dragKey === node.key,
          dropBefore: dropKey === node.key && dropPosition === 'prev',
          dropAfter: dropKey === node.key && dropPosition === 'next',
          dropInner: dropKey === node.key && dropPosition === 'inner',
          last: node.isLast,
          rootFirst: node.depth === 0 && node.parentKey == null && flat[0]?.key === node.key,
        })}
        style={{
          ...(isVirtual ? { height: rowHeightPx, boxSizing: 'border-box' } : {}),
          ...(isShowLine ? {} : { paddingLeft: 8 + node.depth * indentPx }),
        }}
        role="treeitem"
        draggable={canDrag(node)}
        aria-expanded={expandable ? nodeExpanded : undefined}
        aria-selected={selected.has(node.key)}
        aria-disabled={disabled || node.disabled || undefined}
        onClick={() => onNodeClick(node)}
        onDragStart={(e) => handleDragStart(node, e)}
        onDragOver={(e) => handleDragOver(node, e)}
        onDragLeave={() => handleDragLeave(node)}
        onDrop={(e) => handleDrop(node, e)}
        onDragEnd={handleDragEnd}
      >
        {isShowLine ? (
          <span className="yp-tree__indent" aria-hidden>
            {node.ancestorLast.map((last, i) => (
              <span
                key={i}
                className={[
                  'yp-tree__indent-unit',
                  last ? 'yp-tree__indent-unit--noop' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            ))}
          </span>
        ) : null}
        {expandable ? (
          <button
            type="button"
            className={[
              'yp-tree__switcher',
              loading ? 'yp-tree__switcher--loading' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-label={nodeExpanded ? 'Collapse' : 'Expand'}
            onClick={(e) => {
              e.stopPropagation()
              void toggleExpand(node.key)
            }}
          >
            {switcherIconRender ? (
              switcherIconRender({ node, expanded: nodeExpanded, loading })
            ) : (
              <i
                className={[
                  'yp-tree__switcher-icon',
                  nodeExpanded ? 'yp-tree__switcher-icon--open' : '',
                  loading ? 'yp-tree__switcher-icon--loading' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            )}
          </button>
        ) : (
          <span className="yp-tree__switcher yp-tree__switcher--noop">
            {isShowLine ? <i className="yp-tree__leaf-icon" /> : null}
          </span>
        )}
        {iconRender ? <span className="yp-tree__icon">{iconRender(node)}</span> : null}
        {isCheckable ? (
          <span
            className="yp-tree__checkbox"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <Checkbox
              checked={nodeIsChecked(node)}
              indeterminate={!isCheckStrictly && isTreeNodeIndeterminate(node, checked)}
              disabled={disabled || node.disabled}
              onChange={(v) => handleCheck(node, v)}
            />
          </span>
        ) : null}
        <span className="yp-tree__title">
          {titleRender ? titleRender(node) : node.label}
        </span>
      </div>
    )
  }

  return (
    <div
      {...rest}
      className={treeClassName(className, {
        showLine: isShowLine,
        blockNode,
        checkable: isCheckable,
        disabled,
        virtual: isVirtual,
        draggable: isDraggable,
      })}
      style={rootStyle}
      role="tree"
      onScroll={handleScroll}
    >
      {!roots.length ? <div className="yp-tree__empty">{resolvedEmpty}</div> : null}
      {roots.length && isVirtual ? (
        <div
          className="yp-tree__virtual-spacer"
          style={{ height: virtualWindow.totalHeight, position: 'relative' }}
        >
          <div
            className="yp-tree__virtual-inner"
            style={{ transform: `translateY(${virtualWindow.offsetTop}px)` }}
          >
            {renderNodes.map(renderNode)}
          </div>
        </div>
      ) : roots.length ? (
        <>
          {displayItems.map((item) => {
            if (isTreeMotionBlock(item)) {
              return (
                <TreeMotionBlockView
                  key={`motion-${item.mode}-${String(item.key)}`}
                  block={item}
                  onComplete={onMotionComplete}
                >
                  {(node) => renderNode(node)}
                </TreeMotionBlockView>
              )
            }
            return renderNode(item)
          })}
        </>
      ) : null}
    </div>
  )
})

Tree.displayName = 'YpTree'
export default Tree
