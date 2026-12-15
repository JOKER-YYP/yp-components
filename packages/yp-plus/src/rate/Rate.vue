<template>
  <div
    :class="wrapperClass"
    role="slider"
    :tabindex="mergedReadonly ? -1 : 0"
    :aria-valuenow="current"
    :aria-valuemin="0"
    :aria-valuemax="starCount"
    :aria-disabled="mergedReadonly || undefined"
    :aria-readonly="props.readonly || undefined"
    :style="rootStyle"
    @mouseleave="onLeave"
    @keydown="onKeydown"
  >
    <span
      v-for="n in starCount"
      :key="n"
      class="yp-rate__item"
      :class="{
        'yp-rate__item--half': fillOf(n) > 0 && fillOf(n) < 1,
        'yp-rate__item--full': fillOf(n) === 1,
      }"
      :title="tooltips?.[n - 1]"
      @mousemove="onItemMove(n, $event)"
      @click="onItemClick(n, $event)"
    >
      <span class="yp-rate__icon" :style="{ color: voidColor }">
        <slot name="character" :value="n">
          <svg
            v-if="useDefaultStar"
            class="yp-rate__star-svg"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path :d="RATE_STAR_PATH" />
          </svg>
          <span v-else class="yp-rate__char">{{ character }}</span>
        </slot>
      </span>
      <span
        class="yp-rate__decimal"
        :style="{ width: `${fillOf(n) * 100}%`, color: activeColor }"
      >
        <span class="yp-rate__icon">
          <slot name="character" :value="n">
            <svg
              v-if="useDefaultStar"
              class="yp-rate__star-svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path :d="RATE_STAR_PATH" />
            </svg>
            <span v-else class="yp-rate__char">{{ character }}</span>
          </slot>
        </span>
      </span>
    </span>

    <span
      v-if="suffixText"
      class="yp-rate__text"
      :style="textColor ? { color: textColor } : undefined"
    >
      {{ suffixText }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots, watch } from 'vue'
import {
  calcRateValueFromPointer,
  getRateItemFill,
  getRateText,
  isDefaultRateCharacter,
  normalizeRateValue,
  RATE_STAR_PATH,
  rateClassName,
  resolveRateActiveColor,
  resolveRateCharacter,
  resolveRateClearable,
  resolveRateCount,
  resolveRateReadonly,
  resolveRateVoidColor,
  type RateBaseProps,
} from 'yp-shared'
import { useFormContext } from '../form/context'

defineOptions({ name: 'YpRate' })

const props = withDefaults(
  defineProps<
    RateBaseProps & {
      modelValue?: number
    }
  >(),
  {
    count: 5,
    modelValue: 0,
    lowThreshold: 2,
    highThreshold: 4,
    scoreTemplate: '{value}',
    keyboard: true,
    disabled: undefined,
    readonly: undefined,
    allowHalf: undefined,
    clearable: undefined,
    allowClear: undefined,
    showText: undefined,
    showScore: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
  change: [value: number]
  hoverChange: [value: number]
  clear: []
}>()

const slots = useSlots()
const form = useFormContext()
const hoverValue = ref(0)
const inner = ref(props.modelValue ?? 0)

watch(
  () => props.modelValue,
  (v) => {
    if (v !== undefined) inner.value = v
  },
)

const starCount = computed(() => resolveRateCount(props))
const mergedReadonly = computed(() =>
  resolveRateReadonly({
    disabled: props.disabled ?? form?.disabled.value,
    readonly: props.readonly,
  }),
)
const canClear = computed(() => resolveRateClearable(props))
const character = computed(() => resolveRateCharacter(props))
const useDefaultStar = computed(
  () => !slots.character && isDefaultRateCharacter(props),
)
const current = computed(() =>
  normalizeRateValue(inner.value, starCount.value, Boolean(props.allowHalf)),
)
const displayValue = computed(() => hoverValue.value || current.value)
const activeColor = computed(() => resolveRateActiveColor(displayValue.value, props))
const voidColor = computed(() =>
  resolveRateVoidColor({
    voidColor: props.voidColor,
    color: props.color,
    disabled: Boolean(props.disabled ?? form?.disabled.value),
    disabledVoidColor: props.disabledVoidColor,
  }),
)
const suffixText = computed(() => getRateText(displayValue.value, props))
const wrapperClass = computed(() =>
  rateClassName({
    ...props,
    disabled: Boolean(props.disabled ?? form?.disabled.value),
    hovering: hoverValue.value > 0,
  }),
)
const rootStyle = computed(() => {
  if (props.gap == null) return undefined
  const g = typeof props.gap === 'number' ? `${props.gap}px` : props.gap
  return { '--yp-rate-gap': g } as Record<string, string>
})

function fillOf(n: number) {
  return getRateItemFill(n, displayValue.value)
}

function pointerRatio(e: MouseEvent): number {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  if (!rect.width) return 1
  return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
}

function onItemMove(index: number, e: MouseEvent) {
  if (mergedReadonly.value) return
  const next = calcRateValueFromPointer(index, pointerRatio(e), Boolean(props.allowHalf))
  if (hoverValue.value !== next) {
    hoverValue.value = next
    emit('hoverChange', next)
  }
}

function onLeave() {
  if (hoverValue.value) {
    hoverValue.value = 0
    emit('hoverChange', 0)
  }
}

function commit(next: number) {
  inner.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

function onItemClick(index: number, e: MouseEvent) {
  if (mergedReadonly.value) return
  let next = calcRateValueFromPointer(index, pointerRatio(e), Boolean(props.allowHalf))
  if (canClear.value && next === current.value) {
    next = 0
    emit('clear')
  }
  commit(next)
}

function onKeydown(e: KeyboardEvent) {
  if (mergedReadonly.value || props.keyboard === false) return
  const step = props.allowHalf ? 0.5 : 1
  let next = current.value
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = current.value + step
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = current.value - step
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = starCount.value
  else return
  e.preventDefault()
  commit(normalizeRateValue(next, starCount.value, Boolean(props.allowHalf)))
}
</script>
