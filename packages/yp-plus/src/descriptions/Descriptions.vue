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
          :style="{ width: `${100 / (columnResolved * 2)}%` }"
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
                  :class="[
                    labelClassName,
                    cell.labelClassName,
                    labelAlignClass(cell),
                  ]"
                  :style="mergeDescriptionsStyles(labelStyle, cell.labelStyle)"
                >
                  <span class="yp-descriptions__label-text">{{
                    cell.label
                  }}</span>
                  <span
                    v-if="colonResolved.show"
                    class="yp-descriptions__colon"
                    >{{ colonResolved.text }}</span
                  >
                </div>
                <div
                  class="yp-descriptions__value"
                  :class="[contentClassName, cell.contentClassName]"
                  :style="
                    mergeDescriptionsStyles(contentStyle, cell.contentStyle)
                  "
                >
                  {{ cell.displayValue }}
                </div>
              </td>
            </template>
            <template v-else>
              <th
                class="yp-descriptions__label"
                :class="[
                  labelClassName,
                  cell.labelClassName,
                  labelAlignClass(cell),
                ]"
                :style="mergeDescriptionsStyles(labelStyle, cell.labelStyle)"
                scope="row"
              >
                <span class="yp-descriptions__label-text">{{
                  cell.label
                }}</span>
                <span
                  v-if="colonResolved.show"
                  class="yp-descriptions__colon"
                  >{{ colonResolved.text }}</span
                >
              </th>
              <td
                class="yp-descriptions__value"
                :class="[
                  contentClassName,
                  cell.contentClassName,
                  cell.className,
                ]"
                :style="
                  mergeDescriptionsStyles(contentStyle, cell.contentStyle)
                "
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

<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  provide,
  reactive,
  ref,
} from 'vue'
import {
  buildDescriptionsRows,
  descriptionsClassName,
  mergeDescriptionsStyles,
  resolveDescriptionsColon,
  resolveDescriptionsColumn,
  resolveDescriptionsEmptyPlaceholder,
  resolveDescriptionsItemLayout,
  resolveDescriptionsLayout,
  type DescriptionItemBase,
  type DescriptionsColumn,
  type DescriptionsLabelAlign,
  type DescriptionsLayout,
  type DescriptionsLabelPlacement,
  type DescriptionsSize,
  type DescriptionsStyleValue,
  type DescriptionsTableLayout,
} from 'yp-shared'

defineOptions({ name: 'YpDescriptions' })

/** 本地显式声明，避免 defineProps 对跨包 interface 静态分析丢字段 */
const props = withDefaults(
  defineProps<{
    title?: string
    extra?: string
    column?: DescriptionsColumn
    items?: DescriptionItemBase[]
    bordered?: boolean
    border?: boolean
    borderless?: boolean
    size?: DescriptionsSize
    layout?: DescriptionsLayout
    direction?: DescriptionsLayout
    labelPlacement?: DescriptionsLabelPlacement
    itemLayout?: DescriptionsLayout
    colon?: boolean
    separator?: string
    tableLayout?: DescriptionsTableLayout
    labelStyle?: DescriptionsStyleValue
    contentStyle?: DescriptionsStyleValue
    labelClassName?: string
    contentClassName?: string
    labelAlign?: DescriptionsLabelAlign
    contentEmptyPlaceholder?: string
    contentEmptyPlaceHolder?: string
  }>(),
  {
    column: 2,
    items: () => [],
    bordered: false,
    borderless: false,
    size: 'md',
    colon: true,
    tableLayout: 'fixed',
  },
)

const viewportWidth = ref(
  typeof window !== 'undefined' ? window.innerWidth : 1200,
)
const itemMap = reactive(new Map<symbol, DescriptionItemBase>())
const itemOrder = reactive<symbol[]>([])

function addItem(id: symbol, item: DescriptionItemBase) {
  if (!itemMap.has(id)) itemOrder.push(id)
  itemMap.set(id, item)
}

function removeItem(id: symbol) {
  itemMap.delete(id)
  const idx = itemOrder.indexOf(id)
  if (idx >= 0) itemOrder.splice(idx, 1)
}

provide('yp-descriptions-add-item', addItem)
provide('yp-descriptions-remove-item', removeItem)

function onResize() {
  viewportWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', onResize, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
})

const layoutResolved = computed(() => resolveDescriptionsLayout(props))
const itemLayoutResolved = computed(() =>
  resolveDescriptionsItemLayout(props, layoutResolved.value),
)
/** layout=vertical 或 itemLayout=vertical：标签在上、内容在下 */
const stackedItem = computed(
  () =>
    layoutResolved.value === 'vertical' ||
    itemLayoutResolved.value === 'vertical',
)
const colonResolved = computed(() => resolveDescriptionsColon(props))
const emptyPlaceholder = computed(() =>
  resolveDescriptionsEmptyPlaceholder(props),
)
const columnResolved = computed(() =>
  resolveDescriptionsColumn(props.column, viewportWidth.value),
)

const classes = computed(() =>
  descriptionsClassName({
    ...props,
    layout: layoutResolved.value,
    itemLayout: itemLayoutResolved.value,
    showColon: colonResolved.value.show,
  }),
)

const tableStyle = computed(() =>
  props.tableLayout === 'fixed' ? { tableLayout: 'fixed' as const } : undefined,
)

const mergedItems = computed(() => {
  if (itemOrder.length) {
    return itemOrder
      .map((id) => itemMap.get(id))
      .filter(Boolean) as DescriptionItemBase[]
  }
  return props.items ?? []
})

const rows = computed(() =>
  buildDescriptionsRows(
    mergedItems.value,
    columnResolved.value,
    emptyPlaceholder.value,
    { ignoreSpan: layoutResolved.value === 'vertical' },
  ),
)

function labelAlignClass(cell: { labelAlign?: DescriptionsLabelAlign }) {
  const align = cell.labelAlign ?? props.labelAlign
  if (align === 'right') return 'yp-descriptions__label--right'
  if (align === 'center') return 'yp-descriptions__label--center'
  return undefined
}
</script>
