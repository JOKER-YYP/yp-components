<template>
  <div :class="rootClass">
    <div v-if="header != null || $slots.header" class="yp-list__header">
      <slot name="header">{{ header }}</slot>
    </div>

    <div v-if="isLoading" class="yp-list__loading">
      <slot name="loading">加载中…</slot>
    </div>

    <ul v-else class="yp-list__body">
      <template v-if="$slots.default">
        <slot />
      </template>
      <template v-else-if="data.length">
        <ListItem
          v-for="(item, i) in data"
          :key="resolveListItemKey(item, i, rowKey)"
          :action="item.action as string | undefined"
          :actions="item.actions as string[] | undefined"
          :extra="item.extra as string | undefined"
          :clickable="clickable"
          @click="(e) => emit('item-click', { item, index: i, e })"
        >
          <ListItemMeta
            :title="item.title"
            :description="item.description"
            :avatar="item.avatar"
            :image="item.image"
          >
            <template v-if="$slots.avatar" #avatar>
              <slot name="avatar" :item="item" :index="i" />
            </template>
            <template v-if="$slots.title" #title>
              <slot name="title" :item="item" :index="i" />
            </template>
            <template v-if="$slots.description" #description>
              <slot name="description" :item="item" :index="i" />
            </template>
          </ListItemMeta>
        </ListItem>
      </template>
      <li v-else class="yp-list__empty">
        <slot name="empty">{{ emptyText }}</slot>
      </li>
    </ul>

    <div
      v-if="showLoadMore || $slots.loadMore || $slots.asyncLoading"
      class="yp-list__load-more"
    >
      <slot name="asyncLoading">
        <slot name="loadMore">
          <button
            v-if="showLoadMore"
            type="button"
            class="yp-list__load-more-btn"
            @click="emit('load-more')"
          >
            点击加载更多
          </button>
        </slot>
      </slot>
    </div>

    <div v-if="footer != null || $slots.footer" class="yp-list__footer">
      <slot name="footer">{{ footer }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import {
  listClassName,
  resolveListData,
  resolveListEmptyText,
  resolveListItemKey,
  resolveListLayout,
  resolveListLoading,
  resolveListLoadMore,
  resolveListSplit,
  type ListAsyncLoading,
  type ListItemBase,
  type ListLayout,
  type ListSize,
} from 'yp-shared'
import ListItem from './ListItem.vue'
import ListItemMeta from './ListItemMeta.vue'

defineOptions({ name: 'YpList' })

const props = withDefaults(
  defineProps<{
    dataSource?: ListItemBase[]
    items?: ListItemBase[]
    bordered?: boolean
    size?: ListSize
    split?: boolean
    showDivider?: boolean
    stripe?: boolean
    layout?: ListLayout
    itemLayout?: ListLayout
    hoverable?: boolean
    clickable?: boolean
    header?: string
    footer?: string
    loading?: boolean
    asyncLoading?: ListAsyncLoading
    empty?: string
    emptyText?: string
    rowKey?: string
  }>(),
  {
    bordered: false,
    size: 'md',
    stripe: false,
    hoverable: false,
    clickable: false,
  },
)

const emit = defineEmits<{
  'load-more': []
  'item-click': [payload: { item: ListItemBase; index: number; e: MouseEvent }]
}>()

const data = computed(() => resolveListData(props))
const splitResolved = computed(() => resolveListSplit(props))
const layoutResolved = computed(() => resolveListLayout(props))
const isLoading = computed(() => resolveListLoading(props))
const showLoadMore = computed(() => resolveListLoadMore(props))
const emptyText = computed(() => resolveListEmptyText(props))

const rootClass = computed(() =>
  listClassName({
    ...props,
    split: splitResolved.value,
    layout: layoutResolved.value,
    loading: isLoading.value,
  }),
)

provide('yp-list-ctx', {
  layout: layoutResolved,
  size: computed(() => props.size),
})
</script>
