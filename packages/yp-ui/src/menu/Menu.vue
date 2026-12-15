<template>
  <div :class="rootClass" :style="rootStyle">
    <div class="yp-menu__inner">
      <div v-if="$slots.logo" class="yp-menu__logo">
        <slot name="logo" />
      </div>
      <ul
        class="yp-menu__list"
        role="menu"
        :aria-orientation="
          modeResolved === 'horizontal' ? 'horizontal' : 'vertical'
        "
      >
        <MenuNode
          v-for="(item, i) in resolvedItems"
          :key="resolveMenuItemKey(item, 'root-' + i)"
          :item="item"
          :level="0"
          :siblings="resolvedItems"
        />
        <slot />
      </ul>
      <div v-if="$slots.operations || $slots.options" class="yp-menu__operations">
        <slot name="operations">
          <slot name="options" />
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, provide, ref, watch } from 'vue'
import {
  collectDescendantSubmenuKeys,
  collectSiblingSubmenuKeys,
  findMenuItemPath,
  menuClassName,
  mergeMenuOpenWithParents,
  resolveMenuAccordion,
  resolveMenuCollapsed,
  resolveMenuExpandType,
  resolveMenuInlineIndent,
  resolveMenuItemKey,
  resolveMenuItems,
  resolveMenuMode,
  resolveMenuOpenKeys,
  resolveMenuPopup,
  resolveMenuSelectedKeys,
  resolveMenuTheme,
  resolveMenuTrigger,
  resolveMenuWidth,
  selectMenuKeys,
  setMenuOpenKey,
  toggleMenuOpenKeys,
} from 'yp-shared'
import MenuNode from './MenuNode.vue'

defineOptions({ name: 'YpMenu' })

const props = defineProps({
  mode: { type: String, default: 'vertical' },
  theme: { type: String, default: 'light' },
  inverted: Boolean,
  collapsed: { type: Boolean, default: undefined },
  collapse: { type: Boolean, default: undefined },
  inlineCollapsed: { type: Boolean, default: undefined },
  accordion: { type: Boolean, default: undefined },
  uniqueOpened: { type: Boolean, default: undefined },
  expandMutex: { type: Boolean, default: undefined },
  expandType: { type: String, default: 'normal' },
  multiple: Boolean,
  selectable: { type: Boolean, default: true },
  trigger: String,
  menuTrigger: String,
  triggerSubMenuAction: String,
  inlineIndent: Number,
  indent: Number,
  collapsedWidth: Number,
  width: [String, Number, Array],
  items: Array,
  options: Array,
  selectedKeys: Array,
  value: [String, Number],
  modelValue: [String, Number],
  defaultSelectedKeys: Array,
  defaultActive: String,
  defaultValue: [String, Number],
  openKeys: Array,
  expandedKeys: Array,
  expanded: Array,
  defaultOpenKeys: Array,
  defaultOpeneds: Array,
  defaultExpandedKeys: Array,
  defaultExpanded: Array,
  router: Boolean,
  className: String,
  customClass: String,
})

const emit = defineEmits([
  'update:selectedKeys',
  'update:openKeys',
  'update:expandedKeys',
  'update:expanded',
  'update:value',
  'update:modelValue',
  'select',
  'click',
  'change',
  'openChange',
  'open-change',
  'expand',
])

const modeResolved = computed(() => resolveMenuMode(props))
const themeResolved = computed(() => resolveMenuTheme(props))
const collapsedResolved = computed(() => resolveMenuCollapsed(props))
const accordionResolved = computed(() => resolveMenuAccordion(props))
const expandTypeResolved = computed(() => resolveMenuExpandType(props))
const indentResolved = computed(() => resolveMenuInlineIndent(props))
const widths = computed(() => resolveMenuWidth(props))
const usePopup = computed(() =>
  resolveMenuPopup(
    modeResolved.value,
    collapsedResolved.value,
    expandTypeResolved.value,
  ),
)
const triggerResolved = computed(() => {
  if (props.trigger || props.menuTrigger || props.triggerSubMenuAction) {
    return resolveMenuTrigger(props)
  }
  return usePopup.value ? 'hover' : 'click'
})
const resolvedItems = computed(() => resolveMenuItems(props))

const selected = ref(resolveMenuSelectedKeys(props))
const open = ref(
  resolveMenuCollapsed(props)
    ? []
    : mergeMenuOpenWithParents(
        resolveMenuOpenKeys(props),
        resolveMenuItems(props),
        resolveMenuSelectedKeys(props),
      ),
)

watch(
  () => [props.selectedKeys, props.value, props.modelValue],
  () => {
    if (
      props.selectedKeys != null ||
      props.value != null ||
      props.modelValue != null
    ) {
      selected.value = resolveMenuSelectedKeys(props)
      if (!usePopup.value) {
        const next = mergeMenuOpenWithParents(
          open.value,
          resolvedItems.value,
          selected.value,
        )
        if (next !== open.value) emitOpen(next)
      }
    }
  },
)

watch(
  () => [props.openKeys, props.expandedKeys, props.expanded],
  () => {
    if (
      props.openKeys != null ||
      props.expandedKeys != null ||
      props.expanded != null
    ) {
      if (collapsedResolved.value && usePopup.value) return
      open.value = collapsedResolved.value ? [] : resolveMenuOpenKeys(props)
    }
  },
)

watch(collapsedResolved, (collapsed) => {
  if (collapsed && open.value.length) emitOpen([])
})

const rootClass = computed(() =>
  menuClassName({
    ...props,
    modeResolved: modeResolved.value,
    themeResolved: themeResolved.value,
    collapsedResolved: collapsedResolved.value,
    expandTypeResolved: expandTypeResolved.value,
    popupResolved: usePopup.value,
  }),
)

const rootStyle = computed(() => {
  const style = {
    '--yp-menu-width': widths.value.expanded,
    '--yp-menu-collapsed-width': widths.value.collapsed,
  }
  if (modeResolved.value !== 'horizontal') {
    style.width = collapsedResolved.value
      ? widths.value.collapsed
      : widths.value.expanded
  }
  return style
})

function isSelected(key) {
  return selected.value.includes(key)
}

function isOpen(key) {
  return open.value.includes(key)
}

function emitOpen(next) {
  open.value = next
  emit('update:openKeys', next)
  emit('update:expandedKeys', next)
  emit('update:expanded', next)
  emit('openChange', next)
  emit('open-change', next)
  emit('expand', next)
}

function findItemByKey(key, items) {
  for (const item of items) {
    if (item.type === 'divider') continue
    if (item.type === 'group') {
      const found = findItemByKey(key, item.children || [])
      if (found) return found
      continue
    }
    if (resolveMenuItemKey(item) === key) return item
    if (item.children && item.children.length) {
      const found = findItemByKey(key, item.children)
      if (found) return found
    }
  }
  return null
}

function toggleOpen(key, siblings) {
  if (!key) return
  const siblingKeys = collectSiblingSubmenuKeys(siblings)
  const target = findItemByKey(key, resolvedItems.value)
  const descendants = target ? collectDescendantSubmenuKeys(target) : []
  const next = toggleMenuOpenKeys(
    open.value,
    key,
    accordionResolved.value,
    siblingKeys,
    descendants,
  )
  emitOpen(next)
}

function setOpen(key, nextOpen, siblings) {
  if (!key) return
  const siblingKeys = collectSiblingSubmenuKeys(siblings)
  const target = findItemByKey(key, resolvedItems.value)
  const descendants = target ? collectDescendantSubmenuKeys(target) : []
  const next = setMenuOpenKey(
    open.value,
    key,
    nextOpen,
    accordionResolved.value,
    siblingKeys,
    descendants,
  )
  if (next !== open.value) emitOpen(next)
}

function selectItem(item) {
  if (props.selectable === false) return
  const key = resolveMenuItemKey(item)
  if (!key) return
  const next = selectMenuKeys(selected.value, key, Boolean(props.multiple))
  selected.value = next
  emit('update:selectedKeys', next)
  emit('update:value', key)
  emit('update:modelValue', key)
  emit('change', key)
  const keyPath = findMenuItemPath(resolvedItems.value, key) || [key]
  if (!usePopup.value && keyPath.length > 1) {
    const nextOpen = mergeMenuOpenWithParents(
      open.value,
      resolvedItems.value,
      next,
    )
    if (nextOpen !== open.value) emitOpen(nextOpen)
  }
  const info = { key, keyPath, selectedKeys: next, item }
  emit('select', key, info)
  emit('click', info)
}

provide('yp-menu', {
  mode: modeResolved,
  theme: themeResolved,
  collapsed: collapsedResolved,
  usePopup,
  accordion: accordionResolved,
  trigger: triggerResolved,
  indent: indentResolved,
  selectedKeys: selected,
  isSelected,
  isOpen,
  toggleOpen,
  setOpen,
  selectItem,
})
</script>
