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
            <thead v-if="headerVisible">
              <template v-if="groupedHeaderRows.length">
                <tr
                  v-for="(hrow, hri) in groupedHeaderRows"
                  :key="`hdr-${hri}`"
                  :class="headerRowClass(hri)"
                  :style="resolveHeaderRowStyle(hri)"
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
                    <div class="yp-table__selection-header">
                    <Checkbox
                      v-if="selectionType === 'checkbox' && !hideSelectAll"
                      :checked="allSelected"
                      :indeterminate="pagePartialSelected"
                      aria-label="Select all"
                      @change="onSelectAllCheckbox"
                    />
                    <select
                      v-if="selectionActions.length"
                      class="yp-table__selections"
                      @change="onSelectionActionChange"
                    >
                      <option value="">批量</option>
                      <option v-for="a in selectionActions" :key="a.key" :value="a.key">{{ a.text }}</option>
                    </select>
                  </div>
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
                    <div class="yp-table__cell-inner">
                    <span class="yp-table__title">{{ cell.title }}</span>
                    <span v-if="cell.sortable && leafColumnByKey(cell.key)" class="yp-table__header-actions">
                      <span
                        class="yp-table__sort"
                        :class="{
                          'yp-table__sort--asc': sortOrderForCol(cell.key) === 'asc',
                          'yp-table__sort--desc': sortOrderForCol(cell.key) === 'desc',
                        }"
                        @click.stop="onSort(leafColumnByKey(cell.key))"
                      >
                        <i class="yp-table__sort-caret yp-table__sort-caret--asc" />
                        <i class="yp-table__sort-caret yp-table__sort-caret--desc" />
                      </span>
                    </span>
                    <span
                      v-if="leafColumnByKey(cell.key) && isColResizable(leafColumnByKey(cell.key)) && hri === groupedHeaderRows.length - 1"
                      class="yp-table__resize-handle"
                      @mousedown.stop="onResizeStart(leafColumnByKey(cell.key), $event)"
                    />
                  </div>
                  </th>
                </tr>
              </template>
              <tr v-else :class="headerRowClass(0)" :style="resolveHeaderRowStyle(0)">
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
                  <div class="yp-table__selection-header">
                    <Checkbox
                      v-if="selectionType === 'checkbox' && !hideSelectAll"
                      :checked="allSelected"
                      :indeterminate="pagePartialSelected"
                      aria-label="Select all"
                      @change="onSelectAllCheckbox"
                    />
                    <select
                      v-if="selectionActions.length"
                      class="yp-table__selections"
                      @change="onSelectionActionChange"
                    >
                      <option value="">批量</option>
                      <option v-for="a in selectionActions" :key="a.key" :value="a.key">{{ a.text }}</option>
                    </select>
                  </div>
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
                        :ref="'filterTrigger-' + col.key"
                        @click.stop="toggleFilterPanel(col.key)"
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
                <td :colspan="colSpan" :style="{ height: virtualWindow.offsetTop + 'px' }" />
              </tr>
              <template v-for="entry in displayRows">
                <tr
                  :key="'row-' + String(viewRowKeys[entry.ri])"
                  :class="rowClass(entry.rowMeta.record, entry.ri)"
                  :style="resolveRowStyle(entry.rowMeta.record, entry.ri)"
                  :draggable="rowDraggableWhole"
                  @click="onRowClick(entry.rowMeta.record, entry.ri)"
                  @dblclick="onRowDblClick(entry.rowMeta.record, entry.ri, $event)"
                  @dragstart="onRowDragStart(entry.ri, $event)"
                  @dragover="onRowDragOver(entry.ri, $event)"
                  @drop="onRowDrop(entry.ri, $event)"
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
                      v-if="canExpand(entry.rowMeta.record, entry.ri)"
                      type="button"
                      class="yp-table__expand-btn"
                      :aria-expanded="expandedKeys.has(viewRowKeys[entry.ri])"
                      @click="toggleExpand(entry.rowMeta.record, entry.ri)"
                    >
                      <i
                        class="yp-table__expand-icon"
                        :class="{ 'yp-table__expand-icon--open': expandedKeys.has(viewRowKeys[entry.ri]) }"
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
                      :checked="selectedKeys.has(viewRowKeys[entry.ri])"
                      :disabled="!isSelectable(entry.rowMeta.record, sourceIndexOf(entry.rowMeta.record, entry.ri))"
                      @change="(checked) => toggleRow(entry.rowMeta.record, entry.ri, checked)"
                      @click.stop
                    />
                    <Radio
                      v-else
                      :checked="selectedKeys.has(viewRowKeys[entry.ri])"
                      :disabled="!isSelectable(entry.rowMeta.record, sourceIndexOf(entry.rowMeta.record, entry.ri))"
                      :name="radioGroupName"
                      @change="() => toggleRow(entry.rowMeta.record, entry.ri, true)"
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
                      @dragstart="onRowDragStart(entry.ri, $event)"
                      @dragend="onRowDragEnd"
                    />
                  </td>
                  <template v-for="(col, ci) in leafColumns">
                    <td
                      v-if="!cellSpanSkip(entry.ri, ci)"
                      :key="col.key"
                      class="yp-table__cell"
                      :class="tdClass(col, entry.rowMeta.record, entry.ri, ci)"
                      :style="tdStyle(col, entry.rowMeta.record, entry.ri, ci)"
                      :title="overflowTitle(entry.rowMeta.record, col, entry.ri)"
                      :rowspan="cellSpanRowspan(entry.ri, ci)"
                      :colspan="cellSpanColspan(entry.ri, ci)"
                      @click="onCellClick(entry.rowMeta.record, col, entry.ri, ci, $event)"
                      @dblclick="onCellDblClick(entry.rowMeta.record, col, entry.ri, ci, $event)"
                      @contextmenu="onCellContextMenu(entry.rowMeta.record, col, entry.ri, ci, $event)"
                    >
                      <div
                        class="yp-table__cell-inner"
                        :class="cellInnerEllipsisClass(col)"
                      >
                        <span
                          v-if="col.dragHandle"
                          class="yp-table__drag-handle"
                          draggable="true"
                          @dragstart.stop="onRowDragStart(entry.ri, $event)"
                          @dragend="onRowDragEnd"
                        />
                        <input
                          v-if="isCellEditingAt(entry.ri, col.key)"
                          ref="editInputRef"
                          type="text"
                          class="yp-table__edit-input"
                          :value="editDraft"
                          @input="onEditDraftInput"
                          @blur="commitCellEdit(entry.rowMeta.record, col, entry.ri)"
                          @keydown="onEditKeydown(entry.rowMeta.record, col, entry.ri, $event)"
                          @click.stop
                        />
                        <template v-else>
                          <div
                            v-if="isTreeColumn(col)"
                            class="yp-table__tree-indent"
                            :style="treeIndentStyle(entry.rowMeta.depth)"
                          >
                            <button
                              v-if="entry.rowMeta.hasChildren"
                              type="button"
                              class="yp-table__tree-expand-btn"
                              :aria-expanded="treeExpandedKeys.has(entry.rowMeta.key)"
                              @click.stop="toggleTreeExpand(entry.rowMeta)"
                            >
                              <i
                                class="yp-table__expand-icon"
                                :class="{ 'yp-table__expand-icon--open': treeExpandedKeys.has(entry.rowMeta.key) }"
                              />
                            </button>
                            <span v-else class="yp-table__tree-expand-placeholder" />
                          </div>
                          <template v-if="col.type === 'index'">
                            {{ resolveIndexValue(entry.ri, col, pageInfo.page, pageInfo.pageSize) }}
                          </template>
                          <slot
                            v-else
                            :name="`cell-${col.key}`"
                            :text="getTableCellValue(entry.rowMeta.record, col)"
                            :value="getTableCellValue(entry.rowMeta.record, col)"
                            :record="entry.rowMeta.record"
                            :row="entry.rowMeta.record"
                            :index="sourceIndexOf(entry.rowMeta.record, entry.ri)"
                            :column="col.raw"
                          >
                            <span
                              v-if="cellEditableAt(entry.ri, col, entry.rowMeta.record)"
                              class="yp-table__edit-trigger"
                            >
                              <CellContent :content="cellContent(entry.rowMeta.record, col, entry.ri)" />
                            </span>
                            <CellContent
                              v-else
                              :content="cellContent(entry.rowMeta.record, col, entry.ri)"
                            />
                          </slot>
                        </template>
                      </div>
                    </td>
                  </template>
                </tr>
                <tr
                  v-if="expandEnabled && expandedKeys.has(viewRowKeys[entry.ri])"
                  :key="'exp-' + String(viewRowKeys[entry.ri])"
                  class="yp-table__expand-row"
                >
                  <td :colspan="colSpan" class="yp-table__expand-cell">
                    <slot
                      name="expandedRow"
                      :record="entry.rowMeta.record"
                      :row="entry.rowMeta.record"
                      :index="sourceIndexOf(entry.rowMeta.record, entry.ri)"
                    >
                      <slot
                        name="expand"
                        :record="entry.rowMeta.record"
                        :row="entry.rowMeta.record"
                        :index="sourceIndexOf(entry.rowMeta.record, entry.ri)"
                      />
                    </slot>
                  </td>
                </tr>
              </template>
              <tr
                v-if="virtualActive && virtualWindow.offsetBottom > 0"
                class="yp-table__virtual-spacer"
                aria-hidden="true"
              >
                <td :colspan="colSpan" :style="{ height: virtualWindow.offsetBottom + 'px' }" />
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
                      <Empty :description="emptyLabel" :image="Empty.PRESENTED_IMAGE_SIMPLE" />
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
        :show-size-changer="paginationObj && paginationObj.showSizeChanger !== false"
        :show-quick-jumper="!!(paginationObj && paginationObj.showQuickJumper)"
        :disabled="!!(paginationObj && paginationObj.disabled)"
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
            :checked="draftFilterHas(openFilterKey, opt.value)"
            @change="(v) => onFilterItemChange(opt.value, v)"
            @click.native.stop
          />
          <span>{{ opt.text != null ? opt.text : opt.label }}</span>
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

<script>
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
  resolveTableSticky,
  resolveTableStripe,
  resolveTableTreeIndent,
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
} from 'yp-shared'
import { Spin } from '../spin'
import { Checkbox } from '../checkbox'
import { Pagination } from '../pagination'
import { Empty } from '../empty'
import { Radio } from '../radio'

const CellContent = {
  functional: true,
  name: 'YpTableCellContent',
  props: { content: { required: true } },
  render(h, ctx) {
    const c = ctx.props.content
    if (c == null || c === '') return null
    if (isPrimitiveCell(c)) return formatCellDisplay(c)
    return c
  },
}

export default {
  name: 'YpTable',
  components: { Spin, Checkbox, Pagination, CellContent, Empty, Radio },
  props: {
    columns: { type: Array, default: () => [] },
    dataSource: Array,
    data: Array,
    rowKey: { type: [String, Function], default: 'key' },
    bordered: Boolean,
    border: Boolean,
    stripe: Boolean,
    striped: Boolean,
    size: { type: String, default: undefined },
    loading: Boolean,
    emptyText: String,
    empty: String,
    rowSelection: [Boolean, Object],
    selectedRowKeys: Array,
    defaultSelectedRowKeys: Array,
    showHeader: { type: Boolean, default: true },
    maxHeight: [Number, String],
    height: [Number, String],
    scroll: Object,
    tableLayout: String,
    sticky: [Boolean, Object],
    highlightCurrentRow: Boolean,
    hover: { type: Boolean, default: true },
    hoverable: Boolean,
    pagination: { type: [Object, Boolean], default: false },
    rowClassName: [String, Function],
    currentRowKey: [String, Number],
    defaultSort: Object,
    expandable: [Boolean, Object],
    expandedRowKeys: Array,
    defaultExpandedRowKeys: Array,
    defaultExpandAllRows: { type: Boolean, default: undefined },
    defaultExpandAll: { type: Boolean, default: undefined },
    className: String,
    customClass: String,
    rowStyle: [Object, Function],
    cellClassName: [String, Function],
    cellStyle: [Object, Function],
    headerRowClassName: [String, Function],
    headerRowStyle: [Object, Function],
    headerCellClassName: [String, Function],
    headerCellStyle: [Object, Function],
    showSummary: Boolean,
    sumText: String,
    summaryMethod: Function,
    summary: [Array, Object],
    footData: Array,
    footer: [Array, Function],
    spanMethod: Function,
    indent: Number,
    indentSize: Number,
    lazy: Boolean,
    treeLazy: Boolean,
    load: Function,
    loadData: Function,
    onLoad: Function,
    treeProps: Object,
    tree: Object,
    childrenKey: String,
    childrenColumnName: String,
    selectOnIndeterminate: Boolean,
    sortDirections: [Array, Object],
    showOverflowTooltip: [Boolean, Object],
    defaultCheckedRowKeys: Array,
    checkedRowKeys: Array,
    dragSort: [Boolean, String],
    rowDraggable: Boolean,
    columnDraggable: Boolean,
    sortOnRowDraggable: Boolean,
    virtual: [Boolean, Object],
    virtualScroll: [Boolean, Object],
    virtualized: [Boolean, Object],
    virtualTable: [Boolean, Object],
    rowHeight: Number,
    estimatedRowHeight: Number,
    overscanRowCount: Number,
    editable: [Boolean, Object],
    editableRowKeys: Array,
    editableCellState: Function,
    onDragSort: Function,
    components: Object,
  },
  emits: [
    'update:selectedRowKeys',
    'selectionChange',
    'sortChange',
    'filterChange',
    'update:expandedRowKeys',
    'expandChange',
    'update:currentRowKey',
    'currentChange',
    'rowClick',
    'rowDblclick',
    'cellClick',
    'cellDblclick',
    'cellContextmenu',
    'headerClick',
    'headerContextmenu',
    'headerDragend',
    'scroll',
    'select',
    'select-all',
    'change',
    'dragSort',
    'columnsChange',
    'update:columns',
    'editChange',
    'cellEdit',
    'rowEdit',
  ],
  data() {
    return {
      sorts: [],
      sortKey: null,
      sortOrder: null,
      sortInitialized: false,
      selectedKeys: new Set(),
      expandedKeys: new Set(),
      treeExpandedKeys: new Set(),
      lazyLoadedKeys: new Set(),
      treeExpandInitialized: false,
      expandInitialized: false,
      localData: [],
      columnWidths: new Map(),
      resizing: null,
      currentKey: this.currentRowKey != null ? this.currentRowKey : null,
      innerPage: 1,
      innerPageSize: 10,
      activeFilters: {},
      draftFilters: {},
      openFilterKey: null,
      filterPanelPos: { top: 0, left: 0 },
      radioGroupName: 'yp-table-radio-' + Math.random().toString(36).slice(2, 8),
      pingLeft: false,
      pingRight: false,
      emptyImageSimple: Empty.PRESENTED_IMAGE_SIMPLE,
      localColumns: [],
      scrollTop: 0,
      viewportHeight: 0,
      editingKey: null,
      editDraft: '',
      dragRowIndex: null,
      dragOverRowIndex: null,
      dragColIndex: null,
      dragOverColIndex: null,
    }
  },
  computed: {
    effectiveColumns() {
      return this.localColumns.length > 0 ? this.localColumns : this.columns || []
    },
    grouped() {
      return normalizeGroupedColumns(this.effectiveColumns)
    },
    leafColumns() {
      return this.grouped.leafColumns
    },
    openFilterColumn() {
      if (!this.openFilterKey) return null
      return this.leafColumns.find((c) => c.key === this.openFilterKey) || null
    },
    filterPanelStyle() {
      return {
        position: 'fixed',
        top: this.filterPanelPos.top + 'px',
        left: this.filterPanelPos.left + 'px',
        zIndex: 1100,
      }
    },
    groupedHeaderRows() {
      return this.grouped.headerRows
    },
    headerRowCount() {
      return Math.max(1, this.groupedHeaderRows.length || 1)
    },
    borderedEnabled() {
      return resolveTableBordered(this.$props)
    },
    childrenKeyResolved() {
      return resolveChildrenKey(this.$props)
    },
    treeIndent() {
      return resolveTableTreeIndent(this.$props)
    },
    treeLazyEnabled() {
      return this.lazy === true || this.treeLazy === true
    },
    summaryVisible() {
      return resolveShowSummary(this.$props)
    },
    footRows() {
      return resolveFootData(this.$props)
    },
    selectOnIndeterminateEnabled() {
      return resolveSelectOnIndeterminate(this.$props)
    },
    treeColumnKey() {
      const marked = this.leafColumns.find((c) => c.treeNode)
      if (marked) return marked.key
      const first = this.leafColumns.find((c) => c.type !== 'index')
      return first ? first.key : (this.leafColumns[0] && this.leafColumns[0].key)
    },
    selectionActions() {
      const sel = this.resolvedSelection
      if (typeof sel !== 'object' || !sel.selections) return []
      if (sel.selections === true) {
        return [
          { key: 'all', text: '全选本页' },
          { key: 'invert', text: '反选本页' },
        ]
      }
      return Array.isArray(sel.selections) ? sel.selections : []
    },
    resolvedSelection() {
      return resolveTableSelectionFromColumns(this.columns, this.rowSelection)
    },
    expandableCfg() {
      return resolveTableExpandable(this.$props)
    },
    expandEnabled() {
      return this.expandableCfg != null
    },
    rawData() {
      return resolveTableData(this.$props)
    },
    emptyLabel() {
      return resolveTableEmptyText(this.$props)
    },
    emptyTextResolved() {
      return this.emptyLabel
    },
    headerVisible() {
      return resolveTableShowHeader(this.$props)
    },
    stripeEnabled() {
      return resolveTableStripe(this.$props)
    },
    fixedEdges() {
      return resolveFixedEdgeKeys(this.leafColumns)
    },
    hasFixedLeft() {
      return tableHasFixedLeft(this.leafColumns, this.selectionFixed, this.expandFixed)
    },
    hasFixedRight() {
      return tableHasFixedRight(this.leafColumns, this.selectionFixed)
    },
    rootClass() {
      const base = tableClassName(this.$props, undefined, {
        pingLeft: this.pingLeft,
        pingRight: this.pingRight,
        hasFixedLeft: this.hasFixedLeft,
        hasFixedRight: this.hasFixedRight,
      })
      return this.virtualActive ? base + ' yp-table--virtual' : base
    },
    scrollY() {
      return resolveTableScrollY(this.$props)
    },
    virtualMeta() {
      return resolveVirtualEnabled(this.$props, this.viewRowMeta.length)
    },
    virtualActive() {
      return this.virtualMeta.enabled && Boolean(this.scrollY)
    },
    virtualRowHeight() {
      return this.virtualMeta.rowHeight
    },
    virtualWindow() {
      if (!this.virtualActive) {
        const n = this.viewRowMeta.length
        return {
          start: 0,
          end: n,
          offsetTop: 0,
          offsetBottom: 0,
          totalHeight: n * this.virtualRowHeight,
          rowHeight: this.virtualRowHeight,
        }
      }
      const cfg = this.virtualMeta.config
      return computeVirtualWindow({
        scrollTop: this.scrollTop,
        viewportHeight: this.viewportHeight || 1,
        rowCount: this.viewRowMeta.length,
        rowHeight: this.virtualRowHeight,
        overscan: (cfg && (cfg.overscan != null ? cfg.overscan : cfg.bufferSize)) || undefined,
      })
    },
    displayRows() {
      const all = this.viewRowMeta
      if (!this.virtualActive) {
        return all.map(function (rowMeta, ri) {
          return { rowMeta: rowMeta, ri: ri }
        })
      }
      const w = this.virtualWindow
      const out = []
      for (let i = 0; i < w.end - w.start; i++) {
        out.push({ rowMeta: all[w.start + i], ri: w.start + i })
      }
      return out
    },
    dragSortMode() {
      return resolveDragSortMode(this.$props)
    },
    hasDragColumn() {
      return this.leafColumns.some(function (c) {
        return c.dragHandle
      })
    },
    showInjectedDragColumn() {
      return (
        this.dragSortMode.rowHandler &&
        this.dragSortMode.row &&
        !this.hasDragColumn
      )
    },
    rowDraggableWhole() {
      return this.dragSortMode.row && !this.dragSortMode.rowHandler
    },
    colDragEnabled() {
      return this.dragSortMode.col
    },
    scrollXValue() {
      return resolveTableScrollX(this.$props)
    },
    selectionEnabled() {
      return Boolean(this.resolvedSelection)
    },
    selectionType() {
      return typeof this.resolvedSelection === 'object' && this.resolvedSelection.type === 'radio'
        ? 'radio'
        : 'checkbox'
    },
    hideSelectAll() {
      return typeof this.resolvedSelection === 'object' && this.resolvedSelection.hideSelectAll === true
    },
    selectionWidth() {
      if (typeof this.resolvedSelection === 'object' && this.resolvedSelection.columnWidth != null) {
        return this.resolvedSelection.columnWidth
      }
      return 48
    },
    selectionFixed() {
      if (typeof this.resolvedSelection !== 'object' || !this.resolvedSelection.fixed) return false
      const f = this.resolvedSelection.fixed
      if (f === true || f === 'left' || f === 'start') return 'left'
      if (f === 'right' || f === 'end') return 'right'
      return false
    },
    selectionColStyle() {
      const w = this.selectionWidth
      return { width: typeof w === 'number' ? w + 'px' : String(w) }
    },
    selectionFixedClass() {
      return this.selectionFixed ? 'yp-table__cell--fixed-' + this.selectionFixed : undefined
    },
    stickyHeaderEnabled() {
      return resolveTableSticky(this.$props)
    },
    stickyHeaderOffset() {
      const s = this.sticky
      if (s && typeof s === 'object' && typeof s.offsetHeader === 'number') return s.offsetHeader
      return 0
    },
    selectionBodyStyle() {
      const style = { ...this.selectionColStyle }
      if (this.selectionFixed === 'left') {
        style.position = 'sticky'
        const left =
          this.expandEnabled && this.expandFixed === 'left' ? Number(this.expandWidth) || 48 : 0
        style.left = left + 'px'
        style.zIndex = '3'
      } else if (this.selectionFixed === 'right') {
        style.position = 'sticky'
        style.right = '0'
        style.zIndex = '3'
      }
      return style
    },
    selectionHeadStyle() {
      const style = { ...this.selectionBodyStyle }
      if (this.stickyHeaderEnabled) {
        style.position = 'sticky'
        style.top = this.stickyHeaderOffset + 'px'
        style.zIndex = this.selectionFixed ? '4' : '3'
      }
      return style
    },
    expandWidth() {
      return (this.expandableCfg && this.expandableCfg.columnWidth) || 48
    },
    expandColStyle() {
      const w = this.expandWidth
      return { width: typeof w === 'number' ? w + 'px' : String(w) }
    },
    expandFixed() {
      const f = this.expandableCfg && this.expandableCfg.fixed
      if (!f) return false
      if (f === true || f === 'left' || f === 'start') return 'left'
      if (f === 'right' || f === 'end') return 'right'
      return false
    },
    expandFixedClass() {
      return this.expandFixed ? 'yp-table__cell--fixed-' + this.expandFixed : undefined
    },
    expandBodyStyle() {
      const style = { ...this.expandColStyle }
      if (this.expandFixed === 'left') {
        style.position = 'sticky'
        style.left = '0'
        style.zIndex = '3'
      }
      return style
    },
    expandHeadStyle() {
      const style = { ...this.expandBodyStyle }
      if (this.stickyHeaderEnabled) {
        style.position = 'sticky'
        style.top = this.stickyHeaderOffset + 'px'
        style.zIndex = this.expandFixed ? '4' : '3'
      }
      return style
    },
    fixedOffsets() {
      return buildFixedColumnOffsets(this.leafColumns, {
        selectionWidth:
          (this.selectionEnabled ? Number(this.selectionWidth) || 48 : 0) +
          (this.expandEnabled ? Number(this.expandWidth) || 48 : 0),
        selectionFixed: this.selectionFixed || this.expandFixed,
      })
    },
    controlledSelectedKeys() {
      return resolveSelectedRowKeysProp(this.$props).controlled
    },
    defaultSelectedKeys() {
      return resolveSelectedRowKeysProp(this.$props).defaultKeys
    },
    flattenedAll() {
      return flattenTableTreeRows(this.localData, {
        childrenKey: this.childrenKeyResolved,
        expandedKeys: [...this.treeExpandedKeys],
        rowKey: this.rowKey,
        lazy: this.treeLazyEnabled,
        loadedKeys: [...this.lazyLoadedKeys],
      })
    },
    indexedData() {
      return this.flattenedAll
    },
    filteredIndexed() {
      const filtered = filterTableData(
        this.indexedData.map((x) => x.record),
        this.leafColumns,
        this.activeFilters,
      )
      const set = new Set(filtered)
      return this.indexedData.filter((x) => set.has(x.record))
    },
    sortSpecs() {
      const specs = []
      for (const s of this.sorts) {
        const col = this.leafColumns.find((c) => c.key === s.key)
        if (!col || col.remoteSort) continue
        const dataIndex = col.dataIndex != null ? col.dataIndex : col.key
        if (!dataIndex) continue
        specs.push({
          dataIndex,
          order: s.order,
          sorter: col.sorter,
          sortBy: col.sortBy,
          multiple: s.multiple != null ? s.multiple : col.multiple,
        })
      }
      return specs
    },
    sortedIndexed() {
      if (!this.sortSpecs.length) return this.filteredIndexed
      const records = multiSortTableData(
        this.filteredIndexed.map((x) => x.record),
        this.sortSpecs,
      )
      const used = new Set()
      const out = []
      for (const record of records) {
        const found = this.filteredIndexed.find((x) => x.record === record && !used.has(String(x.key)))
        if (found) {
          used.add(String(found.key))
          out.push(found)
        }
      }
      return out.length ? out : this.filteredIndexed
    },
    paginationObj() {
      return this.pagination && this.pagination !== false ? this.pagination : null
    },
    pageInfo() {
      if (!this.paginationObj) {
        return {
          rows: this.sortedIndexed,
          page: 1,
          pageSize: this.sortedIndexed.length || 10,
          total: this.sortedIndexed.length,
          enabled: false,
        }
      }
      const page = this.paginationObj.current || this.paginationObj.page || this.innerPage
      const pageSize = this.paginationObj.pageSize || this.innerPageSize
      const total =
        this.paginationObj.total != null ? this.paginationObj.total : this.sortedIndexed.length
      const local =
        this.paginationObj.total == null || this.paginationObj.total === this.sortedIndexed.length
      const rows = local
        ? this.sortedIndexed.slice((page - 1) * pageSize, page * pageSize)
        : this.sortedIndexed
      return { rows, page, pageSize, total, enabled: true }
    },
    hidePagination() {
      return (
        !!(this.paginationObj && this.paginationObj.hideOnSinglePage) &&
        this.pageInfo.total <= this.pageInfo.pageSize
      )
    },
    viewRowMeta() {
      return this.pageInfo.rows
    },
    viewRows() {
      return this.viewRowMeta.map((x) => x.record)
    },
    viewRowKeys() {
      return this.viewRowMeta.map((x) => x.key)
    },
    viewSourceIndexes() {
      return this.viewRowMeta.map((x) => x.sourceIndex)
    },
    cellSpanMap() {
      return computeCellSpans(this.viewRows, this.leafColumns, this.spanMethod)
    },
    summaryCells() {
      if (!this.summaryVisible) return null
      const rows = this.viewRows.length ? this.viewRows : this.rawData
      return computeTableSummary(this.leafColumns, rows, {
        showSummary: this.showSummary,
        sumText: this.sumText,
        summaryMethod: this.summaryMethod,
        summary: this.summary,
      })
    },
    colSpan() {
      return (
        this.leafColumns.length +
        (this.selectionEnabled ? 1 : 0) +
        (this.expandEnabled ? 1 : 0) +
        (this.showInjectedDragColumn ? 1 : 0)
      )
    },
    pageSelectableKeys() {
      return this.pageInfo.rows
        .filter((x) => isRowSelectable(x.record, x.sourceIndex, this.resolvedSelection))
        .map((x) => x.key)
    },
    pageSelectable() {
      return this.pageInfo.rows.filter((x) =>
        isRowSelectable(x.record, x.sourceIndex, this.resolvedSelection),
      )
    },
    allSelected() {
      const keys = this.pageSelectableKeys
      return keys.length > 0 && keys.every((k) => this.selectedKeys.has(k))
    },
    pagePartialSelected() {
      const keys = this.pageSelectableKeys
      if (!keys.length) return false
      const n = keys.filter((k) => this.selectedKeys.has(k)).length
      return n > 0 && n < keys.length
    },
    scrollStyle() {
      const style = {}
      const y = resolveTableScrollY(this.$props)
      const x = resolveTableScrollX(this.$props)
      if (y) {
        style.maxHeight = y
        style.overflowY = 'auto'
      }
      if (x) style.overflowX = 'auto'
      return style
    },
    tableStyle() {
      const style = {}
      const x = resolveTableScrollX(this.$props)
      style.tableLayout = this.tableLayout || (x ? 'fixed' : 'auto')
      if (x && x !== 'max-content') style.width = x
      if (x === 'max-content') style.minWidth = 'max-content'
      return style
    },
  },
  watch: {
    columns: {
      handler() {
        this.localColumns = []
      },
    },
    virtualActive() {
      var self = this
      this.$nextTick(function () {
        self.updateViewportMetrics()
      })
    },
    rawData: {
      immediate: true,
      deep: true,
      handler(data) {
        this.localData = data.map((r) => ({ ...r }))
      },
    },
    leafColumns: {
      immediate: true,
      handler(cols) {
        this.activeFilters = { ...collectInitialColumnFilters(cols), ...this.activeFilters }
        if (this.sortInitialized) return
        const def = resolveDefaultSortFromProps(cols, this.defaultSort)
        if (!def) return
        this.sorts = [{ key: def.key, order: def.order, multiple: undefined }]
        this.sortKey = def.key
        this.sortOrder = def.order
        this.sortInitialized = true
      },
    },
    defaultExpandAll: {
      immediate: true,
      handler() {
        this.tryInitTreeExpandAll()
      },
    },
    defaultExpandAllRows: {
      immediate: true,
      handler() {
        this.tryInitTreeExpandAll()
      },
    },
    localData: {
      handler() {
        this.tryInitTreeExpandAll()
      },
    },
    controlledSelectedKeys: {
      immediate: true,
      handler(keys) {
        if (keys) this.selectedKeys = new Set(keys)
      },
    },
    defaultSelectedKeys: {
      immediate: true,
      handler(keys) {
        if (keys && this.selectedKeys.size === 0 && !this.controlledSelectedKeys) {
          this.selectedKeys = new Set(keys)
        }
      },
    },
    currentRowKey(k) {
      if (k !== undefined) this.currentKey = k
    },
    paginationObj: {
      immediate: true,
      handler(p) {
        if (!p) return
        if (p.current != null || p.page != null) this.innerPage = p.current || p.page || 1
        if (p.pageSize != null) this.innerPageSize = p.pageSize
      },
    },
    expandableCfg: {
      immediate: true,
      handler(cfg) {
        if (!cfg) return
        if (cfg.expandedRowKeys) {
          this.expandedKeys = new Set(cfg.expandedRowKeys)
          return
        }
        if (this.expandInitialized) return
        if (cfg.defaultExpandAllRows || cfg.defaultExpandAll) {
          this.expandedKeys = new Set(this.indexedData.map((x) => x.key))
          this.expandInitialized = true
          return
        }
        if (cfg.defaultExpandedRowKeys) {
          this.expandedKeys = new Set(cfg.defaultExpandedRowKeys)
          this.expandInitialized = true
        }
      },
    },
    indexedData: {
      handler(data) {
        const cfg = this.expandableCfg
        if (!cfg || this.expandInitialized || cfg.expandedRowKeys) return
        if (cfg.defaultExpandAllRows || cfg.defaultExpandAll) {
          this.expandedKeys = new Set(data.map((x) => x.key))
          this.expandInitialized = true
        }
      },
    },
    expandedRowKeys(keys) {
      if (keys) this.expandedKeys = new Set(keys)
    },
    scrollXValue() {
      this.$nextTick(this.updatePing)
    },
    sortedIndexed() {
      this.$nextTick(this.updatePing)
    },
    viewRowMeta() {
      this.$nextTick(this.updatePing)
    },
    leafColumns() {
      this.$nextTick(this.updatePing)
    },
  },
  mounted() {
    this.updatePing()
    this.updateViewportMetrics()
    this.$nextTick(function () {
      this.updatePing()
      this.updateViewportMetrics()
    }.bind(this))
    window.addEventListener('resize', this.updatePing)
    window.addEventListener('resize', this.updateViewportMetrics)
    window.addEventListener('resize', this.onFilterPanelReposition)
    window.addEventListener('scroll', this.onFilterPanelReposition, true)
    window.addEventListener('mousemove', this.onResizeMove)
    window.addEventListener('mouseup', this.onResizeEnd)
    document.addEventListener('pointerdown', this.onDocPointerDown, true)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updatePing)
    window.removeEventListener('resize', this.updateViewportMetrics)
    window.removeEventListener('resize', this.onFilterPanelReposition)
    window.removeEventListener('scroll', this.onFilterPanelReposition, true)
    window.removeEventListener('mousemove', this.onResizeMove)
    window.removeEventListener('mouseup', this.onResizeEnd)
    document.removeEventListener('pointerdown', this.onDocPointerDown, true)
  },
  methods: {
    getTableCellValue,
    resolveIndexValue,
    isSelectable(row, index) {
      return isRowSelectable(row, index, this.resolvedSelection)
    },
    sourceIndexOf(row, ri) {
      return this.viewSourceIndexes[ri] != null ? this.viewSourceIndexes[ri] : ri
    },
    leafColumnByKey(key) {
      return this.leafColumns.find((c) => c.key === key)
    },
    sortOrderForCol(key) {
      const s = this.sorts.find((x) => x.key === key)
      return s ? s.order : null
    },
    sortOrdersForCol(col) {
      return (
        col.sortOrders ||
        normalizeSortOrdersInput(this.sortDirections) || ['asc', 'desc', null]
      )
    },
    resolveStyleRecord(input, args) {
      if (!input) return undefined
      const res = typeof input === 'function' ? input.apply(null, args) : input
      if (!res || typeof res !== 'object') return undefined
      const out = {}
      for (const k of Object.keys(res)) {
        if (res[k] != null) out[k] = String(res[k])
      }
      return Object.keys(out).length ? out : undefined
    },
    resolveClassNames(input, args) {
      if (!input) return undefined
      const res = typeof input === 'function' ? input.apply(null, args) : input
      return res || undefined
    },
    canExpand(row, ri) {
      const fn = this.expandableCfg && this.expandableCfg.rowExpandable
      if (!fn) return true
      return fn(row, this.sourceIndexOf(row, ri)) !== false
    },
    isTreeColumn(col) {
      return col.key === this.treeColumnKey
    },
    treeIndentStyle(depth) {
      return depth > 0 ? { paddingLeft: depth * this.treeIndent + 'px' } : undefined
    },
    rowClass(row, ri) {
      const key = this.viewRowKeys[ri]
      const base = resolveRowClassName(row, this.sourceIndexOf(row, ri), this.rowClassName, {
        isCurrent: this.currentKey != null && this.currentKey === key,
        isSelected: key != null && this.selectedKeys.has(key),
        isStripe: this.stripeEnabled && ri % 2 === 1,
      })
      return [
        base,
        this.dragRowIndex === ri && 'yp-table__row--dragging',
        this.dragOverRowIndex === ri && 'yp-table__row--drag-over',
      ]
    },
    resolveRowStyle(row, ri) {
      const base = this.resolveStyleRecord(this.$props.rowStyle, [row, this.sourceIndexOf(row, ri)])
      if (this.virtualActive) {
        const h = { height: this.virtualRowHeight + 'px' }
        return base ? Object.assign({}, base, h) : h
      }
      return base
    },
    headerRowClass(index) {
      return this.resolveClassNames(this.headerRowClassName, [this.columns || [], index])
    },
    resolveHeaderRowStyle(index) {
      return this.resolveStyleRecord(this.$props.headerRowStyle, [this.columns || [], index])
    },
    thClass(col, ci) {
      const headerExtra = this.resolveClassNames(this.headerCellClassName, [col.raw, ci])
      return [
        'yp-table__cell--' + col.headerAlign,
        col.className,
        col.labelClassName,
        headerExtra,
        col.fixed && 'yp-table__cell--fixed-' + col.fixed,
        col.fixed === 'left' && col.key === this.fixedEdges.leftLastKey && 'yp-table__cell--fixed-left-last',
        col.fixed === 'right' && col.key === this.fixedEdges.rightFirstKey && 'yp-table__cell--fixed-right-first',
        col.sortable && 'yp-table__cell--sortable',
        this.sortOrderForCol(col.key) && 'yp-table__cell--sorted',
        this.colDragEnabled && 'yp-table__cell--col-draggable',
        this.dragColIndex === ci && 'yp-table__cell--col-dragging',
        this.dragOverColIndex === ci && 'yp-table__cell--col-drag-over',
      ]
    },
    groupThClass(cell, hri) {
      const ci = this.leafColumns.findIndex((c) => c.key === cell.key)
      const col = ci >= 0 ? this.leafColumns[ci] : undefined
      const headerExtra = col ? this.resolveClassNames(this.headerCellClassName, [col.raw, ci]) : undefined
      return [
        'yp-table__cell--' + cell.align,
        cell.className,
        headerExtra,
        cell.fixed && 'yp-table__cell--fixed-' + cell.fixed,
        cell.sortable && 'yp-table__cell--sortable',
        col && this.sortOrderForCol(col.key) && 'yp-table__cell--sorted',
        hri < this.groupedHeaderRows.length - 1 && 'yp-table__group-th--parent',
      ]
    },
    tdClass(col, row, ri, ci) {
      const cellExtra = this.resolveClassNames(this.cellClassName, [row, col.raw, ri, ci])
      const ellipsis = this.cellInnerEllipsisClass(col)
      const rowKey = this.viewRowKeys[ri]
      const editable =
        rowKey != null &&
        isTableCellEditable(this.$props, col, row, this.sourceIndexOf(row, ri), rowKey)
      return [
        'yp-table__cell--' + col.align,
        col.className,
        cellExtra,
        col.fixed && 'yp-table__cell--fixed-' + col.fixed,
        col.fixed === 'left' && col.key === this.fixedEdges.leftLastKey && 'yp-table__cell--fixed-left-last',
        col.fixed === 'right' && col.key === this.fixedEdges.rightFirstKey && 'yp-table__cell--fixed-right-first',
        ellipsis,
        this.sortOrderForCol(col.key) && 'yp-table__cell--sorted',
        editable && 'yp-table__cell--editable',
        rowKey != null &&
          this.isCellEditing(rowKey, col.key) &&
          'yp-table__cell--editing',
      ]
    },
    cellEditKey(rowKey, colKey) {
      return String(rowKey) + ':' + colKey
    },
    isCellEditing(rowKey, colKey) {
      return this.editingKey === this.cellEditKey(rowKey, colKey)
    },
    isCellEditingAt(ri, colKey) {
      const rowKey = this.viewRowKeys[ri]
      if (rowKey == null) return false
      return this.isCellEditing(rowKey, colKey)
    },
    cellEditableAt(ri, col, row) {
      const rowKey = this.viewRowKeys[ri]
      if (rowKey == null) return false
      return isTableCellEditable(this.$props, col, row, this.sourceIndexOf(row, ri), rowKey)
    },
    onEditDraftInput(e) {
      this.editDraft = e.target.value
    },
    cancelCellEdit() {
      this.editingKey = null
      this.editDraft = ''
    },
    onEditKeydown(row, col, ri, e) {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault()
        this.commitCellEdit(row, col, ri)
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        this.cancelCellEdit()
      }
    },
    startCellEdit(row, col, ri) {
      const rowKey = this.viewRowKeys[ri]
      if (rowKey == null) return
      if (!isTableCellEditable(this.$props, col, row, this.sourceIndexOf(row, ri), rowKey)) return
      this.editingKey = this.cellEditKey(rowKey, col.key)
      const v = getTableCellValue(row, col)
      this.editDraft = v == null ? '' : String(v)
      this.$nextTick(() => {
        const el = this.$refs.editInputRef
        const input = Array.isArray(el) ? el[0] : el
        if (input && input.focus) {
          input.focus()
          if (input.select) input.select()
        }
      })
    },
    commitCellEdit(row, col, ri) {
      const rowKey = this.viewRowKeys[ri]
      if (rowKey == null || !this.isCellEditing(rowKey, col.key)) return
      const oldValue = getTableCellValue(row, col)
      const newValue = this.editDraft
      const ctx = {
        record: row,
        row: row,
        column: col.raw,
        rowIndex: this.sourceIndexOf(row, ri),
        columnIndex: this.leafColumns.indexOf(col),
        value: oldValue,
        newValue: newValue,
        newRowData: row,
      }
      this.$emit('editChange', ctx)
      this.$emit('cellEdit', ctx)
      if (col.editConfig && col.editConfig.onEdited) col.editConfig.onEdited(ctx)
      this.patchLocalCellValue(row, col, newValue)
      if (!col.editConfig || !col.editConfig.keepEditMode) this.editingKey = null
    },
    patchLocalCellValue(row, col, value) {
      const dataIndex = col.dataIndex != null ? col.dataIndex : col.key
      if (typeof dataIndex !== 'string') return
      const rowKey = getTableRowKey(row, 0, this.rowKey)
      const self = this
      this.localData = this.localData.map(function (r, i) {
        const k = getTableRowKey(r, i, self.rowKey)
        if (r !== row && String(k) !== String(rowKey)) return r
        const out = Object.assign({}, r)
        out[dataIndex] = value
        return out
      })
    },
    emitDragSort(ctx) {
      this.$emit('dragSort', ctx)
      if (this.onDragSort) this.onDragSort(ctx)
    },
    applyRowReorder(from, to, e) {
      const meta = this.viewRowMeta
      const records = meta.map(function (m) {
        return m.record
      })
      if (from < 0 || to < 0 || from >= records.length || to >= records.length) return
      const newRecords = reorderTableList(records, from, to)
      const fromKey = meta[from] && meta[from].key
      const toKey = meta[to] && meta[to].key
      if (fromKey != null && toKey != null) {
        const self = this
        const fi = this.localData.findIndex(function (r, i) {
          return String(getTableRowKey(r, i, self.rowKey)) === String(fromKey)
        })
        const ti = this.localData.findIndex(function (r, i) {
          return String(getTableRowKey(r, i, self.rowKey)) === String(toKey)
        })
        if (fi >= 0 && ti >= 0) {
          this.localData = reorderTableList(this.localData, fi, ti)
        }
      }
      const ctx = {
        sort: 'row',
        currentIndex: from,
        targetIndex: to,
        current: records[from],
        target: records[to],
        data: records,
        newData: newRecords,
        e: e,
      }
      this.emitDragSort(ctx)
    },
    applyColumnReorder(from, to, e) {
      const cols = this.localColumns.length
        ? this.localColumns.slice()
        : (this.columns || []).slice()
      const newCols = reorderTableList(cols, from, to)
      this.localColumns = newCols
      this.$emit('update:columns', newCols)
      this.$emit('columnsChange', newCols)
      const ctx = {
        sort: 'col',
        currentIndex: from,
        targetIndex: to,
        current: cols[from],
        target: cols[to],
        data: cols,
        newData: newCols,
        e: e,
      }
      this.emitDragSort(ctx)
    },
    onRowDragStart(ri, e) {
      if (!this.dragSortMode.row) return
      this.dragRowIndex = ri
      if (e.dataTransfer) {
        e.dataTransfer.setData('text/plain', String(ri))
        e.dataTransfer.effectAllowed = 'move'
      }
    },
    onRowDragOver(ri, e) {
      if (!this.dragSortMode.row) return
      e.preventDefault()
      this.dragOverRowIndex = ri
    },
    onRowDrop(ri, e) {
      if (!this.dragSortMode.row) return
      e.preventDefault()
      var from = this.dragRowIndex
      if (from == null && e.dataTransfer) {
        const raw = e.dataTransfer.getData('text/plain')
        const n = raw != null ? parseInt(raw, 10) : NaN
        from = Number.isFinite(n) ? n : null
      }
      this.onRowDragEnd()
      if (from == null || from === ri) return
      this.applyRowReorder(from, ri, e)
    },
    onRowDragEnd() {
      this.dragRowIndex = null
      this.dragOverRowIndex = null
    },
    onColDragStart(ci, e) {
      if (!this.colDragEnabled) return
      this.dragColIndex = ci
      if (e.dataTransfer) {
        e.dataTransfer.setData('text/plain', String(ci))
        e.dataTransfer.effectAllowed = 'move'
      }
    },
    onColDragOver(ci, e) {
      if (!this.colDragEnabled) return
      e.preventDefault()
      this.dragOverColIndex = ci
    },
    onColDrop(ci, e) {
      if (!this.colDragEnabled) return
      e.preventDefault()
      var from = this.dragColIndex
      if (from == null && e.dataTransfer) {
        const raw = e.dataTransfer.getData('text/plain')
        const n = raw != null ? parseInt(raw, 10) : NaN
        from = Number.isFinite(n) ? n : null
      }
      this.onColDragEnd()
      if (from == null || from === ci) return
      this.applyColumnReorder(from, ci, e)
    },
    onColDragEnd() {
      this.dragColIndex = null
      this.dragOverColIndex = null
    },
    updateViewportMetrics() {
      const el = this.$refs.scrollRef
      if (!el) return
      this.viewportHeight = el.clientHeight
      this.scrollTop = el.scrollTop
    },
    colgroupStyle(col) {
      const override = this.columnWidths.get(col.key)
      if (override != null) return { width: override + 'px' }
      if (col.width) return { width: typeof col.width === 'number' ? col.width + 'px' : col.width }
      return undefined
    },
    updatePing() {
      const el = this.$refs.scrollRef
      if (!el) {
        this.pingLeft = false
        this.pingRight = false
        return
      }
      const scrollLeft = el.scrollLeft
      const scrollWidth = el.scrollWidth
      const clientWidth = el.clientWidth
      this.pingLeft = scrollLeft > 1
      this.pingRight = scrollLeft + clientWidth < scrollWidth - 1
    },
    onScroll(e) {
      this.updatePing()
      const el = e.target
      this.scrollTop = el.scrollTop
      this.viewportHeight = el.clientHeight
      this.$emit('scroll', { scrollLeft: el.scrollLeft, scrollTop: el.scrollTop })
      if (this.openFilterKey) this.closeFilterPanel()
    },
    thStyle(col) {
      const base = headerCellStickyStyle(col, this.fixedOffsets.get(col.key), {
        stickyHeader: this.stickyHeaderEnabled,
        offsetHeader: this.stickyHeaderOffset,
      })
      const headerExtra = this.resolveStyleRecord(this.headerCellStyle, [
        col.raw,
        this.leafColumns.indexOf(col),
      ])
      return headerExtra ? { ...(base || {}), ...headerExtra } : base
    },
    groupThStyle(cell) {
      const col = this.leafColumnByKey(cell.key)
      if (!col) return undefined
      return this.thStyle(col)
    },
    tdStyle(col, row, ri, ci) {
      const base = columnStyle(col, this.fixedOffsets.get(col.key))
      const cellExtra = this.resolveStyleRecord(this.cellStyle, [row, col.raw, ri, ci])
      return cellExtra ? { ...base, ...cellExtra } : base
    },
    cellInnerEllipsisClass(col) {
      return resolveShowOverflowTooltip(col, this.$props) || col.ellipsis
        ? 'yp-table__cell-inner--ellipsis'
        : undefined
    },
    cellContent(row, col, ri) {
      return renderTableCellText(row, col, this.sourceIndexOf(row, ri))
    },
    overflowTitle(row, col, ri) {
      if (!resolveShowOverflowTooltip(col, this.$props)) return undefined
      const v = this.cellContent(row, col, ri)
      return isPrimitiveCell(v) ? formatCellDisplay(v) : undefined
    },
    cellSpanSkip(ri, ci) {
      const span = this.cellSpanMap.get(ri + ':' + ci)
      return span && span.skip === true
    },
    cellSpanRowspan(ri, ci) {
      const span = this.cellSpanMap.get(ri + ':' + ci)
      if (!span || span.skip) return undefined
      return span.rowspan > 1 ? span.rowspan : undefined
    },
    cellSpanColspan(ri, ci) {
      const span = this.cellSpanMap.get(ri + ':' + ci)
      if (!span || span.skip) return undefined
      return span.colspan > 1 ? span.colspan : undefined
    },
    formatSummaryCell(col, ci) {
      const cells = this.summaryCells
      if (!cells) return ''
      if (Array.isArray(cells)) return cells[ci] != null ? cells[ci] : ''
      const idx = col.dataIndex != null ? col.dataIndex : col.key
      if (typeof idx === 'string') return String(cells[idx] != null ? cells[idx] : '')
      return ''
    },
    formatFootCell(row, col) {
      const v = getTableCellValue(row, col)
      return isPrimitiveCell(v) ? formatCellDisplay(v) : String(v != null ? v : '')
    },
    isColResizable(col) {
      if (!this.borderedEnabled) return false
      if (col.resizable === false) return false
      return true
    },
    onSort(col) {
      const orders = this.sortOrdersForCol(col)
      const isMulti = col.multiple != null
      const current = this.sorts.find((s) => s.key === col.key)
      const next = toggleSortOrderWithOrders(current ? current.order : null, orders)
      if (isMulti) {
        const nextSorts = this.sorts.filter((s) => s.key !== col.key)
        if (next) nextSorts.push({ key: col.key, order: next, multiple: col.multiple })
        this.sorts = nextSorts
      } else {
        this.sorts = next ? [{ key: col.key, order: next, multiple: col.multiple }] : []
      }
      this.sortKey = this.sorts[0] ? this.sorts[0].key : null
      this.sortOrder = this.sorts[0] ? this.sorts[0].order : null
      this.$emit('sortChange', {
        key: this.sortKey,
        order: this.sortOrder,
        antOrder: toAntSortOrder(this.sortOrder),
      })
      this.emitChange()
    },
    hasFilter(key) {
      return ((this.activeFilters[key] && this.activeFilters[key].length) || 0) > 0
    },
    draftFilterHas(key, value) {
      const list = this.draftFilters[key] || this.activeFilters[key] || []
      return list.indexOf(value) !== -1
    },
    getFilterTriggerEl(key) {
      const ref = this.$refs['filterTrigger-' + key]
      if (!ref) return null
      return Array.isArray(ref) ? ref[0] : ref
    },
    updateFilterPanelPosition(key) {
      const el = this.getFilterTriggerEl(key)
      if (!el || !el.getBoundingClientRect) return
      const rect = el.getBoundingClientRect()
      const panelWidth = 180
      const left = Math.min(Math.max(8, rect.right - panelWidth), window.innerWidth - panelWidth - 8)
      this.filterPanelPos = { top: rect.bottom + 4, left: left }
    },
    toggleFilterPanel(key) {
      if (this.openFilterKey === key) {
        this.openFilterKey = null
        return
      }
      this.draftFilters = {
        ...this.draftFilters,
        [key]: [...(this.activeFilters[key] || [])],
      }
      this.openFilterKey = key
      this.$nextTick(() => this.updateFilterPanelPosition(key))
    },
    closeFilterPanel() {
      this.openFilterKey = null
    },
    onFilterPanelReposition() {
      if (this.openFilterKey) this.updateFilterPanelPosition(this.openFilterKey)
    },
    onDocPointerDown(e) {
      if (!this.openFilterKey) return
      const t = e.target
      if (!t) return
      const trigger = this.getFilterTriggerEl(this.openFilterKey)
      if (trigger && trigger.contains(t)) return
      const panel = document.querySelector('.yp-table__filter-panel')
      if (panel && panel.contains(t)) return
      this.closeFilterPanel()
    },
    toggleDraftFilter(col, value, checked) {
      const key = col.key
      const cur = new Set(this.draftFilters[key] || this.activeFilters[key] || [])
      if (!col.filterMultiple) {
        this.draftFilters = { ...this.draftFilters, [key]: checked ? [value] : [] }
        return
      }
      if (checked) cur.add(value)
      else cur.delete(value)
      this.draftFilters = { ...this.draftFilters, [key]: [...cur] }
    },
    onFilterItemClick(value) {
      const col = this.openFilterColumn
      const key = this.openFilterKey
      if (!col || !key) return
      this.toggleDraftFilter(col, value, !this.draftFilterHas(key, value))
    },
    onFilterItemChange(value, checked) {
      const col = this.openFilterColumn
      if (!col) return
      this.toggleDraftFilter(col, value, checked)
    },
    confirmFilter(key) {
      this.activeFilters = {
        ...this.activeFilters,
        [key]: [...(this.draftFilters[key] || [])],
      }
      this.openFilterKey = null
      this.innerPage = 1
      this.$emit('filterChange', { ...this.activeFilters })
      this.emitChange()
    },
    resetFilter(key) {
      this.draftFilters = { ...this.draftFilters, [key]: [] }
      this.activeFilters = { ...this.activeFilters, [key]: [] }
      this.openFilterKey = null
      this.$emit('filterChange', { ...this.activeFilters })
      this.emitChange()
    },
    emitSelection() {
      const keys = [...this.selectedKeys]
      const rows = findTableRowsByKeys(this.rawData, keys, this.rowKey)
      this.$emit('update:selectedRowKeys', keys)
      this.$emit('selectionChange', keys, rows)
      const sel = this.resolvedSelection
      if (typeof sel === 'object' && sel.onChange) sel.onChange(keys, rows)
    },
    onSelectAllCheckbox(isChecked) {
      if (this.selectOnIndeterminateEnabled && this.pagePartialSelected && isChecked) {
        this.toggleSelectAll(true)
        return
      }
      this.toggleSelectAll(isChecked)
    },
    onSelectionActionChange(e) {
      const key = e.target.value
      if (key) this.runSelectionAction(key)
      e.target.value = ''
    },
    toggleRow(row, pageIndex, isChecked) {
      const rawIndex = this.sourceIndexOf(row, pageIndex)
      if (!this.isSelectable(row, rawIndex)) return
      const k = this.viewRowKeys[pageIndex]
      if (this.selectionType === 'radio') {
        this.selectedKeys = isChecked ? new Set([k]) : new Set()
      } else {
        const next = new Set(this.selectedKeys)
        if (isChecked) next.add(k)
        else next.delete(k)
        this.selectedKeys = next
      }
      this.$emit('select', [...this.selectedKeys], row)
      this.emitSelection()
    },
    toggleSelectAll(isChecked) {
      const next = new Set(this.selectedKeys)
      const preserve =
        typeof this.resolvedSelection === 'object' &&
        (this.resolvedSelection.preserveSelectedRowKeys ||
          this.resolvedSelection.reserveSelection)
      this.pageSelectableKeys.forEach((k) => {
        if (isChecked) next.add(k)
        else if (!preserve) next.delete(k)
      })
      this.selectedKeys = next
      this.$emit('select-all', [...next])
      this.emitSelection()
    },
    runSelectionAction(key) {
      const custom = this.selectionActions.find((a) => a.key === key)
      if (custom && custom.onSelect) {
        custom.onSelect([...this.selectedKeys])
        return
      }
      if (key === 'all') this.toggleSelectAll(true)
      else if (key === 'invert') {
        const next = new Set(this.selectedKeys)
        this.pageSelectableKeys.forEach((k) => {
          if (next.has(k)) next.delete(k)
          else next.add(k)
        })
        this.selectedKeys = next
        this.emitSelection()
      }
    },
    toggleExpand(row, ri) {
      const k = this.viewRowKeys[ri]
      const next = new Set(this.expandedKeys)
      const expanded = !next.has(k)
      if (expanded) next.add(k)
      else next.delete(k)
      this.expandedKeys = next
      const keys = [...next]
      this.$emit('update:expandedRowKeys', keys)
      this.$emit('expandChange', keys, { key: k, expanded, row })
    },
    collectTreeKeysWithChildren(rows, acc) {
      if (!acc) acc = []
      const self = this
      rows.forEach(function (record, i) {
        const key = getTableRowKey(record, i, self.rowKey)
        const ch = record[self.childrenKeyResolved]
        if (Array.isArray(ch) && ch.length) {
          acc.push(key)
          self.collectTreeKeysWithChildren(ch, acc)
        } else if (self.treeLazyEnabled && record[self.childrenKeyResolved]) {
          acc.push(key)
        }
      })
      return acc
    },
    tryInitTreeExpandAll() {
      const expandAll = this.defaultExpandAll != null ? this.defaultExpandAll : this.defaultExpandAllRows
      if (this.treeExpandInitialized || !expandAll) return
      this.treeExpandedKeys = new Set(this.collectTreeKeysWithChildren(this.localData))
      this.treeExpandInitialized = true
    },
    mergeChildrenByKey(rows, targetKey, children) {
      const self = this
      return rows.map(function (record, i) {
        const key = getTableRowKey(record, i, self.rowKey)
        if (String(key) === String(targetKey)) {
          const out = { ...record }
          out[self.childrenKeyResolved] = children
          return out
        }
        const ch = record[self.childrenKeyResolved]
        if (Array.isArray(ch) && ch.length) {
          const out = { ...record }
          out[self.childrenKeyResolved] = self.mergeChildrenByKey(ch, targetKey, children)
          return out
        }
        return record
      })
    },
    toggleTreeExpand(rowMeta) {
      const k = rowMeta.key
      const next = new Set(this.treeExpandedKeys)
      const expanded = !next.has(k)
      if (expanded) {
        next.add(k)
        const ch = rowMeta.record[this.childrenKeyResolved]
        const hasLoaded = Array.isArray(ch) && ch.length > 0
        if (!hasLoaded && this.treeLazyEnabled) {
          const loader = this.load || this.loadData
          if (typeof loader === 'function') {
            const self = this
            loader(rowMeta.record, function (children) {
              self.localData = self.mergeChildrenByKey(self.localData, k, children)
              self.lazyLoadedKeys = new Set([...self.lazyLoadedKeys, k])
              if (self.onLoad) self.onLoad(rowMeta.record, children)
            })
          }
        }
      } else {
        next.delete(k)
      }
      this.treeExpandedKeys = next
    },
    onRowClick(row, ri) {
      this.$emit('rowClick', row, this.sourceIndexOf(row, ri))
      if (
        this.expandEnabled &&
        this.expandableCfg &&
        this.expandableCfg.expandRowByClick &&
        this.canExpand(row, ri)
      ) {
        this.toggleExpand(row, ri)
      }
      if (!this.highlightCurrentRow) return
      const oldKey = this.currentKey
      const oldRow =
        oldKey == null ? null : findTableRowsByKeys(this.rawData, [oldKey], this.rowKey)[0] || null
      this.currentKey = this.viewRowKeys[ri]
      this.$emit('update:currentRowKey', this.currentKey)
      this.$emit('currentChange', row, oldRow)
    },
    onRowDblClick(row, ri, event) {
      this.$emit('rowDblclick', row, this.sourceIndexOf(row, ri), event)
    },
    onCellClick(row, col, ri, ci, event) {
      this.$emit('cellClick', row, col, getTableCellValue(row, col), event)
      if (
        (col.editConfig && col.editConfig.defaultEditable) ||
        (col.editConfig && col.editConfig.keepEditMode)
      ) {
        this.startCellEdit(row, col, ri)
      }
    },
    onCellDblClick(row, col, ri, ci, event) {
      this.$emit('cellDblclick', row, col, getTableCellValue(row, col), event)
      this.startCellEdit(row, col, ri)
    },
    onCellContextMenu(row, col, ri, ci, event) {
      this.$emit('cellContextmenu', row, col, getTableCellValue(row, col), event)
    },
    onLeafHeaderClick(col, ci, event) {
      if (col.sortable) this.onSort(col)
      this.$emit('headerClick', col, event)
    },
    onLeafHeaderContextMenu(col, ci, event) {
      this.$emit('headerContextmenu', col, event)
    },
    onHeaderCellClick(cell, hri, event) {
      const col = this.leafColumnByKey(cell.key)
      if (col && cell.sortable) this.onSort(col)
      if (col) this.$emit('headerClick', col, event)
    },
    onHeaderContextMenu(cell, hri, event) {
      const col = this.leafColumnByKey(cell.key)
      if (col) this.$emit('headerContextmenu', col, event)
    },
    parseColWidth(col) {
      const override = this.columnWidths.get(col.key)
      if (override != null) return override
      const w = col.width
      if (typeof w === 'number') return w
      if (typeof w === 'string') {
        const n = parseFloat(w)
        return Number.isFinite(n) ? n : 120
      }
      return 120
    },
    onResizeStart(col, event) {
      this.resizing = {
        key: col.key,
        startX: event.clientX,
        startW: this.parseColWidth(col),
        col,
      }
    },
    onResizeMove(event) {
      const r = this.resizing
      if (!r) return
      const delta = event.clientX - r.startX
      const nextW = Math.max(40, r.startW + delta)
      const map = new Map(this.columnWidths)
      map.set(r.key, nextW)
      this.columnWidths = map
    },
    onResizeEnd(event) {
      const r = this.resizing
      if (!r) return
      const newW = this.columnWidths.get(r.key) != null ? this.columnWidths.get(r.key) : r.startW
      this.$emit('headerDragend', newW, r.startW, r.col, event)
      this.resizing = null
      this.$nextTick(this.updatePing)
    },
    onPageChange(page, pageSize) {
      this.innerPage = page
      this.innerPageSize = pageSize
      if (this.paginationObj) {
        if (this.paginationObj.onChange) this.paginationObj.onChange(page, pageSize)
        if (this.paginationObj.onShowSizeChange) this.paginationObj.onShowSizeChange(page, pageSize)
      }
      this.emitChange()
    },
    emitChange() {
      this.$emit('change', {
        pagination: { current: this.pageInfo.page, pageSize: this.pageInfo.pageSize },
        sorter: { key: this.sortKey, order: this.sortOrder },
        filters: { ...this.activeFilters },
      })
    },
    clearFilter(columnKeys) {
      if (!columnKeys || !columnKeys.length) {
        this.activeFilters = {}
        this.draftFilters = {}
      } else {
        const next = { ...this.activeFilters }
        const draft = { ...this.draftFilters }
        columnKeys.forEach((k) => {
          delete next[k]
          delete draft[k]
        })
        this.activeFilters = next
        this.draftFilters = draft
      }
      this.$emit('filterChange', { ...this.activeFilters })
      this.emitChange()
    },
    clearSelection() {
      this.selectedKeys = new Set()
      this.emitSelection()
    },
    clearSort() {
      this.sorts = []
      this.sortKey = null
      this.sortOrder = null
      this.emitChange()
    },
    getSelectionRows() {
      return findTableRowsByKeys(this.rawData, [...this.selectedKeys], this.rowKey)
    },
    toggleRowSelection(row, selected) {
      const idx = this.rawData.indexOf(row)
      const key = getTableRowKey(row, idx < 0 ? 0 : idx, this.rowKey)
      const isOn = selected != null ? selected : !this.selectedKeys.has(key)
      const next = new Set(this.selectedKeys)
      if (isOn) next.add(key)
      else next.delete(key)
      this.selectedKeys = next
      this.emitSelection()
    },
    toggleAllSelection(selected) {
      this.toggleSelectAll(selected != null ? selected : !this.allSelected)
    },
    toggleRowExpansion(row, expanded) {
      const idx = this.rawData.indexOf(row)
      const key = getTableRowKey(row, idx < 0 ? 0 : idx, this.rowKey)
      const next = new Set(this.expandedKeys)
      const will = expanded != null ? expanded : !next.has(key)
      if (will) next.add(key)
      else next.delete(key)
      this.expandedKeys = next
      let tree = new Set(this.treeExpandedKeys)
      if (will) tree.add(key)
      else tree.delete(key)
      this.treeExpandedKeys = tree
      this.$emit('update:expandedRowKeys', [...next])
    },
    setCurrentRow(row) {
      if (!row) {
        this.currentKey = null
        this.$emit('update:currentRowKey', null)
        return
      }
      const idx = this.rawData.indexOf(row)
      const key = getTableRowKey(row, idx < 0 ? 0 : idx, this.rowKey)
      this.currentKey = key
      this.$emit('update:currentRowKey', key)
    },
    sort(prop, order) {
      const col = this.leafColumns.find((c) => c.key === prop || c.dataIndex === prop)
      if (!col) return
      const o = order === 'asc' || order === 'desc' ? order : 'asc'
      this.sorts = [{ key: col.key, order: o, multiple: col.multiple }]
      this.sortKey = col.key
      this.sortOrder = o
      this.emitChange()
    },
    scrollTo(options) {
      const el = this.$refs.scrollRef
      if (!el) return
      if (options && options.top != null) el.scrollTop = options.top
      if (options && options.left != null) el.scrollLeft = options.left
      this.updateViewportMetrics()
    },
    scrollToRow(index) {
      const el = this.$refs.scrollRef
      if (!el) return
      const rh = this.virtualRowHeight
      el.scrollTop = Math.max(0, index * rh)
      this.updateViewportMetrics()
    },
    setScrollTop(v) {
      if (this.$refs.scrollRef) this.$refs.scrollRef.scrollTop = v
    },
    setScrollLeft(v) {
      if (this.$refs.scrollRef) this.$refs.scrollRef.scrollLeft = v
    },
    doLayout() {
      this.$nextTick(this.updatePing)
    },
    expandAll() {
      this.treeExpandedKeys = new Set(this.collectTreeKeysWithChildren(this.localData))
    },
    foldAll() {
      this.treeExpandedKeys = new Set()
    },
  },
}
</script>
