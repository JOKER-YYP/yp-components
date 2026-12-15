<template>
  <aside :class="classes" :style="inlineStyle">
    <div class="yp-layout-sider__children">
      <slot />
    </div>
    <div
      v-if="showTrigger && !isZeroWidth"
      class="yp-layout-sider__trigger"
      role="button"
      tabindex="0"
      @click="toggle"
      @keydown.enter.prevent="toggle"
    >
      <slot name="trigger">{{ collapsedInner ? '»' : '«' }}</slot>
    </div>
    <div
      v-else-if="showTrigger && isZeroWidth && collapsedInner"
      class="yp-layout-sider__zero-trigger"
      role="button"
      tabindex="0"
      @click="toggle"
      @keydown.enter.prevent="toggle"
    >
      <slot name="trigger">☰</slot>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  siderBreakpointQuery,
  siderClassName,
  siderInlineStyle,
  shouldShowSiderTrigger,
  type GridBreakpoint,
  type LayoutCollapseType,
  type LayoutShowTrigger,
  type LayoutSiderTheme,
  type SiderBaseProps,
} from 'yp-shared'

defineOptions({ name: 'YpLayoutSider' })

const props = withDefaults(
  defineProps<{
    width?: number | string
    collapsed?: boolean
    collapsedWidth?: number | string
    collapsible?: boolean
    defaultCollapsed?: boolean
    theme?: LayoutSiderTheme
    breakpoint?: GridBreakpoint
    reverseArrow?: boolean
    bordered?: boolean
    inverted?: boolean
    showTrigger?: LayoutShowTrigger
    trigger?: unknown
    collapseMode?: 'width' | 'transform'
  }>(),
  {
    width: 200,
    collapsedWidth: 64,
    collapsible: false,
    defaultCollapsed: false,
    theme: 'dark',
    reverseArrow: false,
    bordered: false,
    inverted: false,
    collapseMode: 'width',
  },
)

const emit = defineEmits<{
  'update:collapsed': [collapsed: boolean]
  collapse: [collapsed: boolean, type: LayoutCollapseType]
  breakpoint: [broken: boolean]
}>()

const uncontrolled = ref(props.defaultCollapsed)
const collapsedInner = computed(() => props.collapsed ?? uncontrolled.value)

watch(
  () => props.collapsed,
  (v) => {
    if (v != null) uncontrolled.value = v
  },
)

function setCollapsed(next: boolean, type: LayoutCollapseType) {
  uncontrolled.value = next
  emit('update:collapsed', next)
  emit('collapse', next, type)
}

function toggle() {
  setCollapsed(!collapsedInner.value, 'clickTrigger')
}

const showTrigger = computed(() => shouldShowSiderTrigger(props as SiderBaseProps))
const isZeroWidth = computed(
  () => Number.parseFloat(String(props.collapsedWidth ?? 64)) === 0,
)

const classes = computed(() =>
  siderClassName(props as SiderBaseProps, collapsedInner.value),
)
const inlineStyle = computed(() =>
  siderInlineStyle(props as SiderBaseProps, collapsedInner.value),
)

let mql: MediaQueryList | undefined
function onBreakpointChange(e: MediaQueryList | MediaQueryListEvent) {
  const broken = 'matches' in e ? e.matches : false
  emit('breakpoint', broken)
  if (props.collapsible || props.breakpoint) {
    setCollapsed(broken, 'responsive')
  }
}

onMounted(() => {
  if (!props.breakpoint || typeof window === 'undefined' || !window.matchMedia) return
  mql = window.matchMedia(siderBreakpointQuery(props.breakpoint))
  onBreakpointChange(mql)
  mql.addEventListener?.('change', onBreakpointChange)
})

onUnmounted(() => {
  mql?.removeEventListener?.('change', onBreakpointChange)
})
</script>
