<template>
  <span ref="placeholderRef" class="yp-back-top-placeholder" aria-hidden="true" />
  <button
    type="button"
    :class="rootClass"
    :style="mergedStyle"
    :aria-hidden="!visible"
    :tabindex="visible ? 0 : -1"
    aria-label="回到顶部"
    @click="onClick"
  >
    <slot>
      <span class="yp-back-top__icon" aria-hidden="true">↑</span>
    </slot>
  </button>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import {
  backTopClassName,
  backTopPositionStyle,
  getScrollTarget,
  getScrollTop,
  isBackTopShowControlled,
  resolveBackTopDuration,
  resolveBackTopListenTarget,
  resolveBackTopScrollElement,
  resolveBackTopShape,
  resolveBackTopSize,
  resolveBackTopTheme,
  resolveBackTopVisibilityHeight,
  scrollBackToTop,
  shouldShowBackTop,
  type BackTopScrollTarget,
  type BackTopShape,
  type BackTopSizeInput,
  type BackTopTheme,
} from 'yp-shared'

defineOptions({ name: 'YpBackTop' })

const props = withDefaults(
  defineProps<{
    visibilityHeight?: number
    visibleHeight?: number | string
    duration?: number
    target?: BackTopScrollTarget
    container?: BackTopScrollTarget
    listenTo?: BackTopScrollTarget
    scrollTarget?: BackTopScrollTarget
    right?: number | string
    bottom?: number | string
    offset?: [number | string, number | string]
    shape?: BackTopShape
    size?: BackTopSizeInput
    theme?: BackTopTheme
    show?: boolean
  }>(),
  {
    duration: 300,
    shape: 'circle',
    size: 'md',
    theme: 'light',
  },
)

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
  (e: 'update:show', visible: boolean): void
  (e: 'show'): void
  (e: 'hide'): void
}>()

const instance = getCurrentInstance()
const placeholderRef = ref<HTMLElement | null>(null)

function showIsControlled() {
  return isBackTopShowControlled(
    instance?.vnode.props as Record<string, unknown> | undefined,
  )
}

const visible = ref(
  (showIsControlled() ? props.show === true : false) ||
    (!showIsControlled() &&
      resolveBackTopVisibilityHeight({
        visibilityHeight: props.visibilityHeight,
        visibleHeight: props.visibleHeight,
      }) === 0),
)
let listenEl: Window | HTMLElement | Document = window
let raf = 0
let retryTimer = 0

const visibilityHeight = computed(() => resolveBackTopVisibilityHeight(props))
const durationMs = computed(() => resolveBackTopDuration(props.duration))

const rootClass = computed(() =>
  backTopClassName({
    visible: visible.value,
    shape: resolveBackTopShape(props.shape),
    size: resolveBackTopSize(props.size),
    theme: resolveBackTopTheme(props.theme),
  }),
)

const mergedStyle = computed(() => {
  const pos = backTopPositionStyle(props)
  return {
    ...pos,
    visibility: visible.value ? 'visible' : 'hidden',
    opacity: visible.value ? 1 : 0,
    pointerEvents: visible.value ? 'auto' : 'none',
  } as CSSProperties
})

function syncVisible() {
  const scrollTop = getScrollTop(listenEl)
  const controlled = showIsControlled()
  const next = shouldShowBackTop(
    scrollTop,
    visibilityHeight.value,
    controlled ? props.show : undefined,
  )
  if (next === visible.value) return
  visible.value = next
  emit('update:show', next)
  if (next) emit('show')
  else emit('hide')
}

function onScroll() {
  if (raf) cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    raf = 0
    syncVisible()
  })
}

function isElementTarget(el: Window | HTMLElement | Document) {
  return el !== window && el !== document
}

function bind() {
  unbind()
  listenEl = resolveBackTopListenTarget(props, placeholderRef.value)
  const node = listenEl === document ? window : listenEl
  node.addEventListener('scroll', onScroll, { passive: true })
  if (node !== window) {
    window.addEventListener('scroll', onScroll, { passive: true })
  }
  syncVisible()

  const raw = props.listenTo ?? props.container ?? props.target
  if (typeof raw === 'function' && !isElementTarget(listenEl)) {
    let tries = 0
    const poll = () => {
      tries += 1
      const again = getScrollTarget(raw)
      if (isElementTarget(again)) {
        bind()
        return
      }
      if (tries < 20) {
        retryTimer = window.setTimeout(poll, 50) as unknown as number
      }
    }
    retryTimer = window.setTimeout(poll, 50) as unknown as number
  }
}

function unbind() {
  const node = listenEl === document ? window : listenEl
  node.removeEventListener('scroll', onScroll)
  window.removeEventListener('scroll', onScroll)
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
  if (retryTimer) {
    clearTimeout(retryTimer)
    retryTimer = 0
  }
}

function onClick(e: MouseEvent) {
  if (!visible.value) return
  const scrollEl = resolveBackTopScrollElement(props, placeholderRef.value)
  scrollBackToTop(scrollEl, durationMs.value)
  emit('click', e)
}

watch(
  () =>
    [
      props.target,
      props.container,
      props.listenTo,
      props.visibilityHeight,
      props.visibleHeight,
      props.show,
    ] as const,
  async () => {
    await nextTick()
    bind()
  },
)

onMounted(async () => {
  await nextTick()
  bind()
})
onBeforeUnmount(() => unbind())
</script>
