<template>
  <div :class="rootClass" @click="closeFilterPanel">
    <div v-if="$slots.title" class="yp-table__header-title">
      <slot name="title" />
    </div>
    <div class="yp-table__body">
      <div v-if="loading" class="yp-table__loading" aria-busy="true">
        <Spin :spinning="true" />
      </div>
      <div class="yp-table__container">
        <div ref="scrollRef" class="yp-table__scroll" :style="scrollStyle" @scroll="onScroll">
          <table :style="tableStyle">
            <colgroup>
              <col v-if="expandEnabled" :style="expandColStyle" />
              <col v-if="selectionEnabled" :style="selectionColStyle" />
              <col v-if="showInjectedDragColumn" style="width: 40px" />
              <col
                v-for="col in leafColumns"
                :key="col.key"
                :style="colgroupStyle(col)"
              />
            </colgroup>
            <thead v-if="showHeader">
              <template v-if="groupedHeaderRows.length">
                <tr
                  v-for="(hrow, hri) in groupedHeaderRows"
                  :key="`hdr-${hri}`"
                  :class="headerRowClass(hri)"
                  :style="headerRowStyle(hri)"
                >
                  <th
                    v-if="expandEnabled && hri === 0"
                    class="yp-table__cell yp-table__cell--expand"
                    :class="[expandFixedClass, expandFixed === 'left' && !selectionEnabled && 'yp-table__cell--fixed-left-last']"
                    :style="expandHeadStyle"
                    :rowspan="headerRowCount"
                  />
                  <th
                    v-if="selectionEnabled && hri === 0"
                    class="yp-table__cell yp-table__cell--selection"
                    :class="[
                      selectionFixedClass,
                      selectionFixed === 'left' && !fixedEdges.leftLastKey && 'yp-table__cell--fixed-left-last',
                    ]"
                    :style="selectionHeadStyle"
                    :rowspan="headerRowCount"
                  >
                    <SelectionHeader />
                  </th>
                  <th
                    v-if="showInjectedDragColumn && hri === 0"
                    class="yp-table__cell yp-table__cell--drag"
                    :rowspan="headerRowCount"
                  />
                  <th
                    v-for="cell in hrow"
                    :key="`${cell.key}-${hri}`"
                    class="yp-table__cell yp-table__group-th"
                    :class="groupThClass(cell, hri)"
                    :style="groupThStyle(cell)"
                    :colspan="cell.colSpan > 1 ? cell.colSpan : undefined"
                    :rowspan="cell.rowSpan > 1 ? cell.rowSpan : undefined"
                    @click="onHeaderCellClick(cell, hri, $event)"
                    @contextmenu="onHeaderContextMenu(cell, hri, $event)"
                  >
                    <HeaderCellInner :cell="cell" :header-row-index="hri" />
                  </th>
                </tr>
              </template>
              <tr v-else :class="headerRowClass(0)" :style="headerRowStyle(0)">
                <th
                  v-if="expandEnabled"
                  class="yp-table__cell yp-table__cell--expand"
                  :class="[expandFixedClass, expandFixed === 'left' && !selectionEnabled && 'yp-table__cell--fixed-left-last']"
                  :style="expandHeadStyle"
                />
                <th
                  v-if="selectionEnabled"
                  class="yp-table__cell yp-table__cell--selection"
                  :class="[
                    selectionFixedClass,
                    selectionFixed === 'left' && !fixedEdges.leftLastKey && 'yp-table__cell--fixed-left-last',
                  ]"
                  :style="selectionHeadStyle"
                >
                  <SelectionHeader />
                </th>
                <th v-if="showInjectedDragColumn" class="yp-table__cell yp-table__cell--drag" />
                <th
                  v-for="(col, ci) in leafColumns"
                  :key="col.key"
                  class="yp-table__cell"
                  :class="thClass(col, ci)"
                  :style="thStyle(col)"
                  :draggable="colDragEnabled"
                  @click="onLeafHeaderClick(col, ci, $event)"
                  @contextmenu="onLeafHeaderContextMenu(col, ci, $event)"
                  @dragstart="onColDragStart(ci, $event)"
                  @dragover="onColDragOver(ci, $event)"
                  @drop="onColDrop(ci, $event)"
                  @dragend="onColDragEnd"
                >
                  <div class="yp-table__cell-inner">
                    <span class="yp-table__title">
                      <slot :name="`header-${col.key}`" :column="col.raw">{{ col.title }}</slot>
                    </span>
                    <span v-if="col.sortable || col.filterable" class="yp-table__header-actions">
                      <span
                        v-if="col.sortable"
                        class="yp-table__sort"
                        :class="{
                          'yp-table__sort--asc': sortOrderForCol(col.key) === 'asc',
                          'yp-table__sort--desc': sortOrderForCol(col.key) === 'desc',
                        }"
                        @click.stop="onSort(col)"
                      >
                        <i class="yp-table__sort-caret yp-table__sort-caret--asc" />
                        <i class="yp-table__sort-caret yp-table__sort-caret--desc" />
                      </span>
                      <span
                        v-if="col.filterable"
                        class="yp-table__filter"
                        :class="{ 'yp-table__filter--active': hasFilter(col.key) }"
                        :ref="(el) => setFilterTriggerRef(col.key, el)"
                        @click.stop="toggleFilterPanel(col.key, $event)"
                      >
                        <i class="yp-table__filter-icon" />
                      </span>
                    </span>
                  </div>
                  <span
                    v-if="isColResizable(col)"
                    class="yp-table__resize-handle"
                    @mousedown.stop="onResizeStart(col, $event)"
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-if="virtualActive && virtualWindow.offsetTop > 0"
                class="yp-table__virtual-spacer"
                aria-hidden="true"
              >
                <td :colspan="colSpan" :style="{ height: `${virtualWindow.offsetTop}px` }" />
              </tr>
              <template v-for="{ rowMeta, ri } in displayRows" :key="String(viewRowKeys[ri])">
                <tr
                  :class="rowClass(rowMeta.record, ri)"
                  :style="rowStyle(rowMeta.record, ri)"
                  :draggable="rowDraggableWhole"
                  @click="onRowClick(rowMeta.record, ri)"
                  @dblclick="onRowDblClick(rowMeta.record, ri, $event)"
                  @dragstart="onRowDragStart(ri, $event)"
                  @dragover="onRowDragOver(ri, $event)"
                  @drop="onRowDrop(ri, $event)"
                  @dragend="onRowDragEnd"
                >
                  <td
                    v-if="expandEnabled"
                    class="yp-table__cell yp-table__cell--expand"
                    :class="[
                      expandFixedClass,
                      expandFixed === 'left' && !selectionEnabled && 'yp-table__cell--fixed-left-last',
                    ]"
                    :style="expandBodyStyle"
                    @click.stop
                  >
                    <button
                      v-if="canExpand(rowMeta.record, ri)"
                      type="button"
                      class="yp-table__expand-btn"
                      :aria-expanded="expandedKeys.has(viewRowKeys[ri]!)"
                      @click="toggleExpand(rowMeta.record, ri)"
                    >
                      <i
                        class="yp-table__expand-icon"
                        :class="{ 'yp-table__expand-icon--open': expandedKeys.has(viewRowKeys[ri]!) }"
                      />
                    </button>
                  </td>
                  <td
                    v-if="selectionEnabled"
                    class="yp-table__cell yp-table__cell--selection"
                    :class="[
                      selectionFixedClass,
                      selectionFixed === 'left' && !fixedEdges.leftLastKey && 'yp-table__cell--fixed-left-last',
                    ]"
                    :style="selectionBodyStyle"
                  >
                    <Checkbox
                      v-if="selectionType === 'checkbox'"
                      :model-value="selectedKeys.has(viewRowKeys[ri]!)"
                      :disabled="!isSelectable(rowMeta.record, sourceIndexOf(rowMeta.record, ri))"
                      @change="(checked) => toggleRow(rowMeta.record, ri, checked)"
                      @click.stop
                    />
                    <Radio
                      v-else
                      :checked="selectedKeys.has(viewRowKeys[ri]!)"
                      :disabled="!isSelectable(rowMeta.record, sourceIndexOf(rowMeta.record, ri))"
                      :name="radioGroupName"
                      @change="() => toggleRow(rowMeta.record, ri, true)"
                      @click.stop
                    />
                  </td>
                  <td
                    v-if="showInjectedDragColumn"
                    class="yp-table__cell yp-table__cell--drag"
                    @click.stop
                  >
                    <span
                      class="yp-table__drag-handle"
                      draggable="true"
                      @dragstart="onRowDragStart(ri, $event)"
                      @dragend="onRowDragEnd"
                    />
                  </td>
                  <template v-for="(col, ci) in leafColumns" :key="col.key">
                    <td
                      v-if="!cellSpanSkip(ri, ci)"
                      class="yp-table__cell"
                      :class="tdClass(col, rowMeta.record, ri, ci)"
                      :style="tdStyle(col, rowMeta.record, ri, ci)"
                      :title="overflowTitle(rowMeta.record, col, ri)"
                      :rowspan="cellSpanRowspan(ri, ci)"
                      :colspan="cellSpanColspan(ri, ci)"
                      @click="onCellClick(rowMeta.record, col, ri, ci, $event)"
                      @dblclick="onCellDblClick(rowMeta.record, col, ri, ci, $event)"
                      @contextmenu="onCellContextMenu(rowMeta.record, col, ri, ci, $event)"
                    >
                      <div
                        class="yp-table__cell-inner"
                        :class="cellInnerEllipsisClass(col)"
                      >
                        <span
                          v-if="col.dragHandle"
                          class="yp-table__drag-handle"
                          draggable="true"
                          @dragstart.stop="onRowDragStart(ri, $event)"
                          @dragend="onRowDragEnd"
                        />
                        <input
                          v-if="viewRowKeys[ri] != null && isCellEditing(viewRowKeys[ri]!, col.key)"
                          ref="editInputRef"
                          type="text"
                          class="yp-table__edit-input"
                          :value="editDraft"
                          @input="onEditDraftInput"
                          @blur="commitCellEdit(rowMeta.record, col, ri)"
                          @keydown="onEditKeydown(rowMeta.record, col, ri, $event)"
                          @click.stop
                        />
                        <template v-else>
                          <div
                            v-if="isTreeColumn(col)"
                            class="yp-table__tree-indent"
                            :style="treeIndentStyle(rowMeta.depth)"
                          >
                            <button
                              v-if="rowMeta.hasChildren"
                              type="button"
                              class="yp-table__tree-expand-btn"
                              :aria-expanded="treeExpandedKeys.has(rowMeta.key)"
                              @click.stop="toggleTreeExpand(rowMeta)"
                            >
                              <i
                                class="yp-table__expand-icon"
                                :class="{ 'yp-table__expand-icon--open': treeExpandedKeys.has(rowMeta.key) }"
                              />
                            </button>
                            <span v-else class="yp-table__tree-expand-placeholder" />
                          </div>
                          <template v-if="col.type === 'index'">
                            {{ resolveIndexValue(ri, col, pageInfo.page, pageInfo.pageSize) }}
                          </template>
                          <component
                            v-else-if="bodyCellComponent"
                            :is="bodyCellComponent"
                            :text="getTableCellValue(rowMeta.record, col)"
                            :value="getTableCellValue(rowMeta.record, col)"
                            :record="rowMeta.record"
                            :row="rowMeta.record"
                            :index="sourceIndexOf(rowMeta.record, ri)"
                            :column="col.raw"
                          />
                          <slot
                            v-else
                            :name="`cell-${col.key}`"
                            :text="getTableCellValue(rowMeta.record, col)"
                            :value="getTableCellValue(rowMeta.record, col)"
                            :record="rowMeta.record"
                            :row="rowMeta.record"
                            :index="sourceIndexOf(rowMeta.record, ri)"
                            :column="col.raw"
                          >
                            <span
                              v-if="
                                viewRowKeys[ri] != null &&
                                isTableCellEditable(props, col, rowMeta.record, sourceIndexOf(rowMeta.record, ri), viewRowKeys[ri]!)
                              "
                              class="yp-table__edit-trigger"
                            >
                              <CellContent :content="cellContent(rowMeta.record, col, ri)" />
                            </span>
                            <CellContent v-else :content="cellContent(rowMeta.record, col, ri)" />
                          </slot>
                        </template>
                      </div>
                    </td>
                  </template>
                </tr>
                <tr
                  v-if="expandEnabled && expandedKeys.has(viewRowKeys[ri]!)"
                  class="yp-table__expand-row"
                >
                  <td :colspan="colSpan" class="yp-table__expand-cell">
                    <slot
                      name="expandedRow"
                      :record="rowMeta.record"
                      :row="rowMeta.record"
                      :index="sourceIndexOf(rowMeta.record, ri)"
                    >
                      <slot name="expand" :record="rowMeta.record" :row="rowMeta.record" :index="sourceIndexOf(rowMeta.record, ri)" />
                    </slot>
                  </td>
                </tr>
              </template>
              <tr
                v-if="virtualActive && virtualWindow.offsetBottom > 0"
                class="yp-table__virtual-spacer"
                aria-hidden="true"
              >
                <td :colspan="colSpan" :style="{ height: `${virtualWindow.offsetBottom}px` }" />
              </tr>
              <tr v-if="$slots.append" class="yp-table__append-row">
                <td :colspan="colSpan" class="yp-table__append-cell">
                  <slot name="append" />
                </td>
              </tr>
              <tr v-if="!viewRowMeta.length && !loading">
                <td :colspan="colSpan" class="yp-table__empty">
                  <slot name="empty">
                    <div class="yp-table__empty-inner">
                      <Empty :description="emptyText" :image="Empty.PRESENTED_IMAGE_SIMPLE" />
                    </div>
                  </slot>
                </td>
              </tr>
            </tbody>
            <tfoot v-if="summaryVisible || footRows.length">
              <tr v-if="summaryCells" class="yp-table__summary-row">
                <td
                  v-if="expandEnabled"
                  class="yp-table__cell yp-table__cell--expand yp-table__summary"
                />
                <td
                  v-if="selectionEnabled"
                  class="yp-table__cell yp-table__cell--selection yp-table__summary"
                />
                <td
                  v-for="(col, ci) in leafColumns"
                  :key="`sum-${col.key}`"
                  class="yp-table__cell yp-table__summary"
                  :class="`yp-table__cell--${col.align}`"
                >
                  {{ formatSummaryCell(col, ci) }}
                </td>
              </tr>
              <tr v-for="(frow, fi) in footRows" :key="`foot-${fi}`" class="yp-table__foot-row">
                <td v-if="expandEnabled" class="yp-table__cell yp-table__summary" />
                <td v-if="selectionEnabled" class="yp-table__cell yp-table__summary" />
                <td
                  v-for="col in leafColumns"
                  :key="`foot-${fi}-${col.key}`"
                  class="yp-table__cell yp-table__summary"
                  :class="`yp-table__cell--${col.align}`"
                >
                  {{ formatFootCell(frow, col) }}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
    <div v-if="pageInfo.enabled && !hidePagination" class="yp-table__pagination">
      <Pagination
        :current="pageInfo.page"
        :page-size="pageInfo.pageSize"
        :total="pageInfo.total"
        :show-size-changer="paginationObj?.showSizeChanger !== false"
        :show-quick-jumper="!!paginationObj?.showQuickJumper"
        :disabled="!!paginationObj?.disabled"
        @change="onPageChange"
      />
    </div>
    <div v-if="$slots.footer" class="yp-table__footer-slot">
      <slot name="footer" />
    </div>

    <Teleport to="body">
      <div
        v-if="openFilterKey && openFilterColumn"
        class="yp-table__filter-panel"
        :style="filterPanelStyle"
        @click.stop
      >
        <div
          v-for="opt in openFilterColumn.filterOptions"
          :key="String(opt.value)"
          class="yp-table__filter-item"
          @click="onFilterItemClick(opt.value)"
        >
          <Checkbox
            :model-value="draftFilterHas(openFilterKey, opt.value)"
            @change="(v) => onFilterItemChange(opt.value, v)"
            @click.stop
          />
          <span>{{ opt.text ?? opt.label }}</span>
        </div>
        <div v-if="!openFilterColumn.filterOptions.length" class="yp-table__filter-empty">无筛选项</div>
        <div class="yp-table__filter-actions">
          <button type="button" class="yp-table__filter-btn" @click="resetFilter(openFilterKey)">重置</button>
          <button
            type="button"
            class="yp-table__filter-btn yp-table__filter-btn--primary"
            @click="confirmFilter(openFilterKey)"
          >
            确定
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, h, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue'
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
  resolveSelectOnIndeterminate,
  resolveShowOverflowTooltip,
  resolveShowSummary,
  resolveTableBordered,
  resolveTableData,
  resolveTableEmptyText,
  resolveTableExpandable,
  resolveTableScrollX,
  resolveTableScrollY,
  resolveTableSelectionFromColumns,
  resolveTableShowHeader,
  resolveTableStripe,
  resolveTableTreeIndent,
  tableClassName,
  tableHasFixedLeft,
  tableHasFixedRight,
  toAntSortOrder,
  toggleSortOrderWithOrders,
  computeVirtualWindow,
  headerCellStickyStyle,
  isTableCellEditable,
  reorderTableList,
  resolveDragSortMode,
  resolveVirtualEnabled,
  resolveTableSticky,
  type FlattenedTableTreeRow,
  type ResolvedTableColumn,
  type TableBaseProps,
  type TableColumnBase,
  type TableDragSortContext,
  type TableEditContext,
  type TableHeaderCellMeta,
  type TableMultiSortSpec,
  type TablePaginationConfig,
  type TableRow,
  type TableRowSelectionBase,
  type TableSortOrder,
} from 'yp-shared'
import { Spin } from '../spin'
import { Checkbox } from '../checkbox'
import { Radio } from '../radio'
import { Pagination } from '../pagination'
import { Empty } from '../empty'

defineOptions({ name: 'YpTable' })

const CellContent = defineComponent({
  name: 'YpTableCellContent',
  props: { content: { required: true } },
  setup(props) {
    return () => {
      const c = props.content as unknown
      if (c == null || c === '') return null
      if (isPrimitiveCell(c)) return formatCellDisplay(c)
      return c as ReturnType<typeof h>
    }
  },
})

const SelectionHeader = defineComponent({
  name: 'YpTableSelectionHeader',
  setup() {
    return () => {
      const children = []
      if (selectionType.value === 'checkbox' && !hideSelectAll.value) {
        children.push(
          h(Checkbox, {
            modelValue: allSelected.value,
            indeterminate: pagePartialSelected.value,
            'aria-label': 'Select all',
            onChange: (v: boolean) => onSelectAllCheckbox(v),
          }),
        )
      }
      if (selectionActions.value.length) {
        children.push(
          h(
            'select',
            {
              class: 'yp-table__selections',
              onChange: (e: Event) => {
                const key = (e.target as HTMLSelectElement).value
                if (key) runSelectionAction(key)
                ;(e.target as HTMLSelectElement).value = ''
              },
            },
            [
              h('option', { value: '' }, '批量'),
              ...selectionActions.value.map((a) => h('option', { value: a.key }, a.text)),
            ],
          ),
        )
      }
      return h('div', { class: 'yp-table__selection-header' }, children)
    }
  },
})

const HeaderCellInner = defineComponent({
  name: 'YpTableHeaderCellInner',
  props: {
    cell: { type: Object as () => TableHeaderCellMeta, required: true },
    headerRowIndex: { type: Number, required: true },
  },
  setup(props) {
    return () => {
      const col = leafColumnByKey(props.cell.key)
      if (col && props.cell.sortable) {
        return h('div', { class: 'yp-table__cell-inner' }, [
          h('span', { class: 'yp-table__title' }, props.cell.title),
          h('span', { class: 'yp-table__header-actions' }, [
            h(
              'span',
              {
                class: [
                  'yp-table__sort',
                  sortOrderForCol(col.key) === 'asc' && 'yp-table__sort--asc',
                  sortOrderForCol(col.key) === 'desc' && 'yp-table__sort--desc',
                ],
                onClick: (e: Event) => {
                  e.stopPropagation()
                  onSort(col)
                },
              },
              [
                h('i', { class: 'yp-table__sort-caret yp-table__sort-caret--asc' }),
                h('i', { class: 'yp-table__sort-caret yp-table__sort-caret--desc' }),
              ],
            ),
          ]),
          isColResizable(col) && props.headerRowIndex === groupedHeaderRows.value.length - 1
            ? h('span', {
                class: 'yp-table__resize-handle',
                onMousedown: (e: MouseEvent) => {
                  e.stopPropagation()
                  onResizeStart(col, e)
                },
              })
            : null,
        ])
      }
      return h('div', { class: 'yp-table__cell-inner' }, [
        h('span', { class: 'yp-table__title' }, props.cell.title),
      ])
    }
  },
})

const radioGroupName = `yp-table-radio-${Math.random().toString(36).slice(2, 8)}`

const props = withDefaults(
  defineProps<
    TableBaseProps & {
      columns?: TableBaseProps['columns']
      pagination?: TablePaginationConfig | false
    }
  >(),
  {
    columns: () => [],
    bordered: false,
    border: undefined,
    stripe: false,
    striped: undefined,
    /** 默认 medium，对齐 Naive DataTable */
    size: undefined,
    loading: false,
    emptyText: undefined,
    empty: undefined,
    rowKey: 'key',
    showHeader: true,
    highlightCurrentRow: false,
    hover: true,
    hoverable: undefined,
    pagination: false,
    tableLayout: undefined,
    sticky: undefined,
    defaultExpandAllRows: undefined,
    defaultExpandAll: undefined,
    expandable: undefined,
    lazy: undefined,
    treeLazy: undefined,
    dragSort: undefined,
    rowDraggable: undefined,
    columnDraggable: undefined,
    virtual: undefined,
    virtualScroll: undefined,
    virtualized: undefined,
    virtualTable: undefined,
    showSummary: undefined,
  },
)

const emit = defineEmits<{
  'update:selectedRowKeys': [keys: Array<string | number>]
  selectionChange: [keys: Array<string | number>, rows: TableRow[]]
  sortChange: [payload: { key: string | null; order: TableSortOrder; antOrder: 'ascend' | 'descend' | null }]
  filterChange: [filters: Record<string, Array<string | number | boolean>>]
  'update:expandedRowKeys': [keys: Array<string | number>]
  expandChange: [keys: Array<string | number>, extra: { key: string | number; expanded: boolean; row: TableRow }]
  'update:currentRowKey': [key: string | number | null]
  currentChange: [row: TableRow | null, oldRow: TableRow | null]
  rowClick: [row: TableRow, index: number]
  rowDblclick: [row: TableRow, index: number, event: MouseEvent]
  cellClick: [row: TableRow, column: ResolvedTableColumn, cellValue: unknown, event: MouseEvent]
  cellDblclick: [row: TableRow, column: ResolvedTableColumn, cellValue: unknown, event: MouseEvent]
  cellContextmenu: [row: TableRow, column: ResolvedTableColumn, cellValue: unknown, event: MouseEvent]
  headerClick: [column: ResolvedTableColumn, event: MouseEvent]
  headerContextmenu: [column: ResolvedTableColumn, event: MouseEvent]
  headerDragend: [newWidth: number, oldWidth: number, column: ResolvedTableColumn, event: MouseEvent]
  scroll: [payload: { scrollLeft: number; scrollTop: number }]
  select: [selection: Array<string | number>, row: TableRow]
  'select-all': [selection: Array<string | number>]
  change: [payload: {
    pagination: { current: number; pageSize: number }
    sorter: { key: string | null; order: TableSortOrder }
    filters: Record<string, Array<string | number | boolean>>
  }]
  dragSort: [ctx: TableDragSortContext]
  columnsChange: [columns: TableColumnBase[]]
  'update:columns': [columns: TableColumnBase[]]
  editChange: [ctx: TableEditContext]
  cellEdit: [ctx: TableEditContext]
  rowEdit: [ctx: TableEditContext]
}>()

type SortEntry = { key: string; order: Exclude<TableSortOrder, null>; multiple?: number }

const sorts = ref<SortEntry[]>([])
const sortKey = ref<string | null>(null)
const sortOrder = ref<TableSortOrder>(null)
const selectedKeys = ref<Set<string | number>>(new Set())
const expandedKeys = ref<Set<string | number>>(new Set())
const treeExpandedKeys = ref<Set<string | number>>(new Set())
const lazyLoadedKeys = ref<Set<string | number>>(new Set())
const currentKey = ref<string | number | null>(props.currentRowKey ?? null)
const innerPage = ref(1)
const innerPageSize = ref(10)
const sortInitialized = ref(false)
const expandInitialized = ref(false)
const treeExpandInitialized = ref(false)
const activeFilters = ref<Record<string, Array<string | number | boolean>>>({})
const draftFilters = ref<Record<string, Array<string | number | boolean>>>({})
const openFilterKey = ref<string | null>(null)
const scrollRef = ref<HTMLElement | null>(null)
const pingLeft = ref(false)
const pingRight = ref(false)
const localData = ref<TableRow[]>([])
const columnWidths = ref<Map<string, number>>(new Map())
const resizing = ref<{ key: string; startX: number; startW: number; col: ResolvedTableColumn } | null>(null)
const localColumns = ref<TableColumnBase[]>([])
const scrollTop = ref(0)
const viewportHeight = ref(0)
const editingKey = ref<string | null>(null)
const editDraft = ref<string>('')
const editInputRef = ref<HTMLInputElement | null>(null)
const dragRowIndex = ref<number | null>(null)
const dragOverRowIndex = ref<number | null>(null)
const dragColIndex = ref<number | null>(null)
const dragOverColIndex = ref<number | null>(null)

watch(
  () => props.columns,
  () => {
    localColumns.value = []
  },
)

const effectiveColumns = computed(() =>
  localColumns.value.length > 0 ? localColumns.value : (props.columns ?? []),
)

const grouped = computed(() => normalizeGroupedColumns(effectiveColumns.value))
const leafColumns = computed(() => grouped.value.leafColumns)
const groupedHeaderRows = computed(() => grouped.value.headerRows)
const headerRowCount = computed(() => Math.max(1, groupedHeaderRows.value.length || 1))

const resolvedSelection = computed(() =>
  resolveTableSelectionFromColumns(props.columns, props.rowSelection),
)
const expandableCfg = computed(() => resolveTableExpandable(props))
const expandEnabled = computed(() => expandableCfg.value != null)
const rawData = computed(() => resolveTableData(props))
const emptyText = computed(() => resolveTableEmptyText(props))
const showHeader = computed(() => resolveTableShowHeader(props))
const stripeEnabled = computed(() => resolveTableStripe(props))
const fixedEdges = computed(() => resolveFixedEdgeKeys(leafColumns.value))
const bordered = computed(() => resolveTableBordered(props))
const stickyHeaderEnabled = computed(() => resolveTableSticky(props))
const stickyHeaderOffset = computed(() => {
  const s = props.sticky
  if (s && typeof s === 'object' && typeof s.offsetHeader === 'number') return s.offsetHeader
  return 0
})
const childrenKey = computed(() => resolveChildrenKey(props))
const treeIndent = computed(() => resolveTableTreeIndent(props))
const treeLazy = computed(() => props.lazy === true || props.treeLazy === true)
const summaryVisible = computed(() => resolveShowSummary(props))
const footRows = computed(() => resolveFootData(props))
const selectOnIndeterminate = computed(() => resolveSelectOnIndeterminate(props))

const treeColumnKey = computed(() => {
  const marked = leafColumns.value.find((c) => c.treeNode)
  if (marked) return marked.key
  const first = leafColumns.value.find((c) => c.type !== 'index')
  return first?.key ?? leafColumns.value[0]?.key
})

const selectionEnabled = computed(() => Boolean(resolvedSelection.value))
const selectionType = computed(() =>
  typeof resolvedSelection.value === 'object' && resolvedSelection.value.type === 'radio'
    ? 'radio'
    : 'checkbox',
)
const hideSelectAll = computed(
  () => typeof resolvedSelection.value === 'object' && resolvedSelection.value.hideSelectAll === true,
)
const selectionActions = computed(() => {
  const sel = resolvedSelection.value
  if (typeof sel !== 'object' || !sel.selections) return []
  if (sel.selections === true) {
    return [
      { key: 'all', text: '全选本页' },
      { key: 'invert', text: '反选本页' },
    ]
  }
  return Array.isArray(sel.selections) ? sel.selections : []
})
const selectionWidth = computed(() => {
  if (typeof resolvedSelection.value === 'object' && resolvedSelection.value.columnWidth != null) {
    return resolvedSelection.value.columnWidth
  }
  return 48
})
const selectionFixed = computed(() => {
  if (typeof resolvedSelection.value !== 'object' || !resolvedSelection.value.fixed) return false as const
  const f = resolvedSelection.value.fixed
  if (f === true || f === 'left' || f === 'start') return 'left' as const
  if (f === 'right' || f === 'end') return 'right' as const
  return false as const
})
const selectionColStyle = computed(() => {
  const w = selectionWidth.value
  return { width: typeof w === 'number' ? `${w}px` : String(w) }
})
const selectionFixedClass = computed(() =>
  selectionFixed.value ? `yp-table__cell--fixed-${selectionFixed.value}` : undefined,
)
const selectionBodyStyle = computed(() => {
  const style: Record<string, string> = { ...selectionColStyle.value }
  if (selectionFixed.value === 'left') {
    style.position = 'sticky'
    const left =
      expandEnabled.value && expandFixed.value === 'left'
        ? Number(expandWidth.value) || 48
        : 0
    style.left = `${left}px`
    style.zIndex = '3'
  } else if (selectionFixed.value === 'right') {
    style.position = 'sticky'
    style.right = '0'
    style.zIndex = '3'
  }
  return style
})
const selectionHeadStyle = computed(() => {
  const style: Record<string, string> = { ...selectionBodyStyle.value }
  if (stickyHeaderEnabled.value) {
    style.position = 'sticky'
    style.top = `${stickyHeaderOffset.value}px`
    style.zIndex = selectionFixed.value ? '4' : '3'
  }
  return style
})

const expandWidth = computed(() => expandableCfg.value?.columnWidth ?? 48)
const expandColStyle = computed(() => {
  const w = expandWidth.value
  return { width: typeof w === 'number' ? `${w}px` : String(w) }
})
const expandFixed = computed(() => {
  const f = expandableCfg.value?.fixed
  if (!f) return false as const
  if (f === true || f === 'left' || f === 'start') return 'left' as const
  if (f === 'right' || f === 'end') return 'right' as const
  return false as const
})
const expandFixedClass = computed(() =>
  expandFixed.value ? `yp-table__cell--fixed-${expandFixed.value}` : undefined,
)

const hasFixedLeft = computed(() =>
  tableHasFixedLeft(leafColumns.value, selectionFixed.value, expandFixed.value),
)
const hasFixedRight = computed(() =>
  tableHasFixedRight(leafColumns.value, selectionFixed.value),
)
const expandBodyStyle = computed(() => {
  const style: Record<string, string> = { ...expandColStyle.value }
  if (expandFixed.value === 'left') {
    style.position = 'sticky'
    style.left = '0'
    style.zIndex = '3'
  }
  return style
})
const expandHeadStyle = computed(() => {
  const style: Record<string, string> = { ...expandBodyStyle.value }
  if (stickyHeaderEnabled.value) {
    style.position = 'sticky'
    style.top = `${stickyHeaderOffset.value}px`
    style.zIndex = expandFixed.value ? '4' : '3'
  }
  return style
})

const fixedOffsets = computed(() =>
  buildFixedColumnOffsets(leafColumns.value, {
    selectionWidth:
      (selectionEnabled.value ? Number(selectionWidth.value) || 48 : 0) +
      (expandEnabled.value ? Number(expandWidth.value) || 48 : 0),
    selectionFixed: selectionFixed.value || expandFixed.value,
  }),
)

watch(
  rawData,
  (data) => {
    localData.value = data.map((r) => ({ ...r }))
  },
  { immediate: true, deep: true },
)

watch(
  leafColumns,
  (cols) => {
    activeFilters.value = { ...collectInitialColumnFilters(cols), ...activeFilters.value }
    if (sortInitialized.value) return
    const def = resolveDefaultSortFromProps(cols, props.defaultSort)
    if (!def) return
    sorts.value = [{ key: def.key, order: def.order as Exclude<TableSortOrder, null> }]
    sortKey.value = def.key
    sortOrder.value = def.order
    sortInitialized.value = true
  },
  { immediate: true },
)

const flattenedAll = computed(() =>
  flattenTableTreeRows(localData.value, {
    childrenKey: childrenKey.value,
    expandedKeys: [...treeExpandedKeys.value],
    rowKey: props.rowKey,
    lazy: treeLazy.value,
    loadedKeys: [...lazyLoadedKeys.value],
  }),
)

const indexedData = computed((): FlattenedTableTreeRow[] => flattenedAll.value)

const filteredIndexed = computed(() => {
  const filtered = filterTableData(
    indexedData.value.map((x) => x.record),
    leafColumns.value,
    activeFilters.value,
  )
  const set = new Set(filtered)
  return indexedData.value.filter((x) => set.has(x.record))
})

const sortSpecs = computed((): TableMultiSortSpec[] => {
  const specs: TableMultiSortSpec[] = []
  for (const s of sorts.value) {
    const col = leafColumns.value.find((c) => c.key === s.key)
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
})

const sortedIndexed = computed(() => {
  if (!sortSpecs.value.length) return filteredIndexed.value
  const records = multiSortTableData(
    filteredIndexed.value.map((x) => x.record),
    sortSpecs.value,
  )
  const used = new Set<string>()
  const out: FlattenedTableTreeRow[] = []
  for (const record of records) {
    const found = filteredIndexed.value.find(
      (x) => x.record === record && !used.has(String(x.key)),
    )
    if (found) {
      used.add(String(found.key))
      out.push(found)
    }
  }
  return out.length ? out : filteredIndexed.value
})

const paginationObj = computed(() =>
  props.pagination && props.pagination !== false ? props.pagination : null,
)

watch(
  paginationObj,
  (p) => {
    if (!p) return
    if (p.current != null || p.page != null) innerPage.value = p.current ?? p.page ?? 1
    if (p.pageSize != null) innerPageSize.value = p.pageSize
  },
  { immediate: true },
)

const pageInfo = computed(() => {
  if (!paginationObj.value) {
    return {
      rows: sortedIndexed.value,
      page: 1,
      pageSize: sortedIndexed.value.length || 10,
      total: sortedIndexed.value.length,
      enabled: false,
    }
  }
  const page = paginationObj.value.current ?? paginationObj.value.page ?? innerPage.value
  const pageSize = paginationObj.value.pageSize ?? innerPageSize.value
  const total = paginationObj.value.total ?? sortedIndexed.value.length
  const local = paginationObj.value.total == null || paginationObj.value.total === sortedIndexed.value.length
  const rows = local
    ? sortedIndexed.value.slice((page - 1) * pageSize, page * pageSize)
    : sortedIndexed.value
  return { rows, page, pageSize, total, enabled: true }
})

const hidePagination = computed(
  () =>
    !!paginationObj.value?.hideOnSinglePage &&
    pageInfo.value.total <= pageInfo.value.pageSize,
)

const viewRowMeta = computed(() => pageInfo.value.rows)
const viewRows = computed(() => viewRowMeta.value.map((x) => x.record))
const viewRowKeys = computed(() => viewRowMeta.value.map((x) => x.key))
const viewSourceIndexes = computed(() => viewRowMeta.value.map((x) => x.sourceIndex))

const scrollY = computed(() => resolveTableScrollY(props))
const scrollX = computed(() => resolveTableScrollX(props))
const scrollStyle = computed(() => {
  const style: Record<string, string> = {}
  if (scrollY.value) {
    style.maxHeight = scrollY.value
    style.overflowY = 'auto'
  }
  if (scrollX.value) style.overflowX = 'auto'
  return style
})
const tableStyle = computed(() => {
  const style: Record<string, string> = {}
  style.tableLayout = props.tableLayout || (scrollX.value ? 'fixed' : 'auto')
  if (scrollX.value && scrollX.value !== 'max-content') {
    style.width = typeof scrollX.value === 'string' ? scrollX.value : `${scrollX.value}px`
  }
  if (scrollX.value === 'max-content') style.minWidth = 'max-content'
  return style
})

const virtualMeta = computed(() => resolveVirtualEnabled(props, viewRowMeta.value.length))
const virtualActive = computed(() => virtualMeta.value.enabled && Boolean(scrollY.value))
const virtualRowHeight = computed(() => virtualMeta.value.rowHeight)

const virtualWindow = computed(() => {
  if (!virtualActive.value) {
    const n = viewRowMeta.value.length
    return {
      start: 0,
      end: n,
      offsetTop: 0,
      offsetBottom: 0,
      totalHeight: n * virtualRowHeight.value,
      rowHeight: virtualRowHeight.value,
    }
  }
  return computeVirtualWindow({
    scrollTop: scrollTop.value,
    viewportHeight: viewportHeight.value || 1,
    rowCount: viewRowMeta.value.length,
    rowHeight: virtualRowHeight.value,
    overscan: virtualMeta.value.config?.overscan ?? virtualMeta.value.config?.bufferSize,
  })
})

type DisplayRow = { rowMeta: FlattenedTableTreeRow; ri: number }

const displayRows = computed((): DisplayRow[] => {
  const all = viewRowMeta.value
  if (!virtualActive.value) {
    return all.map((rowMeta, ri) => ({ rowMeta, ri }))
  }
  const w = virtualWindow.value
  return all.slice(w.start, w.end).map((rowMeta, i) => ({ rowMeta, ri: w.start + i }))
})

const dragSortMode = computed(() => resolveDragSortMode(props))
const hasDragColumn = computed(() => leafColumns.value.some((c) => c.dragHandle))
const showInjectedDragColumn = computed(
  () => dragSortMode.value.rowHandler && dragSortMode.value.row && !hasDragColumn.value,
)
const rowDraggableWhole = computed(() => dragSortMode.value.row && !dragSortMode.value.rowHandler)
const colDragEnabled = computed(() => dragSortMode.value.col)
const bodyCellComponent = computed(() => props.components?.body?.cell)

const rootClass = computed(() => {
  const base = tableClassName(props, undefined, {
    pingLeft: pingLeft.value,
    pingRight: pingRight.value,
    hasFixedLeft: hasFixedLeft.value,
    hasFixedRight: hasFixedRight.value,
  })
  return virtualActive.value ? `${base} yp-table--virtual` : base
})

const cellSpanMap = computed(() =>
  computeCellSpans(viewRows.value, leafColumns.value, props.spanMethod),
)

const summaryCells = computed(() => {
  if (!summaryVisible.value) return null
  return computeTableSummary(leafColumns.value, viewRows.value.length ? viewRows.value : rawData.value, {
    showSummary: props.showSummary,
    sumText: props.sumText,
    summaryMethod: props.summaryMethod,
    summary: props.summary,
  })
})

const colSpan = computed(
  () =>
    leafColumns.value.length +
    (selectionEnabled.value ? 1 : 0) +
    (expandEnabled.value ? 1 : 0) +
    (showInjectedDragColumn.value ? 1 : 0),
)

const pageSelectableKeys = computed(() =>
  pageInfo.value.rows
    .filter((x) => isRowSelectable(x.record, x.sourceIndex, resolvedSelection.value))
    .map((x) => x.key),
)

const allSelected = computed(() => {
  const keys = pageSelectableKeys.value
  return keys.length > 0 && keys.every((k) => selectedKeys.value.has(k))
})

const pagePartialSelected = computed(() => {
  const keys = pageSelectableKeys.value
  if (!keys.length) return false
  const n = keys.filter((k) => selectedKeys.value.has(k)).length
  return n > 0 && n < keys.length
})

watch(
  () => resolveSelectedRowKeysProp(props).controlled,
  (keys) => {
    if (keys) selectedKeys.value = new Set(keys)
  },
  { immediate: true },
)

watch(
  () => resolveSelectedRowKeysProp(props).defaultKeys,
  (keys) => {
    const controlled = resolveSelectedRowKeysProp(props).controlled
    if (keys && selectedKeys.value.size === 0 && !controlled) {
      selectedKeys.value = new Set(keys)
    }
  },
  { immediate: true },
)

watch(
  () => props.currentRowKey,
  (k) => {
    if (k !== undefined) currentKey.value = k
  },
)

watch(
  [expandableCfg, indexedData],
  ([cfg, data]) => {
    if (!cfg) return
    if (cfg.expandedRowKeys) {
      expandedKeys.value = new Set(cfg.expandedRowKeys)
      return
    }
    if (expandInitialized.value) return
    if (cfg.defaultExpandAllRows || cfg.defaultExpandAll) {
      expandedKeys.value = new Set(data.map((x) => x.key))
      expandInitialized.value = true
      return
    }
    if (cfg.defaultExpandedRowKeys) {
      expandedKeys.value = new Set(cfg.defaultExpandedRowKeys)
      expandInitialized.value = true
    }
  },
  { immediate: true },
)

watch(
  [() => props.defaultExpandAllRows, () => props.defaultExpandAll, localData],
  () => {
    const expandAll = props.defaultExpandAll ?? props.defaultExpandAllRows
    if (treeExpandInitialized.value || !expandAll) return
    treeExpandedKeys.value = new Set(collectTreeKeysWithChildren(localData.value))
    treeExpandInitialized.value = true
  },
  { immediate: true },
)

function collectTreeKeysWithChildren(rows: TableRow[], acc: Array<string | number> = []): Array<string | number> {
  rows.forEach((record, i) => {
    const key = getTableRowKey(record, i, props.rowKey)
    const ch = record[childrenKey.value]
    if (Array.isArray(ch) && (ch as TableRow[]).length) {
      acc.push(key)
      collectTreeKeysWithChildren(ch as TableRow[], acc)
    } else if (treeLazy.value && record[childrenKey.value]) {
      acc.push(key)
    }
  })
  return acc
}

function leafColumnByKey(key: string): ResolvedTableColumn | undefined {
  return leafColumns.value.find((c) => c.key === key)
}

function sortOrderForCol(key: string): TableSortOrder {
  return sorts.value.find((s) => s.key === key)?.order ?? null
}

function sortOrdersForCol(col: ResolvedTableColumn): TableSortOrder[] {
  return (
    col.sortOrders ??
    normalizeSortOrdersInput(props.sortDirections) ??
    (['asc', 'desc', null] as TableSortOrder[])
  )
}

function sourceIndexOf(_row: TableRow, ri: number) {
  return viewSourceIndexes.value[ri] ?? ri
}

function isSelectable(row: TableRow, index: number) {
  return isRowSelectable(row, index, resolvedSelection.value)
}

function canExpand(row: TableRow, ri: number) {
  const fn = expandableCfg.value?.rowExpandable
  if (!fn) return true
  return fn(row, sourceIndexOf(row, ri)) !== false
}

function isTreeColumn(col: ResolvedTableColumn) {
  return col.key === treeColumnKey.value
}

function treeIndentStyle(depth: number) {
  return depth > 0 ? { paddingLeft: `${depth * treeIndent.value}px` } : undefined
}

function resolveStyleRecord(
  input: TableBaseProps['rowStyle'] | TableBaseProps['cellStyle'] | TableBaseProps['headerCellStyle'],
  args: unknown[],
): Record<string, string> | undefined {
  if (!input) return undefined
  const res = typeof input === 'function' ? (input as (...a: unknown[]) => Record<string, unknown>)(...args) : input
  if (!res || typeof res !== 'object') return undefined
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(res)) {
    if (v != null) out[k] = String(v)
  }
  return Object.keys(out).length ? out : undefined
}

function resolveClassNames(
  input:
    | TableBaseProps['cellClassName']
    | TableBaseProps['headerCellClassName']
    | TableBaseProps['rowClassName'],
  args: unknown[],
): string | undefined {
  if (!input) return undefined
  const res = typeof input === 'function' ? (input as (...a: unknown[]) => string)(...args) : input
  return res || undefined
}

function rowClass(row: TableRow, ri: number) {
  const key = viewRowKeys.value[ri]
  const base = resolveRowClassName(row, sourceIndexOf(row, ri), props.rowClassName, {
    isCurrent: currentKey.value != null && currentKey.value === key,
    isSelected: key != null && selectedKeys.value.has(key),
    isStripe: stripeEnabled.value && ri % 2 === 1,
  })
  return [
    base,
    dragRowIndex.value === ri && 'yp-table__row--dragging',
    dragOverRowIndex.value === ri && 'yp-table__row--drag-over',
  ]
}

function rowStyle(row: TableRow, ri: number) {
  const base = resolveStyleRecord(props.rowStyle, [row, sourceIndexOf(row, ri)])
  if (virtualActive.value) {
    const h = { height: `${virtualRowHeight.value}px` }
    return base ? { ...base, ...h } : h
  }
  return base
}

function headerRowClass(index: number) {
  return resolveClassNames(props.headerRowClassName, [props.columns ?? [], index])
}

function headerRowStyle(index: number) {
  return resolveStyleRecord(props.headerRowStyle, [props.columns ?? [], index])
}

function thClass(col: ResolvedTableColumn, ci: number) {
  const headerExtra = resolveClassNames(props.headerCellClassName, [col.raw, ci])
  return [
    `yp-table__cell--${col.headerAlign}`,
    col.className,
    col.labelClassName,
    headerExtra,
    col.fixed && `yp-table__cell--fixed-${col.fixed}`,
    col.fixed === 'left' && col.key === fixedEdges.value.leftLastKey && 'yp-table__cell--fixed-left-last',
    col.fixed === 'right' && col.key === fixedEdges.value.rightFirstKey && 'yp-table__cell--fixed-right-first',
    col.sortable && 'yp-table__cell--sortable',
    sortOrderForCol(col.key) && 'yp-table__cell--sorted',
    colDragEnabled.value && 'yp-table__cell--col-draggable',
    dragColIndex.value === ci && 'yp-table__cell--col-dragging',
    dragOverColIndex.value === ci && 'yp-table__cell--col-drag-over',
  ]
}

function groupThClass(cell: TableHeaderCellMeta, hri: number) {
  const ci = leafColumns.value.findIndex((c) => c.key === cell.key)
  const col = ci >= 0 ? leafColumns.value[ci] : undefined
  const headerExtra = col ? resolveClassNames(props.headerCellClassName, [col.raw, ci]) : undefined
  return [
    `yp-table__cell--${cell.align}`,
    cell.className,
    headerExtra,
    cell.fixed && `yp-table__cell--fixed-${cell.fixed}`,
    cell.sortable && 'yp-table__cell--sortable',
    col && sortOrderForCol(col.key) && 'yp-table__cell--sorted',
    hri < groupedHeaderRows.value.length - 1 && 'yp-table__group-th--parent',
  ]
}

function tdClass(col: ResolvedTableColumn, row: TableRow, ri: number, ci: number) {
  const cellExtra = resolveClassNames(props.cellClassName, [row, col.raw, ri, ci])
  const ellipsis = cellInnerEllipsisClass(col)
  const rowKey = viewRowKeys.value[ri]
  const editable =
    rowKey != null &&
    isTableCellEditable(props, col, row, sourceIndexOf(row, ri), rowKey)
  return [
    `yp-table__cell--${col.align}`,
    col.className,
    cellExtra,
    col.fixed && `yp-table__cell--fixed-${col.fixed}`,
    col.fixed === 'left' && col.key === fixedEdges.value.leftLastKey && 'yp-table__cell--fixed-left-last',
    col.fixed === 'right' && col.key === fixedEdges.value.rightFirstKey && 'yp-table__cell--fixed-right-first',
    ellipsis,
    sortOrderForCol(col.key) && 'yp-table__cell--sorted',
    editable && 'yp-table__cell--editable',
    rowKey != null && isCellEditing(rowKey, col.key) && 'yp-table__cell--editing',
  ]
}

function cellEditKey(rowKey: string | number, colKey: string) {
  return `${rowKey}:${colKey}`
}

function isCellEditing(rowKey: string | number, colKey: string) {
  return editingKey.value === cellEditKey(rowKey, colKey)
}

function startCellEdit(row: TableRow, col: ResolvedTableColumn, ri: number) {
  const rowKey = viewRowKeys.value[ri]
  if (rowKey == null) return
  if (!isTableCellEditable(props, col, row, sourceIndexOf(row, ri), rowKey)) return
  editingKey.value = cellEditKey(rowKey, col.key)
  const v = getTableCellValue(row, col)
  editDraft.value = v == null ? '' : String(v)
  nextTick(() => {
    const el = editInputRef.value
    if (!el) return
    el.focus()
    el.select()
  })
}

function onEditDraftInput(e: Event) {
  editDraft.value = (e.target as HTMLInputElement).value
}

function cancelCellEdit() {
  editingKey.value = null
  editDraft.value = ''
}

function onEditKeydown(row: TableRow, col: ResolvedTableColumn, ri: number, e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault()
    commitCellEdit(row, col, ri)
    return
  }
  if (e.key === 'Escape') {
    e.preventDefault()
    cancelCellEdit()
  }
}

function commitCellEdit(row: TableRow, col: ResolvedTableColumn, ri: number) {
  const rowKey = viewRowKeys.value[ri]
  if (rowKey == null || !isCellEditing(rowKey, col.key)) return
  const oldValue = getTableCellValue(row, col)
  const newValue = editDraft.value
  const ctx: TableEditContext = {
    record: row,
    row,
    column: col.raw,
    rowIndex: sourceIndexOf(row, ri),
    columnIndex: leafColumns.value.indexOf(col),
    value: oldValue,
    newValue,
    newRowData: row,
  }
  emit('editChange', ctx)
  emit('cellEdit', ctx)
  col.editConfig?.onEdited?.(ctx)
  patchLocalCellValue(row, col, newValue)
  if (!col.editConfig?.keepEditMode) editingKey.value = null
}

function patchLocalCellValue(row: TableRow, col: ResolvedTableColumn, value: unknown) {
  const dataIndex = col.dataIndex ?? col.key
  if (typeof dataIndex !== 'string') return
  const rowKey = getTableRowKey(row, 0, props.rowKey)
  localData.value = localData.value.map((r, i) => {
    const k = getTableRowKey(r, i, props.rowKey)
    if (r !== row && String(k) !== String(rowKey)) return r
    return { ...r, [dataIndex]: value }
  })
}

function emitDragSort(ctx: TableDragSortContext) {
  emit('dragSort', ctx)
  props.onDragSort?.(ctx)
}

function applyRowReorder(from: number, to: number, e: Event) {
  const meta = viewRowMeta.value
  const records = meta.map((m) => m.record)
  if (from < 0 || to < 0 || from >= records.length || to >= records.length) return
  const newRecords = reorderTableList(records, from, to)
  const fromKey = meta[from]?.key
  const toKey = meta[to]?.key
  if (fromKey != null && toKey != null) {
    const fi = localData.value.findIndex(
      (r, i) => String(getTableRowKey(r, i, props.rowKey)) === String(fromKey),
    )
    const ti = localData.value.findIndex(
      (r, i) => String(getTableRowKey(r, i, props.rowKey)) === String(toKey),
    )
    if (fi >= 0 && ti >= 0) {
      localData.value = reorderTableList(localData.value, fi, ti)
    }
  }
  const ctx: TableDragSortContext = {
    sort: 'row',
    currentIndex: from,
    targetIndex: to,
    current: records[from]!,
    target: records[to]!,
    data: records,
    newData: newRecords,
    e,
  }
  emitDragSort(ctx)
}

function applyColumnReorder(from: number, to: number, e: Event) {
  const cols = [...(localColumns.value.length ? localColumns.value : (props.columns ?? []))]
  const newCols = reorderTableList(cols, from, to)
  localColumns.value = newCols
  emit('update:columns', newCols)
  emit('columnsChange', newCols)
  const current = cols[from]!
  const target = cols[to]!
  const ctx: TableDragSortContext = {
    sort: 'col',
    currentIndex: from,
    targetIndex: to,
    current,
    target,
    data: cols,
    newData: newCols,
    e,
  }
  emitDragSort(ctx)
}

function onRowDragStart(ri: number, e: DragEvent) {
  if (!dragSortMode.value.row) return
  dragRowIndex.value = ri
  e.dataTransfer?.setData('text/plain', String(ri))
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
}

function onRowDragOver(ri: number, e: DragEvent) {
  if (!dragSortMode.value.row) return
  e.preventDefault()
  dragOverRowIndex.value = ri
}

function onRowDrop(ri: number, e: DragEvent) {
  if (!dragSortMode.value.row) return
  e.preventDefault()
  const from =
    dragRowIndex.value ??
    (() => {
      const raw = e.dataTransfer?.getData('text/plain')
      const n = raw != null ? parseInt(raw, 10) : NaN
      return Number.isFinite(n) ? n : null
    })()
  onRowDragEnd()
  if (from == null || from === ri) return
  applyRowReorder(from, ri, e)
}

function onRowDragEnd() {
  dragRowIndex.value = null
  dragOverRowIndex.value = null
}

function onColDragStart(ci: number, e: DragEvent) {
  if (!colDragEnabled.value) return
  dragColIndex.value = ci
  e.dataTransfer?.setData('text/plain', String(ci))
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
}

function onColDragOver(ci: number, e: DragEvent) {
  if (!colDragEnabled.value) return
  e.preventDefault()
  dragOverColIndex.value = ci
}

function onColDrop(ci: number, e: DragEvent) {
  if (!colDragEnabled.value) return
  e.preventDefault()
  const from =
    dragColIndex.value ??
    (() => {
      const raw = e.dataTransfer?.getData('text/plain')
      const n = raw != null ? parseInt(raw, 10) : NaN
      return Number.isFinite(n) ? n : null
    })()
  onColDragEnd()
  if (from == null || from === ci) return
  applyColumnReorder(from, ci, e)
}

function onColDragEnd() {
  dragColIndex.value = null
  dragOverColIndex.value = null
}

function updateViewportMetrics() {
  const el = scrollRef.value
  if (!el) return
  viewportHeight.value = el.clientHeight
  scrollTop.value = el.scrollTop
}

function colgroupStyle(col: ResolvedTableColumn) {
  const override = columnWidths.value.get(col.key)
  if (override != null) return { width: `${override}px` }
  if (col.width) return { width: typeof col.width === 'number' ? `${col.width}px` : col.width }
  return undefined
}

function thStyle(col: ResolvedTableColumn) {
  const base = headerCellStickyStyle(col, fixedOffsets.value.get(col.key), {
    stickyHeader: stickyHeaderEnabled.value,
    offsetHeader: stickyHeaderOffset.value,
  })
  const headerExtra = resolveStyleRecord(props.headerCellStyle, [col.raw, leafColumns.value.indexOf(col)])
  return headerExtra ? { ...(base || {}), ...headerExtra } : base
}

function groupThStyle(cell: TableHeaderCellMeta) {
  const col = leafColumnByKey(cell.key)
  if (!col) return undefined
  return thStyle(col)
}

function tdStyle(col: ResolvedTableColumn, row: TableRow, ri: number, ci: number) {
  const base = columnStyle(col, fixedOffsets.value.get(col.key))
  const cellExtra = resolveStyleRecord(props.cellStyle, [row, col.raw, ri, ci])
  return cellExtra ? { ...base, ...cellExtra } : base
}

function cellInnerEllipsisClass(col: ResolvedTableColumn) {
  return resolveShowOverflowTooltip(col, props) || col.ellipsis ? 'yp-table__cell-inner--ellipsis' : undefined
}

function overflowTitle(row: TableRow, col: ResolvedTableColumn, ri: number) {
  if (!resolveShowOverflowTooltip(col, props)) return undefined
  const v = cellContent(row, col, ri)
  return isPrimitiveCell(v) ? formatCellDisplay(v) : undefined
}

function cellSpanSkip(ri: number, ci: number) {
  return cellSpanMap.value.get(`${ri}:${ci}`)?.skip === true
}

function cellSpanRowspan(ri: number, ci: number) {
  const span = cellSpanMap.value.get(`${ri}:${ci}`)
  if (!span || span.skip) return undefined
  return span.rowspan > 1 ? span.rowspan : undefined
}

function cellSpanColspan(ri: number, ci: number) {
  const span = cellSpanMap.value.get(`${ri}:${ci}`)
  if (!span || span.skip) return undefined
  return span.colspan > 1 ? span.colspan : undefined
}

function formatSummaryCell(col: ResolvedTableColumn, ci: number) {
  const cells = summaryCells.value
  if (!cells) return ''
  if (Array.isArray(cells)) return cells[ci] ?? ''
  const idx = col.dataIndex ?? col.key
  if (typeof idx === 'string') return String((cells as TableRow)[idx] ?? '')
  return ''
}

function formatFootCell(row: TableRow, col: ResolvedTableColumn) {
  const v = getTableCellValue(row, col)
  return isPrimitiveCell(v) ? formatCellDisplay(v) : String(v ?? '')
}

function isColResizable(col: ResolvedTableColumn) {
  if (!bordered.value) return false
  if (col.resizable === false) return false
  return true
}

function updatePing() {
  const el = scrollRef.value
  if (!el) {
    pingLeft.value = false
    pingRight.value = false
    return
  }
  const { scrollLeft, scrollWidth, clientWidth } = el
  pingLeft.value = scrollLeft > 1
  pingRight.value = scrollLeft + clientWidth < scrollWidth - 1
}

function onScroll(e: Event) {
  updatePing()
  const el = e.target as HTMLElement
  scrollTop.value = el.scrollTop
  viewportHeight.value = el.clientHeight
  emit('scroll', { scrollLeft: el.scrollLeft, scrollTop: el.scrollTop })
  if (openFilterKey.value) closeFilterPanel()
}

function onDocPointerDown(e: Event) {
  if (!openFilterKey.value) return
  const t = e.target as Node | null
  if (!t) return
  const trigger = filterTriggerRefs.get(openFilterKey.value)
  if (trigger?.contains(t)) return
  const panel = document.querySelector('.yp-table__filter-panel')
  if (panel?.contains(t)) return
  closeFilterPanel()
}

onMounted(() => {
  updatePing()
  updateViewportMetrics()
  nextTick(() => {
    updatePing()
    updateViewportMetrics()
  })
  window.addEventListener('resize', updatePing)
  window.addEventListener('resize', updateViewportMetrics)
  window.addEventListener('resize', onFilterPanelReposition)
  window.addEventListener('scroll', onFilterPanelReposition, true)
  window.addEventListener('mousemove', onResizeMove)
  window.addEventListener('mouseup', onResizeEnd)
  document.addEventListener('pointerdown', onDocPointerDown, true)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateViewportMetrics)
  window.removeEventListener('resize', updatePing)
  window.removeEventListener('resize', onFilterPanelReposition)
  window.removeEventListener('scroll', onFilterPanelReposition, true)
  window.removeEventListener('mousemove', onResizeMove)
  window.removeEventListener('mouseup', onResizeEnd)
  document.removeEventListener('pointerdown', onDocPointerDown, true)
})

watch([scrollX, leafColumns, viewRowMeta], () =>
  nextTick(() => {
    updatePing()
    updateViewportMetrics()
  }),
)
watch(virtualActive, () => nextTick(updateViewportMetrics))

function cellContent(row: TableRow, col: ResolvedTableColumn, ri: number) {
  return renderTableCellText(row, col, sourceIndexOf(row, ri))
}

function onSort(col: ResolvedTableColumn) {
  const orders = sortOrdersForCol(col)
  const isMulti = col.multiple != null
  const current = sorts.value.find((s) => s.key === col.key)
  const next = toggleSortOrderWithOrders(current?.order ?? null, orders)
  if (isMulti) {
    const nextSorts = sorts.value.filter((s) => s.key !== col.key)
    if (next) nextSorts.push({ key: col.key, order: next, multiple: col.multiple })
    sorts.value = nextSorts
  } else {
    sorts.value = next ? [{ key: col.key, order: next, multiple: col.multiple }] : []
  }
  sortKey.value = sorts.value[0]?.key ?? null
  sortOrder.value = sorts.value[0]?.order ?? null
  emit('sortChange', { key: sortKey.value, order: sortOrder.value, antOrder: toAntSortOrder(sortOrder.value) })
  emitChange()
}

const filterTriggerRefs = new Map<string, HTMLElement>()
const filterPanelPos = ref({ top: 0, left: 0 })

const openFilterColumn = computed(() =>
  openFilterKey.value ? leafColumns.value.find((c) => c.key === openFilterKey.value) : undefined,
)

const filterPanelStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${filterPanelPos.value.top}px`,
  left: `${filterPanelPos.value.left}px`,
  zIndex: 1100,
}))

function setFilterTriggerRef(key: string, el: unknown) {
  if (el instanceof HTMLElement) filterTriggerRefs.set(key, el)
  else filterTriggerRefs.delete(key)
}

function updateFilterPanelPosition(key: string) {
  const el = filterTriggerRefs.get(key)
  if (!el) return
  const rect = el.getBoundingClientRect()
  const panelWidth = 180
  const left = Math.min(
    Math.max(8, rect.right - panelWidth),
    window.innerWidth - panelWidth - 8,
  )
  filterPanelPos.value = {
    top: rect.bottom + 4,
    left,
  }
}

function hasFilter(key: string) {
  return (activeFilters.value[key]?.length ?? 0) > 0
}

function draftFilterHas(key: string, value: string | number | boolean) {
  return (draftFilters.value[key] ?? activeFilters.value[key] ?? []).includes(value)
}

function toggleFilterPanel(key: string, _event?: Event) {
  if (openFilterKey.value === key) {
    openFilterKey.value = null
    return
  }
  draftFilters.value = {
    ...draftFilters.value,
    [key]: [...(activeFilters.value[key] ?? [])],
  }
  openFilterKey.value = key
  nextTick(() => updateFilterPanelPosition(key))
}

function closeFilterPanel() {
  openFilterKey.value = null
}

function onFilterPanelReposition() {
  if (openFilterKey.value) updateFilterPanelPosition(openFilterKey.value)
}

function toggleDraftFilter(
  col: ResolvedTableColumn,
  value: string | number | boolean,
  checked: boolean,
) {
  const key = col.key
  const cur = new Set(draftFilters.value[key] ?? activeFilters.value[key] ?? [])
  if (!col.filterMultiple) {
    draftFilters.value = { ...draftFilters.value, [key]: checked ? [value] : [] }
    return
  }
  if (checked) cur.add(value)
  else cur.delete(value)
  draftFilters.value = { ...draftFilters.value, [key]: [...cur] }
}

function onFilterItemClick(value: string | number | boolean) {
  const col = openFilterColumn.value
  const key = openFilterKey.value
  if (!col || !key) return
  toggleDraftFilter(col, value, !draftFilterHas(key, value))
}

function onFilterItemChange(value: string | number | boolean, checked: boolean) {
  const col = openFilterColumn.value
  if (!col) return
  toggleDraftFilter(col, value, checked)
}

function confirmFilter(key: string) {
  activeFilters.value = {
    ...activeFilters.value,
    [key]: [...(draftFilters.value[key] ?? [])],
  }
  openFilterKey.value = null
  innerPage.value = 1
  emit('filterChange', { ...activeFilters.value })
  emitChange()
}

function resetFilter(key: string) {
  draftFilters.value = { ...draftFilters.value, [key]: [] }
  activeFilters.value = { ...activeFilters.value, [key]: [] }
  openFilterKey.value = null
  emit('filterChange', { ...activeFilters.value })
  emitChange()
}

function emitSelection() {
  const keys = [...selectedKeys.value]
  const rows = findTableRowsByKeys(rawData.value, keys, props.rowKey)
  emit('update:selectedRowKeys', keys)
  emit('selectionChange', keys, rows)
  const sel = resolvedSelection.value
  if (typeof sel === 'object') (sel as TableRowSelectionBase).onChange?.(keys, rows)
}

function toggleRow(row: TableRow, pageIndex: number, isChecked: boolean) {
  const rawIndex = sourceIndexOf(row, pageIndex)
  if (!isSelectable(row, rawIndex)) return
  const k = viewRowKeys.value[pageIndex]!
  if (selectionType.value === 'radio') {
    selectedKeys.value = isChecked ? new Set([k]) : new Set()
  } else {
    const next = new Set(selectedKeys.value)
    if (isChecked) next.add(k)
    else next.delete(k)
    selectedKeys.value = next
  }
  emit('select', [...selectedKeys.value], row)
  emitSelection()
}

function onSelectAllCheckbox(isChecked: boolean) {
  if (selectOnIndeterminate.value && pagePartialSelected.value && isChecked) {
    toggleSelectAll(true)
    return
  }
  toggleSelectAll(isChecked)
}

function toggleSelectAll(isChecked: boolean) {
  const next = new Set(selectedKeys.value)
  const preserve =
    typeof resolvedSelection.value === 'object' &&
    (resolvedSelection.value.preserveSelectedRowKeys || resolvedSelection.value.reserveSelection)
  pageSelectableKeys.value.forEach((k) => {
    if (isChecked) next.add(k)
    else if (!preserve) next.delete(k)
  })
  selectedKeys.value = next
  emit('select-all', [...next])
  emitSelection()
}

function runSelectionAction(key: string) {
  const custom = selectionActions.value.find((a) => a.key === key)
  if (custom?.onSelect) {
    custom.onSelect([...selectedKeys.value])
    return
  }
  if (key === 'all') toggleSelectAll(true)
  else if (key === 'invert') {
    const next = new Set(selectedKeys.value)
    pageSelectableKeys.value.forEach((k) => {
      if (next.has(k)) next.delete(k)
      else next.add(k)
    })
    selectedKeys.value = next
    emitSelection()
  }
}

function toggleExpand(row: TableRow, ri: number) {
  const k = viewRowKeys.value[ri]!
  const next = new Set(expandedKeys.value)
  const expanded = !next.has(k)
  if (expanded) next.add(k)
  else next.delete(k)
  expandedKeys.value = next
  const keys = [...next]
  emit('update:expandedRowKeys', keys)
  emit('expandChange', keys, { key: k, expanded, row })
}

function mergeChildrenByKey(
  rows: TableRow[],
  targetKey: string | number,
  children: TableRow[],
): TableRow[] {
  return rows.map((record, i) => {
    const key = getTableRowKey(record, i, props.rowKey)
    if (String(key) === String(targetKey)) {
      return { ...record, [childrenKey.value]: children }
    }
    const ch = record[childrenKey.value]
    if (Array.isArray(ch) && (ch as TableRow[]).length) {
      return { ...record, [childrenKey.value]: mergeChildrenByKey(ch as TableRow[], targetKey, children) }
    }
    return record
  })
}

function toggleTreeExpand(rowMeta: FlattenedTableTreeRow) {
  const k = rowMeta.key
  const next = new Set(treeExpandedKeys.value)
  const expanded = !next.has(k)
  if (expanded) {
    next.add(k)
    const ch = rowMeta.record[childrenKey.value]
    const hasLoaded = Array.isArray(ch) && (ch as TableRow[]).length > 0
    if (!hasLoaded && treeLazy.value) {
      const loader = props.load ?? props.loadData
      if (typeof loader === 'function') {
        loader(rowMeta.record, (children) => {
          localData.value = mergeChildrenByKey(localData.value, k, children)
          lazyLoadedKeys.value = new Set([...lazyLoadedKeys.value, k])
          props.onLoad?.(rowMeta.record, children)
        })
      }
    }
  } else {
    next.delete(k)
  }
  treeExpandedKeys.value = next
}

function onRowClick(row: TableRow, ri: number) {
  emit('rowClick', row, sourceIndexOf(row, ri))
  if (expandEnabled.value && expandableCfg.value?.expandRowByClick && canExpand(row, ri)) {
    toggleExpand(row, ri)
  }
  if (!props.highlightCurrentRow) return
  const oldKey = currentKey.value
  const oldRow =
    oldKey == null ? null : findTableRowsByKeys(rawData.value, [oldKey], props.rowKey)[0] || null
  currentKey.value = viewRowKeys.value[ri]!
  emit('update:currentRowKey', currentKey.value)
  emit('currentChange', row, oldRow)
}

function onRowDblClick(row: TableRow, ri: number, event: MouseEvent) {
  emit('rowDblclick', row, sourceIndexOf(row, ri), event)
}

function onCellClick(row: TableRow, col: ResolvedTableColumn, ri: number, _ci: number, event: MouseEvent) {
  emit('cellClick', row, col, getTableCellValue(row, col), event)
  if (col.editConfig?.defaultEditable || col.editConfig?.keepEditMode) {
    startCellEdit(row, col, ri)
  }
}

function onCellDblClick(row: TableRow, col: ResolvedTableColumn, ri: number, _ci: number, event: MouseEvent) {
  emit('cellDblclick', row, col, getTableCellValue(row, col), event)
  startCellEdit(row, col, ri)
}

function onCellContextMenu(row: TableRow, col: ResolvedTableColumn, ri: number, _ci: number, event: MouseEvent) {
  emit('cellContextmenu', row, col, getTableCellValue(row, col), event)
}

function onLeafHeaderClick(col: ResolvedTableColumn, _ci: number, event: MouseEvent) {
  if (col.sortable) onSort(col)
  emit('headerClick', col, event)
}

function onLeafHeaderContextMenu(col: ResolvedTableColumn, _ci: number, event: MouseEvent) {
  emit('headerContextmenu', col, event)
}

function onHeaderCellClick(cell: TableHeaderCellMeta, hri: number, event: MouseEvent) {
  const col = leafColumnByKey(cell.key)
  if (col && cell.sortable) onSort(col)
  if (col) emit('headerClick', col, event)
  void hri
}

function onHeaderContextMenu(cell: TableHeaderCellMeta, _hri: number, event: MouseEvent) {
  const col = leafColumnByKey(cell.key)
  if (col) emit('headerContextmenu', col, event)
}

function parseColWidth(col: ResolvedTableColumn): number {
  const override = columnWidths.value.get(col.key)
  if (override != null) return override
  const w = col.width
  if (typeof w === 'number') return w
  if (typeof w === 'string') {
    const n = parseFloat(w)
    return Number.isFinite(n) ? n : 120
  }
  return 120
}

function onResizeStart(col: ResolvedTableColumn, event: MouseEvent) {
  resizing.value = {
    key: col.key,
    startX: event.clientX,
    startW: parseColWidth(col),
    col,
  }
}

function onResizeMove(event: MouseEvent) {
  const r = resizing.value
  if (!r) return
  const delta = event.clientX - r.startX
  const nextW = Math.max(40, r.startW + delta)
  const map = new Map(columnWidths.value)
  map.set(r.key, nextW)
  columnWidths.value = map
}

function onResizeEnd(event: MouseEvent) {
  const r = resizing.value
  if (!r) return
  const newW = columnWidths.value.get(r.key) ?? r.startW
  emit('headerDragend', newW, r.startW, r.col, event)
  resizing.value = null
  nextTick(updatePing)
}

function onPageChange(page: number, pageSize: number) {
  innerPage.value = page
  innerPageSize.value = pageSize
  paginationObj.value?.onChange?.(page, pageSize)
  paginationObj.value?.onShowSizeChange?.(page, pageSize)
  emitChange()
}

function emitChange() {
  emit('change', {
    pagination: { current: pageInfo.value.page, pageSize: pageInfo.value.pageSize },
    sorter: { key: sortKey.value, order: sortOrder.value },
    filters: { ...activeFilters.value },
  })
}

defineExpose({
  clearFilter(columnKeys?: string[]) {
    if (!columnKeys?.length) {
      activeFilters.value = {}
      draftFilters.value = {}
    } else {
      const next = { ...activeFilters.value }
      const draft = { ...draftFilters.value }
      for (const k of columnKeys) {
        delete next[k]
        delete draft[k]
      }
      activeFilters.value = next
      draftFilters.value = draft
    }
    emit('filterChange', { ...activeFilters.value })
    emitChange()
  },
  clearSelection() {
    selectedKeys.value = new Set()
    emitSelection()
  },
  clearSort() {
    sorts.value = []
    sortKey.value = null
    sortOrder.value = null
    emitChange()
  },
  getSelectionRows() {
    return findTableRowsByKeys(rawData.value, [...selectedKeys.value], props.rowKey)
  },
  toggleRowSelection(row: TableRow, selected?: boolean) {
    const idx = rawData.value.indexOf(row)
    const key = getTableRowKey(row, idx < 0 ? 0 : idx, props.rowKey)
    const isOn = selected ?? !selectedKeys.value.has(key)
    const next = new Set(selectedKeys.value)
    if (isOn) next.add(key)
    else next.delete(key)
    selectedKeys.value = next
    emitSelection()
  },
  toggleAllSelection(selected?: boolean) {
    toggleSelectAll(selected ?? !allSelected.value)
  },
  toggleRowExpansion(row: TableRow, expanded?: boolean) {
    const idx = rawData.value.indexOf(row)
    const key = getTableRowKey(row, idx < 0 ? 0 : idx, props.rowKey)
    const next = new Set(expandedKeys.value)
    const will = expanded ?? !next.has(key)
    if (will) next.add(key)
    else next.delete(key)
    expandedKeys.value = next
    treeExpandedKeys.value = new Set([...treeExpandedKeys.value, ...(will ? [key] : [])])
    if (!will) {
      const t = new Set(treeExpandedKeys.value)
      t.delete(key)
      treeExpandedKeys.value = t
    }
    emit('update:expandedRowKeys', [...next])
  },
  setCurrentRow(row: TableRow | null) {
    if (!row) {
      currentKey.value = null
      emit('update:currentRowKey', null)
      return
    }
    const idx = rawData.value.indexOf(row)
    const key = getTableRowKey(row, idx < 0 ? 0 : idx, props.rowKey)
    currentKey.value = key
    emit('update:currentRowKey', key)
  },
  sort(prop: string, order?: TableSortOrder) {
    const col = leafColumns.value.find((c) => c.key === prop || c.dataIndex === prop)
    if (!col) return
    const o = order === 'asc' || order === 'desc' ? order : 'asc'
    sorts.value = [{ key: col.key, order: o, multiple: col.multiple }]
    sortKey.value = col.key
    sortOrder.value = o
    emitChange()
  },
  scrollTo(options?: { top?: number; left?: number }) {
    const el = scrollRef.value
    if (!el) return
    if (options?.top != null) el.scrollTop = options.top
    if (options?.left != null) el.scrollLeft = options.left
    updateViewportMetrics()
  },
  scrollToRow(index: number) {
    const el = scrollRef.value
    if (!el) return
    const rh = virtualRowHeight.value
    el.scrollTop = Math.max(0, index * rh)
    updateViewportMetrics()
  },
  setScrollTop(v: number) {
    if (scrollRef.value) scrollRef.value.scrollTop = v
  },
  setScrollLeft(v: number) {
    if (scrollRef.value) scrollRef.value.scrollLeft = v
  },
  doLayout() {
    nextTick(updatePing)
  },
  expandAll() {
    treeExpandedKeys.value = new Set(collectTreeKeysWithChildren(localData.value))
  },
  foldAll() {
    treeExpandedKeys.value = new Set()
  },
})
</script>