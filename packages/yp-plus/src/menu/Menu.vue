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
          :key="resolveMenuItemKey(item, `root-${i}`)"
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

<script setup lang="ts">
import { computed, provide, ref, watch, type CSSProperties } from 'vue'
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
  type MenuBaseProps,
  type MenuItemBase,
  type MenuSelectInfo,
} from 'yp-shared'
import MenuNode from './MenuNode.vue'

defineOptions({ name: 'YpMenu' })

const props = withDefaults(defineProps<MenuBaseProps>(), {
  mode: 'vertical',
  theme: 'light',
  inverted: false,
  collapsed: undefined,
  collapse: undefined,
  inlineCollapsed: undefined,
  accordion: undefined,
  uniqueOpened: undefined,
  expandMutex: undefined,
  expandType: 'normal',
  multiple: false,
  selectable: true,
  items: undefined,
  options: undefined,
  selectedKeys: undefined,
  openKeys: undefined,
  expandedKeys: undefined,
  expanded: undefined,
  width: undefined,
  router: false,
})

const emit = defineEmits<{
  'update:selectedKeys': [keys: string[]]
  'update:openKeys': [keys: string[]]
  'update:expandedKeys': [keys: string[]]
  'update:expanded': [keys: string[]]
  'update:value': [key: string]
  'update:modelValue': [key: string]
  select: [key: string, info: MenuSelectInfo]
  click: [info: MenuSelectInfo]
  change: [key: string]
  openChange: [keys: string[]]
  'open-change': [keys: string[]]
  expand: [keys: string[]]
}>()

const modeResolved = computed(() => resolveMenuMode(props))
const themeResolved = computed(() => resolveMenuTheme(props))
const collapsedResolved = computed(() => resolveMenuCollapsed(props))
const accordionResolved = computed(() => resolveMenuAccordion(props))
const expandTypeResolved = computed(() => resolveMenuExpandType(props))
const triggerResolved = computed(() => {
  // 浮层默认 hover（贴近 TD popup / 顶栏），平铺默认 click
  if (props.trigger || props.menuTrigger || props.triggerSubMenuAction) {
    return resolveMenuTrigger(props)
  }
  return usePopup.value ? 'hover' : 'click'
})
const indentResolved = computed(() => resolveMenuInlineIndent(props))
const widths = computed(() => resolveMenuWidth(props))
const usePopup = computed(() =>
  resolveMenuPopup(
    modeResolved.value,
    collapsedResolved.value,
    expandTypeResolved.value,
  ),
)
const resolvedItems = computed(() => resolveMenuItems(props))

const selected = ref<string[]>(resolveMenuSelectedKeys(props))
const open = ref<string[]>(
  // 折叠/浮层态不预展开，避免 popup 被容器裁切成白条
  resolveMenuCollapsed(props)
    ? []
    : mergeMenuOpenWithParents(
        resolveMenuOpenKeys(props),
        resolveMenuItems(props),
        resolveMenuSelectedKeys(props),
      ),
)

watch(
  () => [props.selectedKeys, props.value, props.modelValue] as const,
  () => {
    if (
      props.selectedKeys != null ||
      props.value != null ||
      props.modelValue != null
    ) {
      selected.value = resolveMenuSelectedKeys(props)
      // 受控选中变化时自动展开父级（对齐 Ant/TD）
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
  () => [props.openKeys, props.expandedKeys, props.expanded] as const,
  () => {
    if (
      props.openKeys != null ||
      props.expandedKeys != null ||
      props.expanded != null
    ) {
      // 折叠 + 浮层：展开态由 hover/点击内部维护，勿用 v-model:expanded 回写清空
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
  const style: CSSProperties = {
    ['--yp-menu-width' as string]: widths.value.expanded,
    ['--yp-menu-collapsed-width' as string]: widths.value.collapsed,
  }
  if (modeResolved.value !== 'horizontal') {
    style.width = collapsedResolved.value
      ? widths.value.collapsed
      : widths.value.expanded
  }
  return style
})

function isSelected(key: string) {
  return selected.value.includes(key)
}

function isOpen(key: string) {
  return open.value.includes(key)
}

function emitOpen(next: string[]) {
  open.value = next
  emit('update:openKeys', next)
  emit('update:expandedKeys', next)
  emit('update:expanded', next)
  emit('openChange', next)
  emit('open-change', next)
  emit('expand', next)
}

function findItemByKey(key: string, items: MenuItemBase[]): MenuItemBase | null {
  for (const item of items) {
    const t = item.type
    if (t === 'divider') continue
    if (t === 'group') {
      const found = findItemByKey(key, item.children ?? [])
      if (found) return found
      continue
    }
    if (resolveMenuItemKey(item) === key) return item
    if (item.children?.length) {
      const found = findItemByKey(key, item.children)
      if (found) return found
    }
  }
  return null
}

function toggleOpen(key: string, siblings: MenuItemBase[]) {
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

function setOpen(key: string, nextOpen: boolean, siblings: MenuItemBase[]) {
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

function selectItem(item: MenuItemBase) {
  if (props.selectable === false) return
  const key = resolveMenuItemKey(item)
  if (!key) return
  const next = selectMenuKeys(selected.value, key, Boolean(props.multiple))
  selected.value = next
  emit('update:selectedKeys', next)
  emit('update:value', key)
  emit('update:modelValue', key)
  emit('change', key)
  const keyPath = findMenuItemPath(resolvedItems.value, key) ?? [key]
  // 选中叶子时自动展开父级（平铺模式）
  if (!usePopup.value && keyPath.length > 1) {
    const nextOpen = mergeMenuOpenWithParents(
      open.value,
      resolvedItems.value,
      next,
    )
    if (nextOpen !== open.value) emitOpen(nextOpen)
  }
  const info: MenuSelectInfo = {
    key,
    keyPath,
    selectedKeys: next,
    item,
  }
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
