<template>
  <ol :class="rootClass" :style="rootStyle">
    <li
      v-for="(entry, visualIndex) in displayItems"
      :key="entry.item.key ?? entry.item.value ?? entry.index"
      :class="
        stepItemClassName(
          statusOf(entry),
          isClickable(entry),
          entry.item.disabled,
        )
      "
      :style="itemStyle"
      @click="onItemClick(entry, $event)"
    >
      <div class="yp-steps__head">
        <div class="yp-steps__icon" aria-hidden="true">
          <template v-if="themeResolved === 'dot'">
            <span class="yp-steps__dot" />
          </template>
          <template v-else-if="entry.item.icon === false" />
          <span
            v-else-if="entry.item.icon && isSvg(entry.item.icon)"
            class="yp-steps__icon-custom"
            v-html="entry.item.icon"
          />
          <span
            v-else-if="entry.item.icon"
            class="yp-steps__icon-custom"
            >{{ entry.item.icon }}</span
          >
          <svg
            v-else-if="statusOf(entry) === 'finish'"
            class="yp-steps__status-icon"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5 8.2L6.6 11.3 12.5 4.7"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg
            v-else-if="statusOf(entry) === 'error'"
            class="yp-steps__status-icon"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 5l6 6M11 5l-6 6"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <span v-else class="yp-steps__index">{{ entry.index + 1 }}</span>
        </div>
        <div
          v-if="
            directionResolved === 'vertical' &&
            visualIndex < displayItems.length - 1
          "
          class="yp-steps__rail"
          aria-hidden="true"
        />
      </div>

      <div class="yp-steps__content">
        <div class="yp-steps__title-row">
          <div class="yp-steps__title">
            {{ resolveStepItemTitle(entry.item) }}
          </div>
          <div v-if="entry.item.subTitle" class="yp-steps__subtitle">
            {{ entry.item.subTitle }}
          </div>
        </div>
        <div
          v-if="resolveStepItemDescription(entry.item)"
          class="yp-steps__description"
        >
          {{ resolveStepItemDescription(entry.item) }}
        </div>
        <div v-if="entry.item.extra" class="yp-steps__extra">
          {{ entry.item.extra }}
        </div>
      </div>

      <!-- 横向连接线放在文案之后，避免压住标题 -->
      <div
        v-if="
          directionResolved === 'horizontal' &&
          separatorResolved !== 'arrow' &&
          visualIndex < displayItems.length - 1
        "
        class="yp-steps__rail"
        aria-hidden="true"
      />

      <div
        v-if="
          separatorResolved === 'arrow' &&
          directionResolved === 'horizontal' &&
          visualIndex < displayItems.length - 1
        "
        class="yp-steps__arrow"
        aria-hidden="true"
      >
        ›
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  isStepsSvgIcon,
  normalizeStepStatus,
  resolveStepItemDescription,
  resolveStepItemTitle,
  resolveStepsCurrent,
  resolveStepsDirection,
  resolveStepsDisplayItems,
  resolveStepsItems,
  resolveStepsLabelPlacement,
  resolveStepsTheme,
  stepItemClassName,
  stepItemStatus,
  stepsClassName,
  toStepsCssSize,
  type StepItemBase,
  type StepsBaseProps,
} from 'yp-shared'

defineOptions({ name: 'YpSteps' })

const props = withDefaults(defineProps<StepsBaseProps>(), {
  current: undefined,
  active: undefined,
  defaultCurrent: 0,
  items: undefined,
  options: undefined,
  direction: undefined,
  layout: undefined,
  vertical: false,
  readonly: false,
  separator: 'line',
  sequence: 'positive',
  theme: undefined,
  type: undefined,
  progressDot: false,
  status: undefined,
  processStatus: undefined,
  finishStatus: 'finish',
  size: 'medium',
  labelPlacement: undefined,
  titlePlacement: undefined,
  contentPlacement: undefined,
  alignCenter: false,
  simple: false,
  space: undefined,
})

const emit = defineEmits<{
  'update:current': [value: number | string]
  'update:active': [value: number]
  change: [
    current: number | string,
    previous: number | string,
    context?: { e?: MouseEvent; item?: StepItemBase },
  ]
}>()

const innerCurrent = ref(
  resolveStepsCurrent(props, resolveStepsItems(props)),
)

watch(
  () => [props.current, props.active] as const,
  () => {
    if (props.current != null || props.active != null) {
      innerCurrent.value = resolveStepsCurrent(
        props,
        resolveStepsItems(props),
      )
    }
  },
)

const resolvedItems = computed(() => resolveStepsItems(props))
const directionResolved = computed(() => resolveStepsDirection(props))
const themeResolved = computed(() => resolveStepsTheme(props))
const labelPlacementResolved = computed(() =>
  resolveStepsLabelPlacement(props),
)
const separatorResolved = computed(() => props.separator ?? 'line')
const currentResolved = computed(() => {
  if (props.current != null || props.active != null) {
    return resolveStepsCurrent(props, resolvedItems.value)
  }
  return innerCurrent.value
})
const processStatusResolved = computed(() =>
  normalizeStepStatus(props.status ?? props.processStatus ?? 'process'),
)
const finishStatusResolved = computed(() =>
  normalizeStepStatus(props.finishStatus ?? 'finish'),
)

const displayItems = computed(() =>
  resolveStepsDisplayItems(resolvedItems.value, props.sequence ?? 'positive'),
)

const rootClass = computed(() =>
  stepsClassName({
    direction: directionResolved.value,
    theme: themeResolved.value,
    size: props.size,
    labelPlacement: labelPlacementResolved.value,
    separator: separatorResolved.value,
    simple: props.simple,
    readonly: props.readonly,
  }),
)

const rootStyle = computed(() => {
  if (props.space == null) return undefined
  return {
    ['--yp-steps-item-width' as string]: toStepsCssSize(props.space),
  }
})

const itemStyle = computed(() => {
  if (props.space == null) return undefined
  return { flex: `0 0 ${toStepsCssSize(props.space)}` }
})

function isSvg(icon?: string | false) {
  return isStepsSvgIcon(icon)
}

function statusOf(entry: { item: StepItemBase; index: number }) {
  return stepItemStatus(
    entry.item,
    entry.index,
    currentResolved.value,
    processStatusResolved.value,
    finishStatusResolved.value,
  )
}

function isClickable(entry: { item: StepItemBase }) {
  return !props.readonly && !entry.item.disabled
}

function emitCurrent(
  nextIndex: number,
  previousIndex: number,
  e: MouseEvent,
  item: StepItemBase,
) {
  const nextValue = item.value ?? nextIndex
  const prevItem = resolvedItems.value[previousIndex]
  const previousValue = prevItem?.value ?? previousIndex
  innerCurrent.value = nextIndex
  emit('update:current', nextValue)
  emit('update:active', nextIndex)
  emit('change', nextValue, previousValue, { e, item })
}

function onItemClick(
  entry: { item: StepItemBase; index: number },
  e: MouseEvent,
) {
  if (!isClickable(entry)) return
  if (entry.index === currentResolved.value) return
  emitCurrent(entry.index, currentResolved.value, e, entry.item)
}
</script>
