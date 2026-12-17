<template>
  <div
    ref="rootRef"
    :class="rootClass"
    :style="rootStyle"
    @scroll.passive="onScroll"
  >
    <div class="yp-virtual-list__phantom" :style="{ height: `${virtWindow.totalHeight}px` }" />
    <div
      class="yp-virtual-list__window"
      :style="{ transform: `translateY(${virtWindow.offset}px)` }"
    >
      <div
        v-for="index in visibleIndexes"
        :key="resolveKey(index)"
        class="yp-virtual-list__item"
        :style="{ height: `${itemHeight}px` }"
      >
        <slot
          :index="index"
          :item="items[index]"
          :style="{ height: `${itemHeight}px` }"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  computeVirtualListWindow,
  resolveVirtualItemHeight,
  resolveVirtualOverscan,
  toVirtualCssSize,
  virtualListClassName,
  type VirtualWindow,
} from 'yp-shared'

defineOptions({ name: 'YpVirtualList' })

const props = withDefaults(
  defineProps<{
    items?: unknown[]
    itemHeight?: number
    overscan?: number
    height?: number | string
    maxHeight?: number | string
    itemKey?: string | ((item: unknown, index: number) => string | number)
  }>(),
  {
    items: () => [],
    itemHeight: 48,
    overscan: 4,
    height: undefined,
    maxHeight: undefined,
    itemKey: undefined,
  },
)

const emit = defineEmits<{
  scroll: [payload: { scrollTop: number; start: number; end: number }]
}>()

const rootRef = ref<HTMLElement | null>(null)
const scrollTop = ref(0)
const viewportHeight = ref(0)

const items = computed(() => props.items ?? [])
const itemHeight = computed(() => resolveVirtualItemHeight(props))
const overscan = computed(() => resolveVirtualOverscan(props))

const virtWindow = computed<VirtualWindow>(() =>
  computeVirtualListWindow({
    scrollTop: scrollTop.value,
    viewportHeight: viewportHeight.value,
    itemCount: items.value.length,
    itemHeight: itemHeight.value,
    overscan: overscan.value,
  }),
)

const visibleIndexes = computed(() => {
  const list: number[] = []
  for (let i = virtWindow.value.start; i < virtWindow.value.end; i += 1) {
    list.push(i)
  }
  return list
})

const rootClass = computed(() => virtualListClassName())
const rootStyle = computed(() => {
  const style: Record<string, string> = {}
  const h = toVirtualCssSize(props.height)
  const maxH = toVirtualCssSize(props.maxHeight)
  if (h) style.height = h
  if (maxH) style.maxHeight = maxH
  if (!h && !maxH) style.height = '100%'
  return style
})

function resolveKey(index: number): string | number {
  const item = items.value[index]
  const keyProp = props.itemKey
  if (typeof keyProp === 'function') return keyProp(item, index)
  if (typeof keyProp === 'string' && item && typeof item === 'object') {
    const v = (item as Record<string, unknown>)[keyProp]
    if (v != null) return v as string | number
  }
  return index
}

function measure() {
  const el = rootRef.value
  if (!el) return
  viewportHeight.value = el.clientHeight
  scrollTop.value = el.scrollTop
}

function onScroll() {
  const el = rootRef.value
  if (!el) return
  scrollTop.value = el.scrollTop
  viewportHeight.value = el.clientHeight
  emit('scroll', {
    scrollTop: scrollTop.value,
    start: virtWindow.value.start,
    end: virtWindow.value.end,
  })
}

function scrollTo(index: number) {
  const el = rootRef.value
  if (!el) return
  const top = Math.max(0, Math.min(items.value.length - 1, index)) * itemHeight.value
  el.scrollTop = top
  scrollTop.value = top
}

let ro: ResizeObserver | null = null

onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
    ro = new ResizeObserver(() => measure())
    ro.observe(rootRef.value)
  }
})

onUnmounted(() => {
  ro?.disconnect()
  ro = null
})

watch(
  () => items.value.length,
  async () => {
    await nextTick()
    measure()
  },
)

defineExpose({
  scrollTo,
  getScrollElement: () => rootRef.value,
})
</script>
