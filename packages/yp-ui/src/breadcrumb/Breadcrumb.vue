<template>
  <nav :class="breadcrumbClassName()" aria-label="Breadcrumb">
    <template v-if="resolvedItems.length">
      <template v-for="(node, i) in displayNodes">
        <span
          v-if="node.kind === 'ellipsis'"
          :key="'e-' + i"
          :class="breadcrumbItemClassName(false, false, true)"
        >
          <button
            type="button"
            :class="breadcrumbEllipsisClassName()"
            :title="ellipsisTitle(node)"
            aria-label="展开被省略的面包屑"
            @click="expanded = true"
          >
            ···
          </button>
          <span
            v-if="i < displayNodes.length - 1"
            :class="breadcrumbSepClassName()"
            aria-hidden="true"
          >
            <span
              v-if="separatorIcon && isSvg(separatorIcon)"
              class="yp-breadcrumb__sep-icon"
              v-html="separatorIcon"
            />
            <span
              v-else-if="separatorIcon"
              class="yp-breadcrumb__sep-icon"
              >{{ separatorIcon }}</span
            >
            <slot v-else name="separator">{{ separator || '/' }}</slot>
          </span>
        </span>

        <span
          v-else-if="node.item"
          :key="node.item.key || 'i-' + node.index"
          :class="
            breadcrumbItemClassName(
              node.isLast,
              node.item.disabled,
              isItemLink(node.item, node.isLast),
            )
          "
        >
          <a
            v-if="isItemLink(node.item, node.isLast)"
            class="yp-breadcrumb__link"
            :href="resolveBreadcrumbItemHref(node.item)"
            :target="node.item.target"
            :style="itemStyle(node.item)"
            :title="resolveBreadcrumbItemTitle(node.item)"
            @click="onItemClick(node.item, node.index, $event)"
          >
            <span
              v-if="node.item.icon && isSvg(node.item.icon)"
              class="yp-breadcrumb__icon"
              v-html="node.item.icon"
            />
            <span v-else-if="node.item.icon" class="yp-breadcrumb__icon">{{
              node.item.icon
            }}</span>
            <span class="yp-breadcrumb__text">{{
              resolveBreadcrumbItemTitle(node.item)
            }}</span>
          </a>
          <span
            v-else
            class="yp-breadcrumb__link"
            :class="{
              'yp-breadcrumb__link--disabled': node.item.disabled,
              'yp-breadcrumb__link--current': node.isLast,
            }"
            :style="itemStyle(node.item)"
            :title="resolveBreadcrumbItemTitle(node.item)"
            :aria-current="node.isLast ? 'page' : undefined"
            @click="onItemClick(node.item, node.index, $event)"
          >
            <span
              v-if="node.item.icon && isSvg(node.item.icon)"
              class="yp-breadcrumb__icon"
              v-html="node.item.icon"
            />
            <span v-else-if="node.item.icon" class="yp-breadcrumb__icon">{{
              node.item.icon
            }}</span>
            <span class="yp-breadcrumb__text">{{
              resolveBreadcrumbItemTitle(node.item)
            }}</span>
          </span>
          <span
            v-if="!node.isLast"
            :class="breadcrumbSepClassName()"
            aria-hidden="true"
          >
            <span
              v-if="separatorIcon && isSvg(separatorIcon)"
              class="yp-breadcrumb__sep-icon"
              v-html="separatorIcon"
            />
            <span
              v-else-if="separatorIcon"
              class="yp-breadcrumb__sep-icon"
              >{{ separatorIcon }}</span
            >
            <slot v-else name="separator">{{ separator || '/' }}</slot>
          </span>
        </span>
      </template>
    </template>
    <slot v-else />
  </nav>
</template>

<script>
import {
  breadcrumbClassName,
  breadcrumbEllipsisClassName,
  breadcrumbItemClassName,
  breadcrumbSepClassName,
  buildBreadcrumbDisplayNodes,
  isBreadcrumbSvgIcon,
  resolveBreadcrumbItemHref,
  resolveBreadcrumbItemMaxWidth,
  resolveBreadcrumbItemTitle,
  resolveBreadcrumbItems,
} from 'yp-shared'

export default {
  name: 'YpBreadcrumb',
  props: {
    items: { type: Array, default: undefined },
    options: { type: Array, default: undefined },
    separator: { type: String, default: '/' },
    separatorIcon: { type: String, default: undefined },
    maxItemWidth: { type: [String, Number], default: undefined },
    maxItems: { type: Number, default: undefined },
    itemsBeforeCollapse: { type: Number, default: 1 },
    itemsAfterCollapse: { type: Number, default: 1 },
  },
  data() {
    return { expanded: false }
  },
  computed: {
    resolvedItems() {
      return resolveBreadcrumbItems(this)
    },
    displayNodes() {
      return buildBreadcrumbDisplayNodes(
        this.resolvedItems,
        this.maxItems,
        this.itemsBeforeCollapse,
        this.itemsAfterCollapse,
        this.expanded,
      )
    },
  },
  watch: {
    maxItems() {
      this.expanded = false
    },
    itemsBeforeCollapse() {
      this.expanded = false
    },
    itemsAfterCollapse() {
      this.expanded = false
    },
    resolvedItems() {
      this.expanded = false
    },
  },
  methods: {
    breadcrumbClassName,
    breadcrumbItemClassName,
    breadcrumbSepClassName,
    breadcrumbEllipsisClassName,
    resolveBreadcrumbItemHref,
    resolveBreadcrumbItemTitle,
    isSvg: isBreadcrumbSvgIcon,
    isItemLink(item, isLast) {
      if (isLast || item.disabled) return false
      return Boolean(resolveBreadcrumbItemHref(item))
    },
    itemStyle(item) {
      const maxWidth = resolveBreadcrumbItemMaxWidth(item, this.maxItemWidth)
      return maxWidth ? { maxWidth: maxWidth } : undefined
    },
    ellipsisTitle(node) {
      return (node.hiddenItems || [])
        .map(function (it) {
          return resolveBreadcrumbItemTitle(it)
        })
        .filter(Boolean)
        .join(' / ')
    },
    onItemClick(item, index, e) {
      if (item.disabled) {
        e.preventDefault()
        return
      }
      if (typeof item.onClick === 'function') item.onClick(e)
      var payload = { item: item, index: index, e: e }
      this.$emit('click', payload)
      this.$emit('item-click', payload)
      this.$emit('itemClick', payload)
    },
  },
}
</script>
