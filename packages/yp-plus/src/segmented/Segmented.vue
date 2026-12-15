<template>
  <div
    ref="rootRef"
    :class="rootClass"
    role="radiogroup"
    :aria-disabled="disabled || undefined"
    :aria-orientation="directionResolved"
  >
    <div
      v-show="showThumb"
      class="yp-segmented__thumb"
      :style="thumbStyle"
      aria-hidden="true"
    />
    <label
      v-for="(opt, index) in normalized"
      :key="String(opt.value) + '-' + index"
      :class="itemClass(opt)"
      :title="opt.tooltip"
    >
      <input
        class="yp-segmented__input"
        type="radio"
        :name="radioName"
        :value="String(opt.value)"
        :checked="isSelected(opt.value)"
        :disabled="disabled || opt.disabled"
        @change="select(opt.value)"
      />
      <span class="yp-segmented__content">
        <slot
          name="default"
          :item="opt.raw"
          :option="opt"
          :index="index"
          :selected="isSelected(opt.value)"
        >
          <span v-if="opt.icon" class="yp-segmented__icon" aria-hidden="true">{{
            opt.icon
          }}</span>
          <span v-if="opt.label" class="yp-segmented__label">{{ opt.label }}</span>
        </slot>
      </span>
    </label>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  watch,
  type CSSProperties,
} from 'vue'
import {
  normalizeSegmentedOptions,
  resolveSegmentedDirection,
  resolveSegmentedFieldNames,
  resolveSegmentedShape,
  resolveSegmentedSize,
  resolveSegmentedValue,
  resolveSegmentedVariant,
  segmentedClassName,
  segmentedItemClassName,
  type NormalizedSegmentedOption,
  type SegmentedDirection,
  type SegmentedFieldNames,
  type SegmentedOption,
  type SegmentedShape,
  type SegmentedSizeInput,
  type SegmentedValue,
  type SegmentedVariant,
} from 'yp-shared'

defineOptions({ name: 'YpSegmented' })

const props = withDefaults(
  defineProps<{
    options?: SegmentedOption[]
    value?: SegmentedValue
    modelValue?: SegmentedValue
    defaultValue?: SegmentedValue
    size?: SegmentedSizeInput
    block?: boolean
    disabled?: boolean
    shape?: SegmentedShape
    direction?: SegmentedDirection
    vertical?: boolean
    orientation?: SegmentedDirection
    variant?: SegmentedVariant
    name?: string
    fieldNames?: SegmentedFieldNames
    /** EP 别名 */
    props?: SegmentedFieldNames
  }>(),
  {
    options: () => [],
    size: 'md',
    block: false,
    disabled: false,
    shape: 'default',
    vertical: false,
    variant: 'default',
  },
)

const emit = defineEmits<{
  'update:modelValue': [v: SegmentedValue]
  'update:value': [v: SegmentedValue]
  change: [v: SegmentedValue]
}>()

const autoId =
  typeof useId === 'function' ? useId() : `yp-seg-${Math.random().toString(36).slice(2, 9)}`

const rootRef = ref<HTMLElement | null>(null)
const thumbStyle = ref<CSSProperties>({})
const showThumb = ref(false)
let resizeObserver: ResizeObserver | null = null

const fieldNames = computed(() =>
  resolveSegmentedFieldNames({ fieldNames: props.fieldNames, props: props.props }),
)

const normalized = computed(() =>
  normalizeSegmentedOptions(props.options, fieldNames.value),
)

const sizeResolved = computed(() => resolveSegmentedSize(props.size))
const directionResolved = computed(() =>
  resolveSegmentedDirection({
    direction: props.direction,
    vertical: props.vertical,
    orientation: props.orientation,
  }),
)
const shapeResolved = computed(() => resolveSegmentedShape(props.shape))
const variantResolved = computed(() => resolveSegmentedVariant(props.variant))

const innerValue = ref<SegmentedValue | undefined>(props.defaultValue)

const model = computed(() =>
  resolveSegmentedValue(
    {
      value: props.value,
      modelValue: props.modelValue,
      defaultValue: innerValue.value,
    },
    normalized.value,
  ),
)

const radioName = computed(() => props.name || `yp-segmented-${autoId}`)

const rootClass = computed(() =>
  segmentedClassName({
    block: props.block,
    disabled: props.disabled,
    sizeResolved: sizeResolved.value,
    directionResolved: directionResolved.value,
    shapeResolved: shapeResolved.value,
    variantResolved: variantResolved.value,
  }),
)

function isSelected(v: SegmentedValue) {
  return model.value === v
}

function itemClass(opt: NormalizedSegmentedOption) {
  return segmentedItemClassName({
    selected: isSelected(opt.value),
    disabled: props.disabled || opt.disabled,
    className: opt.className,
  })
}

function select(v: SegmentedValue) {
  if (props.disabled) return
  const opt = normalized.value.find((o) => o.value === v)
  if (opt?.disabled) return
  if (props.modelValue === undefined && props.value === undefined) {
    innerValue.value = v
  }
  emit('update:modelValue', v)
  emit('update:value', v)
  emit('change', v)
  nextTick(() => updateThumb())
}

function updateThumb() {
  const root = rootRef.value
  if (!root) {
    showThumb.value = false
    return
  }
  const selected = root.querySelector(
    '.yp-segmented__item--selected',
  ) as HTMLElement | null
  if (!selected) {
    showThumb.value = false
    return
  }
  showThumb.value = true
  thumbStyle.value = {
    width: `${selected.offsetWidth}px`,
    height: `${selected.offsetHeight}px`,
    transform: `translate(${selected.offsetLeft}px, ${selected.offsetTop}px)`,
  }
}

watch(
  () =>
    [model.value, normalized.value, directionResolved.value, props.block, props.size] as const,
  async () => {
    await nextTick()
    updateThumb()
  },
)

onMounted(async () => {
  await nextTick()
  updateThumb()
  const el = rootRef.value
  if (!el || typeof ResizeObserver === 'undefined') return
  resizeObserver = new ResizeObserver(() => updateThumb())
  resizeObserver.observe(el)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
})
</script>
