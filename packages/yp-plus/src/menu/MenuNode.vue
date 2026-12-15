<template>
  <li
    v-if="itemType === 'divider'"
    :class="menuDividerClassName()"
    role="separator"
  />

  <li
    v-else-if="itemType === 'group'"
    :class="menuGroupClassName()"
    role="none"
  >
    <div v-if="!collapsed && groupLabel" class="yp-menu__group-title">
      {{ groupLabel }}
    </div>
    <ul class="yp-menu__submenu yp-menu__submenu--inline" role="group">
      <MenuNode
        v-for="(child, i) in item.children ?? []"
        :key="resolveMenuItemKey(child, `${itemKey}-g-${i}`)"
        :item="child"
        :level="level"
        :siblings="item.children ?? []"
      />
    </ul>
  </li>

  <li
    v-else-if="isSub"
    ref="submenuRowRef"
    class="yp-menu__li"
    :class="{ 'yp-menu__li--active': childActive }"
    role="none"
    @mouseenter="onHoverEnter"
    @mouseleave="onHoverLeave"
  >
    <button
      type="button"
      role="menuitem"
      :class="
        menuItemClassName(
          childActive,
          item.disabled,
          true,
          item.danger,
          opened,
        )
      "
      :disabled="item.disabled"
      :aria-expanded="opened"
      :style="itemStyle"
      :title="collapsed ? label : undefined"
      @click="onSubmenuClick"
    >
      <span
        v-if="item.icon && svgIcon"
        class="yp-menu__icon"
        v-html="item.icon"
      />
      <span v-else-if="item.icon" class="yp-menu__icon">{{ item.icon }}</span>
      <span class="yp-menu__label">{{ label }}</span>
      <svg
        class="yp-menu__arrow"
        :class="{ 'yp-menu__arrow--active': opened }"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M3.75 5.8L7.993 10.043 12.236 5.8"
          stroke="currentColor"
          stroke-opacity="0.9"
          stroke-width="1.3"
        />
      </svg>
    </button>
    <MenuSubmenuPopup
      v-if="usePopup"
      :open="opened"
      :placement="popupPlacement"
      :trigger-ref="submenuRowRef"
      @popup-enter="onPopupEnter"
      @popup-leave="onPopupLeave"
    >
      <MenuNode
        v-for="(child, i) in item.children ?? []"
        :key="resolveMenuItemKey(child, `${itemKey}-${i}`)"
        :item="child"
        :level="level + 1"
        :siblings="item.children ?? []"
      />
    </MenuSubmenuPopup>
    <Transition
      v-else
      name="yp-menu-collapse"
      @before-enter="menuCollapseBeforeEnter"
      @enter="menuCollapseEnter"
      @after-enter="menuCollapseAfterEnter"
      @before-leave="menuCollapseBeforeLeave"
      @leave="menuCollapseLeave"
      @after-leave="menuCollapseAfterLeave"
    >
      <!-- v-if：收起时直接销毁，避免嵌套子菜单残留占位空行 -->
      <div v-if="opened" class="yp-menu__collapse">
        <ul class="yp-menu__submenu yp-menu__submenu--inline" role="menu">
          <MenuNode
            v-for="(child, i) in item.children ?? []"
            :key="resolveMenuItemKey(child, `${itemKey}-${i}`)"
            :item="child"
            :level="level + 1"
            :siblings="item.children ?? []"
          />
        </ul>
      </div>
    </Transition>
  </li>

  <li v-else class="yp-menu__li" role="none">
    <button
      type="button"
      role="menuitem"
      :class="menuItemClassName(selected, item.disabled, false, item.danger)"
      :disabled="item.disabled"
      :aria-current="selected ? 'page' : undefined"
      :style="itemStyle"
      :title="collapsed ? label : undefined"
      @click="onLeafClick"
    >
      <span
        v-if="item.icon && svgIcon"
        class="yp-menu__icon"
        v-html="item.icon"
      />
      <span v-else-if="item.icon" class="yp-menu__icon">{{ item.icon }}</span>
      <span class="yp-menu__label">{{ label }}</span>
    </button>
  </li>
</template>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref } from 'vue'
import {
  isMenuSubmenu,
  isMenuSvgIcon,
  menuCollapseAfterEnter,
  menuCollapseAfterLeave,
  menuCollapseBeforeEnter,
  menuCollapseBeforeLeave,
  menuCollapseEnter,
  menuCollapseLeave,
  menuDividerClassName,
  menuGroupClassName,
  menuHasSelectedDescendant,
  menuItemClassName,
  resolveMenuItemKey,
  resolveMenuItemLabel,
  resolveMenuItemPaddingLeft,
  resolveMenuItemType,
  type MenuItemBase,
  type MenuMode,
  type MenuTrigger,
  type OverlayPlacement,
} from 'yp-shared'
import MenuNode from './MenuNode.vue'
import MenuSubmenuPopup from './MenuSubmenuPopup.vue'

defineOptions({ name: 'YpMenuNode' })

const props = defineProps<{
  item: MenuItemBase
  level: number
  siblings: MenuItemBase[]
}>()

interface MenuCtx {
  mode: { value: MenuMode }
  collapsed: { value: boolean }
  usePopup: { value: boolean }
  accordion: { value: boolean }
  trigger: { value: MenuTrigger }
  indent: { value: number }
  selectedKeys: { value: string[] }
  isSelected: (key: string) => boolean
  isOpen: (key: string) => boolean
  toggleOpen: (key: string, siblings: MenuItemBase[]) => void
  setOpen: (key: string, open: boolean, siblings: MenuItemBase[]) => void
  selectItem: (item: MenuItemBase) => void
}

const ctx = inject('yp-menu') as MenuCtx

const itemType = computed(() => resolveMenuItemType(props.item))
const itemKey = computed(() => resolveMenuItemKey(props.item))
const label = computed(() => resolveMenuItemLabel(props.item))
const groupLabel = computed(
  () => props.item.groupTitle || resolveMenuItemLabel(props.item),
)
const isSub = computed(() => isMenuSubmenu(props.item))
const opened = computed(() => ctx.isOpen(itemKey.value))
const selected = computed(() => ctx.isSelected(itemKey.value))
const childActive = computed(() =>
  menuHasSelectedDescendant(props.item, ctx.selectedKeys.value),
)
const collapsed = computed(() => ctx.collapsed.value)
const usePopup = computed(() => ctx.usePopup.value)
const mode = computed(() => ctx.mode.value)
const svgIcon = computed(() => isMenuSvgIcon(props.item.icon))

const itemStyle = computed(() => {
  if (usePopup.value || collapsed.value || mode.value === 'horizontal') {
    return undefined
  }
  const pad = resolveMenuItemPaddingLeft(props.level)
  return pad != null ? { paddingLeft: `${pad}px` } : undefined
})

const submenuRowRef = ref<HTMLElement | null>(null)
const hoverTimer = ref<ReturnType<typeof setTimeout> | null>(null)

const popupPlacement = computed((): OverlayPlacement => {
  if (mode.value === 'horizontal') return 'bottom'
  return 'right'
})

function clearHoverTimer() {
  if (hoverTimer.value) {
    clearTimeout(hoverTimer.value)
    hoverTimer.value = null
  }
}

function onSubmenuClick() {
  if (props.item.disabled) return
  if (ctx.trigger.value === 'hover' && usePopup.value && !collapsed.value) return
  ctx.toggleOpen(itemKey.value, props.siblings)
}

function onHoverEnter() {
  if (props.item.disabled) return
  if (ctx.trigger.value !== 'hover' || !usePopup.value) return
  clearHoverTimer()
  if (!opened.value) {
    hoverTimer.value = setTimeout(() => {
      ctx.setOpen(itemKey.value, true, props.siblings)
    }, 80)
  }
}

function onHoverLeave() {
  if (ctx.trigger.value !== 'hover' || !usePopup.value) return
  clearHoverTimer()
  hoverTimer.value = setTimeout(() => {
    ctx.setOpen(itemKey.value, false, props.siblings)
  }, 160)
}

function onPopupEnter() {
  if (ctx.trigger.value !== 'hover' || !usePopup.value) return
  clearHoverTimer()
}

function onPopupLeave() {
  onHoverLeave()
}

function onLeafClick() {
  if (props.item.disabled) return
  ctx.selectItem(props.item)
}

onBeforeUnmount(clearHoverTimer)
</script>
