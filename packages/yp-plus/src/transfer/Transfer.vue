<template>
  <div :class="wrapperClass">
    <template v-for="(panelItems, panelIndex) in panels" :key="panelIndex">
      <div class="yp-transfer__panel">
        <div class="yp-transfer__header">
          <Checkbox
            v-if="showSelectAll"
            class="yp-transfer__check-all"
            :model-value="isPanelAllChecked(panelIndex)"
            :indeterminate="isPanelIndeterminate(panelIndex)"
            :disabled="mergedDisabled || !checkableKeysAt(panelIndex).length"
            @change="(checked) => onTogglePanelAll(panelIndex, checked)"
          />
          <span class="yp-transfer__title">{{ titles[panelIndex] ?? `列表${panelIndex + 1}` }}</span>
          <span class="yp-transfer__count">
            {{ (checkedByPanel[panelIndex] ?? []).length }}/{{ panelItems.length }}
          </span>
        </div>
        <div v-if="filterableByPanel[panelIndex]" class="yp-transfer__search">
          <input
            :value="queries[panelIndex] ?? ''"
            type="text"
            class="yp-transfer__search-input"
            :placeholder="filterPlaceholder"
            :disabled="mergedDisabled"
            @input="onSearchInput(panelIndex, $event)"
          />
        </div>
        <div class="yp-transfer__body">
          <template v-if="filteredPanels[panelIndex]?.length">
            <div
              v-for="item in filteredPanels[panelIndex]"
              :key="String(item.key)"
              class="yp-transfer__item"
              :class="{ 'yp-transfer__item--disabled': item.disabled || mergedDisabled }"
            >
              <Checkbox
                :model-value="(checkedByPanel[panelIndex] ?? []).includes(item.key)"
                :disabled="mergedDisabled || item.disabled"
                @change="(checked) => onToggleItem(panelIndex, item.key, checked)"
              >
                {{ item.title }}
              </Checkbox>
            </div>
          </template>
          <div v-else class="yp-transfer__empty">{{ emptyTextAt(panelIndex) }}</div>
        </div>
      </div>

      <div v-if="panelIndex < panelCount - 1" class="yp-transfer__operations">
        <button
          type="button"
          class="yp-transfer__btn"
          :disabled="mergedDisabled || !(checkedByPanel[panelIndex] ?? []).length"
          @click="moveBetween(panelIndex, panelIndex + 1)"
        >
          {{ rightBtnText }}
        </button>
        <button
          v-if="!isOneWay"
          type="button"
          class="yp-transfer__btn"
          :disabled="mergedDisabled || !(checkedByPanel[panelIndex + 1] ?? []).length"
          @click="moveBetween(panelIndex + 1, panelIndex)"
        >
          {{ leftBtnText }}
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  applyTransferPanelMove,
  filterTransferItems,
  getTransferCheckableKeys,
  normalizeTransferItems,
  normalizeTransferTargets,
  partitionTransferPanels,
  resolveTransferButtonTexts,
  resolveTransferData,
  resolveTransferEmptyText,
  resolveTransferFilterFn,
  resolveTransferFilterPlaceholder,
  resolveTransferFilterablePanels,
  resolveTransferOneWay,
  resolveTransferPanelCount,
  resolveTransferShowSelectAll,
  resolveTransferTargetOrder,
  resolveTransferTitles,
  toTransferEmittedValue,
  transferClassName,
  type TransferBaseProps,
  type TransferDirection,
  type TransferKey,
  type TransferValue,
} from 'yp-shared'
import { useFormContext } from '../form/context'
import { Checkbox } from '../checkbox'

defineOptions({ name: 'YpTransfer' })

const props = withDefaults(
  defineProps<
    TransferBaseProps & {
      modelValue?: TransferValue
      targetKeys?: TransferValue
      value?: TransferValue
    }
  >(),
  {
    modelValue: undefined,
    targetKeys: undefined,
    value: undefined,
    disabled: undefined,
    filterable: undefined,
    showSearch: undefined,
    search: undefined,
    sourceFilterable: undefined,
    targetFilterable: undefined,
    oneWay: undefined,
    showSelectAll: undefined,
    showCheckAll: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [keys: TransferValue]
  'update:targetKeys': [keys: TransferValue]
  'update:value': [keys: TransferValue]
  change: [
    keys: TransferValue,
    direction: TransferDirection,
    moveKeys: TransferKey[],
    fromPanel?: number,
  ]
  selectChange: [sourceSelectedKeys: TransferKey[], targetSelectedKeys?: TransferKey[]]
  search: [direction: TransferDirection | number, query: string]
}>()

const form = useFormContext()
const checkedByPanel = ref<TransferKey[][]>([])
const queries = ref<string[]>([])

const mergedDisabled = computed(() => Boolean(props.disabled ?? form?.disabled.value))
const panelCount = computed(() => resolveTransferPanelCount(props))
const titles = computed(() => resolveTransferTitles(props))
const buttonTexts = computed(() => resolveTransferButtonTexts(props))
const rightBtnText = computed(() => buttonTexts.value[0])
const leftBtnText = computed(() => buttonTexts.value[1])
const isOneWay = computed(() => resolveTransferOneWay(props))
const showSelectAll = computed(() => resolveTransferShowSelectAll(props))
const targetOrder = computed(() => resolveTransferTargetOrder(props))
const filterableByPanel = computed(() =>
  resolveTransferFilterablePanels(props, panelCount.value),
)
const filterPlaceholder = computed(() => resolveTransferFilterPlaceholder(props))
const filterFn = computed(() => resolveTransferFilterFn(props))

const rawValue = computed(() => props.modelValue ?? props.targetKeys ?? props.value)

const currentTargets = computed(() =>
  normalizeTransferTargets(rawValue.value, panelCount.value),
)

const allItems = computed(() =>
  normalizeTransferItems(resolveTransferData(props), props),
)

const dataOrder = computed(() => allItems.value.map((i) => i.key))

const panels = computed(() =>
  partitionTransferPanels(allItems.value, currentTargets.value),
)

const filteredPanels = computed(() =>
  panels.value.map((items, i) =>
    filterTransferItems(items, queries.value[i] ?? '', filterFn.value),
  ),
)

const wrapperClass = computed(() =>
  transferClassName({
    ...props,
    disabled: mergedDisabled.value,
    oneWay: isOneWay.value,
    panelCount: panelCount.value,
  }),
)

function ensurePanelState(count: number) {
  while (checkedByPanel.value.length < count) checkedByPanel.value.push([])
  while (queries.value.length < count) queries.value.push('')
  if (checkedByPanel.value.length > count) checkedByPanel.value = checkedByPanel.value.slice(0, count)
  if (queries.value.length > count) queries.value = queries.value.slice(0, count)
}

watch(
  panelCount,
  (count) => {
    ensurePanelState(count)
  },
  { immediate: true },
)

watch(
  currentTargets,
  (targets) => {
    ensurePanelState(panelCount.value)
    const ownership = new Map<TransferKey, number>()
    panels.value.forEach((items, idx) => {
      for (const item of items) ownership.set(item.key, idx)
    })
    checkedByPanel.value = checkedByPanel.value.map((keys, idx) =>
      keys.filter((k) => ownership.get(k) === idx),
    )
    void targets
  },
  { deep: true },
)

function emptyTextAt(panelIndex: number) {
  return resolveTransferEmptyText(props, panelIndex)
}

function checkableKeysAt(panelIndex: number): TransferKey[] {
  return getTransferCheckableKeys(filteredPanels.value[panelIndex] ?? [])
}

function isPanelAllChecked(panelIndex: number) {
  const keys = checkableKeysAt(panelIndex)
  const checked = checkedByPanel.value[panelIndex] ?? []
  return keys.length > 0 && keys.every((k) => checked.includes(k))
}

function isPanelIndeterminate(panelIndex: number) {
  const keys = checkableKeysAt(panelIndex)
  const checked = checkedByPanel.value[panelIndex] ?? []
  return checked.some((k) => keys.includes(k)) && !isPanelAllChecked(panelIndex)
}

function commit(
  nextTargets: TransferKey[][],
  direction: TransferDirection,
  moveKeys: TransferKey[],
  fromPanel: number,
) {
  const emitted = toTransferEmittedValue(nextTargets, panelCount.value)
  emit('update:modelValue', emitted)
  emit('update:targetKeys', emitted)
  emit('update:value', emitted)
  if (panelCount.value > 2) {
    emit('change', emitted, direction, moveKeys, fromPanel)
  } else {
    emit('change', emitted, direction, moveKeys)
  }
}

function emitSelectChange() {
  const selected = checkedByPanel.value.map((keys) => [...keys])
  if (panelCount.value > 2) {
    // 多列：第一个参数为各列勾选矩阵
    emit('selectChange', selected as unknown as TransferKey[])
  } else {
    emit('selectChange', selected[0] ?? [], selected[1] ?? [])
  }
}

function onSearchInput(panelIndex: number, event: Event) {
  const query = (event.target as HTMLInputElement).value
  const next = [...queries.value]
  next[panelIndex] = query
  queries.value = next
  if (panelCount.value > 2) {
    emit('search', panelIndex, query)
  } else {
    emit('search', panelIndex === 0 ? 'left' : 'right', query)
  }
}

function onToggleItem(panelIndex: number, key: TransferKey, checked: boolean) {
  const current = checkedByPanel.value[panelIndex] ?? []
  const nextKeys = checked ? [...current, key] : current.filter((k) => k !== key)
  const next = [...checkedByPanel.value]
  next[panelIndex] = nextKeys
  checkedByPanel.value = next
  emitSelectChange()
}

function onTogglePanelAll(panelIndex: number, checked: boolean) {
  const set = new Set(checkedByPanel.value[panelIndex] ?? [])
  for (const k of checkableKeysAt(panelIndex)) {
    if (checked) set.add(k)
    else set.delete(k)
  }
  const next = [...checkedByPanel.value]
  next[panelIndex] = [...set]
  checkedByPanel.value = next
  emitSelectChange()
}

function moveBetween(fromPanel: number, toPanel: number) {
  if (mergedDisabled.value) return
  if (isOneWay.value && toPanel < fromPanel) return
  const panelItems = panels.value[fromPanel] ?? []
  const selected = checkedByPanel.value[fromPanel] ?? []
  const moveKeys = selected.filter((k) => panelItems.some((i) => i.key === k && !i.disabled))
  if (!moveKeys.length) return

  const nextTargets = applyTransferPanelMove({
    targets: currentTargets.value,
    fromPanel,
    toPanel,
    moveKeys,
    order: targetOrder.value,
    dataOrder: dataOrder.value,
  })

  const nextChecked = [...checkedByPanel.value]
  nextChecked[fromPanel] = []
  checkedByPanel.value = nextChecked

  const direction: TransferDirection = toPanel > fromPanel ? 'right' : 'left'
  commit(nextTargets, direction, moveKeys, fromPanel)
  emitSelectChange()
}
</script>
