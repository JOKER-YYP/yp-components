<template>
  <div
    ref="rootRef"
    :class="rootClass"
    :style="rootStyle"
  >
    <template v-for="(pane, index) in paneItems" :key="index">
      <div
        :class="paneClass(index)"
        :style="paneStyle(index)"
      >
        <component
          :is="cloneVNode(pane.vnode)"
          v-if="pane.vnode"
        />
        <template v-else>
          <slot :name="pane.slotName" />
        </template>
      </div>

      <div
        v-if="index < paneItems.length - 1"
        :class="handleClass(index)"
        :style="handleStyle"
        @mousedown="(e) => onHandleDown(e, index)"
      >
        <slot name="resize-trigger">
          <span class="yp-splitter__handle-bar" aria-hidden="true" />
        </slot>
        <button
          v-if="showCollapse(index, 'start')"
          type="button"
          class="yp-splitter__collapse yp-splitter__collapse--start"
          aria-label="collapse start"
          @click.stop="toggleCollapse(index, 'start')"
        >
          ‹
        </button>
        <button
          v-if="showCollapse(index, 'end')"
          type="button"
          class="yp-splitter__collapse yp-splitter__collapse--end"
          aria-label="collapse end"
          @click.stop="toggleCollapse(index, 'end')"
        >
          ›
        </button>
        <div
          v-if="lazy && dragging && activeHandle === index"
          class="yp-splitter__ghost"
          :style="ghostStyle"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import {
  Comment,
  Fragment,
  Text,
  cloneVNode,
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  type CSSProperties,
  type VNode,
} from 'vue'
import {
  clampSplitterPair,
  initSplitterSizes,
  isSplitterHandleResizable,
  parseSplitterSize,
  resolvePanelCollapsible,
  resolveSplitterHandleSize,
  resolveSplitterLayout,
  splitterClassName,
  splitterHandleClassName,
  splitterPaneClassName,
  type SplitterLayout,
  type SplitterPanelConfig,
  type SplitterPanelSizeLimit,
  type SplitterSizeValue,
} from 'yp-shared'
import SplitterPanel from './SplitterPanel.vue'

defineOptions({ name: 'YpSplitter' })

const props = withDefaults(
  defineProps<{
    layout?: SplitterLayout
    direction?: SplitterLayout
    orientation?: SplitterLayout
    vertical?: boolean
    lazy?: boolean
    disabled?: boolean
    size?: SplitterSizeValue
    defaultSize?: SplitterSizeValue
    min?: SplitterSizeValue
    max?: SplitterSizeValue
    resizable?: boolean
    splitSize?: number
    resizeTriggerSize?: number
    panelSize?: SplitterPanelSizeLimit
  }>(),
  {
    layout: 'horizontal',
    lazy: false,
    disabled: false,
    resizable: true,
    defaultSize: '40%',
  },
)

const emit = defineEmits<{
  resize: [sizes: number[], index?: number]
  resizeStart: [sizes: number[], index?: number]
  resizeEnd: [sizes: number[], index?: number]
  'resize-start': [sizes: number[], index?: number]
  'resize-end': [sizes: number[], index?: number]
  collapse: [collapsed: boolean[], sizes: number[], index?: number]
  'update:size': [size: number]
}>()

const slots = useSlots()
const rootRef = ref<HTMLElement | null>(null)
const sizes = ref<number[]>([])
const initialSizes = ref<number[]>([])
const collapsedCache = ref<Array<number | null>>([])
const dragging = ref(false)
const activeHandle = ref(-1)
const lazyOffset = ref(0)

const layoutMode = computed(() => resolveSplitterLayout(props))
const handleSize = computed(() => resolveSplitterHandleSize(props))
const isVertical = computed(() => layoutMode.value === 'vertical')

function flatten(nodes: VNode[] | undefined): VNode[] {
  const out: VNode[] = []
  for (const node of nodes ?? []) {
    if (!node || node.type === Comment) continue
    if (node.type === Fragment && Array.isArray(node.children)) {
      out.push(...flatten(node.children as VNode[]))
    } else if (node.type !== Text || String(node.children || '').trim()) {
      out.push(node)
    }
  }
  return out
}

function isPanelVNode(vnode: VNode): boolean {
  const t = vnode.type as { name?: string; __name?: string } | string
  if (t === SplitterPanel) return true
  if (typeof t === 'object' && t) {
    return t.name === 'YpSplitterPanel' || t.__name === 'SplitterPanel'
  }
  return false
}

function readPanelConfig(vnode: VNode): SplitterPanelConfig {
  const p = (vnode.props || {}) as Record<string, unknown>
  return {
    size: p.size as SplitterSizeValue | undefined,
    defaultSize: (p.defaultSize ?? p['default-size']) as SplitterSizeValue | undefined,
    min: p.min as SplitterSizeValue | undefined,
    max: p.max as SplitterSizeValue | undefined,
    resizable: p.resizable as boolean | undefined,
    collapsible: p.collapsible as SplitterPanelConfig['collapsible'],
  }
}

const panelNodes = computed(() =>
  flatten(slots.default?.() as VNode[] | undefined).filter(isPanelVNode),
)

const paneItems = computed(() => {
  if (panelNodes.value.length >= 2) {
    return panelNodes.value.map((vnode) => ({
      vnode,
      config: readPanelConfig(vnode),
      slotName: '' as string,
    }))
  }
  // 双面板：#1/#2（Naive）或 #first/#second
  const hasNaive = !!(slots[1] || slots[2] || slots['1'] || slots['2'])
  const firstName = hasNaive ? (slots[1] || slots['1'] ? '1' : 'first') : 'first'
  const secondName = hasNaive ? (slots[2] || slots['2'] ? '2' : 'second') : 'second'
  return [
    {
      vnode: null as VNode | null,
      config: {
        size: props.size,
        defaultSize: props.defaultSize,
        min: props.min,
        max: props.max,
        resizable: props.resizable,
      } satisfies SplitterPanelConfig,
      slotName: firstName,
    },
    {
      vnode: null as VNode | null,
      config: {
        min: props.panelSize?.min,
        max: props.panelSize?.max,
        resizable: props.resizable,
      } satisfies SplitterPanelConfig,
      slotName: secondName,
    },
  ]
})

const panelConfigs = computed(() => paneItems.value.map((p) => p.config))

const rootClass = computed(() =>
  splitterClassName({
    layout: layoutMode.value,
    disabled: props.disabled,
    lazy: props.lazy,
    dragging: dragging.value,
  }),
)

const rootStyle = computed(
  () =>
    ({
      '--yp-splitter-handle-size': `${handleSize.value}px`,
    }) as CSSProperties,
)

const handleStyle = computed(
  () =>
    ({
      [isVertical.value ? 'height' : 'width']: `${handleSize.value}px`,
    }) as CSSProperties,
)

function paneClass(index: number) {
  return splitterPaneClassName({
    collapsed: (sizes.value[index] ?? 0) <= 0.5,
    rest: false,
  })
}

function paneStyle(index: number): CSSProperties {
  const px = sizes.value[index] ?? 0
  if (isVertical.value) {
    return {
      height: `${px}px`,
      flexGrow: 0,
      flexShrink: 0,
      flexBasis: `${px}px`,
    }
  }
  return {
    width: `${px}px`,
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: `${px}px`,
  }
}

function handleClass(index: number) {
  return splitterHandleClassName({
    disabled: !isSplitterHandleResizable(
      panelConfigs.value,
      index,
      props.resizable,
      props.disabled,
    ),
    active: dragging.value && activeHandle.value === index,
  })
}

function showCollapse(handleIndex: number, side: 'start' | 'end') {
  // start collapses left/top pane (handleIndex), end collapses right/bottom (handleIndex+1)
  const paneIndex = side === 'start' ? handleIndex : handleIndex + 1
  const cfg = panelConfigs.value[paneIndex]
  const flags = resolvePanelCollapsible(cfg?.collapsible)
  return side === 'start' ? flags.start : flags.end
}

const ghostStyle = computed(() => {
  const offset = lazyOffset.value
  if (isVertical.value) {
    return { transform: `translateY(${offset}px)` } as CSSProperties
  }
  return { transform: `translateX(${offset}px)` } as CSSProperties
})

function containerSize(): number {
  const el = rootRef.value
  if (!el) return 0
  return isVertical.value ? el.clientHeight : el.clientWidth
}

function reinit(force = false) {
  const total = containerSize()
  if (total <= 0) return
  if (!force && sizes.value.length === paneItems.value.length && sizes.value.some((v) => v > 0)) {
    return
  }
  const next = initSplitterSizes(
    total,
    handleSize.value,
    panelConfigs.value,
    props,
  )
  sizes.value = next
  initialSizes.value = next.slice()
  collapsedCache.value = next.map(() => null)
}

function emitSizes(type: 'resize' | 'resizeStart' | 'resizeEnd', index?: number) {
  const payload = sizes.value.map((v) => Math.round(v * 100) / 100)
  if (type === 'resize') {
    emit('resize', payload, index)
    if (payload.length >= 1) emit('update:size', payload[0])
  } else if (type === 'resizeStart') {
    emit('resizeStart', payload, index)
    emit('resize-start', payload, index)
  } else {
    emit('resizeEnd', payload, index)
    emit('resize-end', payload, index)
  }
}

function applyPair(index: number, primary: number, emitResize = true) {
  sizes.value = clampSplitterPair(
    sizes.value,
    index,
    primary,
    panelConfigs.value,
    containerSize(),
    handleSize.value,
    props,
  )
  if (emitResize) emitSizes('resize', index)
}

function onHandleDown(e: MouseEvent, index: number) {
  if (
    !isSplitterHandleResizable(
      panelConfigs.value,
      index,
      props.resizable,
      props.disabled,
    )
  ) {
    return
  }
  e.preventDefault()
  const startPos = isVertical.value ? e.clientY : e.clientX
  const base = sizes.value[index]
  dragging.value = true
  activeHandle.value = index
  lazyOffset.value = 0
  emitSizes('resizeStart', index)

  const move = (ev: MouseEvent) => {
    const pos = isVertical.value ? ev.clientY : ev.clientX
    const delta = pos - startPos
    if (props.lazy) {
      lazyOffset.value = delta
      return
    }
    applyPair(index, base + delta, true)
  }

  const up = (ev: MouseEvent) => {
    document.removeEventListener('mousemove', move)
    document.removeEventListener('mouseup', up)
    if (props.lazy) {
      const pos = isVertical.value ? ev.clientY : ev.clientX
      applyPair(index, base + (pos - startPos), true)
    }
    dragging.value = false
    activeHandle.value = -1
    lazyOffset.value = 0
    emitSizes('resizeEnd', index)
  }

  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', up)
}

function toggleCollapse(handleIndex: number, side: 'start' | 'end') {
  const paneIndex = side === 'start' ? handleIndex : handleIndex + 1
  const neighbor = side === 'start' ? handleIndex + 1 : handleIndex
  const current = sizes.value[paneIndex] ?? 0
  const next = sizes.value.slice()
  if (current <= 0.5) {
    const restored = collapsedCache.value[paneIndex] ?? initialSizes.value[paneIndex] ?? 120
    const give = Math.min(restored, next[neighbor] ?? restored)
    next[paneIndex] = give
    next[neighbor] = Math.max(0, (next[neighbor] ?? 0) - give)
    collapsedCache.value[paneIndex] = null
  } else {
    collapsedCache.value[paneIndex] = current
    next[neighbor] = (next[neighbor] ?? 0) + current
    next[paneIndex] = 0
  }
  sizes.value = next
  const collapsed = sizes.value.map((v) => v <= 0.5)
  emit('collapse', collapsed, sizes.value.slice(), handleIndex)
  emitSizes('resize', handleIndex)
}

function getSizes() {
  return sizes.value.slice()
}

function setSizes(next: Array<number | string | 'auto'>) {
  const total = containerSize()
  const gap = handleSize.value * Math.max(0, paneItems.value.length - 1)
  const available = Math.max(0, total - gap)
  const parsed = next.map((v, i) => {
    if (v === 'auto') return null
    return parseSplitterSize(v, available, sizes.value[i] ?? available / next.length)
  })
  const known = parsed.reduce<number>((s, v) => s + (v ?? 0), 0)
  const unknown = parsed.filter((v) => v == null).length
  const each = unknown ? Math.max(0, available - known) / unknown : 0
  sizes.value = parsed.map((v) => (v == null ? each : v))
  emitSizes('resize')
}

function reset() {
  sizes.value = initialSizes.value.slice()
  collapsedCache.value = sizes.value.map(() => null)
  emitSizes('resize')
}

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  nextTick(() => {
    reinit(true)
    if (typeof ResizeObserver === 'undefined' || !rootRef.value) return
    resizeObserver = new ResizeObserver(() => {
      if (dragging.value) return
      const total = containerSize()
      const gap = handleSize.value * Math.max(0, sizes.value.length - 1)
      const available = Math.max(0, total - gap)
      const sum = sizes.value.reduce((a, b) => a + b, 0)
      if (sum <= 0) {
        reinit(true)
        return
      }
      if (Math.abs(sum - available) > 1) {
        const scale = available / sum
        sizes.value = sizes.value.map((v) => v * scale)
      }
    })
    resizeObserver.observe(rootRef.value)
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
})

watch(
  () => [props.layout, props.direction, props.orientation, props.vertical, props.defaultSize, props.size],
  () => nextTick(() => reinit(true)),
)

watch(paneItems, () => nextTick(() => reinit(true)), { deep: true })

defineExpose({
  getSizes,
  setSizes,
  reset,
})
</script>
