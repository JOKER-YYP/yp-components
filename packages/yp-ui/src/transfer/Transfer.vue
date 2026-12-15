<template>
  <div :class="wrapperClass">
    <template v-for="panelIndex in panelIndexes" :key="'panel-group-' + panelIndex">
      <div class="yp-transfer__panel">
        <div class="yp-transfer__header">
          <Checkbox
            v-if="showSelectAll"
            class="yp-transfer__check-all"
            :checked="isPanelAllChecked(panelIndex)"
            :indeterminate="isPanelIndeterminate(panelIndex)"
            :disabled="disabled || !checkableKeysAt(panelIndex).length"
            @change="onTogglePanelAll(panelIndex, $event)"
          />
          <span class="yp-transfer__title">{{ titles[panelIndex] || '列表' + (panelIndex + 1) }}</span>
          <span class="yp-transfer__count">
            {{ (checkedByPanel[panelIndex] || []).length }}/{{ (panels[panelIndex] || []).length }}
          </span>
        </div>
        <div v-if="filterableByPanel[panelIndex]" class="yp-transfer__search">
          <input
            :value="queries[panelIndex] || ''"
            type="text"
            class="yp-transfer__search-input"
            :placeholder="filterPlaceholderText"
            :disabled="disabled"
            @input="onSearchInput(panelIndex, $event)"
          />
        </div>
        <div class="yp-transfer__body">
          <div
            v-for="item in filteredPanels[panelIndex] || []"
            :key="String(item.key)"
            class="yp-transfer__item"
            :class="{ 'yp-transfer__item--disabled': item.disabled || disabled }"
          >
            <Checkbox
              :checked="(checkedByPanel[panelIndex] || []).indexOf(item.key) >= 0"
              :disabled="disabled || item.disabled"
              @change="onToggleItem(panelIndex, item.key, $event)"
            >
              {{ item.title }}
            </Checkbox>
          </div>
          <div
            v-if="!(filteredPanels[panelIndex] || []).length"
            class="yp-transfer__empty"
          >
            {{ emptyTextAt(panelIndex) }}
          </div>
        </div>
      </div>

      <div
        v-if="panelIndex < panelCount - 1"
        class="yp-transfer__operations"
      >
        <button
          type="button"
          class="yp-transfer__btn"
          :disabled="disabled || !(checkedByPanel[panelIndex] || []).length"
          @click="moveBetween(panelIndex, panelIndex + 1)"
        >
          {{ rightBtnText }}
        </button>
        <button
          v-if="!isOneWay"
          type="button"
          class="yp-transfer__btn"
          :disabled="disabled || !(checkedByPanel[panelIndex + 1] || []).length"
          @click="moveBetween(panelIndex + 1, panelIndex)"
        >
          {{ leftBtnText }}
        </button>
      </div>
    </template>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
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
  type TransferDirection,
  type TransferFieldNames,
  type TransferItem,
  type TransferKey,
  type TransferTargetOrder,
  type TransferValue,
} from 'yp-shared'
import Checkbox from '../checkbox'

export default Vue.extend({
  name: 'YpTransfer',
  components: { Checkbox },
  props: {
    value: { type: [Array] as PropType<TransferValue>, default: () => [] },
    targetKeys: Array as PropType<TransferValue>,
    data: Array as PropType<TransferItem[]>,
    dataSource: Array as PropType<TransferItem[]>,
    options: Array as PropType<TransferItem[]>,
    titles: Array as PropType<string[]>,
    title: Array as PropType<string[]>,
    sourceTitle: String,
    targetTitle: String,
    disabled: Boolean,
    filterable: Boolean,
    showSearch: Boolean,
    search: Boolean,
    sourceFilterable: Boolean,
    targetFilterable: Boolean,
    filterPlaceholder: String,
    filterMethod: Function,
    filterOption: Function,
    filter: Function,
    buttonTexts: Array as PropType<[string, string]>,
    operations: Array as PropType<[string, string]>,
    operation: Array as PropType<[string, string]>,
    oneWay: Boolean,
    direction: String as PropType<'left' | 'right' | 'both'>,
    targetOrder: String as PropType<TransferTargetOrder>,
    targetSort: String as PropType<TransferTargetOrder>,
    showSelectAll: { type: Boolean, default: undefined },
    showCheckAll: { type: Boolean, default: undefined },
    fieldNames: Object as PropType<TransferFieldNames>,
    props: Object as PropType<TransferFieldNames>,
    keys: Object,
    emptyText: [String, Array] as PropType<string | string[]>,
    empty: [String, Array] as PropType<string | string[]>,
    notFoundContent: String,
  },
  data() {
    return {
      checkedByPanel: [] as TransferKey[][],
      queries: [] as string[],
    }
  },
  computed: {
    wrapperClass(): string {
      return transferClassName({
        ...this.$props,
        panelCount: this.panelCount,
      })
    },
    panelCount(): number {
      return resolveTransferPanelCount(this.$props)
    },
    panelIndexes(): number[] {
      return Array.from({ length: this.panelCount }, (_, i) => i)
    },
    titles(): string[] {
      return resolveTransferTitles(this.$props)
    },
    buttonTextsResolved(): [string, string] {
      return resolveTransferButtonTexts(this.$props)
    },
    rightBtnText(): string {
      return this.buttonTextsResolved[0]
    },
    leftBtnText(): string {
      return this.buttonTextsResolved[1]
    },
    isOneWay(): boolean {
      return resolveTransferOneWay(this.$props)
    },
    showSelectAll(): boolean {
      return resolveTransferShowSelectAll(this.$props)
    },
    targetOrderResolved(): TransferTargetOrder {
      return resolveTransferTargetOrder(this.$props)
    },
    filterableByPanel(): boolean[] {
      return resolveTransferFilterablePanels(this.$props, this.panelCount)
    },
    filterPlaceholderText(): string {
      return resolveTransferFilterPlaceholder(this.$props)
    },
    currentTargets(): TransferKey[][] {
      return normalizeTransferTargets(this.targetKeys ?? this.value, this.panelCount)
    },
    allItems() {
      return normalizeTransferItems(resolveTransferData(this.$props), this.$props)
    },
    dataOrder(): TransferKey[] {
      return this.allItems.map((i) => i.key)
    },
    panels() {
      return partitionTransferPanels(this.allItems, this.currentTargets)
    },
    filteredPanels() {
      const matcher = resolveTransferFilterFn(this.$props)
      return this.panels.map((items, i) =>
        filterTransferItems(items, this.queries[i] || '', matcher),
      )
    },
  },
  watch: {
    panelCount: {
      immediate: true,
      handler(count: number) {
        this.ensurePanelState(count)
      },
    },
    currentTargets: {
      deep: true,
      handler() {
        this.ensurePanelState(this.panelCount)
        const ownership = new Map<TransferKey, number>()
        this.panels.forEach((items, idx) => {
          items.forEach((item) => ownership.set(item.key, idx))
        })
        this.checkedByPanel = this.checkedByPanel.map((keys, idx) =>
          keys.filter((k) => ownership.get(k) === idx),
        )
      },
    },
  },
  methods: {
    ensurePanelState(count: number) {
      while (this.checkedByPanel.length < count) this.checkedByPanel.push([])
      while (this.queries.length < count) this.queries.push('')
      if (this.checkedByPanel.length > count) {
        this.checkedByPanel = this.checkedByPanel.slice(0, count)
      }
      if (this.queries.length > count) {
        this.queries = this.queries.slice(0, count)
      }
    },
    emptyTextAt(panelIndex: number) {
      return resolveTransferEmptyText(this.$props, panelIndex)
    },
    checkableKeysAt(panelIndex: number): TransferKey[] {
      return getTransferCheckableKeys(this.filteredPanels[panelIndex] || [])
    },
    isPanelAllChecked(panelIndex: number) {
      const keys = this.checkableKeysAt(panelIndex)
      const checked = this.checkedByPanel[panelIndex] || []
      return keys.length > 0 && keys.every((k) => checked.indexOf(k) >= 0)
    },
    isPanelIndeterminate(panelIndex: number) {
      const keys = this.checkableKeysAt(panelIndex)
      const checked = this.checkedByPanel[panelIndex] || []
      return (
        checked.some((k) => keys.indexOf(k) >= 0) && !this.isPanelAllChecked(panelIndex)
      )
    },
    commit(
      nextTargets: TransferKey[][],
      direction: TransferDirection,
      moveKeys: TransferKey[],
      fromPanel: number,
    ) {
      const emitted = toTransferEmittedValue(nextTargets, this.panelCount)
      this.$emit('input', emitted)
      this.$emit('update:value', emitted)
      this.$emit('update:targetKeys', emitted)
      if (this.panelCount > 2) {
        this.$emit('change', emitted, direction, moveKeys, fromPanel)
      } else {
        this.$emit('change', emitted, direction, moveKeys)
      }
    },
    emitSelectChange() {
      const selected = this.checkedByPanel.map((keys) => keys.slice())
      if (this.panelCount > 2) {
        this.$emit('selectChange', selected)
      } else {
        this.$emit('selectChange', selected[0] || [], selected[1] || [])
      }
    },
    onSearchInput(panelIndex: number, event: Event) {
      const query = (event.target as HTMLInputElement).value
      this.$set(this.queries, panelIndex, query)
      if (this.panelCount > 2) {
        this.$emit('search', panelIndex, query)
      } else {
        this.$emit('search', panelIndex === 0 ? 'left' : 'right', query)
      }
    },
    onToggleItem(panelIndex: number, key: TransferKey, checked: boolean) {
      const current = this.checkedByPanel[panelIndex] || []
      const nextKeys = checked
        ? current.concat(key)
        : current.filter((k) => k !== key)
      this.$set(this.checkedByPanel, panelIndex, nextKeys)
      this.emitSelectChange()
    },
    onTogglePanelAll(panelIndex: number, checked: boolean) {
      const set = new Set(this.checkedByPanel[panelIndex] || [])
      this.checkableKeysAt(panelIndex).forEach((k) => {
        if (checked) set.add(k)
        else set.delete(k)
      })
      this.$set(this.checkedByPanel, panelIndex, Array.from(set))
      this.emitSelectChange()
    },
    moveBetween(fromPanel: number, toPanel: number) {
      if (this.disabled) return
      if (this.isOneWay && toPanel < fromPanel) return
      const panelItems = this.panels[fromPanel] || []
      const selected = this.checkedByPanel[fromPanel] || []
      const moveKeys = selected.filter((k) =>
        panelItems.some((i) => i.key === k && !i.disabled),
      )
      if (!moveKeys.length) return

      const nextTargets = applyTransferPanelMove({
        targets: this.currentTargets,
        fromPanel,
        toPanel,
        moveKeys,
        order: this.targetOrderResolved,
        dataOrder: this.dataOrder,
      })

      this.$set(this.checkedByPanel, fromPanel, [])
      const direction: TransferDirection = toPanel > fromPanel ? 'right' : 'left'
      this.commit(nextTargets, direction, moveKeys, fromPanel)
      this.emitSelectChange()
    },
  },
})
</script>
