import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from 'react'
import {
  applyTreeSelectCheckStrategy,
  cascadeToggleTreeSelectValue,
  collectExpandableValues,
  collectLoadedTreeSelectKeys,
  filterTreeSelectNodes,
  flattenNormalizedTree,
  isTreeSelectIndeterminate,
  isTreeSelectNodeChecked,
  normalizeTreeSelectNodes,
  normalizeTreeSelectValue,
  resolveTreeSelectCheckStrategy,
  resolveTreeSelectCheckStrictly,
  resolveTreeSelectCheckable,
  resolveTreeSelectClearable,
  resolveTreeSelectData,
  resolveTreeSelectDefaultExpandAll,
  resolveTreeSelectEmptyText,
  resolveTreeSelectFilterFn,
  resolveTreeSelectFilterable,
  resolveTreeSelectHasLoader,
  resolveTreeSelectMaxTagCount,
  resolveTreeSelectMultiple,
  resolveTreeSelectShowLine,
  toggleTreeSelectValue,
  treeSelectClassName,
  treeSelectDropdownClassName,
  treeSelectNodeExpandable,
  treeSelectNodeNeedsLoad,
  updateTreeSelectChildren,
  type NormalizedTreeSelectNode,
  type TreeSelectBaseProps,
  type TreeSelectModelValue,
  type TreeSelectOption,
  type TreeSelectValue,
} from 'yp-shared'
import { Checkbox } from '../checkbox'
import { useClickOutside } from '../hooks/useClickOutside'

export interface TreeSelectProps extends TreeSelectBaseProps {
  value?: TreeSelectModelValue
  defaultValue?: TreeSelectModelValue
  onChange?: (value: TreeSelectModelValue, nodes?: NormalizedTreeSelectNode[]) => void
  onClear?: () => void
  onSearch?: (query: string) => void
  onExpand?: (keys: TreeSelectValue[]) => void
  onVisibleChange?: (open: boolean) => void
  onTreeDataChange?: (treeData: TreeSelectOption[]) => void
  className?: string
}

export const TreeSelect = forwardRef<HTMLDivElement, TreeSelectProps>(function TreeSelect(
  props,
  ref,
) {
  const {
    size,
    disabled,
    readonly,
    clearable,
    allowClear,
    placeholder = '请选择',
    block,
    status,
    loading,
    showCheckbox,
    treeCheckable,
    checkable,
    onlyLeaf,
    options,
    data,
    treeData,
    fieldNames,
    expandedKeys,
    defaultExpandedKeys,
    treeDefaultExpandedKeys,
    treeExpandedKeys,
    clearFilterAfterSelect = true,
    popupClassName,
    dropdownClassName,
    value,
    defaultValue = null,
    onChange,
    onClear,
    onSearch,
    onExpand,
    onVisibleChange,
    onTreeDataChange,
    className,
  } = props

  const base = props
  const isMultiple = resolveTreeSelectMultiple(base)
  const isCheckable = resolveTreeSelectCheckable(base)
  const isFilterable = resolveTreeSelectFilterable(base)
  const isShowLine = resolveTreeSelectShowLine(base)
  const isStrict = resolveTreeSelectCheckStrictly(base)
  const checkStrategy = resolveTreeSelectCheckStrategy(base)
  const canClear = resolveTreeSelectClearable(base)
  const empty = resolveTreeSelectEmptyText(base)
  const tagLimit = resolveTreeSelectMaxTagCount(base)
  const hasLoader = resolveTreeSelectHasLoader(base)

  const [inner, setInner] = useState<TreeSelectModelValue>(defaultValue)
  const [open, setOpen] = useState(false)
  const [filterQuery, setFilterQuery] = useState('')
  const [localOptions, setLocalOptions] = useState<TreeSelectOption[]>(() =>
    resolveTreeSelectData(base),
  )
  const [loadingKeys, setLoadingKeys] = useState<Set<TreeSelectValue>>(() => new Set())
  const [loadedKeys, setLoadedKeys] = useState<Set<TreeSelectValue>>(() => new Set())
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => rootRef.current as HTMLDivElement)

  useEffect(() => {
    if (value !== undefined) setInner(value)
  }, [value])

  useEffect(() => {
    const next = resolveTreeSelectData(base)
    setLocalOptions(next)
    setLoadedKeys(collectLoadedTreeSelectKeys(normalizeTreeSelectNodes(next, fieldNames)))
  }, [options, data, treeData, fieldNames])

  const tree = useMemo(
    () => normalizeTreeSelectNodes(localOptions, fieldNames),
    [localOptions, fieldNames],
  )
  const flatAll = useMemo(() => flattenNormalizedTree(tree), [tree])

  const initExpanded = () => {
    const controlled = expandedKeys ?? treeExpandedKeys ?? defaultExpandedKeys ?? treeDefaultExpandedKeys
    if (controlled) return new Set(controlled)
    if (resolveTreeSelectDefaultExpandAll(base)) return new Set(collectExpandableValues(tree))
    return new Set<TreeSelectValue>()
  }
  const [expanded, setExpanded] = useState<Set<TreeSelectValue>>(initExpanded)

  useEffect(() => {
    if (expandedKeys || treeExpandedKeys) {
      setExpanded(new Set(expandedKeys ?? treeExpandedKeys ?? []))
    }
  }, [expandedKeys, treeExpandedKeys])

  const isFiltering = Boolean(isFilterable && filterQuery.trim())

  const filteredTree = useMemo(() => {
    if (!isFiltering) return tree
    return filterTreeSelectNodes(tree, filterQuery, resolveTreeSelectFilterFn(base))
  }, [tree, filterQuery, isFiltering, base])

  useEffect(() => {
    if (!filterQuery.trim()) return
    setExpanded(new Set(collectExpandableValues(filteredTree)))
    setOpen((prev) => {
      if (prev) return prev
      onVisibleChange?.(true)
      return true
    })
  }, [filterQuery, filteredTree, onVisibleChange])

  const current = normalizeTreeSelectValue(
    value === undefined ? inner : value,
    isMultiple || isCheckable,
  )
  const checkedSet = useMemo(() => {
    if (Array.isArray(current)) return new Set(current)
    if (current != null) return new Set([current])
    return new Set<TreeSelectValue>()
  }, [current])

  const selectedItems = useMemo(() => {
    const raw = Array.isArray(current) ? current : current != null ? [current] : []
    const values = applyTreeSelectCheckStrategy(flatAll, raw, checkStrategy)
    return values.map((val) => ({
      value: val,
      label: flatAll.find((n) => n.value === val)?.label ?? String(val),
    }))
  }, [current, flatAll, checkStrategy])

  const visibleTags =
    tagLimit == null || tagLimit === 'responsive'
      ? selectedItems
      : selectedItems.slice(0, Math.max(0, Number(tagLimit)))
  const collapsedCount =
    tagLimit == null || tagLimit === 'responsive'
      ? 0
      : Math.max(0, selectedItems.length - Number(tagLimit))

  const singleLabel = selectedItems[0]?.label ?? ''
  const showClearBtn =
    canClear &&
    !disabled &&
    !readonly &&
    (Array.isArray(current) ? current.length > 0 : current != null)

  useClickOutside(rootRef, () => changeOpen(false), open)

  function commit(next: TreeSelectModelValue) {
    if (value === undefined) setInner(next)
    const values = Array.isArray(next) ? next : next != null ? [next] : []
    const nodes = values
      .map((v) => flatAll.find((n) => n.value === v))
      .filter(Boolean) as NormalizedTreeSelectNode[]
    onChange?.(next, nodes)
  }

  function changeOpen(next: boolean) {
    setOpen(next)
    onVisibleChange?.(next)
    if (next && isFilterable) setTimeout(() => searchRef.current?.focus(), 0)
    if (!next) setFilterQuery('')
  }

  function isNodeChecked(node: NormalizedTreeSelectNode) {
    return isTreeSelectNodeChecked(node, checkedSet)
  }

  function canSelect(node: NormalizedTreeSelectNode) {
    if (node.disabled) return false
    if (onlyLeaf && !node.isLeaf) return false
    return true
  }

  function injectChildren(parentValue: TreeSelectValue, children: TreeSelectOption[]) {
    setLocalOptions((prev) => {
      const next = updateTreeSelectChildren(prev, parentValue, children, fieldNames)
      onTreeDataChange?.(next)
      return next
    })
  }

  async function loadNodeChildren(node: NormalizedTreeSelectNode) {
    if (!treeSelectNodeNeedsLoad(node, loadedKeys, hasLoader)) return
    if (loadingKeys.has(node.value)) return
    setLoadingKeys((prev) => new Set(prev).add(node.value))
    try {
      if (props.load) {
        await new Promise<void>((resolve) => {
          props.load?.(node, (children) => {
            injectChildren(node.value, children || [])
            resolve()
          })
        })
      } else if (props.loadData) {
        const result = await props.loadData(node)
        if (Array.isArray(result)) injectChildren(node.value, result)
      } else if (props.onLoad) {
        await props.onLoad(node.raw)
        if (Array.isArray(node.raw.children)) {
          injectChildren(node.value, node.raw.children as TreeSelectOption[])
        }
      }
    } finally {
      setLoadedKeys((prev) => new Set(prev).add(node.value))
      setLoadingKeys((prev) => {
        const next = new Set(prev)
        next.delete(node.value)
        return next
      })
    }
  }

  function toggleExpand(v: TreeSelectValue) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(v)) {
        next.delete(v)
        onExpand?.([...next])
        return next
      }
      next.add(v)
      onExpand?.([...next])
      const node = flatAll.find((n) => n.value === v)
      if (node) void loadNodeChildren(node)
      return next
    })
  }

  function onNodeClick(node: NormalizedTreeSelectNode) {
    if (!canSelect(node)) {
      if (treeSelectNodeExpandable(node, hasLoader, loadedKeys)) toggleExpand(node.value)
      return
    }
    if (isCheckable) {
      onCheck(node, !isNodeChecked(node))
      return
    }
    if (isMultiple) {
      commit(toggleTreeSelectValue(current, node.value, true))
      if (clearFilterAfterSelect !== false) setFilterQuery('')
      return
    }
    commit(node.value)
    changeOpen(false)
  }

  function onCheck(node: NormalizedTreeSelectNode, checked: boolean) {
    if (!canSelect(node) || disabled) return
    const cur = Array.isArray(current)
      ? [...current]
      : current != null
        ? [current as TreeSelectValue]
        : []
    let next: TreeSelectValue[]
    if (isStrict) {
      const set = new Set(cur)
      if (checked) set.add(node.value)
      else set.delete(node.value)
      next = [...set]
    } else {
      next = cascadeToggleTreeSelectValue(flatAll, cur, node.value, checked, checkStrategy)
    }
    commit(isMultiple || isCheckable ? next : next[0] ?? null)
    if (clearFilterAfterSelect !== false) setFilterQuery('')
  }

  function renderTreeNodes(nodes: NormalizedTreeSelectNode[]): ReactNode {
    return nodes.map((node) => (
      <div key={String(node.value)} className="yp-tree-select-dropdown__branch">
        <div
          className={[
            'yp-tree-select-dropdown__node',
            isNodeChecked(node) ? 'yp-tree-select-dropdown__node--selected' : '',
            node.disabled ? 'yp-tree-select-dropdown__node--disabled' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ paddingLeft: `${isShowLine ? 8 : 8 + node.depth * 16}px` }}
          onClick={() => onNodeClick(node)}
        >
          {treeSelectNodeExpandable(node, hasLoader, loadedKeys) ? (
            <button
              type="button"
              className="yp-tree-select-dropdown__toggle"
              disabled={loadingKeys.has(node.value)}
              onClick={(e) => {
                e.stopPropagation()
                toggleExpand(node.value)
              }}
            >
              {loadingKeys.has(node.value) ? (
                <span className="yp-tree-select-dropdown__spinner" aria-hidden />
              ) : (
                <span
                  className={[
                    'yp-tree-select-dropdown__chevron',
                    isFiltering || expanded.has(node.value)
                      ? 'yp-tree-select-dropdown__chevron--open'
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
              )}
            </button>
          ) : (
            <span className="yp-tree-select-dropdown__toggle" />
          )}

          {isCheckable ? (
            <span
              className="yp-tree-select-dropdown__check"
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <Checkbox
                checked={isNodeChecked(node)}
                indeterminate={isTreeSelectIndeterminate(node, checkedSet)}
                disabled={node.disabled || disabled}
                onChange={(isChecked) => onCheck(node, isChecked)}
              />
            </span>
          ) : null}

          <span className="yp-tree-select-dropdown__label">{node.label}</span>
        </div>

        {treeSelectNodeExpandable(node, hasLoader, loadedKeys) ? (
          <div
            className={[
              'yp-tree-select-dropdown__children',
              isFiltering || expanded.has(node.value) ? 'is-open' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className="yp-tree-select-dropdown__children-inner">
              {node.children?.length ? renderTreeNodes(node.children) : null}
            </div>
          </div>
        ) : null}
      </div>
    ))
  }

  return (
    <div
      ref={rootRef}
      className={[
        treeSelectClassName({
          size,
          disabled,
          readonly,
          block,
          status,
          loading,
          open,
          multiple: isMultiple,
          filterable: isFilterable,
          clearable,
          allowClear,
          showCheckbox,
          treeCheckable,
          checkable,
        }),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className="yp-tree-select__selector"
        role="combobox"
        aria-expanded={open}
        tabIndex={isFilterable || disabled ? -1 : 0}
        onMouseDown={(e) => {
          if (disabled || readonly) return
          const t = e.target as HTMLElement
          if (isFilterable && t.tagName !== 'INPUT' && !t.closest('button')) {
            e.preventDefault()
          }
        }}
        onClick={() => {
          if (disabled || readonly) return
          if (!open) {
            changeOpen(true)
            return
          }
          if (isFilterable) {
            searchRef.current?.focus()
            return
          }
          changeOpen(false)
        }}
      >
        {isMultiple ? (
          <div className="yp-tree-select__selection yp-tree-select__selection--multiple">
            {visibleTags.map((item) => (
              <span key={String(item.value)} className="yp-tree-select__tag">
                {item.label}
                {!disabled && !readonly ? (
                  <button
                    type="button"
                    className="yp-tree-select__tag-close"
                    aria-label="移除"
                    onClick={(e) => {
                      e.stopPropagation()
                      commit(toggleTreeSelectValue(current, item.value, true))
                    }}
                  >
                    ×
                  </button>
                ) : null}
              </span>
            ))}
            {collapsedCount > 0 ? (
              <span className="yp-tree-select__tag-rest">+{collapsedCount}</span>
            ) : null}
            {isFilterable ? (
              <input
                ref={searchRef}
                type="text"
                className="yp-tree-select__search"
                value={filterQuery}
                placeholder={selectedItems.length ? '' : placeholder}
                disabled={disabled}
                readOnly={readonly}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setFilterQuery(e.target.value)
                  onSearch?.(e.target.value)
                  if (!open) changeOpen(true)
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              />
            ) : !selectedItems.length ? (
              <span className="yp-tree-select__placeholder">{placeholder}</span>
            ) : null}
          </div>
        ) : (
          <div className="yp-tree-select__selection yp-tree-select__selection--single">
            {isFilterable ? (
              <input
                ref={searchRef}
                type="text"
                className="yp-tree-select__search yp-tree-select__search--active"
                value={filterQuery}
                placeholder={singleLabel || placeholder}
                disabled={disabled}
                readOnly={readonly}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setFilterQuery(e.target.value)
                  onSearch?.(e.target.value)
                  if (!open) changeOpen(true)
                }}
                onFocus={() => {
                  if (!disabled && !readonly && !open) changeOpen(true)
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              />
            ) : singleLabel ? (
              <span className="yp-tree-select__value">{singleLabel}</span>
            ) : (
              <span className="yp-tree-select__placeholder">{placeholder}</span>
            )}
          </div>
        )}

        {loading ? <span className="yp-tree-select__loading" aria-hidden /> : null}
        {!loading && showClearBtn ? (
          <button
            type="button"
            className="yp-tree-select__clear"
            aria-label="清空"
            onClick={(e) => {
              e.stopPropagation()
              commit(isMultiple || isCheckable ? [] : null)
              onClear?.()
              setFilterQuery('')
            }}
          >
            ×
          </button>
        ) : null}
        <span className="yp-tree-select__arrow" aria-hidden />
      </div>

      {open ? (
        <div
          className={treeSelectDropdownClassName(true, popupClassName ?? dropdownClassName, {
            showLine: isShowLine,
          })}
        >
          {filteredTree.length
            ? renderTreeNodes(filteredTree)
            : <div className="yp-tree-select-dropdown__empty">{empty}</div>}
        </div>
      ) : null}
    </div>
  )
})

TreeSelect.displayName = 'YpTreeSelect'
