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
        v-for="(child, i) in item.children || []"
        :key="resolveMenuItemKey(child, itemKey + '-g-' + i)"
        :item="child"
        :level="level"
        :siblings="item.children || []"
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
        menuItemClassName(childActive, item.disabled, true, item.danger, opened)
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
        v-for="(child, i) in item.children || []"
        :key="resolveMenuItemKey(child, itemKey + '-' + i)"
        :item="child"
        :level="level + 1"
        :siblings="item.children || []"
      />
    </MenuSubmenuPopup>
    <transition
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
            v-for="(child, i) in item.children || []"
            :key="resolveMenuItemKey(child, itemKey + '-' + i)"
            :item="child"
            :level="level + 1"
            :siblings="item.children || []"
          />
        </ul>
      </div>
    </transition>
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

<script>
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
} from 'yp-shared'
import { ref } from 'vue'
import MenuSubmenuPopup from './MenuSubmenuPopup.vue'

export default {
  name: 'YpMenuNode',
  components: { MenuSubmenuPopup },
  props: {
    item: { type: Object, required: true },
    level: { type: Number, default: 0 },
    siblings: { type: Array, default: () => [] },
  },
  inject: ['yp-menu'],
  setup() {
    const submenuRowRef = ref(null)
    return { submenuRowRef }
  },
  data() {
    return { hoverTimer: null }
  },
  computed: {
    ctx() {
      return this['yp-menu']
    },
    itemType() {
      return resolveMenuItemType(this.item)
    },
    itemKey() {
      return resolveMenuItemKey(this.item)
    },
    label() {
      return resolveMenuItemLabel(this.item)
    },
    groupLabel() {
      return this.item.groupTitle || resolveMenuItemLabel(this.item)
    },
    isSub() {
      return isMenuSubmenu(this.item)
    },
    opened() {
      return this.ctx.isOpen(this.itemKey)
    },
    selected() {
      return this.ctx.isSelected(this.itemKey)
    },
    childActive() {
      return menuHasSelectedDescendant(
        this.item,
        this.ctx.selectedKeys.value,
      )
    },
    collapsed() {
      return this.ctx.collapsed.value
    },
    usePopup() {
      return this.ctx.usePopup.value
    },
    mode() {
      return this.ctx.mode.value
    },
    svgIcon() {
      return isMenuSvgIcon(this.item.icon)
    },
    itemStyle() {
      if (this.usePopup || this.collapsed || this.mode === 'horizontal') {
        return undefined
      }
      const pad = resolveMenuItemPaddingLeft(this.level)
      return pad != null ? { paddingLeft: pad + 'px' } : undefined
    },
    popupPlacement() {
      if (this.mode === 'horizontal') return 'bottom'
      return 'right'
    },
  },
  beforeDestroy() {
    this.clearHoverTimer()
  },
  methods: {
    resolveMenuItemKey,
    menuItemClassName,
    menuGroupClassName,
    menuDividerClassName,
    menuCollapseBeforeEnter,
    menuCollapseEnter,
    menuCollapseAfterEnter,
    menuCollapseBeforeLeave,
    menuCollapseLeave,
    menuCollapseAfterLeave,
    clearHoverTimer() {
      if (this.hoverTimer) {
        clearTimeout(this.hoverTimer)
        this.hoverTimer = null
      }
    },
    onSubmenuClick() {
      if (this.item.disabled) return
      if (this.ctx.trigger.value === 'hover' && this.usePopup && !this.collapsed)
        return
      this.ctx.toggleOpen(this.itemKey, this.siblings)
    },
    onHoverEnter() {
      if (this.item.disabled) return
      if (this.ctx.trigger.value !== 'hover' || !this.usePopup) return
      this.clearHoverTimer()
      if (!this.opened) {
        this.hoverTimer = setTimeout(() => {
          this.ctx.setOpen(this.itemKey, true, this.siblings)
        }, 80)
      }
    },
    onHoverLeave() {
      if (this.ctx.trigger.value !== 'hover' || !this.usePopup) return
      this.clearHoverTimer()
      this.hoverTimer = setTimeout(() => {
        this.ctx.setOpen(this.itemKey, false, this.siblings)
      }, 160)
    },
    onPopupEnter() {
      if (this.ctx.trigger.value !== 'hover' || !this.usePopup) return
      this.clearHoverTimer()
    },
    onPopupLeave() {
      this.onHoverLeave()
    },
    onLeafClick() {
      if (this.item.disabled) return
      this.ctx.selectItem(this.item)
    },
  },
}
</script>
