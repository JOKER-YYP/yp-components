<template>
  <div :class="rootClass">
    <template v-if="resolvedPanels.length">
      <div
        v-for="(panel, index) in resolvedPanels"
        :key="resolveCollapsePanelKey(panel, index)"
        :class="
          collapsePanelClassName(
            isActive(resolveCollapsePanelKey(panel, index)),
            isPanelDisabled(panel),
          )
        "
      >
        <div
          class="yp-collapse__header"
          role="button"
          :tabindex="isPanelDisabled(panel) ? -1 : 0"
          :aria-expanded="isActive(resolveCollapsePanelKey(panel, index))"
          :aria-disabled="isPanelDisabled(panel) || undefined"
          @click="onHeaderClick(panel, index, $event)"
          @keydown.enter.prevent="onHeaderClick(panel, index, $event)"
          @keydown.space.prevent="onHeaderClick(panel, index, $event)"
        >
          <span
            v-if="showExpandIcon(panel) && iconPlacementResolved === 'left'"
            class="yp-collapse__arrow"
            :class="{
              'yp-collapse__arrow--active': isActive(
                resolveCollapsePanelKey(panel, index),
              ),
            }"
            aria-hidden="true"
            @click.stop="onIconClick(panel, index, $event)"
          />
          <span class="yp-collapse__title">{{
            resolveCollapsePanelHeader(panel)
          }}</span>
          <span
            v-if="resolveCollapsePanelExtra(panel)"
            class="yp-collapse__extra"
            @click.stop="onExtraClick(panel, index, $event)"
            >{{ resolveCollapsePanelExtra(panel) }}</span
          >
          <span
            v-if="showExpandIcon(panel) && iconPlacementResolved === 'right'"
            class="yp-collapse__arrow"
            :class="{
              'yp-collapse__arrow--active': isActive(
                resolveCollapsePanelKey(panel, index),
              ),
            }"
            aria-hidden="true"
            @click.stop="onIconClick(panel, index, $event)"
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
            v-if="shouldMount(panel, index)"
            v-show="
              destroyPanel(panel) ||
              isActive(resolveCollapsePanelKey(panel, index))
            "
            class="yp-collapse__body"
          >
            <div class="yp-collapse__content">
              <slot
                :name="resolveCollapsePanelKey(panel, index)"
                :panel="panel"
              >
                {{ panel.content }}
              </slot>
            </div>
          </div>
        </Transition>
      </div>
    </template>
    <slot v-else />
  </div>
</template>

<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import {
  canCollapseToggleByArea,
  collapseClassName,
  collapsePanelClassName,
  formatCollapseEmitValue,
  menuCollapseAfterEnter,
  menuCollapseAfterLeave,
  menuCollapseBeforeEnter,
  menuCollapseBeforeLeave,
  menuCollapseEnter,
  menuCollapseLeave,
  normalizeCollapseActiveKeys,
  resolveCollapseAccordion,
  resolveCollapseBorderless,
  resolveCollapseControlledValue,
  resolveCollapseDefaultValue,
  resolveCollapseDestroyRoot,
  resolveCollapseIconPlacement,
  resolveCollapsePanelDestroy,
  resolveCollapsePanelExtra,
  resolveCollapsePanelHeader,
  resolveCollapsePanelKey,
  resolveCollapsePanels,
  resolveCollapseTriggerAreas,
  runCollapseBeforeCollapse,
  shouldShowCollapseExpandIcon,
  toggleCollapseKey,
  type CollapseBaseProps,
  type CollapsePanelBase,
} from 'yp-shared'

defineOptions({ name: 'YpCollapse' })

const props = withDefaults(
  defineProps<
    CollapseBaseProps & {
      modelValue?: string | string[] | number | number[]
    }
  >(),
  {
    accordion: false,
    expandIcon: true,
    expandOnRowClick: true,
    bordered: true,
    borderless: false,
    ghost: false,
    size: 'medium',
    destroyInactivePanel: false,
    destroyOnHidden: false,
    displayDirective: 'show',
  },
)

const emit = defineEmits<{
  'update:modelValue': [key: string | string[]]
  'update:activeKey': [key: string | string[]]
  'update:value': [key: string | string[]]
  'update:expandedNames': [key: string | string[]]
  change: [key: string | string[]]
  'item-header-click': [
    payload: { name: string; expanded: boolean; e: Event },
  ]
  itemHeaderClick: [
    payload: { name: string; expanded: boolean; e: Event },
  ]
}>()

const resolvedPanels = computed(() => resolveCollapsePanels(props))
const accordionResolved = computed(() => resolveCollapseAccordion(props))
const borderlessResolved = computed(() => resolveCollapseBorderless(props))
const iconPlacementResolved = computed(() =>
  resolveCollapseIconPlacement(props),
)
const rootDestroy = computed(() => resolveCollapseDestroyRoot(props))
const triggerAreas = computed(() => resolveCollapseTriggerAreas(props))

const innerKeys = ref<string[]>([])
const initialized = ref(false)
const openedMap = ref<Record<string, boolean>>({})

function syncFromProps() {
  const controlled = resolveCollapseControlledValue(props)
  if (controlled != null) {
    innerKeys.value = normalizeCollapseActiveKeys(
      controlled,
      accordionResolved.value,
    )
    initialized.value = true
  } else if (!initialized.value) {
    const defaults = resolveCollapseDefaultValue(props, resolvedPanels.value)
    innerKeys.value = normalizeCollapseActiveKeys(
      defaults,
      accordionResolved.value,
    )
    initialized.value = true
  }
  for (const key of innerKeys.value) {
    openedMap.value[key] = true
  }
}

watch(
  () =>
    [
      props.modelValue,
      props.activeKey,
      props.value,
      props.expandedNames,
      props.accordion,
      props.expandMutex,
    ] as const,
  () => syncFromProps(),
  { immediate: true },
)

const activeKeys = computed(() => innerKeys.value)

provide('yp-collapse-active', activeKeys)
provide('yp-collapse-toggle', (key: string, e?: Event) => toggle(key, e))
provide(
  'yp-collapse-ctx',
  computed(() => ({
    accordion: accordionResolved.value,
    disabled: props.disabled,
    expandIcon: props.expandIcon !== false,
    expandIconPlacement: iconPlacementResolved.value,
    expandOnRowClick: props.expandOnRowClick !== false,
    collapsible: props.collapsible,
    destroyInactivePanel: rootDestroy.value,
    displayDirective: props.displayDirective,
    triggerAreas: triggerAreas.value,
    beforeCollapse: props.beforeCollapse,
  })),
)
const rootClass = computed(() =>
  collapseClassName({
    borderless: borderlessResolved.value,
    ghost: props.ghost,
    size: props.size,
    iconPlacement: iconPlacementResolved.value,
    expandIcon: props.expandIcon !== false,
  }),
)

function isActive(key: string) {
  return innerKeys.value.includes(key)
}

function isPanelDisabled(panel: CollapsePanelBase) {
  if (props.disabled) return true
  if (panel.disabled) return true
  if (panel.collapsible === 'disabled' || props.collapsible === 'disabled') {
    return true
  }
  return false
}

function showExpandIcon(panel: CollapsePanelBase) {
  return shouldShowCollapseExpandIcon(panel, props.expandIcon !== false)
}

function destroyPanel(panel: CollapsePanelBase) {
  return resolveCollapsePanelDestroy(panel, rootDestroy.value)
}

function shouldMount(panel: CollapsePanelBase, index: number) {
  const key = resolveCollapsePanelKey(panel, index)
  const active = isActive(key)
  if (panel.forceRender) return true
  if (destroyPanel(panel)) return active
  return active || Boolean(openedMap.value[key])
}

function emitKeys(next: string[]) {
  innerKeys.value = next
  for (const key of next) openedMap.value[key] = true
  const out = formatCollapseEmitValue(next, accordionResolved.value)
  emit('update:modelValue', out)
  emit('update:activeKey', out)
  emit('update:value', out)
  emit('update:expandedNames', out)
  emit('change', out)
}

async function toggle(key: string, e?: Event) {
  const nextActive = !innerKeys.value.includes(key)
  const ok = await runCollapseBeforeCollapse(props.beforeCollapse, key)
  if (!ok) return
  if (e) {
    const payload = { name: key, expanded: nextActive, e }
    emit('item-header-click', payload)
    emit('itemHeaderClick', payload)
  }
  emitKeys(toggleCollapseKey(innerKeys.value, key, accordionResolved.value))
}

function onIconClick(panel: CollapsePanelBase, index: number, e: Event) {
  if (isPanelDisabled(panel)) return
  if (
    !canCollapseToggleByArea(
      'arrow',
      triggerAreas.value,
      panel.collapsible ?? props.collapsible,
    )
  ) {
    return
  }
  toggle(resolveCollapsePanelKey(panel, index), e)
}

function onExtraClick(panel: CollapsePanelBase, index: number, e: Event) {
  if (isPanelDisabled(panel)) return
  if (
    !canCollapseToggleByArea(
      'extra',
      triggerAreas.value,
      panel.collapsible ?? props.collapsible,
    )
  ) {
    return
  }
  toggle(resolveCollapsePanelKey(panel, index), e)
}

function onHeaderClick(panel: CollapsePanelBase, index: number, e: Event) {
  if (isPanelDisabled(panel)) return
  if (
    !canCollapseToggleByArea(
      'main',
      triggerAreas.value,
      panel.collapsible ?? props.collapsible,
    )
  ) {
    return
  }
  toggle(resolveCollapsePanelKey(panel, index), e)
}
</script>
