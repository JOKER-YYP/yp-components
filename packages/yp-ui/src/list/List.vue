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
          :action="item.action"
          :actions="item.actions"
          :extra="item.extra"
          :clickable="clickable"
          @click="(e) => $emit('item-click', { item, index: i, e })"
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
            @click="$emit('load-more')"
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

<script>
import {
  listClassName,
  resolveListData,
  resolveListEmptyText,
  resolveListItemKey,
  resolveListLayout,
  resolveListLoading,
  resolveListLoadMore,
  resolveListSplit,
} from 'yp-shared'
import ListItem from './ListItem.vue'
import ListItemMeta from './ListItemMeta.vue'

export default {
  name: 'YpList',
  components: { ListItem, ListItemMeta },
  props: {
    dataSource: Array,
    items: Array,
    bordered: { type: Boolean, default: false },
    size: { type: String, default: 'md' },
    split: { type: Boolean, default: undefined },
    showDivider: { type: Boolean, default: undefined },
    stripe: { type: Boolean, default: false },
    layout: String,
    itemLayout: String,
    hoverable: { type: Boolean, default: false },
    clickable: { type: Boolean, default: false },
    header: String,
    footer: String,
    loading: { type: Boolean, default: false },
    asyncLoading: [Boolean, String],
    empty: String,
    emptyText: String,
    rowKey: String,
  },
  computed: {
    data() {
      return resolveListData(this)
    },
    splitResolved() {
      return resolveListSplit(this)
    },
    layoutResolved() {
      return resolveListLayout(this)
    },
    isLoading() {
      return resolveListLoading(this)
    },
    showLoadMore() {
      return resolveListLoadMore(this)
    },
    emptyText() {
      return resolveListEmptyText(this)
    },
    rootClass() {
      return listClassName({
        bordered: this.bordered,
        size: this.size,
        split: this.splitResolved,
        stripe: this.stripe,
        layout: this.layoutResolved,
        hoverable: this.hoverable,
        clickable: this.clickable,
        loading: this.isLoading,
      })
    },
  },
  methods: {
    resolveListItemKey,
  },
}
</script>
