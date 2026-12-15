import {
  Fragment,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  buildFixedColumnOffsets,
  collectInitialColumnFilters,
  columnStyle,
  computeCellSpans,
  computeTableSummary,
  filterTableData,
  findTableRowsByKeys,
  flattenTableTreeRows,
  formatCellDisplay,
  getTableCellValue,
  getTableRowKey,
  headerCellStickyStyle,
  isPrimitiveCell,
  isRowSelectable,
  multiSortTableData,
  normalizeGroupedColumns,
  normalizeSortOrdersInput,
  renderTableCellText,
  resolveChildrenKey,
  resolveDefaultSortFromProps,
  resolveFixedEdgeKeys,
  resolveFootData,
  resolveIndexValue,
  resolveRowClassName,
  resolveSelectedRowKeysProp,
  resolveShowSummary,
  resolveTableData,
  resolveTableEmptyText,
  resolveTableExpandable,
  resolveTableScrollX,
  resolveTableScrollY,
  resolveTableSelectionFromColumns,
  resolveTableShowHeader,
  resolveTableSticky,
  resolveTableStripe,
  tableClassName,
  tableHasFixedLeft,
  tableHasFixedRight,
  toAntSortOrder,
  toggleSortOrderWithOrders,
  computeVirtualWindow,
  isTableCellEditable,
  reorderTableList,
  resolveDragSortMode,
  resolveVirtualEnabled,
  type FlattenedTableTreeRow,
  type ResolvedTableColumn,
  type TableBaseProps,
  type TableColumnBase,
  type TableDragSortContext,
  type TableEditContext,
  type TableMultiSortSpec,
  type TablePaginationConfig,
  type TableRow,
  type TableSortOrder,
} from 'yp-shared'
import { Checkbox } from '../checkbox'
import { Spin } from '../spin'
import { Pagination } from '../pagination'
import { Empty } from '../empty'

export interface TableProps
  extends TableBaseProps,
    Omit<
      HTMLAttributes<HTMLDivElement>,
      'onChange' | 'title' | 'onLoad' | 'onSelect' | 'onScroll' | 'onSelectAll'
    > {
  onSelectionChange?: (keys: Array<string | number>, rows: TableRow[]) => void
  onSortChange?: (payload: {
    key: string | null
    order: TableSortOrder
    antOrder: 'ascend' | 'descend' | null
  }) => void
  onFilterChange?: (filters: Record<string, Array<string | number | boolean>>) => void
  onExpandChange?: (
    keys: Array<string | number>,
    extra: { key: string | number; expanded: boolean; row: TableRow },
  ) => void
  onExpandedRowKeysChange?: (keys: Array<string | number>) => void
  onRowClick?: (row: TableRow, index: number) => void
  onCurrentChange?: (row: TableRow | null, oldRow: TableRow | null) => void
  onChange?: (payload: {
    pagination: { current: number; pageSize: number }
    sorter: { key: string | null; order: TableSortOrder }
    filters: Record<string, Array<string | number | boolean>>
  }) => void
  renderCell?: (opt: {
    value: unknown
    record: TableRow
    index: number
    column: ResolvedTableColumn
  }) => ReactNode
  expandedRowRender?: (record: TableRow, index: number) => ReactNode
  renderTitle?: () => ReactNode
  renderFooter?: () => ReactNode
  renderAppend?: () => ReactNode
  onRowDblclick?: (row: TableRow, index: number, event: MouseEvent) => void
  onCellClick?: (
    row: TableRow,
    column: ResolvedTableColumn,
    cellValue: unknown,
    event: MouseEvent,
  ) => void
  onCellDblclick?: (
    row: TableRow,
    column: ResolvedTableColumn,
    cellValue: unknown,
    event: MouseEvent,
  ) => void
  onCellContextmenu?: (
    row: TableRow,
    column: ResolvedTableColumn,
    cellValue: unknown,
    event: MouseEvent,
  ) => void
  onHeaderClick?: (column: ResolvedTableColumn, event: MouseEvent) => void
  onHeaderContextmenu?: (column: ResolvedTableColumn, event: MouseEvent) => void
  onHeaderDragend?: (
    newWidth: number,
    oldWidth: number,
    column: ResolvedTableColumn,
    event: MouseEvent,
  ) => void
  onScroll?: (payload: { scrollLeft: number; scrollTop: number }) => void
  onSelect?: (selection: Array<string | number>, row: TableRow) => void
  onSelectAll?: (selection: Array<string | number>) => void
  onDragSort?: (ctx: TableDragSortContext) => void
  onEditChange?: (ctx: TableEditContext) => void
  onCellEdit?: (ctx: TableEditContext) => void
  onColumnsChange?: (columns: TableColumnBase[]) => void
}

export interface TableHandle {
  clearFilter: (columnKeys?: string[]) => void
  clearSelection: () => void
  clearSort: () => void
  getSelectionRows: () => TableRow[]
  toggleRowSelection: (row: TableRow, selected?: boolean) => void
  toggleAllSelection: (selected?: boolean) => void
  toggleRowExpansion: (row: TableRow, expanded?: boolean) => void
  setCurrentRow: (row: TableRow | null) => void
  sort: (prop: string, order?: TableSortOrder) => void
  scrollTo: (options?: { top?: number; left?: number }) => void
  scrollToRow: (index: number) => void
  setScrollTop: (v: number) => void
  setScrollLeft: (v: number) => void
  doLayout: () => void
  expandAll: () => void
  foldAll: () => void
}

type SortEntry = { key: string; order: Exclude<TableSortOrder, null>; multiple?: number }

const radioGroupId = `yp-table-radio-${Math.random().toString(36).slice(2, 8)}`

function renderContent(value: unknown): ReactNode {
  if (isPrimitiveCell(value)) return formatCellDisplay(value)
  return value as ReactNode
}

export const Table = forwardRef<TableHandle, TableProps>(function Table(props, ref) {
  const {
    columns = [],
    bordered,
    border,
    stripe,
    striped,
    size,
    loading,
    emptyText,
    empty,
    rowKey = 'key',
    rowSelection,
    selectedRowKeys,
    defaultSelectedRowKeys,
    dataSource,
    data,
    showHeader,
    maxHeight,
    height,
    scroll,
    tableLayout,
    sticky,
    highlightCurrentRow,
    hover,
    hoverable,
    pagination = false,
    rowClassName,
    currentRowKey,
    defaultSort,
    expandable,
    expandedRowKeys,
    defaultExpandedRowKeys,
    defaultExpandAllRows,
    className,
    customClass,
    style,
    onSelectionChange,
    onSortChange,
    onFilterChange,
    onExpandChange,
    onExpandedRowKeysChange,
    onRowClick,
    onCurrentChange,
    onChange,
    renderCell,
    expandedRowRender,
    renderTitle,
    renderFooter,
    renderAppend,
    onRowDblclick,
    onCellClick,
    onCellDblclick,
    onCellContextmenu,
    onHeaderClick,
    onHeaderContextmenu,
    onHeaderDragend,
    onScroll,
    onSelect: onSelectEvent,
    onSelectAll,
    onDragSort,
    onEditChange,
    onCellEdit,
    onColumnsChange,
    spanMethod,
    showSummary,
    sumText,
    summaryMethod,
    summary,
    footData,
    footer: footerData,
    defaultExpandAll,
    treeLazy,
    lazy,
    load,
    loadData,
    onLoad: onTreeLoad,
    sortDirections,
    showOverflowTooltip,
    rowStyle,
    cellClassName,
    cellStyle,
    headerRowClassName,
    headerRowStyle,
    headerCellClassName,
    headerCellStyle,
    selectOnIndeterminate,
    title: _tableTitle,
    ...rest
  } = props

  const propsBag: TableBaseProps = props

  const [sorts, setSorts] = useState<SortEntry[]>([])
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortOrder, setSortOrder] = useState<TableSortOrder>(null)
  const [sortInitialized, setSortInitialized] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState<Set<string | number>>(() => {
    const { defaultKeys } = resolveSelectedRowKeysProp(propsBag)
    if (defaultKeys?.length) return new Set(defaultKeys)
    return new Set()
  })
  const [expandedKeys, setExpandedKeys] = useState<Set<string | number>>(() => new Set())
  const [expandInitialized, setExpandInitialized] = useState(false)
  const [currentKey, setCurrentKey] = useState<string | number | null>(currentRowKey ?? null)
  const [innerPage, setInnerPage] = useState(1)
  const [innerPageSize, setInnerPageSize] = useState(10)
  const [activeFilters, setActiveFilters] = useState<Record<string, Array<string | number | boolean>>>({})
  const [draftFilters, setDraftFilters] = useState<Record<string, Array<string | number | boolean>>>({})
  const [openFilterKey, setOpenFilterKey] = useState<string | null>(null)
  const [filterPanelPos, setFilterPanelPos] = useState({ top: 0, left: 0 })
  const [pingLeft, setPingLeft] = useState(false)
  const [pingRight, setPingRight] = useState(false)
  const [localData, setLocalData] = useState<TableRow[]>([])
  const [treeExpandedKeys, setTreeExpandedKeys] = useState<Set<string | number>>(() => new Set())
  const [lazyLoadedKeys] = useState<Set<string | number>>(() => new Set())
  const [localColumns, setLocalColumns] = useState<TableColumnBase[]>([])
  const [scrollTop, setScrollTop] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)
  const [editingKey, setEditingKey] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState('')
  const [dragRowIndex, setDragRowIndex] = useState<number | null>(null)
  const [dragOverRowIndex, setDragOverRowIndex] = useState<number | null>(null)
  const [dragColIndex, setDragColIndex] = useState<number | null>(null)
  const [dragOverColIndex, setDragOverColIndex] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const filterTriggerRefs = useRef<Map<string, HTMLElement>>(new Map())

  useEffect(() => {
    setLocalColumns([])
  }, [columns])

  const effectiveColumns = useMemo(
    () => (localColumns.length > 0 ? localColumns : columns),
    [localColumns, columns],
  )

  const grouped = useMemo(() => normalizeGroupedColumns(effectiveColumns), [effectiveColumns])
  const leafColumns = grouped.leafColumns
  const groupedHeaderRows = grouped.headerRows
  const headerRowCount = Math.max(1, groupedHeaderRows.length || 1)
  const fixedEdges = useMemo(() => resolveFixedEdgeKeys(leafColumns), [leafColumns])
  const childrenKey = useMemo(() => resolveChildrenKey(propsBag), [propsBag])
  const treeLazyEnabled = lazy === true || treeLazy === true
  const summaryVisible = resolveShowSummary(propsBag)
  const footRows = resolveFootData(propsBag)
  const stripeEnabled = resolveTableStripe(propsBag)
  const resolvedSelection = useMemo(
    () => resolveTableSelectionFromColumns(columns, rowSelection),
    [columns, rowSelection],
  )
  const expandableCfg = useMemo(
    () =>
      resolveTableExpandable({
        columns,
        expandable,
        expandedRowKeys,
        defaultExpandedRowKeys,
        defaultExpandAllRows,
      }),
    [columns, expandable, expandedRowKeys, defaultExpandedRowKeys, defaultExpandAllRows],
  )
  const expandEnabled = expandableCfg != null
  const rawData = useMemo(() => resolveTableData({ dataSource, data }), [dataSource, data])
  const emptyLabel = resolveTableEmptyText(propsBag)
  const headerVisible = resolveTableShowHeader(propsBag)

  useEffect(() => {
    setLocalData(rawData.map((r) => ({ ...r })))
  }, [rawData])

  useEffect(() => {
    setActiveFilters((prev) => ({ ...collectInitialColumnFilters(leafColumns), ...prev }))
    if (sortInitialized) return
    const def = resolveDefaultSortFromProps(leafColumns, defaultSort)
    if (!def) return
    setSorts([{ key: def.key, order: def.order as Exclude<TableSortOrder, null> }])
    setSortKey(def.key)
    setSortOrder(def.order)
    setSortInitialized(true)
  }, [leafColumns, defaultSort, sortInitialized])

  useEffect(() => {
    const { controlled } = resolveSelectedRowKeysProp(propsBag)
    if (controlled) setSelectedKeys(new Set(controlled))
  }, [selectedRowKeys, rowSelection])

  useEffect(() => {
    if (currentRowKey !== undefined) setCurrentKey(currentRowKey)
  }, [currentRowKey])

  const paginationObj: TablePaginationConfig | null =
    pagination === false || pagination == null ? null : pagination

  useEffect(() => {
    if (!paginationObj) return
    if (paginationObj.current != null || paginationObj.page != null) {
      setInnerPage(paginationObj.current ?? paginationObj.page ?? 1)
    }
    if (paginationObj.pageSize != null) setInnerPageSize(paginationObj.pageSize)
  }, [paginationObj])

  const indexedData = useMemo(
    () =>
      flattenTableTreeRows(localData, {
        childrenKey,
        expandedKeys: [...treeExpandedKeys],
        rowKey,
        lazy: treeLazyEnabled,
        loadedKeys: [...lazyLoadedKeys],
      }),
    [localData, childrenKey, treeExpandedKeys, rowKey, treeLazyEnabled, lazyLoadedKeys],
  )

  useEffect(() => {
    if (!expandableCfg) return
    if (expandableCfg.expandedRowKeys) {
      setExpandedKeys(new Set(expandableCfg.expandedRowKeys))
      return
    }
    if (expandedRowKeys) {
      setExpandedKeys(new Set(expandedRowKeys))
      return
    }
    if (expandInitialized) return
    if (expandableCfg.defaultExpandAllRows || expandableCfg.defaultExpandAll) {
      setExpandedKeys(new Set(indexedData.map((x) => x.key)))
      setExpandInitialized(true)
      return
    }
    if (expandableCfg.defaultExpandedRowKeys) {
      setExpandedKeys(new Set(expandableCfg.defaultExpandedRowKeys))
      setExpandInitialized(true)
    }
  }, [expandableCfg, indexedData, expandedRowKeys, expandInitialized])

  const filteredIndexed = useMemo(() => {
    const filtered = filterTableData(
      indexedData.map((x) => x.record),
      leafColumns,
      activeFilters,
    )
    const set = new Set(filtered)
    return indexedData.filter((x) => set.has(x.record))
  }, [indexedData, leafColumns, activeFilters])

  const sortSpecs = useMemo((): TableMultiSortSpec[] => {
    const specs: TableMultiSortSpec[] = []
    for (const s of sorts) {
      const col = leafColumns.find((c) => c.key === s.key)
      if (!col || col.remoteSort) continue
      const dataIndex = col.dataIndex ?? col.key
      if (!dataIndex) continue
      specs.push({
        dataIndex,
        order: s.order,
        sorter: col.sorter,
        sortBy: col.sortBy,
        multiple: s.multiple ?? col.multiple,
      })
    }
    return specs
  }, [sorts, leafColumns])

  const sortedIndexed = useMemo(() => {
    if (!sortSpecs.length) return filteredIndexed
    const records = multiSortTableData(
      filteredIndexed.map((x) => x.record),
      sortSpecs,
    )
    const used = new Set<string>()
    const out: FlattenedTableTreeRow[] = []
    for (const record of records) {
      const found = filteredIndexed.find((x) => x.record === record && !used.has(String(x.key)))
      if (found) {
        used.add(String(found.key))
        out.push(found)
      }
    }
    return out.length ? out : filteredIndexed
  }, [filteredIndexed, sortSpecs])

  const page = paginationObj?.current ?? paginationObj?.page ?? innerPage
  const pageSize = paginationObj?.pageSize ?? innerPageSize
  const total = paginationObj?.total ?? sortedIndexed.length
  const local = !paginationObj || paginationObj.total == null || paginationObj.total === sortedIndexed.length
  const pageRows = paginationObj
    ? local
      ? sortedIndexed.slice((page - 1) * pageSize, page * pageSize)
      : sortedIndexed
    : sortedIndexed
  const pageInfo = {
    rows: pageRows,
    page,
    pageSize,
    total,
    enabled: Boolean(paginationObj),
  }
  const hidePagination =
    !!paginationObj?.hideOnSinglePage && pageInfo.total <= pageInfo.pageSize

  const selectionEnabled = Boolean(resolvedSelection)
  const selectionType =
    typeof resolvedSelection === 'object' && resolvedSelection.type === 'radio' ? 'radio' : 'checkbox'
  const hideSelectAll =
    typeof resolvedSelection === 'object' && resolvedSelection.hideSelectAll === true
  const selectionWidth =
    typeof resolvedSelection === 'object' && resolvedSelection.columnWidth != null
      ? resolvedSelection.columnWidth
      : 48
  const selectionFixed = (() => {
    if (typeof resolvedSelection !== 'object' || !resolvedSelection.fixed) return false as const
    const f = resolvedSelection.fixed
    if (f === true || f === 'left' || f === 'start') return 'left' as const
    if (f === 'right' || f === 'end') return 'right' as const
    return false as const
  })()

  const expandWidth = expandableCfg?.columnWidth ?? 48
  const expandFixed = (() => {
    const f = expandableCfg?.fixed
    if (!f) return false as const
    if (f === true || f === 'left' || f === 'start') return 'left' as const
    if (f === 'right' || f === 'end') return 'right' as const
    return false as const
  })()

  const fixedOffsets = useMemo(
    () =>
      buildFixedColumnOffsets(leafColumns, {
        selectionWidth:
          (selectionEnabled ? Number(selectionWidth) || 48 : 0) +
          (expandEnabled ? Number(expandWidth) || 48 : 0),
        selectionFixed: selectionFixed || expandFixed,
      }),
    [leafColumns, selectionEnabled, selectionWidth, expandEnabled, expandWidth, selectionFixed, expandFixed],
  )

  const pageSelectable = pageInfo.rows.filter((x) =>
    isRowSelectable(x.record, x.sourceIndex, resolvedSelection),
  )
  const allSelected =
    pageSelectable.length > 0 && pageSelectable.every((x) => selectedKeys.has(x.key))
  const pagePartialSelected = (() => {
    const n = pageSelectable.filter((x) => selectedKeys.has(x.key)).length
    return n > 0 && n < pageSelectable.length
  })()

  const emitSelection = (next: Set<string | number>) => {
    const keys = [...next]
    const rows = findTableRowsByKeys(rawData, keys, rowKey)
    setSelectedKeys(next)
    onSelectionChange?.(keys, rows)
    if (typeof resolvedSelection === 'object') resolvedSelection.onChange?.(keys, rows)
  }

  const emitChange = (
    nextSortKey = sortKey,
    nextSortOrder = sortOrder,
    p = pageInfo.page,
    ps = pageInfo.pageSize,
    filters = activeFilters,
  ) => {
    onChange?.({
      pagination: { current: p, pageSize: ps },
      sorter: { key: nextSortKey, order: nextSortOrder },
      filters: { ...filters },
    })
  }

  const sortOrderForCol = (key: string): TableSortOrder =>
    sorts.find((s) => s.key === key)?.order ?? null

  const sortOrdersForCol = (col: ResolvedTableColumn): TableSortOrder[] =>
    col.sortOrders ??
    normalizeSortOrdersInput(sortDirections) ??
    (['asc', 'desc', null] as TableSortOrder[])

  const onSort = (col: ResolvedTableColumn) => {
    const orders = sortOrdersForCol(col)
    const isMulti = col.multiple != null
    const current = sorts.find((s) => s.key === col.key)
    const next = toggleSortOrderWithOrders(current?.order ?? null, orders)
    const nextSorts = isMulti
      ? (() => {
          const list = sorts.filter((s) => s.key !== col.key)
          if (next) list.push({ key: col.key, order: next, multiple: col.multiple })
          return list
        })()
      : next
        ? [{ key: col.key, order: next, multiple: col.multiple }]
        : []
    setSorts(nextSorts)
    const sk = nextSorts[0]?.key ?? null
    const so = nextSorts[0]?.order ?? null
    setSortKey(sk)
    setSortOrder(so)
    onSortChange?.({ key: sk, order: so, antOrder: toAntSortOrder(so) })
    emitChange(sk, so)
  }

  const hasFilter = (key: string) => (activeFilters[key]?.length ?? 0) > 0

  const draftFilterHas = (key: string, value: string | number | boolean) =>
    (draftFilters[key] ?? activeFilters[key] ?? []).includes(value)

  const updateFilterPanelPosition = useCallback((key: string) => {
    const el = filterTriggerRefs.current.get(key)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const panelWidth = 180
    const left = Math.min(Math.max(8, rect.right - panelWidth), window.innerWidth - panelWidth - 8)
    setFilterPanelPos({ top: rect.bottom + 4, left })
  }, [])

  const toggleFilterPanel = (key: string) => {
    if (openFilterKey === key) {
      setOpenFilterKey(null)
      return
    }
    setDraftFilters((prev) => ({ ...prev, [key]: [...(activeFilters[key] ?? [])] }))
    setOpenFilterKey(key)
    requestAnimationFrame(() => updateFilterPanelPosition(key))
  }

  const closeFilterPanel = () => setOpenFilterKey(null)

  const openFilterColumn = useMemo(
    () => (openFilterKey ? leafColumns.find((c) => c.key === openFilterKey) : undefined),
    [openFilterKey, leafColumns],
  )

  useEffect(() => {
    if (!openFilterKey) return
    const onReposition = () => updateFilterPanelPosition(openFilterKey)
    const onDocPointerDown = (e: Event) => {
      const t = e.target as Node | null
      if (!t) return
      const trigger = filterTriggerRefs.current.get(openFilterKey)
      if (trigger?.contains(t)) return
      const panel = document.querySelector('.yp-table__filter-panel')
      if (panel?.contains(t)) return
      closeFilterPanel()
    }
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    document.addEventListener('pointerdown', onDocPointerDown, true)
    return () => {
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
      document.removeEventListener('pointerdown', onDocPointerDown, true)
    }
  }, [openFilterKey, updateFilterPanelPosition])

  const toggleDraftFilter = (
    col: ResolvedTableColumn,
    value: string | number | boolean,
    checked: boolean,
  ) => {
    const key = col.key
    const cur = new Set(draftFilters[key] ?? activeFilters[key] ?? [])
    if (!col.filterMultiple) {
      setDraftFilters((prev) => ({ ...prev, [key]: checked ? [value] : [] }))
      return
    }
    if (checked) cur.add(value)
    else cur.delete(value)
    setDraftFilters((prev) => ({ ...prev, [key]: [...cur] }))
  }

  const confirmFilter = (key: string) => {
    const next = { ...activeFilters, [key]: [...(draftFilters[key] ?? [])] }
    setActiveFilters(next)
    setOpenFilterKey(null)
    setInnerPage(1)
    onFilterChange?.({ ...next })
    emitChange(sortKey, sortOrder, 1, pageSize, next)
  }

  const resetFilter = (key: string) => {
    setDraftFilters((prev) => ({ ...prev, [key]: [] }))
    const next = { ...activeFilters, [key]: [] }
    setActiveFilters(next)
    setOpenFilterKey(null)
    onFilterChange?.({ ...next })
    emitChange(sortKey, sortOrder, pageInfo.page, pageSize, next)
  }

  const canExpand = (row: TableRow, index: number) => {
    const fn = expandableCfg?.rowExpandable
    if (!fn) return true
    return fn(row, index) !== false
  }

  const toggleExpand = (item: FlattenedTableTreeRow) => {
    const next = new Set(expandedKeys)
    const expanded = !next.has(item.key)
    if (expanded) next.add(item.key)
    else next.delete(item.key)
    setExpandedKeys(next)
    const keys = [...next]
    onExpandedRowKeysChange?.(keys)
    onExpandChange?.(keys, { key: item.key, expanded, row: item.record })
  }

  const scrollY = resolveTableScrollY(propsBag)
  const scrollX = resolveTableScrollX(propsBag)

  const virtualMeta = useMemo(
    () => resolveVirtualEnabled(propsBag, pageRows.length),
    [propsBag, pageRows.length],
  )
  const virtualActive = virtualMeta.enabled && Boolean(scrollY)
  const virtualRowHeight = virtualMeta.rowHeight
  const virtualWindow = useMemo(() => {
    if (!virtualActive) {
      const n = pageRows.length
      return {
        start: 0,
        end: n,
        offsetTop: 0,
        offsetBottom: 0,
        totalHeight: n * virtualRowHeight,
        rowHeight: virtualRowHeight,
      }
    }
    return computeVirtualWindow({
      scrollTop,
      viewportHeight: viewportHeight || 1,
      rowCount: pageRows.length,
      rowHeight: virtualRowHeight,
      overscan: virtualMeta.config?.overscan ?? virtualMeta.config?.bufferSize,
    })
  }, [virtualActive, pageRows.length, scrollTop, viewportHeight, virtualRowHeight, virtualMeta.config])

  const displayRows = useMemo(() => {
    if (!virtualActive) return pageRows.map((rowMeta, ri) => ({ rowMeta, ri }))
    const w = virtualWindow
    return pageRows.slice(w.start, w.end).map((rowMeta, i) => ({ rowMeta, ri: w.start + i }))
  }, [virtualActive, pageRows, virtualWindow])

  const dragSortMode = useMemo(() => resolveDragSortMode(propsBag), [propsBag])
  const hasDragColumn = leafColumns.some((c) => c.dragHandle)
  const showInjectedDragColumn =
    dragSortMode.rowHandler && dragSortMode.row && !hasDragColumn
  const rowDraggableWhole = dragSortMode.row && !dragSortMode.rowHandler
  const colDragEnabled = dragSortMode.col

  const updateViewportMetrics = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setViewportHeight(el.clientHeight)
    setScrollTop(el.scrollTop)
  }, [])

  useEffect(() => {
    if (!virtualActive) return
    updateViewportMetrics()
    const id = requestAnimationFrame(updateViewportMetrics)
    return () => cancelAnimationFrame(id)
  }, [virtualActive, updateViewportMetrics, pageRows.length])

  const cellEditKey = (rk: string | number, colKey: string) => `${rk}:${colKey}`
  const isCellEditing = (rk: string | number, colKey: string) =>
    editingKey === cellEditKey(rk, colKey)

  const patchLocalCellValue = (row: TableRow, col: ResolvedTableColumn, value: unknown) => {
    const dataIndex = col.dataIndex ?? col.key
    if (typeof dataIndex !== 'string') return
    const targetKey = getTableRowKey(row, 0, rowKey)
    setLocalData((prev) =>
      prev.map((r, i) => {
        const k = getTableRowKey(r, i, rowKey)
        if (r !== row && String(k) !== String(targetKey)) return r
        return { ...r, [dataIndex]: value }
      }),
    )
  }

  const startCellEdit = (row: TableRow, col: ResolvedTableColumn, item: FlattenedTableTreeRow) => {
    if (!isTableCellEditable(propsBag, col, row, item.sourceIndex, item.key)) return
    setEditingKey(cellEditKey(item.key, col.key))
    const v = getTableCellValue(row, col)
    setEditDraft(v == null ? '' : String(v))
  }

  const commitCellEdit = (row: TableRow, col: ResolvedTableColumn, item: FlattenedTableTreeRow) => {
    if (!isCellEditing(item.key, col.key)) return
    const oldValue = getTableCellValue(row, col)
    const ctx: TableEditContext = {
      record: row,
      row,
      column: col.raw,
      rowIndex: item.sourceIndex,
      columnIndex: leafColumns.indexOf(col),
      value: oldValue,
      newValue: editDraft,
      newRowData: row,
    }
    onEditChange?.(ctx)
    onCellEdit?.(ctx)
    col.editConfig?.onEdited?.(ctx)
    patchLocalCellValue(row, col, editDraft)
    if (!col.editConfig?.keepEditMode) setEditingKey(null)
  }

  const emitDragSort = (ctx: TableDragSortContext) => {
    onDragSort?.(ctx)
    propsBag.onDragSort?.(ctx)
  }

  const applyRowReorder = (from: number, to: number, e: DragEvent) => {
    const records = pageRows.map((m) => m.record)
    if (from < 0 || to < 0 || from >= records.length || to >= records.length) return
    const newRecords = reorderTableList(records, from, to)
    const fromKey = pageRows[from]?.key
    const toKey = pageRows[to]?.key
    if (fromKey != null && toKey != null) {
      setLocalData((prev) => {
        const fi = prev.findIndex((r, i) => String(getTableRowKey(r, i, rowKey)) === String(fromKey))
        const ti = prev.findIndex((r, i) => String(getTableRowKey(r, i, rowKey)) === String(toKey))
        if (fi >= 0 && ti >= 0) return reorderTableList(prev, fi, ti)
        return prev
      })
    }
    emitDragSort({
      sort: 'row',
      currentIndex: from,
      targetIndex: to,
      current: records[from]!,
      target: records[to]!,
      data: records,
      newData: newRecords,
      e: e.nativeEvent,
    })
  }

  const applyColumnReorder = (from: number, to: number, e: DragEvent) => {
    const cols = [...effectiveColumns]
    const newCols = reorderTableList(cols, from, to)
    setLocalColumns(newCols)
    onColumnsChange?.(newCols)
    emitDragSort({
      sort: 'col',
      currentIndex: from,
      targetIndex: to,
      current: cols[from]!,
      target: cols[to]!,
      data: cols,
      newData: newCols,
      e: e.nativeEvent,
    })
  }

  const onRowDragStart = (ri: number, e: DragEvent) => {
    if (!dragSortMode.row) return
    setDragRowIndex(ri)
    e.dataTransfer?.setData('text/plain', String(ri))
    if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
  }

  const onRowDragOver = (ri: number, e: DragEvent) => {
    if (!dragSortMode.row) return
    e.preventDefault()
    setDragOverRowIndex(ri)
  }

  const onRowDrop = (ri: number, e: DragEvent) => {
    if (!dragSortMode.row) return
    e.preventDefault()
    const from =
      dragRowIndex ??
      (() => {
        const raw = e.dataTransfer?.getData('text/plain')
        const n = raw != null ? parseInt(raw, 10) : NaN
        return Number.isFinite(n) ? n : null
      })()
    setDragRowIndex(null)
    setDragOverRowIndex(null)
    if (from == null || from === ri) return
    applyRowReorder(from, ri, e)
  }

  const onRowDragEnd = () => {
    setDragRowIndex(null)
    setDragOverRowIndex(null)
  }

  const onColDragStart = (ci: number, e: DragEvent) => {
    if (!colDragEnabled) return
    setDragColIndex(ci)
    e.dataTransfer?.setData('text/plain', String(ci))
    if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
  }

  const onColDragOver = (ci: number, e: DragEvent) => {
    if (!colDragEnabled) return
    e.preventDefault()
    setDragOverColIndex(ci)
  }

  const onColDrop = (ci: number, e: DragEvent) => {
    if (!colDragEnabled) return
    e.preventDefault()
    const from =
      dragColIndex ??
      (() => {
        const raw = e.dataTransfer?.getData('text/plain')
        const n = raw != null ? parseInt(raw, 10) : NaN
        return Number.isFinite(n) ? n : null
      })()
    setDragColIndex(null)
    setDragOverColIndex(null)
    if (from == null || from === ci) return
    applyColumnReorder(from, ci, e)
  }

  const onColDragEnd = () => {
    setDragColIndex(null)
    setDragOverColIndex(null)
  }

  const hasFixedLeft = tableHasFixedLeft(leafColumns, selectionFixed, expandFixed)
  const hasFixedRight = tableHasFixedRight(leafColumns, selectionFixed)

  const updatePing = useCallback(() => {
    const el = scrollRef.current
    if (!el) {
      setPingLeft(false)
      setPingRight(false)
      return
    }
    const { scrollLeft, scrollWidth, clientWidth } = el
    setPingLeft(scrollLeft > 1)
    setPingRight(scrollLeft + clientWidth < scrollWidth - 1)
  }, [])

  useEffect(() => {
    updatePing()
    const id = requestAnimationFrame(updatePing)
    window.addEventListener('resize', updatePing)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('resize', updatePing)
    }
  }, [updatePing])

  useEffect(() => {
    updatePing()
  }, [scrollX, leafColumns, pageRows, updatePing])

  const scrollStyle: CSSProperties = {}
  if (scrollY) {
    scrollStyle.maxHeight = scrollY
    scrollStyle.overflowY = 'auto'
  }
  if (scrollX) scrollStyle.overflowX = 'auto'
  const tableStyle: CSSProperties = {
    tableLayout: tableLayout || (scrollX ? 'fixed' : 'auto'),
  }
  if (scrollX && scrollX !== 'max-content') tableStyle.width = scrollX
  if (scrollX === 'max-content') tableStyle.minWidth = 'max-content'

  const stickyHeaderEnabled = resolveTableSticky(propsBag)
  const stickyHeaderOffset =
    sticky && typeof sticky === 'object' && typeof sticky.offsetHeader === 'number'
      ? sticky.offsetHeader
      : 0

  const expandColStyle: CSSProperties = {
    width: typeof expandWidth === 'number' ? expandWidth : expandWidth,
  }
  const expandBodyStyle: CSSProperties = { ...expandColStyle }
  if (expandFixed === 'left') {
    expandBodyStyle.position = 'sticky'
    expandBodyStyle.left = 0
    expandBodyStyle.zIndex = 3
  }
  const expandHeadStyle: CSSProperties = { ...expandBodyStyle }
  if (stickyHeaderEnabled) {
    expandHeadStyle.position = 'sticky'
    expandHeadStyle.top = stickyHeaderOffset
    expandHeadStyle.zIndex = expandFixed ? 4 : 3
  }

  const selectionBodyStyle: CSSProperties = {
    width: typeof selectionWidth === 'number' ? selectionWidth : selectionWidth,
  }
  if (selectionFixed === 'left') {
    selectionBodyStyle.position = 'sticky'
    selectionBodyStyle.left =
      expandEnabled && expandFixed === 'left' ? Number(expandWidth) || 48 : 0
    selectionBodyStyle.zIndex = 3
  } else if (selectionFixed === 'right') {
    selectionBodyStyle.position = 'sticky'
    selectionBodyStyle.right = 0
    selectionBodyStyle.zIndex = 3
  }
  const selectionStyle: CSSProperties = { ...selectionBodyStyle }
  if (stickyHeaderEnabled) {
    selectionStyle.position = 'sticky'
    selectionStyle.top = stickyHeaderOffset
    selectionStyle.zIndex = selectionFixed ? 4 : 3
  }

  const colSpan =
    leafColumns.length +
    (selectionEnabled ? 1 : 0) +
    (expandEnabled ? 1 : 0) +
    (showInjectedDragColumn ? 1 : 0)

  const viewRows = useMemo(() => pageRows.map((x) => x.record), [pageRows])
  const cellSpanMap = useMemo(
    () => computeCellSpans(viewRows, leafColumns, spanMethod),
    [viewRows, leafColumns, spanMethod],
  )
  const summaryCells = useMemo(() => {
    if (!summaryVisible) return null
    const rows = viewRows.length ? viewRows : rawData
    return computeTableSummary(leafColumns, rows, {
      showSummary,
      sumText,
      summaryMethod,
      summary,
    })
  }, [summaryVisible, leafColumns, viewRows, rawData, showSummary, sumText, summaryMethod, summary])

  useImperativeHandle(ref, () => ({
    clearFilter: (columnKeys?: string[]) => {
      if (!columnKeys?.length) {
        setActiveFilters({})
        setDraftFilters({})
      } else {
        setActiveFilters((prev) => {
          const next = { ...prev }
          columnKeys.forEach((k) => delete next[k])
          return next
        })
        setDraftFilters((prev) => {
          const next = { ...prev }
          columnKeys.forEach((k) => delete next[k])
          return next
        })
      }
      onFilterChange?.({ ...activeFilters })
      emitChange(sortKey, sortOrder, pageInfo.page, pageInfo.pageSize, activeFilters)
    },
    clearSelection: () => emitSelection(new Set()),
    clearSort: () => {
      setSorts([])
      setSortKey(null)
      setSortOrder(null)
      emitChange(null, null)
    },
    getSelectionRows: () => findTableRowsByKeys(rawData, [...selectedKeys], rowKey),
    toggleRowSelection: (row: TableRow, selected?: boolean) => {
      const idx = rawData.indexOf(row)
      const key = getTableRowKey(row, idx < 0 ? 0 : idx, rowKey)
      const isOn = selected ?? !selectedKeys.has(key)
      const next = new Set(selectedKeys)
      if (isOn) next.add(key)
      else next.delete(key)
      emitSelection(next)
    },
    toggleAllSelection: (selected?: boolean) => {
      const next = new Set(selectedKeys)
      const want = selected ?? !allSelected
      pageSelectable.forEach((x) => {
        if (want) next.add(x.key)
        else next.delete(x.key)
      })
      emitSelection(next)
    },
    toggleRowExpansion: (row: TableRow, expanded?: boolean) => {
      const idx = rawData.indexOf(row)
      const key = getTableRowKey(row, idx < 0 ? 0 : idx, rowKey)
      const next = new Set(expandedKeys)
      const will = expanded ?? !next.has(key)
      if (will) next.add(key)
      else next.delete(key)
      setExpandedKeys(next)
      onExpandedRowKeysChange?.([...next])
    },
    setCurrentRow: (row: TableRow | null) => {
      if (!row) {
        setCurrentKey(null)
        return
      }
      const idx = rawData.indexOf(row)
      setCurrentKey(getTableRowKey(row, idx < 0 ? 0 : idx, rowKey))
    },
    sort: (prop: string, order?: TableSortOrder) => {
      const col = leafColumns.find((c) => c.key === prop || c.dataIndex === prop)
      if (!col) return
      const o = order === 'asc' || order === 'desc' ? order : 'asc'
      setSorts([{ key: col.key, order: o, multiple: col.multiple }])
      setSortKey(col.key)
      setSortOrder(o)
      emitChange(col.key, o)
    },
    scrollTo: (options?: { top?: number; left?: number }) => {
      const el = scrollRef.current
      if (!el) return
      if (options?.top != null) el.scrollTop = options.top
      if (options?.left != null) el.scrollLeft = options.left
      updateViewportMetrics()
    },
    scrollToRow: (index: number) => {
      const el = scrollRef.current
      if (!el) return
      el.scrollTop = Math.max(0, index * virtualRowHeight)
      updateViewportMetrics()
    },
    setScrollTop: (v: number) => {
      if (scrollRef.current) scrollRef.current.scrollTop = v
    },
    setScrollLeft: (v: number) => {
      if (scrollRef.current) scrollRef.current.scrollLeft = v
    },
    doLayout: () => updatePing(),
    expandAll: () => {
      const acc: Array<string | number> = []
      const walk = (rows: TableRow[]) => {
        rows.forEach((record, i) => {
          const key = getTableRowKey(record, i, rowKey)
          const ch = record[childrenKey]
          if (Array.isArray(ch) && ch.length) {
            acc.push(key)
            walk(ch as TableRow[])
          }
        })
      }
      walk(localData)
      setTreeExpandedKeys(new Set(acc))
    },
    foldAll: () => setTreeExpandedKeys(new Set()),
  }))

  return (
    <>
    <div
      {...rest}
      ref={rootRef}
      className={[
        tableClassName(propsBag, className, {
          pingLeft,
          pingRight,
          hasFixedLeft,
          hasFixedRight,
        }),
        virtualActive && 'yp-table--virtual',
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
      onClick={closeFilterPanel}
    >
      {renderTitle ? <div className="yp-table__header-title">{renderTitle()}</div> : null}
      <div className="yp-table__body">
        {loading ? (
          <div className="yp-table__loading" aria-busy="true">
            <Spin spinning />
          </div>
        ) : null}
        <div className="yp-table__container">
          <div
            ref={scrollRef}
            className="yp-table__scroll"
            style={scrollStyle}
            onScroll={(e) => {
              updatePing()
              setScrollTop(e.currentTarget.scrollTop)
              setViewportHeight(e.currentTarget.clientHeight)
              if (openFilterKey) closeFilterPanel()
              onScroll?.({
                scrollLeft: e.currentTarget.scrollLeft,
                scrollTop: e.currentTarget.scrollTop,
              })
            }}
          >
          <table style={tableStyle}>
            <colgroup>
              {expandEnabled ? <col style={expandColStyle} /> : null}
              {selectionEnabled ? <col style={selectionStyle} /> : null}
              {showInjectedDragColumn ? <col style={{ width: 40 }} /> : null}
              {leafColumns.map((col) => (
                <col
                  key={col.key}
                  style={
                    col.width
                      ? { width: typeof col.width === 'number' ? col.width : col.width }
                      : undefined
                  }
                />
              ))}
            </colgroup>
            {headerVisible ? (
              <thead>
                {groupedHeaderRows.length > 0
                  ? groupedHeaderRows.map((hrow, hri) => (
                      <tr key={`hdr-${hri}`}>
                        {expandEnabled && hri === 0 ? (
                          <th
                            className="yp-table__cell yp-table__cell--expand"
                            rowSpan={headerRowCount}
                            style={expandHeadStyle}
                          />
                        ) : null}
                        {selectionEnabled && hri === 0 ? (
                          <th
                            className="yp-table__cell yp-table__cell--selection"
                            rowSpan={headerRowCount}
                            style={selectionStyle}
                          />
                        ) : null}
                        {showInjectedDragColumn && hri === 0 ? (
                          <th
                            className="yp-table__cell yp-table__cell--drag"
                            rowSpan={headerRowCount}
                          />
                        ) : null}
                        {hrow.map((cell) => (
                          <th
                            key={`${cell.key}-${hri}`}
                            className={`yp-table__cell yp-table__group-th yp-table__cell--${cell.align}`}
                            colSpan={cell.colSpan > 1 ? cell.colSpan : undefined}
                            rowSpan={cell.rowSpan > 1 ? cell.rowSpan : undefined}
                          >
                            <div className="yp-table__cell-inner">
                              <span className="yp-table__title">{cell.title}</span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    ))
                  : null}
                {groupedHeaderRows.length === 0 ? (
                <tr>
                  {expandEnabled ? (
                    <th
                      className={[
                        'yp-table__cell',
                        'yp-table__cell--expand',
                        expandFixed && `yp-table__cell--fixed-${expandFixed}`,
                        expandFixed === 'left' &&
                          !selectionEnabled &&
                          'yp-table__cell--fixed-left-last',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={expandHeadStyle}
                    />
                  ) : null}
                  {selectionEnabled ? (
                    <th
                      className={[
                        'yp-table__cell',
                        'yp-table__cell--selection',
                        selectionFixed && `yp-table__cell--fixed-${selectionFixed}`,
                        selectionFixed === 'left' &&
                          !fixedEdges.leftLastKey &&
                          'yp-table__cell--fixed-left-last',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={selectionStyle}
                    >
                      {selectionType === 'checkbox' && !hideSelectAll ? (
                        <Checkbox
                          aria-label="Select all"
                          checked={allSelected}
                          indeterminate={pagePartialSelected}
                          onChange={(isChecked) => {
                            const next = new Set(selectedKeys)
                            pageSelectable.forEach((x) => {
                              if (isChecked) next.add(x.key)
                              else next.delete(x.key)
                            })
                            emitSelection(next)
                          }}
                        />
                      ) : null}
                    </th>
                  ) : null}
                  {showInjectedDragColumn ? (
                    <th className="yp-table__cell yp-table__cell--drag" />
                  ) : null}
                  {leafColumns.map((col, ci) => (
                    <th
                      key={col.key}
                      draggable={colDragEnabled}
                      className={[
                        'yp-table__cell',
                        `yp-table__cell--${col.align}`,
                        col.className,
                        col.fixed && `yp-table__cell--fixed-${col.fixed}`,
                        col.fixed === 'left' &&
                          col.key === fixedEdges.leftLastKey &&
                          'yp-table__cell--fixed-left-last',
                        col.fixed === 'right' &&
                          col.key === fixedEdges.rightFirstKey &&
                          'yp-table__cell--fixed-right-first',
                        col.sortable && 'yp-table__cell--sortable',
                        sortOrderForCol(col.key) && 'yp-table__cell--sorted',
                        colDragEnabled && 'yp-table__cell--col-draggable',
                        dragColIndex === ci && 'yp-table__cell--col-dragging',
                        dragOverColIndex === ci && 'yp-table__cell--col-drag-over',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={headerCellStickyStyle(col, fixedOffsets.get(col.key), {
                        stickyHeader: stickyHeaderEnabled,
                        offsetHeader: stickyHeaderOffset,
                      })}
                      onClick={col.sortable ? () => onSort(col) : undefined}
                      onDragStart={(e) => onColDragStart(ci, e)}
                      onDragOver={(e) => onColDragOver(ci, e)}
                      onDrop={(e) => onColDrop(ci, e)}
                      onDragEnd={onColDragEnd}
                    >
                      <div className="yp-table__cell-inner">
                        <span className="yp-table__title">{col.title}</span>
                        {col.sortable || col.filterable ? (
                          <span className="yp-table__header-actions">
                            {col.sortable ? (
                              <span
                                className={[
                                  'yp-table__sort',
                                  sortOrderForCol(col.key) === 'asc' && 'yp-table__sort--asc',
                                  sortOrderForCol(col.key) === 'desc' && 'yp-table__sort--desc',
                                ]
                                  .filter(Boolean)
                                  .join(' ')}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onSort(col)
                                }}
                              >
                                <i className="yp-table__sort-caret yp-table__sort-caret--asc" />
                                <i className="yp-table__sort-caret yp-table__sort-caret--desc" />
                              </span>
                            ) : null}
                            {col.filterable ? (
                              <span
                                ref={(el) => {
                                  if (el) filterTriggerRefs.current.set(col.key, el)
                                  else filterTriggerRefs.current.delete(col.key)
                                }}
                                className={[
                                  'yp-table__filter',
                                  hasFilter(col.key) && 'yp-table__filter--active',
                                ]
                                  .filter(Boolean)
                                  .join(' ')}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  toggleFilterPanel(col.key)
                                }}
                              >
                                <i className="yp-table__filter-icon" />
                              </span>
                            ) : null}
                          </span>
                        ) : null}
                      </div>
                    </th>
                  ))}
                </tr>
                ) : null}
              </thead>
            ) : null}
            <tbody>
              {virtualActive && virtualWindow.offsetTop > 0 ? (
                <tr className="yp-table__virtual-spacer" aria-hidden>
                  <td colSpan={colSpan} style={{ height: virtualWindow.offsetTop }} />
                </tr>
              ) : null}
              {displayRows.map(({ rowMeta: item, ri }) => (
                <Fragment key={String(item.key)}>
                  <tr
                    draggable={rowDraggableWhole}
                    className={[
                      resolveRowClassName(item.record, item.sourceIndex, rowClassName, {
                        isCurrent: currentKey != null && currentKey === item.key,
                        isSelected: selectedKeys.has(item.key),
                        isStripe: stripeEnabled && ri % 2 === 1,
                      }),
                      dragRowIndex === ri && 'yp-table__row--dragging',
                      dragOverRowIndex === ri && 'yp-table__row--drag-over',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={
                      virtualActive
                        ? {
                            height: virtualRowHeight,
                            ...(typeof rowStyle === 'function'
                              ? (rowStyle(item.record, item.sourceIndex) as CSSProperties)
                              : (rowStyle as CSSProperties)),
                          }
                        : typeof rowStyle === 'function'
                          ? (rowStyle(item.record, item.sourceIndex) as CSSProperties)
                          : (rowStyle as CSSProperties)
                    }
                    onDragStart={(e) => onRowDragStart(ri, e)}
                    onDragOver={(e) => onRowDragOver(ri, e)}
                    onDrop={(e) => onRowDrop(ri, e)}
                    onDragEnd={onRowDragEnd}
                    onClick={() => {
                      onRowClick?.(item.record, item.sourceIndex)
                      if (
                        expandEnabled &&
                        expandableCfg?.expandRowByClick &&
                        canExpand(item.record, item.sourceIndex)
                      ) {
                        toggleExpand(item)
                      }
                      if (!highlightCurrentRow) return
                      const oldKey = currentKey
                      const oldRow =
                        oldKey == null
                          ? null
                          : findTableRowsByKeys(rawData, [oldKey], rowKey)[0] || null
                      setCurrentKey(item.key)
                      onCurrentChange?.(item.record, oldRow)
                    }}
                  >
                    {expandEnabled ? (
                      <td
                        className={[
                          'yp-table__cell',
                          'yp-table__cell--expand',
                          expandFixed && `yp-table__cell--fixed-${expandFixed}`,
                          expandFixed === 'left' &&
                            !selectionEnabled &&
                            'yp-table__cell--fixed-left-last',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        style={expandBodyStyle}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {canExpand(item.record, item.sourceIndex) ? (
                          <button
                            type="button"
                            className="yp-table__expand-btn"
                            aria-expanded={expandedKeys.has(item.key)}
                            onClick={() => toggleExpand(item)}
                          >
                            <i
                              className={[
                                'yp-table__expand-icon',
                                expandedKeys.has(item.key) && 'yp-table__expand-icon--open',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                            />
                          </button>
                        ) : null}
                      </td>
                    ) : null}
                    {selectionEnabled ? (
                      <td
                        className={[
                          'yp-table__cell',
                          'yp-table__cell--selection',
                          selectionFixed && `yp-table__cell--fixed-${selectionFixed}`,
                          selectionFixed === 'left' &&
                            !fixedEdges.leftLastKey &&
                            'yp-table__cell--fixed-left-last',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        style={selectionBodyStyle}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {selectionType === 'checkbox' ? (
                          <Checkbox
                            checked={selectedKeys.has(item.key)}
                            disabled={
                              !isRowSelectable(item.record, item.sourceIndex, resolvedSelection)
                            }
                            onChange={(isChecked) => {
                              const next = new Set(selectedKeys)
                              if (isChecked) next.add(item.key)
                              else next.delete(item.key)
                              emitSelection(next)
                            }}
                          />
                        ) : (
                          <input
                            type="radio"
                            name={radioGroupId}
                            checked={selectedKeys.has(item.key)}
                            disabled={
                              !isRowSelectable(item.record, item.sourceIndex, resolvedSelection)
                            }
                            onChange={() => emitSelection(new Set([item.key]))}
                          />
                        )}
                      </td>
                    ) : null}
                    {showInjectedDragColumn ? (
                      <td className="yp-table__cell yp-table__cell--drag" onClick={(e) => e.stopPropagation()}>
                        <span
                          className="yp-table__drag-handle"
                          draggable
                          onDragStart={(e) => onRowDragStart(ri, e)}
                          onDragEnd={onRowDragEnd}
                        />
                      </td>
                    ) : null}
                    {leafColumns.map((col, ci) => {
                      const span = cellSpanMap.get(`${ri}:${ci}`)
                      if (span?.skip) return null
                      const editable = isTableCellEditable(
                        propsBag,
                        col,
                        item.record,
                        item.sourceIndex,
                        item.key,
                      )
                      const editing = isCellEditing(item.key, col.key)
                      let content: ReactNode
                      if (editing) {
                        content = (
                          <input
                            type="text"
                            className="yp-table__edit-input"
                            value={editDraft}
                            autoFocus
                            onChange={(e) => setEditDraft(e.target.value)}
                            onBlur={() => commitCellEdit(item.record, col, item)}
                            onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                                e.preventDefault()
                                commitCellEdit(item.record, col, item)
                              } else if (e.key === 'Escape') {
                                e.preventDefault()
                                setEditingKey(null)
                                setEditDraft('')
                              }
                            }}
                            onClick={(e) => e.stopPropagation()}
                          />
                        )
                      } else if (col.type === 'index') {
                        content = resolveIndexValue(ri, col, pageInfo.page, pageInfo.pageSize)
                      } else if (renderCell) {
                        content = renderCell({
                          value: getTableCellValue(item.record, col),
                          record: item.record,
                          index: item.sourceIndex,
                          column: col,
                        })
                      } else {
                        const inner = renderContent(
                          renderTableCellText(item.record, col, item.sourceIndex),
                        )
                        content = editable ? (
                          <span className="yp-table__edit-trigger">{inner}</span>
                        ) : (
                          inner
                        )
                      }
                      const cellVal = getTableCellValue(item.record, col)
                      const title =
                        col.ellipsis && isPrimitiveCell(cellVal)
                          ? formatCellDisplay(cellVal)
                          : undefined
                      return (
                        <td
                          key={col.key}
                          rowSpan={span && span.rowspan > 1 ? span.rowspan : undefined}
                          colSpan={span && span.colspan > 1 ? span.colspan : undefined}
                          className={[
                            'yp-table__cell',
                            `yp-table__cell--${col.align}`,
                            col.className,
                            col.fixed && `yp-table__cell--fixed-${col.fixed}`,
                            col.fixed === 'left' &&
                              col.key === fixedEdges.leftLastKey &&
                              'yp-table__cell--fixed-left-last',
                            col.fixed === 'right' &&
                              col.key === fixedEdges.rightFirstKey &&
                              'yp-table__cell--fixed-right-first',
                            col.ellipsis && 'yp-table__cell--ellipsis',
                            sortOrderForCol(col.key) && 'yp-table__cell--sorted',
                            editable && 'yp-table__cell--editable',
                            editing && 'yp-table__cell--editing',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          style={columnStyle(col, fixedOffsets.get(col.key))}
                          title={title}
                          onClick={(e) => {
                            onCellClick?.(item.record, col, cellVal, e)
                            if (col.editConfig?.defaultEditable || col.editConfig?.keepEditMode) {
                              startCellEdit(item.record, col, item)
                            }
                          }}
                          onDoubleClick={(e) => {
                            onCellDblclick?.(item.record, col, cellVal, e)
                            startCellEdit(item.record, col, item)
                          }}
                          onContextMenu={(e) =>
                            onCellContextmenu?.(item.record, col, cellVal, e)
                          }
                        >
                          <div
                            className={[
                              'yp-table__cell-inner',
                              col.ellipsis && 'yp-table__cell-inner--ellipsis',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                          >
                            {col.dragHandle ? (
                              <span
                                className="yp-table__drag-handle"
                                draggable
                                onDragStart={(e) => {
                                  e.stopPropagation()
                                  onRowDragStart(ri, e)
                                }}
                                onDragEnd={onRowDragEnd}
                              />
                            ) : null}
                            {content}
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                  {expandEnabled && expandedKeys.has(item.key) ? (
                    <tr key={`expand-${String(item.key)}`} className="yp-table__expand-row">
                      <td colSpan={colSpan} className="yp-table__expand-cell">
                        {expandedRowRender
                          ? expandedRowRender(item.record, item.sourceIndex)
                          : null}
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              ))}
              {virtualActive && virtualWindow.offsetBottom > 0 ? (
                <tr className="yp-table__virtual-spacer" aria-hidden>
                  <td colSpan={colSpan} style={{ height: virtualWindow.offsetBottom }} />
                </tr>
              ) : null}
              {renderAppend ? (
                <tr className="yp-table__append-row">
                  <td colSpan={colSpan} className="yp-table__append-cell">
                    {renderAppend()}
                  </td>
                </tr>
              ) : null}
              {!pageInfo.rows.length && !loading ? (
                <tr>
                  <td colSpan={colSpan} className="yp-table__empty">
                    <div className="yp-table__empty-inner">
                      <Empty description={emptyLabel} image={Empty.PRESENTED_IMAGE_SIMPLE} />
                    </div>
                  </td>
                </tr>
              ) : null}
            </tbody>
            {(summaryVisible && summaryCells) || footRows.length ? (
              <tfoot>
                {summaryCells ? (
                  <tr className="yp-table__summary-row">
                    {expandEnabled ? (
                      <td className="yp-table__cell yp-table__cell--expand yp-table__summary" />
                    ) : null}
                    {selectionEnabled ? (
                      <td className="yp-table__cell yp-table__cell--selection yp-table__summary" />
                    ) : null}
                    {leafColumns.map((col, ci) => (
                      <td
                        key={`sum-${col.key}`}
                        className={`yp-table__cell yp-table__summary yp-table__cell--${col.align}`}
                      >
                        {Array.isArray(summaryCells)
                          ? summaryCells[ci] ?? ''
                          : typeof summaryCells === 'object' && col.dataIndex && typeof col.dataIndex === 'string'
                            ? String((summaryCells as TableRow)[col.dataIndex] ?? '')
                            : ''}
                      </td>
                    ))}
                  </tr>
                ) : null}
                {footRows.map((frow, fi) => (
                  <tr key={`foot-${fi}`} className="yp-table__foot-row">
                    {expandEnabled ? (
                      <td className="yp-table__cell yp-table__summary" />
                    ) : null}
                    {selectionEnabled ? (
                      <td className="yp-table__cell yp-table__summary" />
                    ) : null}
                    {leafColumns.map((col) => {
                      const v = getTableCellValue(frow, col)
                      return (
                        <td
                          key={`foot-${fi}-${col.key}`}
                          className={`yp-table__cell yp-table__summary yp-table__cell--${col.align}`}
                        >
                          {isPrimitiveCell(v) ? formatCellDisplay(v) : String(v ?? '')}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tfoot>
            ) : null}
          </table>
          </div>
        </div>
      </div>
      {pageInfo.enabled && !hidePagination ? (
        <div className="yp-table__pagination">
          <Pagination
            current={pageInfo.page}
            pageSize={pageInfo.pageSize}
            total={pageInfo.total}
            showSizeChanger={paginationObj?.showSizeChanger !== false}
            showQuickJumper={!!paginationObj?.showQuickJumper}
            disabled={!!paginationObj?.disabled}
            onChange={(p, ps) => {
              setInnerPage(p)
              setInnerPageSize(ps)
              paginationObj?.onChange?.(p, ps)
              paginationObj?.onShowSizeChange?.(p, ps)
              emitChange(sortKey, sortOrder, p, ps)
            }}
          />
        </div>
      ) : null}
      {renderFooter ? <div className="yp-table__footer-slot">{renderFooter()}</div> : null}
    </div>
    {openFilterKey && openFilterColumn
      ? createPortal(
          <div
            className="yp-table__filter-panel"
            style={{
              position: 'fixed',
              top: filterPanelPos.top,
              left: filterPanelPos.left,
              zIndex: 1100,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {openFilterColumn.filterOptions.map((opt) => (
              <div
                key={String(opt.value)}
                className="yp-table__filter-item"
                onClick={() =>
                  toggleDraftFilter(
                    openFilterColumn,
                    opt.value,
                    !draftFilterHas(openFilterKey, opt.value),
                  )
                }
              >
                <Checkbox
                  checked={draftFilterHas(openFilterKey, opt.value)}
                  onChange={(checked) => toggleDraftFilter(openFilterColumn, opt.value, checked)}
                  onClick={(e: MouseEvent) => e.stopPropagation()}
                />
                <span>{opt.text ?? opt.label}</span>
              </div>
            ))}
            {!openFilterColumn.filterOptions.length ? (
              <div className="yp-table__filter-empty">无筛选项</div>
            ) : null}
            <div className="yp-table__filter-actions">
              <button
                type="button"
                className="yp-table__filter-btn"
                onClick={() => resetFilter(openFilterKey)}
              >
                重置
              </button>
              <button
                type="button"
                className="yp-table__filter-btn yp-table__filter-btn--primary"
                onClick={() => confirmFilter(openFilterKey)}
              >
                确定
              </button>
            </div>
          </div>,
          document.body,
        )
      : null}
    </>
  )
})

Table.displayName = 'YpTable'
export default Table