<template>
  <div :class="collapsePanelClassName(active, panelDisabled)">
    <div
      class="yp-collapse__header"
      role="button"
      :tabindex="panelDisabled ? -1 : 0"
      :aria-expanded="active"
      :aria-disabled="panelDisabled || undefined"
      @click="onHeaderClick"
      @keydown.enter.prevent="onHeaderClick"
      @keydown.space.prevent="onHeaderClick"
    >
      <span
        v-if="showIcon && iconPlacement === 'left'"
        class="yp-collapse__arrow"
        :class="{ 'yp-collapse__arrow--active': active }"
        aria-hidden="true"
        @click.stop="onIconClick"
      />
      <span class="yp-collapse__title">
        <slot name="header">
          <slot name="title">{{ resolvedHeader }}</slot>
        </slot>
      </span>
      <span
        v-if="$slots.extra || $slots.headerRightContent || resolvedExtra"
        class="yp-collapse__extra"
        @click.stop="onExtraClick"
      >
        <slot name="extra">
          <slot name="headerRightContent">{{ resolvedExtra }}</slot>
        </slot>
      </span>
      <span
        v-if="showIcon && iconPlacement === 'right'"
        class="yp-collapse__arrow"
        :class="{ 'yp-collapse__arrow--active': active }"
        aria-hidden="true"
        @click.stop="onIconClick"
      />
    </div>

    <Transition
      name="yp-collapse-motion"
      @before-enter="menuCollapseBeforeEnter"
      @enter="menuCollapseEnter"
      @after-enter="menuCollapseAfterEnter"
      @before-leave="menuCollapseBeforeLeave"
      @leave="menuCollapseLeave"
      @after-leave="menuCollapseAfterLeave"
    >
      <div
        v-if="shouldMount"
        v-show="destroyMode || active"
        class="yp-collapse__body"
      >
        <div class="yp-collapse__content">
          <slot />
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  inject,
  ref,
  watch,
  type ComputedRef,
  type Ref,
} from 'vue'
import {
  canCollapseToggleByArea,
  collapsePanelClassName,
  menuCollapseAfterEnter,
  menuCollapseAfterLeave,
  menuCollapseBeforeEnter,
  menuCollapseBeforeLeave,
  menuCollapseEnter,
  menuCollapseLeave,
  resolveCollapsePanelDestroy,
  resolveCollapsePanelExtra,
  resolveCollapsePanelHeader,
  type CollapseBaseProps,
  type CollapseCollapsible,
  type CollapseDisplayDirective,
  type CollapseIconSide,
  type CollapseTriggerArea,
} from 'yp-shared'

defineOptions({ name: 'YpCollapsePanel' })

const props = withDefaults(
  defineProps<{
    panelKey?: string | number
    name?: string | number
    value?: string | number
    header?: string
    title?: string
    label?: string
    extra?: string
    headerRightContent?: string
    disabled?: boolean
    showArrow?: boolean
    expandIcon?: boolean
    forceRender?: boolean
    destroyOnCollapse?: boolean
    displayDirective?: CollapseDisplayDirective
    collapsible?: CollapseCollapsible
  }>(),
  {
    forceRender: false,
    destroyOnCollapse: false,
    // Boolean prop 未传时 Vue 默认为 false，必须显式打开，否则箭头永远不渲染
    showArrow: undefined,
    expandIcon: undefined,
  },
)

type CollapseCtx = {
  accordion?: boolean
  disabled?: boolean
  expandIcon?: boolean
  expandIconPlacement?: CollapseIconSide
  expandOnRowClick?: boolean
  collapsible?: CollapseCollapsible
  destroyInactivePanel?: boolean
  displayDirective?: CollapseDisplayDirective
  triggerAreas?: CollapseTriggerArea[]
  beforeCollapse?: CollapseBaseProps['beforeCollapse']
}

const activeKeys = inject<Ref<string[]>>('yp-collapse-active', ref([]))
const toggle = inject<(key: string, e?: Event) => void | Promise<void>>(
  'yp-collapse-toggle',
  () => {},
)
const ctx = inject<ComputedRef<CollapseCtx> | CollapseCtx>(
  'yp-collapse-ctx',
  computed(() => ({ expandIcon: true, expandIconPlacement: 'left' })),
)

function readCtx(): CollapseCtx {
  const raw = ctx as ComputedRef<CollapseCtx> | CollapseCtx
  if (raw && typeof raw === 'object' && 'value' in raw) {
    return (raw as ComputedRef<CollapseCtx>).value ?? {}
  }
  return (raw as CollapseCtx) ?? {}
}

const resolvedKey = computed(() =>
  String(props.panelKey ?? props.name ?? props.value ?? ''),
)

const resolvedHeader = computed(() =>
  resolveCollapsePanelHeader({
    header: props.header,
    title: props.title,
    label: props.label,
  }),
)

const resolvedExtra = computed(() =>
  resolveCollapsePanelExtra({
    extra: props.extra,
    headerRightContent: props.headerRightContent,
  }),
)

const active = computed(() =>
  (activeKeys.value || []).includes(resolvedKey.value),
)
const everOpened = ref(false)

watch(
  active,
  (v) => {
    if (v) everOpened.value = true
  },
  { immediate: true },
)

const panelDisabled = computed(() => {
  const c = readCtx()
  if (c.disabled || props.disabled) return true
  return (props.collapsible ?? c.collapsible) === 'disabled'
})

const showIcon = computed(() => {
  if (props.showArrow === false) return false
  if (props.expandIcon === false) return false
  if (readCtx().expandIcon === false) return false
  return true
})

const iconPlacement = computed((): CollapseIconSide =>
  readCtx().expandIconPlacement === 'right' ? 'right' : 'left',
)

const destroyMode = computed(() => {
  const c = readCtx()
  return resolveCollapsePanelDestroy(
    {
      destroyOnCollapse: props.destroyOnCollapse,
      displayDirective: props.displayDirective,
    },
    c.destroyInactivePanel || c.displayDirective === 'if',
  )
})

const shouldMount = computed(() => {
  if (props.forceRender) return true
  if (destroyMode.value) return active.value
  return active.value || everOpened.value
})

const areas = computed<CollapseTriggerArea[]>(
  () => readCtx().triggerAreas ?? ['main', 'arrow'],
)

function onIconClick(e: Event) {
  if (panelDisabled.value) return
  if (
    !canCollapseToggleByArea(
      'arrow',
      areas.value,
      props.collapsible ?? readCtx().collapsible,
    )
  ) {
    return
  }
  void toggle(resolvedKey.value, e)
}

function onExtraClick(e: Event) {
  if (panelDisabled.value) return
  if (
    !canCollapseToggleByArea(
      'extra',
      areas.value,
      props.collapsible ?? readCtx().collapsible,
    )
  ) {
    return
  }
  void toggle(resolvedKey.value, e)
}

function onHeaderClick(e: Event) {
  if (panelDisabled.value) return
  if (
    !canCollapseToggleByArea(
      'main',
      areas.value,
      props.collapsible ?? readCtx().collapsible,
    )
  ) {
    return
  }
  void toggle(resolvedKey.value, e)
}
</script>
