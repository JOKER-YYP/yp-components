<template>
  <div :class="rootClass">
    <div v-if="creatable" class="yp-conversations__toolbar">
      <button type="button" class="yp-conversations__create" @click="onCreate">
        <span class="yp-conversations__create-icon" aria-hidden="true">
          <svg viewBox="0 0 18 18" width="18" height="18" fill="none">
            <path
              d="M9 2.6a6.4 6.4 0 0 1 1.35 12.66A6.4 6.4 0 0 1 4.1 12.7L2.7 15.1l2.55-.55A6.4 6.4 0 0 1 9 2.6Z"
              stroke="currentColor"
              stroke-width="1.35"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M9 6.1v5.8M6.1 9h5.8"
              stroke="currentColor"
              stroke-width="1.35"
              stroke-linecap="round"
            />
          </svg>
        </span>
        <span>{{ createText }}</span>
      </button>
    </div>
    <div v-if="!items.length" class="yp-conversations__empty">
      {{ emptyText }}
    </div>
    <div v-else class="yp-conversations__scroll">
      <template v-for="group in groups" :key="group.key">
        <div v-if="group.label" class="yp-conversations__group">
          {{ group.label }}
        </div>
        <ul class="yp-conversations__list" role="listbox">
          <li
            v-for="item in group.items"
            :key="item.key"
            :class="itemClass(item)"
            role="option"
            :aria-selected="String(item.key) === String(active)"
            :aria-disabled="item.disabled === true"
            @click="onSelect(item)"
          >
            <span class="yp-conversations__label">{{ labelOf(item) }}</span>
            <span
              v-if="!item.disabled && menuOptionsOf(item).length"
              class="yp-conversations__more-wrap"
              @click.stop
            >
              <YpDropdown
                trigger="click"
                placement="bottomRight"
                :options="menuOptionsOf(item)"
                :offset="6"
                popper-class="yp-conversations__menu"
                @open-change="(open) => onMenuOpenChange(item, open)"
                @select="(key, opt) => onMenuSelect(item, key, opt)"
              >
                <button
                  type="button"
                  class="yp-conversations__more"
                  aria-label="更多操作"
                  aria-haspopup="menu"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <circle cx="3.5" cy="8" r="1.35" />
                    <circle cx="8" cy="8" r="1.35" />
                    <circle cx="12.5" cy="8" r="1.35" />
                  </svg>
                </button>
                <template #item="{ option }">
                  <slot name="menu-item" :option="option" :item="item">
                    <span class="yp-conversations__menu-item">
                      <span
                        v-if="hasMenuIcon(option as ConversationMenuOption)"
                        class="yp-conversations__menu-icon"
                        aria-hidden="true"
                      >
                        <slot
                          name="menu-icon"
                          :option="option"
                          :item="item"
                        >
                          <span
                            v-if="iconSvgOf(option as ConversationMenuOption)"
                            class="yp-conversations__menu-icon-svg"
                            v-html="iconSvgOf(option as ConversationMenuOption)"
                          />
                        </slot>
                      </span>
                      <span>{{ resolveDropdownOptionLabel(option) }}</span>
                    </span>
                  </slot>
                </template>
              </YpDropdown>
            </span>
          </li>
        </ul>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots, watch } from 'vue'
import {
  conversationItemClassName,
  conversationsClassName,
  groupConversationItems,
  resolveConversationLabel,
  resolveConversationMenuIconSvg,
  resolveConversationMenuOptions,
  resolveConversationsCreateText,
  resolveConversationsEmptyText,
  resolveConversationsItems,
  resolveDropdownOptionLabel,
  type ConversationItemBase,
  type ConversationKey,
  type ConversationMenuAction,
  type ConversationMenuOption,
  type ConversationMenuOptionsInput,
  type DropdownMenuOption,
} from 'yp-shared'
import { Dropdown as YpDropdown } from '../dropdown'

defineOptions({ name: 'YpConversations' })

const props = withDefaults(
  defineProps<{
    items?: ConversationItemBase[]
    activeKey?: ConversationKey | null
    defaultActiveKey?: ConversationKey | null
    creatable?: boolean
    createText?: string
    emptyText?: string
    menuOptions?: ConversationMenuOptionsInput
  }>(),
  {
    items: () => [],
    activeKey: undefined,
    defaultActiveKey: undefined,
    creatable: true,
    createText: undefined,
    emptyText: undefined,
    menuOptions: undefined,
  },
)

defineSlots<{
  'menu-item'?: (props: {
    option: DropdownMenuOption
    item: ConversationItemBase
  }) => unknown
  'menu-icon'?: (props: {
    option: DropdownMenuOption
    item: ConversationItemBase
  }) => unknown
}>()

const emit = defineEmits<{
  'update:activeKey': [key: ConversationKey | null]
  change: [key: ConversationKey | null, item: ConversationItemBase | null]
  create: []
  remove: [item: ConversationItemBase]
  rename: [item: ConversationItemBase]
  pin: [item: ConversationItemBase]
  share: [item: ConversationItemBase]
  multiSelect: [item: ConversationItemBase]
  menu: [action: ConversationMenuAction | string, item: ConversationItemBase]
}>()

const slots = useSlots()
const items = computed(() => resolveConversationsItems(props))
const groups = computed(() => groupConversationItems(items.value))
const creatable = computed(() => props.creatable !== false)
const createText = computed(() => resolveConversationsCreateText(props))
const emptyText = computed(() => resolveConversationsEmptyText(props))
const rootClass = computed(() => conversationsClassName())
const menuOpenKey = ref<ConversationKey | null>(null)

const innerActive = ref<ConversationKey | null>(
  props.activeKey !== undefined
    ? props.activeKey
    : (props.defaultActiveKey ?? null),
)

watch(
  () => props.activeKey,
  (v) => {
    if (v !== undefined) innerActive.value = v
  },
)

const active = computed(() =>
  props.activeKey !== undefined ? props.activeKey : innerActive.value,
)

function labelOf(item: ConversationItemBase) {
  return resolveConversationLabel(item)
}

function menuOptionsOf(item: ConversationItemBase) {
  return resolveConversationMenuOptions(props, item)
}

function iconSvgOf(option: ConversationMenuOption) {
  return resolveConversationMenuIconSvg(option)
}

function hasMenuIcon(option: ConversationMenuOption) {
  if (option.icon === false) return false
  if (slots['menu-icon']) return true
  return Boolean(resolveConversationMenuIconSvg(option))
}

function itemClass(item: ConversationItemBase) {
  return conversationItemClassName({
    active: String(item.key) === String(active.value),
    disabled: item.disabled === true,
    menuOpen: String(menuOpenKey.value) === String(item.key),
  })
}

function setActive(key: ConversationKey | null, item: ConversationItemBase | null) {
  if (props.activeKey === undefined) innerActive.value = key
  emit('update:activeKey', key)
  emit('change', key, item)
}

function onSelect(item: ConversationItemBase) {
  if (item.disabled) return
  setActive(item.key, item)
}

function onCreate() {
  emit('create')
}

function onMenuOpenChange(item: ConversationItemBase, open: boolean) {
  menuOpenKey.value = open ? item.key : null
}

function onRemove(item: ConversationItemBase) {
  emit('remove', item)
  if (String(active.value) === String(item.key)) {
    setActive(null, null)
  }
}

function onMenuSelect(
  item: ConversationItemBase,
  key: string | number,
  opt?: DropdownMenuOption,
) {
  const action = String(opt?.key ?? key ?? '')
  emit('menu', action, item)
  if (action === 'rename') emit('rename', item)
  else if (action === 'pin') emit('pin', item)
  else if (action === 'share') emit('share', item)
  else if (action === 'multiSelect') emit('multiSelect', item)
  else if (action === 'delete') onRemove(item)
}
</script>
