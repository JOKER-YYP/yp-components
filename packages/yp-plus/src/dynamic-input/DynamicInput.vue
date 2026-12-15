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
          <template v-if="preset === 'pair'">
            <Input
              :model-value="pairKey(item)"
              :size="size"
              :placeholder="keyPlaceholder || '键'"
              :disabled="disabled"
              :clearable="clearable"
              :status="status"
              class="yp-dynamic-input__key"
              @update:model-value="(v) => updatePair(index, 'key', v)"
            />
            <Input
              :model-value="pairValue(item)"
              :size="size"
              :placeholder="valuePlaceholder || placeholder || '值'"
              :disabled="disabled"
              :clearable="clearable"
              :status="status"
              class="yp-dynamic-input__value"
              @update:model-value="(v) => updatePair(index, 'value', v)"
            />
          </template>
          <Input
            v-else
            :model-value="String(item ?? '')"
            :size="size"
            :placeholder="placeholder || '请输入'"
            :disabled="disabled"
            :clearable="clearable"
            :status="status"
            @update:model-value="(v) => updateAt(index, v)"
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

<script setup lang="ts">
import { computed, ref, useSlots, watch, type CSSProperties } from 'vue'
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
  type DynamicInputBaseProps,
  type DynamicInputPairItem,
  type DynamicInputValueItem,
} from 'yp-shared'
import { Input } from '../input'

defineOptions({ name: 'YpDynamicInput' })

const props = withDefaults(
  defineProps<
    DynamicInputBaseProps & {
      modelValue?: DynamicInputValueItem[]
      value?: DynamicInputValueItem[]
      itemClass?: string
      itemStyle?: string | CSSProperties
      /** 创建项回调：可返回新项初始值（Naive onCreate） */
      onCreate?: (index: number) => DynamicInputValueItem | void
      /** 删除回调（Naive onRemove） */
      onRemove?: (index: number) => void
    }
  >(),
  {
    min: 0,
    preset: 'input',
    placeholder: '请输入',
    keyPlaceholder: '键',
    valuePlaceholder: '值',
    showSortButton: false,
    createButtonText: '添加',
    clearable: undefined,
    allowClear: undefined,
    block: false,
    disabled: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: DynamicInputValueItem[]]
  'update:value': [value: DynamicInputValueItem[]]
  change: [value: DynamicInputValueItem[]]
  create: [index: number]
  remove: [index: number]
}>()

const slots = useSlots()
const preset = computed(() => resolveDynamicPreset(props))
const clearable = computed(() => resolveDynamicClearable(props))
const createText = computed(() => resolveDynamicCreateText(props))

const external = computed(() => props.modelValue ?? props.value)
const list = ref<DynamicInputValueItem[]>(
  normalizeDynamicList(external.value, preset.value),
)

watch(
  () => [external.value, preset.value] as const,
  ([v, p]) => {
    list.value = normalizeDynamicList(v, p)
  },
  { deep: true },
)

const canAdd = computed(() => canDynamicAdd(list.value.length, props))
const canRemove = computed(() => canDynamicRemove(list.value.length, props))

const rootClass = computed(() => dynamicInputClassName(props))

function pairKey(item: DynamicInputValueItem): string {
  if (item && typeof item === 'object') return String((item as DynamicInputPairItem).key ?? '')
  return ''
}

function pairValue(item: DynamicInputValueItem): string {
  if (item && typeof item === 'object') return String((item as DynamicInputPairItem).value ?? '')
  return String(item ?? '')
}

function rowKey(item: DynamicInputValueItem, index: number): string | number {
  if (props.keyField && item && typeof item === 'object') {
    const k = (item as Record<string, unknown>)[props.keyField]
    if (k != null && k !== '') return String(k)
  }
  return index
}

function commit(next: DynamicInputValueItem[]) {
  list.value = next
  emit('update:modelValue', next)
  emit('update:value', next)
  emit('change', next)
}

function updateAt(index: number, value: DynamicInputValueItem) {
  const next = [...list.value]
  next[index] = value
  commit(next)
}

function updatePair(index: number, field: 'key' | 'value', text: string) {
  const cur = list.value[index]
  const base: DynamicInputPairItem =
    cur && typeof cur === 'object'
      ? { key: pairKey(cur), value: pairValue(cur) }
      : { key: '', value: '' }
  base[field] = text
  updateAt(index, base)
}

function add() {
  if (!canAdd.value) return
  const index = list.value.length
  emit('create', index)
  let created: DynamicInputValueItem | void
  if (typeof props.onCreate === 'function') {
    created = props.onCreate(index)
  }
  const item =
    created !== undefined && created !== null
      ? created
      : createDynamicDefaultItem(preset.value)
  // 自定义默认插槽且未提供 onCreate 时，仍追加默认项，便于受控数组增长
  void slots.default
  commit([...list.value, item])
}

function remove(index: number) {
  if (!canRemove.value) return
  emit('remove', index)
  props.onRemove?.(index)
  const next = list.value.filter((_, i) => i !== index)
  commit(next)
}

function move(index: number, dir: number) {
  if (props.disabled) return
  commit(moveDynamicItem(list.value, index, index + dir))
}
</script>
