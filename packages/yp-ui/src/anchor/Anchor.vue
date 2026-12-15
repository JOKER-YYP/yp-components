<template>
  <nav ref="rootRef" :class="rootClass" :style="rootStyle">
    <div v-if="showMarker && direction !== 'horizontal'" class="yp-anchor__rail" aria-hidden="true">
      <span class="yp-anchor__ink" :style="inkStyle" />
      <slot name="cursor" />
    </div>
    <div class="yp-anchor__list" role="list">
      <a
        v-for="item in flatItems"
        :key="item.flatKey"
        role="listitem"
        :href="linkHref(item)"
        :target="item.target"
        :class="linkClass(item)"
        :style="linkPadStyle(item.depth)"
        :data-href="item.href"
        @click="onLinkClick($event, item)"
      >
        {{ item.title }}
      </a>
    </div>
  </nav>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import {
  anchorClassName,
  anchorLinkClassName,
  flattenAnchorItems,
  getActiveAnchorHref,
  resolveAnchorBounds,
  resolveAnchorDirection,
  resolveAnchorDuration,
  resolveAnchorScrollContainer,
  resolveAnchorShowMarker,
  resolveAnchorSize,
  resolveAnchorTargetOffset,
  resolveAnchorType,
  scrollToAnchorHref,
  updateAnchorHistory,
  type AnchorDirection,
  type AnchorItemBase,
  type AnchorScrollTarget,
  type AnchorSizeInput,
  type AnchorType,
} from 'yp-shared'

defineOptions({ name: 'YpAnchor' })

const props = withDefaults(
  defineProps<{
    items?: AnchorItemBase[]
    affix?: boolean
    offsetTop?: number
    offsetBottom?: number
    targetOffset?: number
    offset?: number
    bounds?: number
    bound?: number
    getContainer?: AnchorScrollTarget
    container?: AnchorScrollTarget
    listenTo?: AnchorScrollTarget
    direction?: AnchorDirection
    type?: AnchorType
    size?: AnchorSizeInput
    marker?: boolean
    showInkInFixed?: boolean
    showRail?: boolean
    showBackground?: boolean
    updateHash?: boolean
    replace?: boolean
    ignoreGap?: boolean
    duration?: number
    activeHref?: string
    getCurrentAnchor?: (activeLink: string) => string
  }>(),
  {
    items: () => [],
    affix: false,
    direction: 'vertical',
    type: 'default',
    size: 'md',
    marker: true,
    showRail: true,
    showBackground: false,
    updateHash: false,
    replace: false,
    ignoreGap: false,
    duration: 300,
  },
)

const emit = defineEmits<{
  (e: 'change', current: string, prev: string): void
  (e: 'click', payload: { e: MouseEvent; href: string; title: string }): void
  (e: 'update:activeHref', href: string): void
}>()

const rootRef = ref<HTMLElement | null>(null)
const active = ref('')
const inkTop = ref(0)
const inkHeight = ref(0)
let listenEl: Window | HTMLElement | Document = window
let animating = false
let animTimer = 0

const flatItems = computed(() => flattenAnchorItems(props.items))
const hrefs = computed(() => flatItems.value.map((i) => i.href))
const direction = computed(() => resolveAnchorDirection(props.direction))
const showMarker = computed(() =>
  resolveAnchorShowMarker({
    marker: props.marker,
    showRail: props.showRail,
    showInkInFixed: props.showInkInFixed,
    affix: props.affix,
    type: props.type,
  }),
)

const rootClass = computed(() =>
  anchorClassName({
    affix: props.affix,
    direction: direction.value,
    type: resolveAnchorType(props.type),
    size: resolveAnchorSize(props.size),
    showBackground: props.showBackground,
  }),
)

const rootStyle = computed(() => {
  const style: CSSProperties = {}
  if (props.affix) style.top = `${props.offsetTop ?? 0}px`
  return style
})

const inkStyle = computed(
  (): CSSProperties => ({
    transform: `translateY(${inkTop.value}px)`,
    height: `${inkHeight.value}px`,
  }),
)

function linkClass(item: (typeof flatItems.value)[number]) {
  return anchorLinkClassName({
    active: active.value === item.href,
    depth: item.depth,
  })
}

function linkPadStyle(depth: number): CSSProperties | undefined {
  if (direction.value === 'horizontal' || !depth) return undefined
  return { paddingLeft: `${12 + depth * 16}px` }
}

function linkHref(item: AnchorItemBase) {
  if (props.updateHash || props.replace || item.replace) return item.href
  return 'javascript:void(0)'
}

function setActive(href: string) {
  const next = props.getCurrentAnchor ? props.getCurrentAnchor(href) : href
  if (next === active.value) {
    nextTick(() => updateInk())
    return
  }
  const prev = active.value
  active.value = next
  emit('update:activeHref', next)
  emit('change', next, prev)
  nextTick(() => updateInk())
}

function updateInk() {
  if (!showMarker.value || !rootRef.value || direction.value === 'horizontal') return
  const esc =
    typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
      ? CSS.escape(active.value)
      : active.value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
  const link = rootRef.value.querySelector(
    `.yp-anchor__link[data-href="${esc}"]`,
  ) as HTMLElement | null
  const list = rootRef.value.querySelector('.yp-anchor__list') as HTMLElement | null
  if (!link || !list) {
    inkHeight.value = 0
    return
  }
  inkTop.value = link.offsetTop - list.offsetTop
  inkHeight.value = link.offsetHeight
}

function syncFromScroll() {
  if (animating) return
  if (props.activeHref != null && props.activeHref !== '') {
    setActive(props.activeHref)
    return
  }
  const linkOffsets: Record<string, number> = {}
  flatItems.value.forEach((item) => {
    if (item.targetOffset != null) linkOffsets[item.href] = item.targetOffset
  })
  const found = getActiveAnchorHref(
    hrefs.value,
    listenEl,
    props.ignoreGap ? 0 : resolveAnchorTargetOffset(props),
    props.ignoreGap ? 0 : resolveAnchorBounds(props),
    linkOffsets,
  )
  if (found) setActive(found)
}

function onScroll() {
  syncFromScroll()
}

function bind() {
  unbind()
  listenEl = resolveAnchorScrollContainer(props)
  const node = listenEl === document ? window : listenEl
  node.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', updateInk)
  syncFromScroll()
  nextTick(() => updateInk())
}

function unbind() {
  const node = listenEl === document ? window : listenEl
  node.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', updateInk)
  if (animTimer) {
    window.clearTimeout(animTimer)
    animTimer = 0
  }
}

function onLinkClick(e: MouseEvent, item: AnchorItemBase) {
  e.preventDefault()
  e.stopPropagation()
  emit('click', { e, href: item.href, title: item.title })
  updateAnchorHistory(item.href, {
    replace: item.replace ?? props.replace,
    updateHash: props.updateHash || item.replace || props.replace,
  })
  if (item.customScroll) {
    setActive(item.href)
    return
  }
  animating = true
  setActive(item.href)
  scrollToAnchorHref(item.href, {
    container: listenEl,
    targetOffset: item.targetOffset ?? resolveAnchorTargetOffset(props),
    duration: resolveAnchorDuration(props.duration),
  })
  if (animTimer) window.clearTimeout(animTimer)
  animTimer = window.setTimeout(() => {
    animating = false
  }, resolveAnchorDuration(props.duration) + 80) as unknown as number
}

function scrollTo(href: string) {
  const item = flatItems.value.find((i) => i.href === href)
  animating = true
  setActive(href)
  scrollToAnchorHref(href, {
    container: listenEl,
    targetOffset: item?.targetOffset ?? resolveAnchorTargetOffset(props),
    duration: resolveAnchorDuration(props.duration),
    customScroll: item?.customScroll,
  })
  if (animTimer) window.clearTimeout(animTimer)
  animTimer = window.setTimeout(() => {
    animating = false
  }, resolveAnchorDuration(props.duration) + 50) as unknown as number
}

watch(
  () =>
    [
      props.items,
      props.container,
      props.listenTo,
      props.getContainer,
      props.activeHref,
    ] as const,
  async () => {
    await nextTick()
    bind()
  },
)

onMounted(async () => {
  await nextTick()
  if (props.activeHref) setActive(props.activeHref)
  else if (flatItems.value[0]) setActive(flatItems.value[0].href)
  bind()
})
onBeforeUnmount(() => unbind())

defineExpose({ scrollTo })
</script>
