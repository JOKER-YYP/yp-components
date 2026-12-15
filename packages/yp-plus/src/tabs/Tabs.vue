<template>
  <div :class="rootClass">
    <div class="yp-tabs__nav-wrap">
      <div class="yp-tabs__scroll">
        <button
          v-if="showScrollButton && scrollState.overflow"
          type="button"
          class="yp-tabs__scroll-btn yp-tabs__scroll-btn--prev"
          :disabled="!scrollState.canPrev"
          :aria-label="isVertical ? 'Scroll up' : 'Scroll left'"
          @click="onScrollPage('prev')"
        >
          {{ isVertical ? '⌃' : '‹' }}
        </button>
        <div
          ref="navScrollRef"
          class="yp-tabs__nav-scroll"
          @scroll="updateScrollState"
        >
          <div
            ref="navRef"
            :class="tabsNavClassName()"
            :style="navStyle"
            role="tablist"
            :aria-orientation="isVertical ? 'vertical' : 'horizontal'"
          >
            <div
              v-if="isSegment"
              class="yp-tabs__segment-thumb"
              :style="segmentThumbStyle"
              aria-hidden="true"
            />
            <div
              v-for="item in resolvedItems"
              :key="item.key"
              role="tab"
              :data-tab-key="item.key"
              :class="
                tabsTabClassName(
                  item.key === active,
                  item.disabled || disabled,
                  isItemClosable(item),
                )
              "
              :aria-disabled="disabled || item.disabled || undefined"
              :aria-selected="item.key === active"
              :tabindex="item.key === active ? 0 : -1"
              @click="onTabClick(item, $event)"
              @dblclick="onTabRenameStart(item)"
            >
              <input
                v-if="renamingKey === item.key"
                :ref="(el) => setRenameInputRef(el)"
                class="yp-tabs__tab-input"
                :value="renameDraft"
                aria-label="Rename tab"
                @click.stop
                @mousedown.stop
                @dblclick.stop
                @input="onRenameInput"
                @keydown.enter.prevent="commitRename(item)"
                @keydown.esc.prevent="cancelRename"
                @blur="commitRename(item)"
              />
              <span v-else class="yp-tabs__tab-label">{{ item.label }}</span>
              <span
                v-if="isItemClosable(item) && renamingKey !== item.key"
                class="yp-tabs__close"
                role="button"
                aria-label="Close tab"
                @click.stop="onTabClose(item, $event)"
                @dblclick.stop
              >
                ×
              </span>
            </div>
          </div>
        </div>
        <button
          v-if="showScrollButton && scrollState.overflow"
          type="button"
          class="yp-tabs__scroll-btn yp-tabs__scroll-btn--next"
          :disabled="!scrollState.canNext"
          :aria-label="isVertical ? 'Scroll down' : 'Scroll right'"
          @click="onScrollPage('next')"
        >
          {{ isVertical ? '⌄' : '›' }}
        </button>
        <button
          v-if="isAddable"
          type="button"
          class="yp-tabs__add"
          aria-label="Add tab"
          @click="onTabAdd"
        >
          +
        </button>
      </div>
      <div
        v-if="$slots.extra || $slots.tabBarExtraContent || $slots.action"
        class="yp-tabs__extra"
      >
        <slot name="extra">
          <slot name="tabBarExtraContent">
            <slot name="action" />
          </slot>
        </slot>
      </div>
    </div>
    <div class="yp-tabs__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useSlots,
  watch,
  type ComputedRef,
  type Ref,
} from 'vue'
import {
  applyTabsWheelScroll,
  flattenTabSlotChildren,
  getTabsScrollState,
  getTabsSegmentThumbStyle,
  isSameTabItem,
  resolveTabItemClosable,
  resolveTabItemRenamable,
  resolveTabsActiveKey,
  resolveTabsAddable,
  resolveTabsClosable,
  resolveTabsDestroyOnHidden,
  resolveTabsPosition,
  resolveTabsRenamable,
  resolveTabsSize,
  resolveTabsSlideDirection,
  resolveTabsType,
  type TabsEditAction,
  scrollTabsActiveIntoView,
  scrollTabsNavByPage,
  tabItemFromProps,
  tabsClassName,
  tabsNavClassName,
  tabsNavStyle,
  tabsTabClassName,
  type TabsSlideDirection,
  type TabItemBase,
  type TabsBaseProps,
  type TabsJustifyContent,
  type TabsPosition,
  type TabsScrollState,
  type TabsSizeInput,
  type TabsTypeInput,
} from 'yp-shared'

defineOptions({ name: 'YpTabs' })

const props = withDefaults(
  defineProps<
    TabsBaseProps & {
      type?: TabsTypeInput
      theme?: string
      size?: TabsSizeInput
      tabPosition?: TabsPosition
      placement?: TabsPosition | 'start' | 'end'
      tabPlacement?: TabsPosition | 'start' | 'end'
      justifyContent?: TabsJustifyContent
      beforeLeave?: (
        activeName: string,
        oldActiveName: string,
      ) => boolean | Promise<boolean | void>
    }
  >(),
  {
    type: 'line',
    items: () => [],
    closable: undefined,
    addable: undefined,
    editable: false,
    renamable: false,
    hideAdd: false,
    centered: false,
    stretch: false,
    animated: false,
    disabled: false,
    destroyOnHidden: undefined,
    destroyInactiveTabPane: undefined,
    showScrollButton: true,
  },
)

const emit = defineEmits<{
  'update:modelValue': [key: string]
  'update:activeKey': [key: string]
  'update:value': [key: string]
  change: [key: string]
  tabClick: [key: string]
  'tab-click': [key: string]
  edit: [key: string | undefined, action: TabsEditAction, label?: string]
  add: []
  remove: [key: string]
  close: [key: string]
  rename: [key: string, label: string]
  'tab-rename': [key: string, label: string]
}>()

const slots = useSlots()
const innerActive = ref('')
const registeredMap = ref(new Map<string, TabItemBase>())
const registeredOrder = ref<string[]>([])

function registerPane(item: TabItemBase) {
  if (!item.key) return
  const prev = registeredMap.value.get(item.key)
  const isNew = !prev
  if (!isNew && isSameTabItem(prev, item)) return
  const next = new Map(registeredMap.value)
  next.set(item.key, item)
  registeredMap.value = next
  if (isNew) registeredOrder.value = [...registeredOrder.value, item.key]
}

function unregisterPane(key: string) {
  if (!key || !registeredMap.value.has(key)) return
  const next = new Map(registeredMap.value)
  next.delete(key)
  registeredMap.value = next
  registeredOrder.value = registeredOrder.value.filter((k) => k !== key)
}

const registeredItems = computed(() =>
  registeredOrder.value
    .map((k) => registeredMap.value.get(k))
    .filter((x): x is TabItemBase => !!x),
)

const paneItems = computed<TabItemBase[]>(() => {
  const fromSlots: TabItemBase[] = []
  if (!slots.default) return fromSlots
  const flat = flattenTabSlotChildren(slots.default())
  for (const vnode of flat) {
    const p = (vnode as { props?: Record<string, unknown> | null }).props
    const item = tabItemFromProps(p)
    if (item) fromSlots.push(item)
  }
  return fromSlots
})

const resolvedItems = computed(() => {
  if (props.items?.length) return props.items
  if (registeredItems.value.length) return registeredItems.value
  return paneItems.value
})

const typeResolved = computed(() => resolveTabsType(props))
const positionResolved = computed(() => resolveTabsPosition(props))
const sizeResolved = computed(() => resolveTabsSize(props.size))
const isClosable = computed(() => resolveTabsClosable(props))
const isAddable = computed(() => resolveTabsAddable(props))
const isRenamable = computed(() => resolveTabsRenamable(props))
const isVertical = computed(
  () =>
    positionResolved.value === 'left' || positionResolved.value === 'right',
)
const isSegment = computed(() => typeResolved.value === 'segment')
const renamingKey = ref<string | null>(null)
const renameDraft = ref('')
const renameInputEl = ref<HTMLInputElement | null>(null)

function setRenameInputRef(el: unknown) {
  renameInputEl.value = (el as HTMLInputElement | null) ?? null
}

const controlledActive = computed(
  () => props.modelValue ?? props.activeKey ?? props.value,
)

watch(
  [resolvedItems, controlledActive],
  () => {
    if (controlledActive.value != null && controlledActive.value !== '') {
      innerActive.value = String(controlledActive.value)
      return
    }
    if (!innerActive.value) {
      innerActive.value = resolveTabsActiveKey(props, resolvedItems.value)
    }
  },
  { immediate: true },
)

const active = computed(
  () =>
    controlledActive.value != null && controlledActive.value !== ''
      ? String(controlledActive.value)
      : innerActive.value ||
        resolveTabsActiveKey(props, resolvedItems.value),
)

const destroyDefault = computed(() => resolveTabsDestroyOnHidden(props))
const visitedSet = ref(new Set<string>())
const slideDirection = ref<TabsSlideDirection>('next')

watch(
  active,
  (next, prev) => {
    if (!prev || next === prev) return
    slideDirection.value = resolveTabsSlideDirection(
      resolvedItems.value.map((item) => item.key),
      prev,
      next,
    )
  },
  { flush: 'sync' },
)

provide('yp-tabs-active', active as ComputedRef<string>)
provide('yp-tabs-animated', computed(() => Boolean(props.animated)))
provide('yp-tabs-slide-dir', slideDirection as Ref<TabsSlideDirection>)
provide('yp-tabs-destroy', destroyDefault as ComputedRef<boolean>)
provide('yp-tabs-visited', visitedSet)
provide('yp-tabs-register', registerPane)
provide('yp-tabs-unregister', unregisterPane)

const navStyle = computed(() =>
  tabsNavStyle({
    tabBarGutter: props.tabBarGutter,
    justifyContent: props.justifyContent,
    centered: props.centered,
    stretch: props.stretch,
  }),
)

const rootClass = computed(() =>
  tabsClassName({
    ...props,
    typeResolved: typeResolved.value,
    positionResolved: positionResolved.value,
    sizeResolved: sizeResolved.value,
    closableResolved: isClosable.value,
    addableResolved: isAddable.value,
    renamableResolved: isRenamable.value,
  }),
)

function isItemClosable(item: TabItemBase) {
  return resolveTabItemClosable(item, isClosable.value)
}

function isItemRenamable(item: TabItemBase) {
  return resolveTabItemRenamable(item, isRenamable.value)
}

async function tryChange(next: string) {
  if (props.disabled) return
  if (next === active.value) return
  if (props.beforeLeave) {
    try {
      const ok = await props.beforeLeave(next, active.value)
      if (ok === false) return
    } catch {
      return
    }
  }
  if (controlledActive.value == null) innerActive.value = next
  emit('update:modelValue', next)
  emit('update:activeKey', next)
  emit('update:value', next)
  emit('change', next)
}

function onTabClick(item: TabItemBase, e?: MouseEvent) {
  if (props.disabled || item.disabled) return
  if (renamingKey.value === item.key) return
  // detail>=2：双击第二下，避免 DOM 抖动导致 dblclick 丢失
  if ((e?.detail ?? 0) >= 2 && isItemRenamable(item)) {
    onTabRenameStart(item)
    return
  }
  emit('tabClick', item.key)
  emit('tab-click', item.key)
  void tryChange(item.key)
}

function onTabRenameStart(item: TabItemBase) {
  if (props.disabled || item.disabled) return
  if (!isItemRenamable(item)) return
  if (renamingKey.value === item.key) return
  renamingKey.value = item.key
  renameDraft.value = item.label
  void nextTick(() => {
    const el = renameInputEl.value
    if (!el) return
    el.focus()
    el.select()
  })
}

function onRenameInput(e: Event) {
  renameDraft.value = (e.target as HTMLInputElement).value
}

function commitRename(item: TabItemBase) {
  if (renamingKey.value !== item.key) return
  const next = renameDraft.value.trim()
  renamingKey.value = null
  if (!next || next === item.label) return
  emit('rename', item.key, next)
  emit('tab-rename', item.key, next)
  emit('edit', item.key, 'rename', next)
}

function cancelRename() {
  renamingKey.value = null
}

function onTabClose(item: TabItemBase, _e: MouseEvent) {
  if (props.disabled || item.disabled) return
  emit('close', item.key)
  emit('remove', item.key)
  emit('edit', item.key, 'remove')
}

function onTabAdd() {
  if (props.disabled) return
  emit('add')
  emit('edit', undefined, 'add')
}

const navScrollRef = ref<HTMLElement | null>(null)
const navRef = ref<HTMLElement | null>(null)
const segmentThumbStyle = ref<Record<string, string>>(
  getTabsSegmentThumbStyle(null, null),
)
const scrollState = ref<TabsScrollState>({
  overflow: false,
  canPrev: false,
  canNext: false,
})
let resizeObserver: ResizeObserver | null = null

function updateSegmentThumb() {
  if (!isSegment.value) {
    segmentThumbStyle.value = getTabsSegmentThumbStyle(null, null)
    return
  }
  const nav = navRef.value
  const activeEl = nav?.querySelector(
    '.yp-tabs__tab--active',
  ) as HTMLElement | null
  segmentThumbStyle.value = getTabsSegmentThumbStyle(nav, activeEl)
}

function updateScrollState() {
  scrollState.value = getTabsScrollState(
    navScrollRef.value,
    isVertical.value,
  )
  updateSegmentThumb()
}

function onScrollPage(direction: 'prev' | 'next') {
  const el = navScrollRef.value
  if (!el) return
  scrollTabsNavByPage(el, direction, isVertical.value)
  requestAnimationFrame(updateScrollState)
}

function onNavWheel(e: WheelEvent) {
  const el = navScrollRef.value
  if (!el) return
  if (applyTabsWheelScroll(el, e, isVertical.value)) {
    updateScrollState()
  }
}

function scrollActiveIntoView() {
  const scroller = navScrollRef.value
  if (!scroller) return
  const activeEl = scroller.querySelector(
    `.yp-tabs__tab--active`,
  ) as HTMLElement | null
  scrollTabsActiveIntoView(scroller, activeEl, isVertical.value)
  updateScrollState()
}

watch(
  [resolvedItems, active, isVertical, isSegment],
  async () => {
    await nextTick()
    updateScrollState()
    scrollActiveIntoView()
    updateSegmentThumb()
  },
  { flush: 'post' },
)

onMounted(() => {
  updateScrollState()
  updateSegmentThumb()
  const el = navScrollRef.value
  if (!el) return
  el.addEventListener('wheel', onNavWheel, { passive: false })
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      updateScrollState()
      updateSegmentThumb()
    })
    resizeObserver.observe(el)
    if (el.firstElementChild) resizeObserver.observe(el.firstElementChild)
  }
})

onBeforeUnmount(() => {
  navScrollRef.value?.removeEventListener('wheel', onNavWheel)
  resizeObserver?.disconnect()
  resizeObserver = null
})
</script>
