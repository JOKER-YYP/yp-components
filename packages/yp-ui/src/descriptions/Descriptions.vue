<template>
  <div :class="classes">
    <div
      v-if="title || extra || $slots.title || $slots.extra"
      class="yp-descriptions__header"
    >
      <div v-if="title || $slots.title" class="yp-descriptions__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="extra || $slots.extra" class="yp-descriptions__extra">
        <slot name="extra">{{ extra }}</slot>
      </div>
    </div>

    <table class="yp-descriptions__table" :style="tableStyle">
      <colgroup>
        <col
          v-for="i in columnResolved * 2"
          :key="i"
          :style="{ width: 100 / (columnResolved * 2) + '%' }"
        />
      </colgroup>
      <tbody>
        <tr v-for="(row, ri) in rows" :key="ri">
          <template v-for="(cell, ci) in row" :key="ci">
            <template v-if="stackedItem">
              <td
                class="yp-descriptions__cell yp-descriptions__cell--vertical"
                :class="cell.className"
                :colspan="cell.span * 2"
                :rowspan="cell.rowspan > 1 ? cell.rowspan : undefined"
              >
                <div
                  class="yp-descriptions__label"
                  :class="[labelClassName, cell.labelClassName, labelAlignClass(cell)]"
                  :style="mergeDescriptionsStyles(labelStyle, cell.labelStyle)"
                >
                  <span class="yp-descriptions__label-text">{{ cell.label }}</span>
                  <span v-if="colonResolved.show" class="yp-descriptions__colon">{{
                    colonResolved.text
                  }}</span>
                </div>
                <div
                  class="yp-descriptions__value"
                  :class="[contentClassName, cell.contentClassName]"
                  :style="mergeDescriptionsStyles(contentStyle, cell.contentStyle)"
                >
                  {{ cell.displayValue }}
                </div>
              </td>
            </template>
            <template v-else>
              <th
                class="yp-descriptions__label"
                :class="[labelClassName, cell.labelClassName, labelAlignClass(cell)]"
                :style="mergeDescriptionsStyles(labelStyle, cell.labelStyle)"
                scope="row"
              >
                <span class="yp-descriptions__label-text">{{ cell.label }}</span>
                <span v-if="colonResolved.show" class="yp-descriptions__colon">{{
                  colonResolved.text
                }}</span>
              </th>
              <td
                class="yp-descriptions__value"
                :class="[contentClassName, cell.contentClassName, cell.className]"
                :style="mergeDescriptionsStyles(contentStyle, cell.contentStyle)"
                :colspan="cell.span * 2 - 1"
                :rowspan="cell.rowspan > 1 ? cell.rowspan : undefined"
              >
                {{ cell.displayValue }}
              </td>
            </template>
          </template>
        </tr>
      </tbody>
    </table>

    <div v-if="$slots.default" class="yp-descriptions__items-collector">
      <slot />
    </div>
  </div>
</template>

<script>
import {
  buildDescriptionsRows,
  descriptionsClassName,
  mergeDescriptionsStyles,
  resolveDescriptionsColon,
  resolveDescriptionsColumn,
  resolveDescriptionsEmptyPlaceholder,
  resolveDescriptionsItemLayout,
  resolveDescriptionsLayout,
} from 'yp-shared'

export default {
  name: 'YpDescriptions',
  props: {
    title: String,
    extra: String,
    items: { type: Array, default: () => [] },
    column: { type: [Number, Object], default: 2 },
    bordered: { type: Boolean, default: false },
    border: Boolean,
    borderless: { type: Boolean, default: false },
    size: { type: String, default: 'md' },
    layout: String,
    direction: String,
    labelPlacement: String,
    itemLayout: String,
    colon: { type: Boolean, default: true },
    separator: String,
    tableLayout: { type: String, default: 'fixed' },
    labelStyle: [Object, String],
    contentStyle: [Object, String],
    labelClassName: String,
    contentClassName: String,
    labelAlign: String,
    contentEmptyPlaceholder: String,
    contentEmptyPlaceHolder: String,
  },
  data() {
    return {
      viewportWidth: typeof window !== 'undefined' ? window.innerWidth : 1200,
      itemMap: {},
      itemOrder: [],
    }
  },
  computed: {
    layoutResolved() {
      return resolveDescriptionsLayout(this)
    },
    itemLayoutResolved() {
      return resolveDescriptionsItemLayout(this, this.layoutResolved)
    },
    stackedItem() {
      return (
        this.layoutResolved === 'vertical' ||
        this.itemLayoutResolved === 'vertical'
      )
    },
    colonResolved() {
      return resolveDescriptionsColon(this)
    },
    emptyPlaceholder() {
      return resolveDescriptionsEmptyPlaceholder(this)
    },
    columnResolved() {
      return resolveDescriptionsColumn(this.column, this.viewportWidth)
    },
    classes() {
      return descriptionsClassName({
        ...this.$props,
        layout: this.layoutResolved,
        itemLayout: this.itemLayoutResolved,
        showColon: this.colonResolved.show,
      })
    },
    tableStyle() {
      return this.tableLayout === 'fixed' ? { tableLayout: 'fixed' } : undefined
    },
    mergedItems() {
      if (this.itemOrder.length) {
        return this.itemOrder.map((id) => this.itemMap[id]).filter(Boolean)
      }
      return this.items || []
    },
    rows() {
      return buildDescriptionsRows(
        this.mergedItems,
        this.columnResolved,
        this.emptyPlaceholder,
        { ignoreSpan: this.layoutResolved === 'vertical' },
      )
    },
  },
  provide() {
    return {
      'yp-descriptions-add-item': (id, item) => this.addItem(id, item),
      'yp-descriptions-remove-item': (id) => this.removeItem(id),
    }
  },
  mounted() {
    this._onResize = () => {
      this.viewportWidth = window.innerWidth
    }
    window.addEventListener('resize', this._onResize, { passive: true })
  },
  beforeDestroy() {
    window.removeEventListener('resize', this._onResize)
  },
  methods: {
    mergeDescriptionsStyles,
    addItem(id, item) {
      if (!this.itemMap[id]) this.itemOrder.push(id)
      this.$set
        ? this.$set(this.itemMap, id, item)
        : (this.itemMap = { ...this.itemMap, [id]: item })
      if (!this.$set) this.itemOrder = [...this.itemOrder]
    },
    removeItem(id) {
      const next = { ...this.itemMap }
      delete next[id]
      this.itemMap = next
      this.itemOrder = this.itemOrder.filter((x) => x !== id)
    },
    labelAlignClass(cell) {
      const align = (cell && cell.labelAlign) || this.labelAlign
      if (align === 'right') return 'yp-descriptions__label--right'
      if (align === 'center') return 'yp-descriptions__label--center'
      return undefined
    },
  },
}
</script>
