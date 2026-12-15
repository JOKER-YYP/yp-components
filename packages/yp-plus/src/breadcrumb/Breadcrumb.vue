<template>
  <nav :class="breadcrumbClassName()" aria-label="Breadcrumb">
    <template v-if="resolvedItems.length">
      <template v-for="(node, i) in displayNodes" :key="nodeKey(node, i)">
        <span
          v-if="node.kind === 'ellipsis'"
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
            v-if="!node.isLast && i < displayNodes.length - 1"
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
            <slot v-else name="separator">{{ separator ?? '/' }}</slot>
          </span>
        </span>

        <span
          v-else-if="node.item"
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
            <slot v-else name="separator">{{ separator ?? '/' }}</slot>
          </span>
        </span>
      </template>
    </template>
    <slot v-else />
  </nav>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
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
  type BreadcrumbBaseProps,
  type BreadcrumbDisplayNode,
  type BreadcrumbItemBase,
} from 'yp-shared'

defineOptions({ name: 'YpBreadcrumb' })

const props = withDefaults(defineProps<BreadcrumbBaseProps>(), {
  items: undefined,
  options: undefined,
  separator: '/',
  separatorIcon: undefined,
  maxItemWidth: undefined,
  maxItems: undefined,
  itemsBeforeCollapse: 1,
  itemsAfterCollapse: 1,
})

const emit = defineEmits<{
  click: [payload: { item: BreadcrumbItemBase; index: number; e: MouseEvent }]
  itemClick: [
    payload: { item: BreadcrumbItemBase; index: number; e: MouseEvent },
  ]
}>()

const expanded = ref(false)

const resolvedItems = computed(() => resolveBreadcrumbItems(props))

watch(
  () =>
    [
      props.maxItems,
      props.itemsBeforeCollapse,
      props.itemsAfterCollapse,
      resolvedItems.value.length,
    ] as const,
  () => {
    expanded.value = false
  },
)

const displayNodes = computed(() =>
  buildBreadcrumbDisplayNodes(
    resolvedItems.value,
    props.maxItems,
    props.itemsBeforeCollapse,
    props.itemsAfterCollapse,
    expanded.value,
  ),
)

function isSvg(icon?: string) {
  return isBreadcrumbSvgIcon(icon)
}

function nodeKey(node: BreadcrumbDisplayNode, i: number) {
  if (node.kind === 'ellipsis') return `ellipsis-${i}`
  return node.item?.key ?? `item-${node.index}`
}

function isItemLink(item: BreadcrumbItemBase, isLast: boolean) {
  if (isLast || item.disabled) return false
  return Boolean(resolveBreadcrumbItemHref(item))
}

function itemStyle(item: BreadcrumbItemBase) {
  const maxWidth = resolveBreadcrumbItemMaxWidth(item, props.maxItemWidth)
  return maxWidth ? { maxWidth } : undefined
}

function ellipsisTitle(node: BreadcrumbDisplayNode) {
  return (node.hiddenItems ?? [])
    .map((it) => resolveBreadcrumbItemTitle(it))
    .filter(Boolean)
    .join(' / ')
}

function onItemClick(
  item: BreadcrumbItemBase,
  index: number,
  e: MouseEvent,
) {
  if (item.disabled) {
    e.preventDefault()
    return
  }
  item.onClick?.(e)
  const payload = { item, index, e }
  emit('click', payload)
  emit('itemClick', payload)
}
</script>
