<template>
  <span :class="wrapClass" :style="wrapStyle">
    <YpTooltip
      :disabled="!tooltipEnabled || !isTruncated || expandedResolved"
      :title="tooltipText"
    >
      <span
        ref="textRef"
        :class="textClass"
        :style="textStyle"
        @click="onTextClick"
      >
        <slot>{{ content }}</slot>
        <span v-if="suffix && !expandedResolved" class="yp-ellipsis__suffix">{{
          suffix
        }}</span>
      </span>
    </YpTooltip>
    <button
      v-if="showExpandButton"
      type="button"
      class="yp-ellipsis__expand"
      @click.stop="toggleExpand"
    >
      <slot name="symbol" :expanded="expandedResolved">{{ symbolLabel }}</slot>
    </button>
  </span>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  type CSSProperties,
} from 'vue'
import {
  ellipsisClassName,
  measureEllipsisTruncated,
  resolveEllipsisCollapsible,
  resolveEllipsisExpandable,
  resolveEllipsisLines,
  resolveEllipsisMaxWidth,
  resolveEllipsisSymbol,
  resolveEllipsisTooltipEnabled,
  type EllipsisExpandTrigger,
} from 'yp-shared'
import YpTooltip from '../tooltip/Tooltip.vue'

defineOptions({ name: 'YpEllipsis' })

const props = withDefaults(
  defineProps<{
    lines?: number
    lineClamp?: number | string
    truncated?: boolean
    expandable?: boolean | 'collapsible'
    collapsible?: boolean
    expandTrigger?: EllipsisExpandTrigger
    expanded?: boolean
    defaultExpanded?: boolean
    symbol?: string
    expandText?: string
    collapseText?: string
    suffix?: string
    tooltip?: boolean
    tooltipOnOverflow?: boolean
    tooltipContent?: string
    maxWidth?: number | string
    content?: string
  }>(),
  {
    lines: undefined,
    expandable: false,
    collapsible: true,
    // 必须显式 undefined，否则 Boolean prop 缺省会被收成 false，展开永远无效
    expanded: undefined,
    defaultExpanded: false,
    tooltip: undefined,
    tooltipOnOverflow: undefined,
  },
)

const emit = defineEmits<{
  'update:expanded': [boolean]
  expand: [expanded: boolean]
  ellipsis: [truncated: boolean]
}>()

const slots = useSlots()
const textRef = ref<HTMLElement | null>(null)
const isTruncated = ref(false)
const innerExpanded = ref(Boolean(props.defaultExpanded))

const lines = computed(() => resolveEllipsisLines(props))
const multiline = computed(() => lines.value > 1)
const expandableResolved = computed(() => resolveEllipsisExpandable(props))
const collapsibleResolved = computed(() => resolveEllipsisCollapsible(props))
const tooltipEnabled = computed(() => resolveEllipsisTooltipEnabled(props))
const maxWidthCss = computed(() => resolveEllipsisMaxWidth(props.maxWidth))

const isExpandedControlled = computed(() => props.expanded !== undefined)
const expandedResolved = computed(() =>
  isExpandedControlled.value ? Boolean(props.expanded) : innerExpanded.value,
)

const showExpandButton = computed(() => {
  if (!expandableResolved.value) return false
  if (props.expandTrigger === 'click') return false
  if (expandedResolved.value) return collapsibleResolved.value
  // expandable 时始终给出入口；截断检测失败时也不至于没按钮
  return true
})

const symbolLabel = computed(() =>
  resolveEllipsisSymbol(props, expandedResolved.value),
)

const tooltipText = computed(() => {
  if (props.tooltipContent) return props.tooltipContent
  if (props.content) return props.content
  const el = textRef.value
  return el?.textContent?.trim() || ''
})

const wrapClass = computed(() => 'yp-ellipsis-wrap')
const wrapStyle = computed((): CSSProperties => ({
  maxWidth: maxWidthCss.value,
}))

const textClass = computed(() =>
  ellipsisClassName({
    expanded: expandedResolved.value,
    multiline: multiline.value,
    clickable:
      props.expandTrigger === 'click' &&
      (isTruncated.value || expandedResolved.value),
    truncated: !expandedResolved.value && isTruncated.value,
  }),
)

const textStyle = computed((): CSSProperties => {
  const style: CSSProperties = {}
  if (expandedResolved.value) {
    style.webkitLineClamp = 'unset'
    style.display = multiline.value ? 'block' : 'inline'
    style.overflow = 'visible'
    style.textOverflow = 'clip'
    style.whiteSpace = 'normal'
    return style
  }
  if (multiline.value) {
    style.WebkitLineClamp = String(lines.value)
  }
  return style
})

function setExpanded(next: boolean) {
  if (next && !expandableResolved.value) return
  if (!next && !collapsibleResolved.value && expandedResolved.value) return
  if (!isExpandedControlled.value) innerExpanded.value = next
  emit('update:expanded', next)
  emit('expand', next)
  void nextTick(measure)
}

function toggleExpand() {
  if (expandedResolved.value) {
    if (!collapsibleResolved.value) return
    setExpanded(false)
  } else {
    setExpanded(true)
  }
}

function onTextClick() {
  if (props.expandTrigger !== 'click') return
  // 已展开可收起；未展开时有截断或多行配置即可点
  if (expandedResolved.value) {
    toggleExpand()
    return
  }
  if (isTruncated.value || multiline.value) toggleExpand()
}

function measure() {
  const el = textRef.value
  const truncated = measureEllipsisTruncated(
    el,
    lines.value,
    expandedResolved.value,
  )
  if (truncated !== isTruncated.value) {
    isTruncated.value = truncated
    emit('ellipsis', truncated)
  } else {
    isTruncated.value = truncated
  }
}

let ro: ResizeObserver | null = null

onMounted(() => {
  void nextTick(measure)
  if (typeof ResizeObserver !== 'undefined' && textRef.value) {
    ro = new ResizeObserver(() => measure())
    ro.observe(textRef.value)
  }
})

onBeforeUnmount(() => {
  ro?.disconnect()
  ro = null
})

watch(
  () =>
    [
      props.content,
      props.lines,
      props.lineClamp,
      props.truncated,
      props.maxWidth,
      props.suffix,
      props.expanded,
      expandedResolved.value,
    ] as const,
  () => {
    void nextTick(measure)
  },
)

defineExpose({
  isTruncated,
  expand: () => setExpanded(true),
  collapse: () => setExpanded(false),
  toggle: toggleExpand,
})
</script>
