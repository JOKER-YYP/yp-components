import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Table 配置并集：
 * Element Plus Table / Ant Design Table / TDesign Table / Naive UI DataTable
 */

export type TableColumnAlign = 'left' | 'center' | 'right'
/** 规范化排序：asc / desc；兼容 Ant ascend/descend、EP ascending/descending */
export type TableSortOrder = 'asc' | 'desc' | null
export type TableSortOrderInput =
  | TableSortOrder
  | 'ascend'
  | 'descend'
  | 'ascending'
  | 'descending'
  | 'asc'
  | 'desc'
  | false

export type TableColumnFixed = boolean | 'left' | 'right' | 'start' | 'end'
export type TableColumnType = 'default' | 'selection' | 'index' | 'expand' | 'radio'

export type TableSortOrdersInput = Array<
  TableSortOrder | 'ascend' | 'descend' | 'ascending' | 'descending'
>

export type TableColumnSorter =
  | boolean
  | 'default'
  | 'custom'
  | ((a: TableRow, b: TableRow) => number)
  | { compare?: (a: TableRow, b: TableRow) => number; multiple?: number }

export type TableShowOverflowTooltip = boolean | Record<string, unknown>

export type TableSpanMethod = (
  row: TableRow,
  column: ResolvedTableColumn,
  rowIndex: number,
  columnIndex: number,
) => { rowspan?: number; colspan?: number } | [number, number] | void

export type TableHeaderCellMeta = {
  title: string
  key: string
  colSpan: number
  rowSpan: number
  align: TableColumnAlign
  className?: string
  sortable: boolean
  filterable: boolean
  raw: TableColumnBase
  fixed: false | 'left' | 'right'
}

export type FlattenedTableTreeRow = {
  record: TableRow
  sourceIndex: number
  key: string | number
  depth: number
  hasChildren: boolean
  isLeaf: boolean
}

export type TableCellSpanMeta = { rowspan: number; colspan: number; skip: boolean }

export type TableMultiSortSpec = {
  dataIndex: string | string[]
  order: Exclude<TableSortOrder, null>
  sorter?: (a: TableRow, b: TableRow) => number
  sortBy?: TableColumnBase['sortBy']
  multiple?: number
}

export type TableSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'default'
  | 'mini'

export type TableRow = Record<string, unknown>

export interface TableColumnBase {
  /** Ant·Naive title；EP label；TD title */
  title?: string
  label?: string
  /** Ant·Naive key；唯一列键 */
  key?: string
  /** Ant dataIndex；EP prop/property；TD colKey；Naive key */
  dataIndex?: string | string[]
  prop?: string
  property?: string
  colKey?: string
  width?: number | string
  minWidth?: number | string
  align?: TableColumnAlign
  ellipsis?: boolean | { showTitle?: boolean }
  /**
   * 排序：
   * EP sortable；Ant·Naive sorter；true / 'custom' / 'default' / compare fn
   */
  sortable?: boolean | 'custom'
  sorter?: TableColumnSorter
  /** 嵌套表头分组 */
  children?: TableColumnBase[]
  columnKey?: string
  formatter?: (row: TableRow, column: TableColumnBase, cellValue: unknown, index: number) => unknown
  headerAlign?: TableColumnAlign
  labelClassName?: string
  showOverflowTooltip?: TableShowOverflowTooltip
  sortOrders?: TableSortOrdersInput
  sortDirections?: TableSortOrdersInput
  resizable?: boolean
  onCell?: (record: TableRow, rowIndex: number) => Record<string, unknown>
  onHeaderCell?: (column: TableColumnBase) => Record<string, unknown>
  colSpan?: number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  renderHeader?: (...args: any[]) => any
  treeNode?: boolean
  /** selection 列：翻页后保留选中 */
  reserveSelection?: boolean
  /** selection 列：行是否可选 */
  selectable?: (row: TableRow, index: number) => boolean
  sortOrder?: TableSortOrderInput
  defaultSortOrder?: TableSortOrderInput
  fixed?: TableColumnFixed
  /** EP type；Naive type */
  type?: TableColumnType
  /** 自定义单元格；Ant render；TD cell；返回文本或节点由框架渲染 */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render?: (value: unknown, record: TableRow, index: number) => any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cell?: (value: unknown, record: TableRow, index: number) => any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  customRender?: (opt: { text: unknown; value: unknown; record: TableRow; index: number }) => any
  className?: string
  class?: string
  /** 是否隐藏列 */
  hidden?: boolean
  /** index 列起始；EP index */
  index?: number | ((index: number) => number)
  /** EP sort-method */
  sortMethod?: (a: TableRow, b: TableRow) => number
  /** EP sort-by；排序字段或字段列表 */
  sortBy?: string | string[] | ((row: TableRow, index: number) => string | number)
  /**
   * 筛选：
   * EP filters[{ text, value }]；Ant filters[{ text, value }]；
   * Naive filterOptions[{ label, value }]；TD 同 Ant
   */
  filters?: TableFilterOption[]
  filterOptions?: TableFilterOption[]
  /** EP filter-method；Ant onFilter；Naive filter */
  filterMethod?: (value: string | number | boolean, row: TableRow, column: TableColumnBase) => boolean
  onFilter?: (value: string | number | boolean, row: TableRow) => boolean
  filter?:
    | boolean
    | 'default'
    | ((optionValue: string | number | boolean, row: TableRow) => boolean)
  filterMultiple?: boolean
  filteredValue?: Array<string | number | boolean>
  defaultFilteredValue?: Array<string | number | boolean>
  /** 远程筛选：仅展示筛选 UI，不本地过滤 */
  remoteFilter?: boolean
  /**
   * 可编辑：boolean 启用默认 Input；对象为 TD edit / 简化配置
   * Ant 常配合自定义 render；EP TableV2 用 cellRenderer
   */
  editable?: boolean | TableEditableConfig
  edit?: TableEditableConfig
  /** 列拖拽排序标记；TD colKey=drag 的手柄列 */
  drag?: boolean
  /** 自定义单元格组件名或渲染器（components 覆写入口） */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component?: any
}

/** TD / 简化可编辑列配置 */
export interface TableEditableConfig {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props?: Record<string, any> | ((ctx: TableEditContext) => Record<string, any>)
  defaultEditable?: boolean
  keepEditMode?: boolean
  showEditIcon?: boolean
  abortEditOnEvent?: string[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onEdited?: (ctx: TableEditContext) => any
}

export interface TableEditContext {
  record: TableRow
  row: TableRow
  column: TableColumnBase | ResolvedTableColumn
  rowIndex: number
  columnIndex?: number
  value: unknown
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  newValue?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  newRowData?: TableRow
}

/** 虚拟滚动配置；TD scroll.type=virtual；EP TableV2；Naive virtual-scroll */
export interface TableVirtualConfig {
  enabled?: boolean
  /** 固定行高（px）；默认按 size 推断 */
  rowHeight?: number
  estimatedRowHeight?: number
  overscan?: number
  /** TD：数据量低于阈值不开启；默认 100 */
  threshold?: number
  bufferSize?: number
  /**
   * 未传 scroll.y / maxHeight / height 时的默认视口高度（px 或 CSS）
   * @default 400
   */
  height?: number | string
  maxHeight?: number | string
}

export type TableDragSortMode = 'row' | 'row-handler' | 'col' | 'row-handler-col' | 'drag-col'

export interface TableDragSortContext {
  currentIndex: number
  current: TableRow | TableColumnBase
  targetIndex: number
  target: TableRow | TableColumnBase
  data: Array<TableRow | TableColumnBase>
  newData: Array<TableRow | TableColumnBase>
  sort: 'row' | 'col'
  e?: Event
}

export interface TableVirtualWindow {
  start: number
  end: number
  offsetTop: number
  offsetBottom: number
  totalHeight: number
  rowHeight: number
}

export interface TableFilterOption {
  text?: string
  label?: string
  value: string | number | boolean
}

export interface TableRowSelectionBase {
  type?: 'checkbox' | 'radio'
  selectedRowKeys?: Array<string | number>
  defaultSelectedRowKeys?: Array<string | number>
  onChange?: (keys: Array<string | number>, rows: TableRow[]) => void
  /** 是否可选；Ant getCheckboxProps / EP selectable */
  getCheckboxProps?: (record: TableRow) => { disabled?: boolean }
  selectable?: (record: TableRow, index: number) => boolean
  hideSelectAll?: boolean
  columnWidth?: number | string
  fixed?: TableColumnFixed
  preserveSelectedRowKeys?: boolean
  reserveSelection?: boolean
  checkStrictly?: boolean
  selections?:
    | boolean
    | Array<{ key: string; text: string; onSelect?: (keys: Array<string | number>) => void }>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSelect?: (...args: any[]) => any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSelectAll?: (...args: any[]) => any
  columnTitle?: unknown
  align?: TableColumnAlign
}

export interface TableScrollConfig {
  x?: number | string | true
  y?: number | string
  /** TD：virtual 开启虚拟滚动 */
  type?: 'virtual' | 'lazy' | string
  threshold?: number
  bufferSize?: number
  rowHeight?: number
}

export interface TablePaginationConfig {
  current?: number
  page?: number
  pageSize?: number
  pageSizeOptions?: Array<string | number>
  total?: number
  showSizeChanger?: boolean
  showQuickJumper?: boolean
  disabled?: boolean
  hideOnSinglePage?: boolean
  onChange?: (page: number, pageSize: number) => void
  onShowSizeChange?: (page: number, pageSize: number) => void
}

export interface TableDefaultSort {
  /** EP prop；列 key / dataIndex */
  prop?: string
  key?: string
  columnKey?: string
  order?: TableSortOrderInput
}

export interface TableExpandableConfig {
  /** Ant expandedRowKeys；EP expand-row-keys */
  expandedRowKeys?: Array<string | number>
  defaultExpandedRowKeys?: Array<string | number>
  /** Ant defaultExpandAllRows；EP default-expand-all */
  defaultExpandAllRows?: boolean
  defaultExpandAll?: boolean
  /** Ant expandRowByClick */
  expandRowByClick?: boolean
  /** 是否可展开；Ant rowExpandable；EP row-expandable */
  rowExpandable?: (record: TableRow, index: number) => boolean
  columnWidth?: number | string
  fixed?: TableColumnFixed
  childrenColumnName?: string
  indentSize?: number
  showExpandColumn?: boolean
}

export interface TableBaseProps {
  columns?: TableColumnBase[]
  /** Ant dataSource；EP·TD·Naive data */
  dataSource?: TableRow[]
  data?: TableRow[]
  rowKey?: string | ((record: TableRow, index: number) => string | number)
  /** Ant bordered；EP border */
  bordered?: boolean
  border?: boolean
  /** EP stripe；TD stripe；Naive 无此名时用 striped */
  stripe?: boolean
  striped?: boolean
  size?: TableSizeInput
  loading?: boolean
  /** Ant emptyText；EP empty-text；TD empty */
  emptyText?: string
  empty?: string
  rowSelection?: TableRowSelectionBase | boolean
  /**
   * 顶层选中 keys（TD selected-row-keys / Naive checked-row-keys 简化别名）
   * 与 rowSelection.selectedRowKeys 合并，后者优先
   */
  selectedRowKeys?: Array<string | number>
  defaultSelectedRowKeys?: Array<string | number>
  /** Ant·Naive showHeader；EP show-header */
  showHeader?: boolean
  /** EP max-height / height；Ant scroll.y */
  maxHeight?: number | string
  height?: number | string
  scroll?: TableScrollConfig
  /** Ant sticky；表头吸顶（有 scroll.y / maxHeight 时亦生效） */
  sticky?: boolean | { offsetHeader?: number }
  /** Ant tableLayout */
  tableLayout?: 'auto' | 'fixed'
  /** EP highlight-current-row；TD hover / activeRow */
  highlightCurrentRow?: boolean
  /** TD hover；默认 true */
  hover?: boolean
  hoverable?: boolean
  /** Ant·Naive pagination；false 关闭 */
  pagination?: TablePaginationConfig | false
  /** 行类名；EP row-class-name；Ant rowClassName */
  rowClassName?: string | ((record: TableRow, index: number) => string)
  /** 当前行 key（高亮） */
  currentRowKey?: string | number | null
  /** EP default-sort */
  defaultSort?: TableDefaultSort
  /** Ant expandable；亦可用列 type=expand */
  expandable?: TableExpandableConfig | boolean
  expandedRowKeys?: Array<string | number>
  defaultExpandedRowKeys?: Array<string | number>
  defaultExpandAllRows?: boolean
  /** EP fit；列宽自适应容器 */
  fit?: boolean
  rowStyle?: Record<string, unknown> | ((record: TableRow, index: number) => Record<string, unknown>)
  cellClassName?:
    | string
    | ((record: TableRow, column: TableColumnBase, rowIndex: number, columnIndex: number) => string)
  cellStyle?:
    | Record<string, unknown>
    | ((
        record: TableRow,
        column: TableColumnBase,
        rowIndex: number,
        columnIndex: number,
      ) => Record<string, unknown>)
  headerRowClassName?: string | ((columns: TableColumnBase[], index: number) => string)
  headerRowStyle?: Record<string, unknown> | ((columns: TableColumnBase[], index: number) => Record<string, unknown>)
  headerCellClassName?: string | ((column: TableColumnBase, index: number) => string)
  headerCellStyle?: Record<string, unknown> | ((column: TableColumnBase, index: number) => Record<string, unknown>)
  showSummary?: boolean
  sumText?: string
  summaryMethod?: (columns: ResolvedTableColumn[], data: TableRow[]) => Array<string | number> | Record<string, unknown>
  summary?: Array<string | number> | Record<string, unknown>
  footData?: TableRow[]
  footer?: TableRow[] | (() => TableRow[])
  title?: string | (() => string)
  spanMethod?: TableSpanMethod
  indent?: number
  indentSize?: number
  lazy?: boolean
  load?: (record: TableRow, resolve: (children: TableRow[]) => void) => void
  loadData?: (record: TableRow, resolve: (children: TableRow[]) => void) => void
  onLoad?: (record: TableRow, children: TableRow[]) => void
  treeProps?: { children?: string; hasChildren?: string }
  tree?: { children?: string; hasChildren?: string }
  childrenKey?: string
  childrenColumnName?: string
  selectOnIndeterminate?: boolean
  sortDirections?: TableSortOrdersInput
  showOverflowTooltip?: TableShowOverflowTooltip
  tooltipEffect?: string
  scrollbarAlwaysOn?: boolean
  remote?: boolean
  bottomBordered?: boolean
  singleLine?: boolean
  singleColumn?: boolean
  /** Naive / TD checked-row-keys */
  checkedRowKeys?: Array<string | number>
  defaultCheckedRowKeys?: Array<string | number>
  minHeight?: number | string
  scrollX?: number | string
  onRow?: (record: TableRow, index: number) => Record<string, unknown>
  onHeaderRow?: (columns: TableColumnBase[], index: number) => Record<string, unknown>
  rowProps?: (record: TableRow, index: number) => Record<string, unknown>
  locale?: { emptyText?: string }
  defaultExpandAll?: boolean
  treeLazy?: boolean
  className?: string
  customClass?: string
  /**
   * 虚拟滚动 / 虚拟表格：EP TableV2 / Naive virtual-scroll / TD scroll.type=virtual
   * 别名 virtualScroll / virtualized / virtualTable；亦可 scroll: { type: 'virtual', y, threshold }
   * 开启后若未指定 scroll.y / maxHeight，默认视口高度 400px
   */
  virtual?: boolean | TableVirtualConfig
  virtualScroll?: boolean | TableVirtualConfig
  virtualized?: boolean | TableVirtualConfig
  /** 同 virtual，语义别名「虚拟表格」 */
  virtualTable?: boolean | TableVirtualConfig
  rowHeight?: number
  estimatedRowHeight?: number
  overscanRowCount?: number
  /**
   * 拖拽排序：TD dragSort
   * row | row-handler | col | row-handler-col；true 等同 row-handler
   */
  dragSort?: boolean | TableDragSortMode
  rowDraggable?: boolean
  sortOnRowDraggable?: boolean
  columnDraggable?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onDragSort?: (ctx: TableDragSortContext) => any
  /** 可编辑行 keys；TD editableRowKeys */
  editableRowKeys?: Array<string | number>
  /** 单元格是否允许进入编辑 */
  editableCellState?: (ctx: TableEditContext) => boolean
  /**
   * 自定义子组件覆写（Ant components 简化）
   * body.cell / header.cell 等
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  components?: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    body?: { cell?: any; row?: any; wrapper?: any }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    header?: { cell?: any; row?: any; wrapper?: any }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    table?: any
  }
}

export interface ResolvedTableColumn {
  title: string
  key: string
  dataIndex?: string | string[]
  width?: number | string
  minWidth?: number | string
  align: TableColumnAlign
  ellipsis: boolean
  sortable: boolean
  remoteSort: boolean
  sorter?: (a: TableRow, b: TableRow) => number
  sortBy?: TableColumnBase['sortBy']
  fixed: false | 'left' | 'right'
  type: TableColumnType
  className?: string
  index?: number | ((index: number) => number)
  filterable: boolean
  remoteFilter: boolean
  filterMultiple: boolean
  filterOptions: TableFilterOption[]
  filterMethod?: (value: string | number | boolean, row: TableRow, column: TableColumnBase) => boolean
  raw: TableColumnBase
  headerAlign: TableColumnAlign
  labelClassName?: string
  showOverflowTooltip?: TableShowOverflowTooltip
  sortOrders?: TableSortOrder[]
  resizable?: boolean
  multiple?: number
  formatter?: TableColumnBase['formatter']
  columnKey?: string
  treeNode?: boolean
  colSpan?: number
  editable: boolean
  editConfig?: TableEditableConfig
  dragHandle: boolean
}

export function normalizeTableSortOrder(order?: TableSortOrderInput): TableSortOrder {
  if (order == null || order === false) return null
  if (order === 'asc' || order === 'ascend' || order === 'ascending') return 'asc'
  if (order === 'desc' || order === 'descend' || order === 'descending') return 'desc'
  return null
}

export function toAntSortOrder(order: TableSortOrder): 'ascend' | 'descend' | null {
  if (order === 'asc') return 'ascend'
  if (order === 'desc') return 'descend'
  return null
}

export function resolveTableBordered(props: Partial<TableBaseProps>): boolean {
  return props.bordered === true || props.border === true
}

export function resolveTableStripe(props: Partial<TableBaseProps>): boolean {
  return props.stripe === true || props.striped === true
}

export function resolveTableShowHeader(props: Partial<TableBaseProps>): boolean {
  return props.showHeader !== false
}

export function resolveTableHover(props: Partial<TableBaseProps>): boolean {
  if (props.hover === false || props.hoverable === false) return false
  return true
}

export function resolveTableEmptyText(props: Partial<TableBaseProps>): string {
  return props.locale?.emptyText ?? props.emptyText ?? props.empty ?? '暂无数据'
}

export function resolveTableScrollY(props: Partial<TableBaseProps>): string | undefined {
  const y = props.scroll?.y ?? props.maxHeight ?? props.height
  if (y != null) return typeof y === 'number' ? `${y}px` : String(y)
  // 开启虚拟滚动且未指定高度时给默认视口，避免仅设 virtual 却不生效
  const virtualCfg = normalizeVirtualConfig(props)
  if (virtualCfg && virtualCfg.enabled !== false) {
    const fallback = virtualCfg.height ?? virtualCfg.maxHeight ?? 400
    return typeof fallback === 'number' ? `${fallback}px` : String(fallback)
  }
  return undefined
}

export function resolveTableScrollX(props: Partial<TableBaseProps>): string | undefined {
  const x = props.scroll?.x ?? props.scrollX
  if (x == null || x === true) return x === true ? 'max-content' : undefined
  return typeof x === 'number' ? `${x}px` : String(x)
}

export function normalizeSortOrdersInput(orders?: TableSortOrdersInput): TableSortOrder[] | undefined {
  if (!orders?.length) return undefined
  return orders.map((o) => normalizeTableSortOrder(o))
}

function resolveSorterMultiple(col: TableColumnBase): number | undefined {
  const s = col.sorter
  if (s && typeof s === 'object' && !Array.isArray(s) && typeof s !== 'function') {
    return typeof s.multiple === 'number' ? s.multiple : undefined
  }
  return undefined
}

function normalizeFixed(fixed?: TableColumnFixed): false | 'left' | 'right' {
  if (!fixed) return false
  if (fixed === true || fixed === 'left' || fixed === 'start') return 'left'
  if (fixed === 'right' || fixed === 'end') return 'right'
  return false
}

export function resolveColumnTitle(col: TableColumnBase): string {
  return col.title ?? col.label ?? ''
}

export function resolveColumnDataIndex(col: TableColumnBase): string | string[] | undefined {
  return col.dataIndex ?? col.prop ?? col.property ?? col.colKey ?? col.key
}

export function resolveColumnSortable(col: TableColumnBase): {
  sortable: boolean
  remoteSort: boolean
  sorterFn?: (a: TableRow, b: TableRow) => number
  multiple?: number
} {
  const s = col.sorter
  const sortableFlag = col.sortable
  const multiple = resolveSorterMultiple(col)
  if (typeof col.sortMethod === 'function') {
    return { sortable: true, remoteSort: false, sorterFn: col.sortMethod, multiple }
  }
  if (sortableFlag === 'custom' || s === 'custom') {
    return { sortable: true, remoteSort: true, multiple }
  }
  if (s === true) {
    // Ant sorter=true：远程排序
    return { sortable: true, remoteSort: true, multiple }
  }
  if (typeof s === 'function') {
    return { sortable: true, remoteSort: false, sorterFn: s, multiple }
  }
  if (s && typeof s === 'object' && typeof s.compare === 'function') {
    return { sortable: true, remoteSort: false, sorterFn: s.compare, multiple }
  }
  if (s === 'default' || sortableFlag === true || col.sortBy != null) {
    return { sortable: true, remoteSort: false, multiple }
  }
  return { sortable: false, remoteSort: false, multiple }
}

export function resolveColumnFilterOptions(col: TableColumnBase): TableFilterOption[] {
  const list = col.filters ?? col.filterOptions ?? []
  return list.map((f) => ({
    text: f.text ?? f.label ?? String(f.value),
    label: f.label ?? f.text ?? String(f.value),
    value: f.value,
  }))
}

export function resolveColumnFilterable(col: TableColumnBase): {
  filterable: boolean
  remoteFilter: boolean
  filterMultiple: boolean
  filterMethod?: (value: string | number | boolean, row: TableRow, column: TableColumnBase) => boolean
} {
  const options = resolveColumnFilterOptions(col)
  const hasOptions = options.length > 0
  const remote =
    col.remoteFilter === true ||
    col.filter === true ||
    col.filter === 'default'
  let filterMethod:
    | ((value: string | number | boolean, row: TableRow, column: TableColumnBase) => boolean)
    | undefined
  if (typeof col.filterMethod === 'function') filterMethod = col.filterMethod
  else if (typeof col.onFilter === 'function') {
    filterMethod = (value, row) => col.onFilter!(value, row)
  } else if (typeof col.filter === 'function') {
    filterMethod = (value, row) => (col.filter as (v: string | number | boolean, r: TableRow) => boolean)(value, row)
  } else if (hasOptions && !remote) {
    // 默认按单元格值匹配
    filterMethod = (value, row, column) => {
      const cell = getTableCellValue(row, column)
      return cell === value || String(cell) === String(value)
    }
  }
  const filterable = hasOptions || remote || Boolean(filterMethod)
  return {
    filterable,
    remoteFilter: remote && !col.filterMethod && !col.onFilter && typeof col.filter !== 'function',
    filterMultiple: col.filterMultiple !== false,
    filterMethod,
  }
}

export function normalizeTableColumn(col: TableColumnBase, index: number): ResolvedTableColumn {
  const dataIndex = resolveColumnDataIndex(col)
  const columnKey = col.columnKey ?? col.key
  const key = String(columnKey ?? (Array.isArray(dataIndex) ? dataIndex.join('.') : dataIndex) ?? index)
  const sort = resolveColumnSortable(col)
  const filter = resolveColumnFilterable(col)
  const sortOrders = normalizeSortOrdersInput(col.sortOrders ?? col.sortDirections)
  return {
    title: resolveColumnTitle(col),
    key,
    dataIndex,
    width: col.width,
    minWidth: col.minWidth,
    align: col.align || 'left',
    headerAlign: col.headerAlign ?? col.align ?? 'left',
    ellipsis: Boolean(col.ellipsis),
    sortable: sort.sortable,
    remoteSort: sort.remoteSort,
    sorter: sort.sorterFn,
    sortBy: col.sortBy,
    multiple: sort.multiple,
    fixed: normalizeFixed(col.fixed),
    type: col.type || 'default',
    className: col.className || col.class,
    labelClassName: col.labelClassName,
    showOverflowTooltip: col.showOverflowTooltip,
    sortOrders,
    resizable: col.resizable,
    formatter: col.formatter,
    columnKey: columnKey != null ? String(columnKey) : undefined,
    treeNode: col.treeNode,
    colSpan: col.colSpan,
    index: col.index,
    filterable: filter.filterable,
    remoteFilter: filter.remoteFilter,
    filterMultiple: filter.filterMultiple,
    filterOptions: resolveColumnFilterOptions(col),
    filterMethod: filter.filterMethod,
    editable: resolveColumnEditable(col),
    editConfig: resolveColumnEditConfig(col),
    dragHandle: resolveColumnDragHandle(col),
    raw: col,
  }
}

export function resolveColumnEditConfig(col: TableColumnBase): TableEditableConfig | undefined {
  if (col.edit && typeof col.edit === 'object') return col.edit
  if (col.editable && typeof col.editable === 'object') return col.editable
  return undefined
}

export function resolveColumnEditable(col: TableColumnBase): boolean {
  if (col.editable === false) return false
  if (col.editable === true || (col.editable && typeof col.editable === 'object')) return true
  if (col.edit != null) return true
  return false
}

export function resolveColumnDragHandle(col: TableColumnBase): boolean {
  if (col.drag === true) return true
  const key = String(col.colKey ?? col.key ?? col.dataIndex ?? '')
  return key === 'drag'
}

function isLeafDataColumn(col: TableColumnBase): boolean {
  if (col.hidden) return false
  if (col.children?.length) return false
  if (col.type === 'selection' || col.type === 'expand') return false
  return true
}

function countLeafDataColumns(col: TableColumnBase): number {
  if (col.hidden) return 0
  const children = col.children
  if (children?.length) {
    return children.reduce((sum, c) => sum + countLeafDataColumns(c), 0)
  }
  if (col.type === 'selection' || col.type === 'expand') return 0
  return 1
}

function columnTreeDepth(col: TableColumnBase): number {
  if (col.hidden) return 0
  const children = col.children
  if (!children?.length) return 1
  const childDepth = Math.max(0, ...children.map((c) => columnTreeDepth(c)))
  return childDepth ? 1 + childDepth : 1
}

function resolveHeaderColumnKey(col: TableColumnBase, index: number): string {
  const dataIndex = resolveColumnDataIndex(col)
  return String(col.columnKey ?? col.key ?? (Array.isArray(dataIndex) ? dataIndex.join('.') : dataIndex) ?? index)
}

function buildTableHeaderRows(
  columns: TableColumnBase[],
  maxDepth: number,
): TableHeaderCellMeta[][] {
  const rows: TableHeaderCellMeta[][] = Array.from({ length: maxDepth }, () => [])

  const walk = (cols: TableColumnBase[], level: number, indexRef: { i: number }) => {
    for (const col of cols) {
      if (col.hidden) continue
      const leafCount = countLeafDataColumns(col)
      if (!leafCount && !(col.children?.length)) continue
      const key = resolveHeaderColumnKey(col, indexRef.i++)
      const sort = resolveColumnSortable(col)
      const filter = resolveColumnFilterable(col)
      const hasChildren = Boolean(col.children?.length && leafCount > 0)
      const align = col.headerAlign ?? col.align ?? 'left'
      const className = [col.className, col.class, col.labelClassName].filter(Boolean).join(' ') || undefined

      if (hasChildren) {
        rows[level]!.push({
          title: resolveColumnTitle(col),
          key: `group_${key}_${level}`,
          colSpan: leafCount,
          rowSpan: 1,
          align,
          className,
          sortable: false,
          filterable: false,
          raw: col,
          fixed: normalizeFixed(col.fixed),
        })
        walk(col.children!, level + 1, indexRef)
      } else if (leafCount === 1) {
        const rowSpan = Math.max(1, maxDepth - level)
        rows[level]!.push({
          title: resolveColumnTitle(col),
          key,
          colSpan: 1,
          rowSpan,
          align,
          className,
          sortable: sort.sortable,
          filterable: filter.filterable,
          raw: col,
          fixed: normalizeFixed(col.fixed),
        })
      }
    }
  }

  walk(columns, 0, { i: 0 })
  return rows.filter((row) => row.length > 0)
}

function collectNormalizedLeafColumns(columns: TableColumnBase[], out: ResolvedTableColumn[], indexRef: { i: number }) {
  for (const col of columns) {
    if (col.hidden) continue
    if (col.children?.length) {
      collectNormalizedLeafColumns(col.children, out, indexRef)
      continue
    }
    if (!isLeafDataColumn(col)) continue
    out.push(normalizeTableColumn(col, indexRef.i++))
  }
}

export function normalizeGroupedColumns(columns?: TableColumnBase[]): {
  leafColumns: ResolvedTableColumn[]
  headerRows: TableHeaderCellMeta[][]
} {
  const cols = columns ?? []
  const leafColumns: ResolvedTableColumn[] = []
  collectNormalizedLeafColumns(cols, leafColumns, { i: 0 })
  const maxDepth = Math.max(1, ...cols.map((c) => columnTreeDepth(c)).filter((d) => d > 0))
  const headerRows = maxDepth > 1 || cols.some((c) => c.children?.length) ? buildTableHeaderRows(cols, maxDepth) : []
  return { leafColumns, headerRows }
}

export function normalizeTableColumns(columns?: TableColumnBase[]): ResolvedTableColumn[] {
  return normalizeGroupedColumns(columns).leafColumns
}

/** 从 columns 中解析 EP type=selection 列，合并进 rowSelection */
export function resolveTableSelectionFromColumns(
  columns: TableColumnBase[] | undefined,
  rowSelection: TableBaseProps['rowSelection'],
): TableRowSelectionBase | boolean | undefined {
  const selCol = (columns ?? []).find((c) => c.type === 'selection')
  if (!selCol && rowSelection == null) return undefined
  if (!selCol) return rowSelection
  const fromCol: TableRowSelectionBase = {
    type: 'checkbox',
    columnWidth: selCol.width,
    fixed: selCol.fixed,
  }
  if (rowSelection === true) return fromCol
  if (rowSelection && typeof rowSelection === 'object') {
    return { ...fromCol, ...rowSelection }
  }
  return fromCol
}

export function resolveTableExpandable(
  props: Pick<
    TableBaseProps,
    | 'expandable'
    | 'expandedRowKeys'
    | 'defaultExpandedRowKeys'
    | 'defaultExpandAllRows'
    | 'columns'
  > &
    Partial<Pick<TableBaseProps, 'defaultExpandAll'>>,
): TableExpandableConfig | null {
  const hasExpandCol = (props.columns ?? []).some((c) => c.type === 'expand')
  const expandAll = props.defaultExpandAll ?? props.defaultExpandAllRows
  /**
   * 仅在明确配置 expandable / expand 列 / 受控 keys 时开启展开列。
   * defaultExpandAll(Rows) 单独出现时只驱动树展开，不插入展开列（避免 Vue Boolean 默认 false 误开）。
   */
  const hasExpandIntent =
    props.expandable === true ||
    (typeof props.expandable === 'object' && props.expandable != null) ||
    hasExpandCol ||
    props.expandedRowKeys != null ||
    props.defaultExpandedRowKeys != null

  if (!hasExpandIntent) return null

  const base: TableExpandableConfig =
    typeof props.expandable === 'object' && props.expandable != null
      ? { ...props.expandable }
      : {}
  if (props.expandedRowKeys) base.expandedRowKeys = props.expandedRowKeys
  if (props.defaultExpandedRowKeys) base.defaultExpandedRowKeys = props.defaultExpandedRowKeys
  if (expandAll === true) {
    base.defaultExpandAllRows = true
    base.defaultExpandAll = true
  }
  const expandCol = (props.columns ?? []).find((c) => c.type === 'expand')
  if (expandCol) {
    if (base.columnWidth == null) base.columnWidth = expandCol.width ?? 48
    if (base.fixed == null) base.fixed = expandCol.fixed
  }
  if (base.showExpandColumn === false && !hasExpandCol) return null
  return base
}

export function resolveTableSticky(props: Partial<TableBaseProps>): boolean {
  if (props.sticky === false) return false
  if (props.sticky) return true
  return Boolean(resolveTableScrollY(props))
}

export function resolveSelectedRowKeysProp(
  props: Pick<
    TableBaseProps,
  | 'rowSelection'
    | 'selectedRowKeys'
    | 'defaultSelectedRowKeys'
    | 'checkedRowKeys'
    | 'defaultCheckedRowKeys'
  >,
): {
  controlled?: Array<string | number>
  defaultKeys?: Array<string | number>
} {
  if (typeof props.rowSelection === 'object') {
    return {
      controlled:
        props.rowSelection.selectedRowKeys ??
        props.selectedRowKeys ??
        props.checkedRowKeys,
      defaultKeys:
        props.rowSelection.defaultSelectedRowKeys ??
        props.defaultSelectedRowKeys ??
        props.defaultCheckedRowKeys,
    }
  }
  return {
    controlled: props.selectedRowKeys ?? props.checkedRowKeys,
    defaultKeys: props.defaultSelectedRowKeys ?? props.defaultCheckedRowKeys,
  }
}

/**
 * Naive DataTable 尺寸：默认 medium（th/td padding 12px）；
 * small = 8px；large = 12px + 字号 15px。
 */
export function resolveTableSizeClass(
  size?: TableBaseProps['size'],
): 'sm' | 'md' | 'lg' | undefined {
  if (size == null || size === 'medium' || size === 'middle' || size === 'md' || size === 'default') {
    return undefined
  }
  if (size === 'small' || size === 'sm' || size === 'mini') return 'sm'
  if (size === 'large' || size === 'lg') return 'lg'
  return normalizeSize(size)
}

export function tableClassName(
  props?: Partial<TableBaseProps>,
  extra?: string,
  options?: {
    pingLeft?: boolean
    pingRight?: boolean
    hasFixedLeft?: boolean
    hasFixedRight?: boolean
  },
): string {
  const size = resolveTableSizeClass(props?.size)
  const sticky = resolveTableSticky(props || {})
  return cx(
    'yp-table',
    resolveTableBordered(props || {}) && 'yp-table--bordered',
    resolveTableStripe(props || {}) && 'yp-table--stripe',
    resolveTableHover(props || {}) && 'yp-table--hover',
    props?.highlightCurrentRow && 'yp-table--highlight',
    sticky && 'yp-table--scroll-y',
    sticky && 'yp-table--sticky',
    options?.pingLeft && 'yp-table--ping-left',
    options?.pingRight && 'yp-table--ping-right',
    options?.hasFixedLeft && 'yp-table--has-fix-left',
    options?.hasFixedRight && 'yp-table--has-fix-right',
    size === 'sm' && 'yp-table--sm',
    size === 'md' && 'yp-table--md',
    size === 'lg' && 'yp-table--lg',
    props?.loading && 'yp-table--loading',
    props?.fit && 'yp-table--fit',
    props?.scrollbarAlwaysOn && 'yp-table--scrollbar-always-on',
    /* Naive：bottomBordered 默认 true；显式 false 时去掉末行底边 */
    props?.bottomBordered === false && 'yp-table--no-bottom-border',
    /* Naive：singleLine 默认 true；false 时显示列间竖线 */
    props?.singleLine === false && 'yp-table--multi-line',
    props?.singleColumn === true && 'yp-table--single-column',
    props?.remote && 'yp-table--remote',
    props?.className,
    props?.customClass,
    extra,
  )
}

export function tableColumnKey(col: TableColumnBase | ResolvedTableColumn, index: number): string {
  if ('raw' in col) return (col as ResolvedTableColumn).key
  return normalizeTableColumn(col as TableColumnBase, index).key
}

/**
 * 稳定行键：优先字段/函数结果。
 * 注意：调用方应传入「该行在原始 data 中的 index」；
 * 若字段缺失则回退 `__row_${index}`，避免排序后纯数字 index 撞车。
 */
export function getTableRowKey(
  record: TableRow,
  index: number,
  rowKey: TableBaseProps['rowKey'] = 'key',
): string | number {
  if (typeof rowKey === 'function') return rowKey(record, index)
  const path = String(rowKey || 'key')
  const k = getByPath(record, path)
  if (k !== undefined && k !== null && k !== '') return k as string | number
  // 常见兜底字段
  for (const fallback of ['id', 'key', 'uuid'] as const) {
    const v = record[fallback]
    if (v !== undefined && v !== null && v !== '') return v as string | number
  }
  return `__row_${index}`
}

/** 在列表中按 rowKey 查找行（用于 selection 回写） */
export function findTableRowsByKeys(
  rows: TableRow[],
  keys: Array<string | number>,
  rowKey: TableBaseProps['rowKey'] = 'key',
): TableRow[] {
  const set = new Set(keys.map(String))
  const out: TableRow[] = []
  rows.forEach((r, i) => {
    if (set.has(String(getTableRowKey(r, i, rowKey)))) out.push(r)
  })
  return out
}

export function getByPath(record: TableRow, path: string | string[]): unknown {
  const parts = Array.isArray(path) ? path : path.split('.').filter(Boolean)
  let cur: unknown = record
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined
    cur = (cur as TableRow)[p]
  }
  return cur
}

export function getTableCellValue(record: TableRow, col: TableColumnBase | ResolvedTableColumn): unknown {
  const idx =
    'raw' in col
      ? (col as ResolvedTableColumn).dataIndex
      : resolveColumnDataIndex(col as TableColumnBase)
  if (!idx) return undefined
  return getByPath(record, idx)
}

export function resolveTableData(props: Pick<TableBaseProps, 'dataSource' | 'data'>): TableRow[] {
  return props.dataSource ?? props.data ?? []
}

export function compareTableValues(av: unknown, bv: unknown, order: Exclude<TableSortOrder, null>): number {
  if (av === bv) return 0
  if (av == null) return order === 'asc' ? -1 : 1
  if (bv == null) return order === 'asc' ? 1 : -1
  if (typeof av === 'number' && typeof bv === 'number') {
    return order === 'asc' ? av - bv : bv - av
  }
  const as = String(av)
  const bs = String(bv)
  if (as < bs) return order === 'asc' ? -1 : 1
  if (as > bs) return order === 'asc' ? 1 : -1
  return 0
}

export function sortTableData<T extends TableRow>(
  rows: T[],
  dataIndex: string | string[],
  order: Exclude<TableSortOrder, null>,
  sorter?: (a: T, b: T) => number,
  sortBy?: TableColumnBase['sortBy'],
): T[] {
  return [...rows].sort((a, b) => {
    if (sorter) {
      const r = sorter(a, b)
      return order === 'asc' ? r : -r
    }
    if (typeof sortBy === 'function') {
      const ai = rows.indexOf(a)
      const bi = rows.indexOf(b)
      return compareTableValues(sortBy(a, ai), sortBy(b, bi), order)
    }
    if (typeof sortBy === 'string') {
      return compareTableValues(getByPath(a, sortBy), getByPath(b, sortBy), order)
    }
    if (Array.isArray(sortBy) && sortBy.length) {
      for (const field of sortBy) {
        const r = compareTableValues(getByPath(a, field), getByPath(b, field), order)
        if (r !== 0) return r
      }
      return 0
    }
    return compareTableValues(getByPath(a, dataIndex), getByPath(b, dataIndex), order)
  })
}

export function filterTableData<T extends TableRow>(
  rows: T[],
  columns: ResolvedTableColumn[],
  activeFilters: Record<string, Array<string | number | boolean>>,
): T[] {
  const entries = Object.entries(activeFilters).filter(([, v]) => v && v.length > 0)
  if (!entries.length) return rows
  return rows.filter((row) =>
    entries.every(([colKey, values]) => {
      const col = columns.find((c) => c.key === colKey)
      if (!col || col.remoteFilter || !col.filterMethod) return true
      if (col.filterMultiple) {
        return values.some((v) => col.filterMethod!(v, row, col.raw))
      }
      return col.filterMethod!(values[0]!, row, col.raw)
    }),
  )
}

export function resolveDefaultSortFromProps(
  columns: ResolvedTableColumn[],
  defaultSort?: TableDefaultSort,
): { key: string; order: Exclude<TableSortOrder, null> } | null {
  if (defaultSort) {
    const key = defaultSort.key ?? defaultSort.prop ?? defaultSort.columnKey
    const order = normalizeTableSortOrder(defaultSort.order) || 'asc'
    if (key) {
      const col = columns.find((c) => c.key === key || c.dataIndex === key)
      if (col) return { key: col.key, order }
      return { key: String(key), order }
    }
  }
  const withDefault = columns.find((c) =>
    normalizeTableSortOrder(c.raw.defaultSortOrder || c.raw.sortOrder),
  )
  if (!withDefault) return null
  const order = normalizeTableSortOrder(withDefault.raw.sortOrder || withDefault.raw.defaultSortOrder)
  if (!order) return null
  return { key: withDefault.key, order }
}

export function collectInitialColumnFilters(
  columns: ResolvedTableColumn[],
): Record<string, Array<string | number | boolean>> {
  const out: Record<string, Array<string | number | boolean>> = {}
  for (const col of columns) {
    const v = col.raw.filteredValue ?? col.raw.defaultFilteredValue
    if (v?.length) out[col.key] = [...v]
  }
  return out
}

export function toggleSortOrder(current: TableSortOrder, dataIndex: string, activeKey: string | null): TableSortOrder {
  if (activeKey !== dataIndex) return 'asc'
  if (current === 'asc') return 'desc'
  if (current === 'desc') return null
  return 'asc'
}

export function resolveIndexValue(
  rowIndex: number,
  col: ResolvedTableColumn,
  page = 1,
  pageSize = 10,
): number {
  const base = (page - 1) * pageSize + rowIndex
  if (typeof col.index === 'function') return col.index(base)
  if (typeof col.index === 'number') return col.index + base
  return base + 1
}

export function paginateTableData<T>(
  rows: T[],
  pagination: TablePaginationConfig | false | undefined,
): { rows: T[]; page: number; pageSize: number; total: number; enabled: boolean } {
  if (pagination === false || pagination == null) {
    return { rows, page: 1, pageSize: rows.length || 10, total: rows.length, enabled: false }
  }
  const page = Math.max(1, pagination.current ?? pagination.page ?? 1)
  const pageSize = Math.max(1, pagination.pageSize ?? 10)
  const total = pagination.total ?? rows.length
  // 本地分页：未传 total 或 total===data.length 时切片
  const local = pagination.total == null || pagination.total === rows.length
  const sliced = local ? rows.slice((page - 1) * pageSize, page * pageSize) : rows
  return { rows: sliced, page, pageSize, total, enabled: true }
}

export function resolveRowClassName(
  record: TableRow,
  index: number,
  rowClassName?: TableBaseProps['rowClassName'],
  options?: { isCurrent?: boolean; isSelected?: boolean; isStripe?: boolean },
): string {
  const parts: string[] = ['yp-table__row']
  if (options?.isCurrent) parts.push('yp-table__row--current')
  if (options?.isSelected) parts.push('yp-table__row--selected')
  if (options?.isStripe) parts.push('yp-table__row--stripe')
  if (typeof rowClassName === 'function') {
    const c = rowClassName(record, index)
    if (c) parts.push(c)
  } else if (rowClassName) {
    parts.push(rowClassName)
  }
  return parts.join(' ')
}

/** 标记最右侧 left-fixed / 最左侧 right-fixed，用于投影 */
export function resolveFixedEdgeKeys(columns: ResolvedTableColumn[]): {
  leftLastKey?: string
  rightFirstKey?: string
} {
  let leftLastKey: string | undefined
  let rightFirstKey: string | undefined
  for (const col of columns) {
    if (col.fixed === 'left') leftLastKey = col.key
  }
  for (let i = columns.length - 1; i >= 0; i -= 1) {
    const col = columns[i]!
    if (col.fixed === 'right') rightFirstKey = col.key
  }
  return { leftLastKey, rightFirstKey }
}

export function tableHasFixedLeft(
  columns: ResolvedTableColumn[],
  selectionFixed?: false | 'left' | 'right',
  expandFixed?: false | 'left' | 'right',
): boolean {
  return (
    selectionFixed === 'left' ||
    expandFixed === 'left' ||
    columns.some((c) => c.fixed === 'left')
  )
}

export function tableHasFixedRight(
  columns: ResolvedTableColumn[],
  selectionFixed?: false | 'left' | 'right',
): boolean {
  return selectionFixed === 'right' || columns.some((c) => c.fixed === 'right')
}

function parseCssSize(value?: number | string, fallback = 0): number {
  if (value == null) return fallback
  if (typeof value === 'number') return value
  const n = parseFloat(String(value))
  return Number.isFinite(n) ? n : fallback
}

/** 为 fixed 列计算 sticky left/right 偏移 */
export function buildFixedColumnOffsets(
  columns: ResolvedTableColumn[],
  options?: { selectionWidth?: number | string; selectionFixed?: false | 'left' | 'right' },
): Map<string, { left?: number; right?: number }> {
  const map = new Map<string, { left?: number; right?: number }>()
  const selectionWidth = parseCssSize(options?.selectionWidth, 0)
  const selectionFixed = options?.selectionFixed

  let left = selectionFixed === 'left' ? selectionWidth : 0
  columns.forEach((col) => {
    if (col.fixed !== 'left') return
    map.set(col.key, { left })
    left += parseCssSize(col.width, parseCssSize(col.minWidth, 100))
  })

  let right = selectionFixed === 'right' ? selectionWidth : 0
  for (let i = columns.length - 1; i >= 0; i -= 1) {
    const col = columns[i]!
    if (col.fixed !== 'right') continue
    map.set(col.key, { ...(map.get(col.key) || {}), right })
    right += parseCssSize(col.width, parseCssSize(col.minWidth, 100))
  }
  return map
}

export function columnStyle(
  col: ResolvedTableColumn | TableColumnBase,
  fixedOffset?: { left?: number; right?: number },
): Record<string, string> | undefined {
  const style: Record<string, string> = {}
  const width = 'width' in col ? col.width : undefined
  const minWidth = 'minWidth' in col ? (col as ResolvedTableColumn).minWidth : (col as TableColumnBase).minWidth
  if (width != null) style.width = typeof width === 'number' ? `${width}px` : String(width)
  if (minWidth != null) style.minWidth = typeof minWidth === 'number' ? `${minWidth}px` : String(minWidth)

  const fixed =
    'fixed' in col
      ? typeof (col as ResolvedTableColumn).fixed === 'string' || (col as ResolvedTableColumn).fixed === false
        ? ((col as ResolvedTableColumn).fixed as false | 'left' | 'right')
        : normalizeFixed((col as TableColumnBase).fixed)
      : false

  if (fixed === 'left') {
    style.position = 'sticky'
    style.left = `${fixedOffset?.left ?? 0}px`
    style.zIndex = '2'
  } else if (fixed === 'right') {
    style.position = 'sticky'
    style.right = `${fixedOffset?.right ?? 0}px`
    style.zIndex = '2'
  }
  return Object.keys(style).length ? style : undefined
}

/** 表头单元格样式：纵向 scroll 时补 top:0，与左右 fixed 叠加 */
export function headerCellStickyStyle(
  col: ResolvedTableColumn | TableColumnBase,
  fixedOffset?: { left?: number; right?: number },
  options?: { stickyHeader?: boolean; offsetHeader?: number },
): Record<string, string> | undefined {
  const base = columnStyle(col, fixedOffset) || {}
  if (options?.stickyHeader) {
    base.position = 'sticky'
    base.top = `${options.offsetHeader ?? 0}px`
    const fixed =
      'fixed' in col
        ? ((col as ResolvedTableColumn).fixed as false | 'left' | 'right' | undefined)
        : false
    if (fixed === 'left' || fixed === 'right') base.zIndex = '4'
    else if (!base.zIndex) base.zIndex = '3'
  }
  return Object.keys(base).length ? base : undefined
}

export function formatCellDisplay(value: unknown): string {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }
  return ''
}

export function isPrimitiveCell(value: unknown): boolean {
  return value == null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'
}

export function renderTableCellText(
  record: TableRow,
  col: ResolvedTableColumn,
  index: number,
): unknown {
  const raw = col.raw
  const value = getTableCellValue(record, col)
  if (typeof col.formatter === 'function') {
    return col.formatter(record, raw, value, index)
  }
  if (typeof raw.formatter === 'function') {
    return raw.formatter(record, raw, value, index)
  }
  if (typeof raw.customRender === 'function') {
    return raw.customRender({ text: value, value, record, index })
  }
  if (typeof raw.render === 'function') return raw.render(value, record, index)
  if (typeof raw.cell === 'function') return raw.cell(value, record, index)
  return value
}

export function isRowSelectable(
  record: TableRow,
  index: number,
  selection?: TableRowSelectionBase | boolean,
  column?: TableColumnBase,
): boolean {
  if (column?.type === 'selection' && typeof column.selectable === 'function') {
    return column.selectable(record, index) !== false
  }
  if (!selection || selection === true) return true
  if (typeof selection.selectable === 'function') return selection.selectable(record, index) !== false
  if (typeof selection.getCheckboxProps === 'function') {
    return selection.getCheckboxProps(record)?.disabled !== true
  }
  return true
}

export function resolveChildrenKey(props: Partial<TableBaseProps>): string {
  const fromExpandable =
    props.expandable && typeof props.expandable === 'object'
      ? props.expandable.childrenColumnName
      : undefined
  return (
    props.childrenKey ??
    props.childrenColumnName ??
    fromExpandable ??
    props.treeProps?.children ??
    props.tree?.children ??
    'children'
  )
}

/** Table 树形缩进；与 tree 模块 `resolveTreeIndent` 区分 */
export function resolveTableTreeIndent(props: Partial<TableBaseProps>): number {
  const fromExpand =
    props.expandable && typeof props.expandable === 'object' ? props.expandable.indentSize : undefined
  return props.indent ?? props.indentSize ?? fromExpand ?? 16
}

export function resolveShowSummary(props: Partial<TableBaseProps>): boolean {
  return props.showSummary === true || Boolean(props.summaryMethod) || props.summary != null
}

export function resolveSelectOnIndeterminate(props: Partial<TableBaseProps>): boolean {
  return props.selectOnIndeterminate !== false
}

export function resolveShowOverflowTooltip(
  col: TableColumnBase | ResolvedTableColumn,
  tableProps?: Partial<TableBaseProps>,
): boolean {
  const raw = 'raw' in col ? (col as ResolvedTableColumn).raw : (col as TableColumnBase)
  const colTip = raw.showOverflowTooltip ?? ('showOverflowTooltip' in col ? col.showOverflowTooltip : undefined)
  if (colTip != null) return colTip !== false
  const tableTip = tableProps?.showOverflowTooltip
  if (tableTip != null) return tableTip !== false
  if (raw.ellipsis && typeof raw.ellipsis === 'object') return raw.ellipsis.showTitle !== false
  return Boolean(raw.ellipsis)
}

export function toggleSortOrderWithOrders(
  current: TableSortOrder,
  orders: TableSortOrder[],
): TableSortOrder {
  const cycle = orders.length ? orders : (['asc', 'desc', null] as TableSortOrder[])
  const idx = cycle.findIndex((o) => o === current)
  if (idx < 0) return cycle[0] ?? 'asc'
  return cycle[(idx + 1) % cycle.length] ?? null
}

export function flattenTableTreeRows(
  rows: TableRow[],
  options: {
    childrenKey: string
    expandedKeys: Array<string | number>
    rowKey?: TableBaseProps['rowKey']
    lazy?: boolean
    loadedKeys?: Array<string | number>
  },
): FlattenedTableTreeRow[] {
  const expanded = new Set(options.expandedKeys.map(String))
  const loaded = new Set((options.loadedKeys ?? []).map(String))
  const childrenKey = options.childrenKey
  const out: FlattenedTableTreeRow[] = []

  const walk = (list: TableRow[], depth: number) => {
    list.forEach((record, sourceIndex) => {
      const key = getTableRowKey(record, sourceIndex, options.rowKey)
      const children = getByPath(record, childrenKey)
      const childList = Array.isArray(children) ? (children as TableRow[]) : []
      const hasChildren = childList.length > 0
      const lazyChild =
        options.lazy && record[childrenKey] === true && !loaded.has(String(key))
      const isExpanded = expanded.has(String(key))
      out.push({
        record,
        sourceIndex,
        key,
        depth,
        hasChildren: hasChildren || lazyChild || Boolean(options.lazy && getByPath(record, childrenKey)),
        isLeaf: !hasChildren && !lazyChild,
      })
      if (hasChildren && isExpanded) walk(childList, depth + 1)
    })
  }

  walk(rows, 0)
  return out
}

export function computeTableSummary(
  columns: ResolvedTableColumn[],
  data: TableRow[],
  options: {
    showSummary?: boolean
    sumText?: string
    summaryMethod?: TableBaseProps['summaryMethod']
    summary?: TableBaseProps['summary']
  },
): Array<string | number> | Record<string, unknown> | null {
  if (!options.showSummary && !options.summaryMethod && options.summary == null) return null
  if (options.summaryMethod) return options.summaryMethod(columns, data)
  if (options.summary != null) {
    return Array.isArray(options.summary) ? [...options.summary] : { ...options.summary }
  }
  if (!options.showSummary) return null
  const sumText = options.sumText ?? '合计'
  const cells: Array<string | number> = columns.map((col, i) => {
    if (i === 0) return sumText
    const idx = col.dataIndex
    if (!idx) return ''
    const nums = data
      .map((row) => getByPath(row, idx))
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
    if (!nums.length) return ''
    return nums.reduce((a, b) => a + b, 0)
  })
  return cells
}

export function resolveFootData(props: Partial<TableBaseProps>): TableRow[] {
  if (Array.isArray(props.footData)) return props.footData
  if (Array.isArray(props.footer)) return props.footer
  if (typeof props.footer === 'function') {
    const rows = props.footer()
    return Array.isArray(rows) ? rows : []
  }
  return []
}

function normalizeSpanResult(
  result: { rowspan?: number; colspan?: number } | [number, number] | void | null | undefined,
): { rowspan: number; colspan: number } {
  if (result == null) return { rowspan: 1, colspan: 1 }
  if (Array.isArray(result)) {
    return { rowspan: result[0] ?? 1, colspan: result[1] ?? 1 }
  }
  return { rowspan: result.rowspan ?? 1, colspan: result.colspan ?? 1 }
}

export function computeCellSpans(
  rows: TableRow[],
  columns: ResolvedTableColumn[],
  spanMethod?: TableSpanMethod,
): Map<string, TableCellSpanMeta> {
  const map = new Map<string, TableCellSpanMeta>()
  if (!spanMethod) return map
  for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex]!
    for (let columnIndex = 0; columnIndex < columns.length; columnIndex += 1) {
      const column = columns[columnIndex]!
      const { rowspan, colspan } = normalizeSpanResult(
        spanMethod(row, column, rowIndex, columnIndex),
      )
      const skip = rowspan === 0 || colspan === 0
      map.set(`${rowIndex}:${columnIndex}`, { rowspan, colspan, skip })
      if (!skip && (rowspan > 1 || colspan > 1)) {
        for (let r = rowIndex; r < rowIndex + rowspan; r += 1) {
          for (let c = columnIndex; c < columnIndex + colspan; c += 1) {
            if (r === rowIndex && c === columnIndex) continue
            map.set(`${r}:${c}`, { rowspan: 0, colspan: 0, skip: true })
          }
        }
      }
    }
  }
  return map
}

function compareWithMultiSortSpec(a: TableRow, b: TableRow, spec: TableMultiSortSpec, rows: TableRow[]): number {
  const { order, sorter, sortBy, dataIndex } = spec
  if (sorter) {
    const r = sorter(a, b)
    return order === 'asc' ? r : -r
  }
  if (typeof sortBy === 'function') {
    const ai = rows.indexOf(a)
    const bi = rows.indexOf(b)
    return compareTableValues(sortBy(a, ai), sortBy(b, bi), order)
  }
  if (typeof sortBy === 'string') {
    return compareTableValues(getByPath(a, sortBy), getByPath(b, sortBy), order)
  }
  if (Array.isArray(sortBy) && sortBy.length) {
    for (const field of sortBy) {
      const r = compareTableValues(getByPath(a, field), getByPath(b, field), order)
      if (r !== 0) return r
    }
    return 0
  }
  return compareTableValues(getByPath(a, dataIndex), getByPath(b, dataIndex), order)
}

export function multiSortTableData<T extends TableRow>(
  rows: T[],
  sorts: TableMultiSortSpec[],
): T[] {
  const active = sorts.filter((s) => s.order)
  if (!active.length) return [...rows]
  const ordered = [...active].sort((a, b) => (a.multiple ?? 0) - (b.multiple ?? 0))
  return [...rows].sort((a, b) => {
    for (const spec of ordered) {
      const r = compareWithMultiSortSpec(a, b, spec, rows)
      if (r !== 0) return r
    }
    return 0
  })
}

/** 数组元素移动（行/列拖拽排序） */
export function reorderTableList<T>(list: T[], fromIndex: number, toIndex: number): T[] {
  if (fromIndex === toIndex) return [...list]
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length) {
    return [...list]
  }
  const next = [...list]
  const [item] = next.splice(fromIndex, 1)
  next.splice(toIndex, 0, item!)
  return next
}

export function normalizeVirtualConfig(
  props: Partial<TableBaseProps>,
): TableVirtualConfig | null {
  const scroll = props.scroll
  const fromScroll: TableVirtualConfig | null =
    scroll && typeof scroll === 'object' && (scroll.type === 'virtual' || scroll.threshold != null)
      ? {
          enabled: true,
          threshold: scroll.threshold,
          bufferSize: scroll.bufferSize,
          rowHeight: scroll.rowHeight,
        }
      : null

  const pick = (v: boolean | TableVirtualConfig | undefined): TableVirtualConfig | null => {
    if (v == null || v === false) return null
    if (v === true) return { enabled: true }
    return { enabled: v.enabled !== false, ...v }
  }

  const raw =
    pick(props.virtual) ||
    pick(props.virtualScroll) ||
    pick(props.virtualized) ||
    pick(props.virtualTable) ||
    fromScroll

  if (!raw) return null

  return {
    enabled: raw.enabled !== false,
    rowHeight: raw.rowHeight ?? props.rowHeight ?? raw.estimatedRowHeight ?? props.estimatedRowHeight,
    estimatedRowHeight: raw.estimatedRowHeight ?? props.estimatedRowHeight,
    overscan: raw.overscan ?? raw.bufferSize ?? props.overscanRowCount ?? 5,
    threshold: raw.threshold ?? fromScroll?.threshold ?? 100,
    bufferSize: raw.bufferSize,
    height: raw.height ?? raw.maxHeight,
    maxHeight: raw.maxHeight ?? raw.height,
  }
}

export function resolveVirtualRowHeight(
  props: Partial<TableBaseProps>,
  config?: TableVirtualConfig | null,
): number {
  const h = config?.rowHeight ?? config?.estimatedRowHeight ?? props.rowHeight ?? props.estimatedRowHeight
  if (typeof h === 'number' && h > 0) return h
  const size = props.size
  if (size === 'sm' || size === 'small' || size === 'mini') return 40
  if (size === 'lg' || size === 'large') return 64
  return 54
}

export function resolveVirtualEnabled(
  props: Partial<TableBaseProps>,
  rowCount: number,
): { enabled: boolean; config: TableVirtualConfig | null; rowHeight: number } {
  const config = normalizeVirtualConfig(props)
  const rowHeight = resolveVirtualRowHeight(props, config)
  if (!config || config.enabled === false) {
    return { enabled: false, config, rowHeight }
  }
  const threshold = config.threshold ?? 100
  const enabled = rowCount >= threshold
  return { enabled, config, rowHeight }
}

export function computeVirtualWindow(options: {
  scrollTop: number
  viewportHeight: number
  rowCount: number
  rowHeight: number
  overscan?: number
}): TableVirtualWindow {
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

export type ResolvedDragSortMode = {
  row: boolean
  rowHandler: boolean
  col: boolean
}

export function resolveDragSortMode(props: Partial<TableBaseProps>): ResolvedDragSortMode {
  const mode = props.dragSort
  const rowFlag = props.rowDraggable === true || props.sortOnRowDraggable === true
  const colFlag = props.columnDraggable === true

  if (mode === true) {
    return { row: true, rowHandler: true, col: colFlag }
  }
  if (typeof mode === 'string') {
    return {
      row: mode === 'row' || mode === 'row-handler' || mode === 'row-handler-col',
      rowHandler: mode === 'row-handler' || mode === 'row-handler-col',
      col: mode === 'col' || mode === 'row-handler-col' || mode === 'drag-col' || colFlag,
    }
  }
  return {
    row: rowFlag,
    rowHandler: rowFlag,
    col: colFlag,
  }
}

export function isTableCellEditable(
  props: Partial<TableBaseProps>,
  col: ResolvedTableColumn | TableColumnBase,
  record: TableRow,
  rowIndex: number,
  rowKey?: string | number,
): boolean {
  const resolved = 'editable' in col && typeof (col as ResolvedTableColumn).editable === 'boolean'
    ? (col as ResolvedTableColumn)
    : null
  const editable = resolved ? resolved.editable : resolveColumnEditable(col as TableColumnBase)
  if (!editable) return false

  if (props.editableRowKeys && props.editableRowKeys.length) {
    const key = rowKey != null ? rowKey : rowIndex
    if (!props.editableRowKeys.includes(key)) return false
  }

  if (typeof props.editableCellState === 'function') {
    const value = getTableCellValue(record, col)
    return props.editableCellState({
      record,
      row: record,
      column: col,
      rowIndex,
      value,
      newRowData: record,
    })
  }
  return true
}
