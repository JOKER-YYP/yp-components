<template>
  <div :class="rootClass">
    <div
      v-for="(item, index) in list"
      :key="rowKey(item, index)"
      class="yp-dynamic-input__row"
      :class="itemClass"
      :style="itemStyle"
    >
      <div class="yp-dynamic-input__content">
        <slot :value="item" :index="index" :update="(v) => updateAt(index, v)">
          <template v-if="presetResolved === 'pair'">
            <Input
              :value="pairKey(item)"
              :size="size"
              :placeholder="keyPlaceholder || '键'"
              :disabled="disabled"
              :clearable="clearableResolved"
              :status="status"
              class="yp-dynamic-input__key"
              @input="(v) => updatePair(index, 'key', v)"
            />
            <Input
              :value="pairValue(item)"
              :size="size"
              :placeholder="valuePlaceholder || placeholder || '值'"
              :disabled="disabled"
              :clearable="clearableResolved"
              :status="status"
              class="yp-dynamic-input__value"
              @input="(v) => updatePair(index, 'value', v)"
            />
          </template>
          <Input
            v-else
            :value="String(item == null ? '' : item)"
            :size="size"
            :placeholder="placeholder || '请输入'"
            :disabled="disabled"
            :clearable="clearableResolved"
            :status="status"
            @input="(v) => updateAt(index, v)"
          />
        </slot>
      </div>
      <div v-if="!disabled" class="yp-dynamic-input__actions">
        <slot
          name="action"
          :value="item"
          :index="index"
          :create="add"
          :remove="() => remove(index)"
          :move="(dir) => move(index, dir)"
        >
          <template v-if="showSortButton">
            <button
              type="button"
              class="yp-dynamic-input__sort"
              :disabled="index === 0"
              aria-label="上移"
              @click="move(index, -1)"
            >
              ↑
            </button>
            <button
              type="button"
              class="yp-dynamic-input__sort"
              :disabled="index >= list.length - 1"
              aria-label="下移"
              @click="move(index, 1)"
            >
              ↓
            </button>
          </template>
          <button
            v-if="canRemove"
            type="button"
            class="yp-dynamic-input__remove"
            aria-label="删除"
            @click="remove(index)"
          >
            ×
          </button>
        </slot>
      </div>
    </div>

    <button
      v-if="canAdd"
      type="button"
      class="yp-btn yp-btn--default yp-btn--outline yp-dynamic-input__add"
      :disabled="disabled"
      @click="add"
    >
      <slot name="create-button-default">+ {{ createText }}</slot>
    </button>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
import {
  canDynamicAdd,
  canDynamicRemove,
  createDynamicDefaultItem,
  dynamicInputClassName,
  moveDynamicItem,
  normalizeDynamicList,
  resolveDynamicClearable,
  resolveDynamicCreateText,
  resolveDynamicPreset,
  type DynamicInputPairItem,
  type DynamicInputPreset,
  type DynamicInputValueItem,
} from 'yp-shared'
import Input from '../input/Input.vue'

export default Vue.extend({
  name: 'YpDynamicInput',
  components: { Input },
  props: {
    value: { type: Array as PropType<DynamicInputValueItem[]>, default: undefined },
    modelValue: { type: Array as PropType<DynamicInputValueItem[]>, default: undefined },
    disabled: Boolean,
    min: { type: Number, default: 0 },
    max: Number,
    preset: { type: String as PropType<DynamicInputPreset>, default: 'input' },
    placeholder: { type: String, default: '请输入' },
    keyPlaceholder: { type: String, default: '键' },
    valuePlaceholder: { type: String, default: '值' },
    keyField: String,
    showSortButton: Boolean,
    createButtonText: { type: String, default: '添加' },
    size: String,
    clearable: { type: Boolean, default: undefined },
    allowClear: { type: Boolean, default: undefined },
    status: String,
    block: Boolean,
    itemClass: String,
    itemStyle: [String, Object] as PropType<string | Record<string, string>>,
    onCreate: Function as PropType<(index: number) => DynamicInputValueItem | void>,
    onRemove: Function as PropType<(index: number) => void>,
  },
  data() {
    const preset = resolveDynamicPreset(this.$props)
    return {
      list: normalizeDynamicList(this.modelValue ?? this.value, preset) as DynamicInputValueItem[],
    }
  },
  computed: {
    external(): DynamicInputValueItem[] | undefined {
      return this.modelValue ?? this.value
    },
    presetResolved(): DynamicInputPreset {
      return resolveDynamicPreset(this.$props)
    },
    clearableResolved(): boolean {
      return resolveDynamicClearable(this.$props)
    },
    createText(): string {
      return resolveDynamicCreateText(this.$props)
    },
    canAdd(): boolean {
      return canDynamicAdd(this.list.length, this.$props)
    },
    canRemove(): boolean {
      return canDynamicRemove(this.list.length, this.$props)
    },
    rootClass(): string {
      return dynamicInputClassName(this.$props)
    },
  },
  watch: {
    external: {
      deep: true,
      handler(v: DynamicInputValueItem[] | undefined) {
        this.list = normalizeDynamicList(v, this.presetResolved)
      },
    },
    preset() {
      this.list = normalizeDynamicList(this.external, this.presetResolved)
    },
  },
  methods: {
    pairKey(item: DynamicInputValueItem): string {
      if (item && typeof item === 'object') return String((item as DynamicInputPairItem).key ?? '')
      return ''
    },
    pairValue(item: DynamicInputValueItem): string {
      if (item && typeof item === 'object') return String((item as DynamicInputPairItem).value ?? '')
      return String(item ?? '')
    },
    rowKey(item: DynamicInputValueItem, index: number): string | number {
      if (this.keyField && item && typeof item === 'object') {
        const k = (item as Record<string, unknown>)[this.keyField]
        if (k != null && k !== '') return String(k)
      }
      return index
    },
    commit(next: DynamicInputValueItem[]) {
      this.list = next
      this.$emit('input', next)
      this.$emit('update:modelValue', next)
      this.$emit('update:value', next)
      this.$emit('change', next)
    },
    updateAt(index: number, value: DynamicInputValueItem) {
      const next = [...this.list]
      next[index] = value
      this.commit(next)
    },
    updatePair(index: number, field: 'key' | 'value', text: string) {
      const cur = this.list[index]
      const base: DynamicInputPairItem =
        cur && typeof cur === 'object'
          ? { key: this.pairKey(cur), value: this.pairValue(cur) }
          : { key: '', value: '' }
      base[field] = text
      this.updateAt(index, base)
    },
    add() {
      if (!this.canAdd) return
      const index = this.list.length
      this.$emit('create', index)
      let created: DynamicInputValueItem | void
      if (typeof this.onCreate === 'function') created = this.onCreate(index)
      const item =
        created !== undefined && created !== null
          ? created
          : createDynamicDefaultItem(this.presetResolved)
      this.commit([...this.list, item])
    },
    remove(index: number) {
      if (!this.canRemove) return
      this.$emit('remove', index)
      if (typeof this.onRemove === 'function') this.onRemove(index)
      this.commit(this.list.filter((_, i) => i !== index))
    },
    move(index: number, dir: number) {
      if (this.disabled) return
      this.commit(moveDynamicItem(this.list, index, index + dir))
    },
  },
})
</script>
