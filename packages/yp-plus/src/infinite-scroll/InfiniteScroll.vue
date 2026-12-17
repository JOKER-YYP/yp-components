<template>
  <div ref="rootRef" :class="rootClass">
    <slot />
    <div class="yp-infinite-scroll__footer">
      <slot v-if="loading" name="loading">
        <span class="yp-infinite-scroll__hint">加载中…</span>
      </slot>
      <slot v-else-if="!hasMore" name="finished">
        <span class="yp-infinite-scroll__hint">没有更多了</span>
      </slot>
      <slot v-else-if="errored" name="error">
        <span class="yp-infinite-scroll__hint yp-infinite-scroll__hint--error">
          加载失败
        </span>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  infiniteScrollClassName,
  isScrollNearBottom,
  resolveInfiniteScrollHasMore,
  resolveInfiniteScrollImmediate,
  resolveInfiniteScrollThreshold,
} from 'yp-shared'

defineOptions({ name: 'YpInfiniteScroll' })

const props = withDefaults(
  defineProps<{
    hasMore?: boolean
    loading?: boolean
    disabled?: boolean
    threshold?: number
    immediate?: boolean
    /** 自定义滚动容器；默认组件自身 */
    target?: string | HTMLElement | null
  }>(),
  {
    hasMore: true,
    loading: false,
    disabled: false,
    threshold: 80,
    immediate: true,
    target: undefined,
  },
)

const emit = defineEmits<{
  load: []
}>()

const rootRef = ref<HTMLElement | null>(null)
const errored = ref(false)
let scrollEl: HTMLElement | Window | null = null

const hasMore = computed(() => resolveInfiniteScrollHasMore(props))
const threshold = computed(() => resolveInfiniteScrollThreshold(props))
const loading = computed(() => props.loading === true)
const disabled = computed(() => props.disabled === true)

const rootClass = computed(() =>
  infiniteScrollClassName({
    loading: loading.value,
    disabled: disabled.value,
    finished: !hasMore.value,
  }),
)

function resolveTarget(): HTMLElement | Window | null {
  if (props.target == null || props.target === '') return rootRef.value
  if (typeof props.target === 'string') {
    return document.querySelector(props.target) as HTMLElement | null
  }
  return props.target
}

function check() {
  if (disabled.value || loading.value || !hasMore.value) return
  const el = scrollEl
  if (!el) return
  if (el === window) {
    const doc = document.documentElement
    const remain =
      doc.scrollHeight - window.scrollY - window.innerHeight
    if (remain <= threshold.value) emit('load')
    return
  }
  if (isScrollNearBottom(el as HTMLElement, threshold.value)) emit('load')
}

function bind() {
  unbind()
  scrollEl = resolveTarget()
  if (!scrollEl) return
  scrollEl.addEventListener('scroll', check, { passive: true })
}

function unbind() {
  if (!scrollEl) return
  scrollEl.removeEventListener('scroll', check)
  scrollEl = null
}

watch(
  () => [props.target, props.loading, props.hasMore, props.disabled],
  async () => {
    await nextTick()
    bind()
    if (resolveInfiniteScrollImmediate(props)) check()
  },
)

onMounted(async () => {
  await nextTick()
  bind()
  if (resolveInfiniteScrollImmediate(props)) check()
})

onUnmounted(unbind)

defineExpose({ check })
</script>
