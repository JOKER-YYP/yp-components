<template>
  <div
    v-for="node in nodes"
    :key="String(node.value)"
    class="yp-tree-select-dropdown__branch"
  >
    <div
      class="yp-tree-select-dropdown__node"
      :class="{
        'yp-tree-select-dropdown__node--selected': isNodeSelected(node),
        'yp-tree-select-dropdown__node--disabled': node.disabled,
        'yp-tree-select-dropdown__node--indeterminate':
          checkable && isNodeIndeterminate(node),
        'yp-tree-select-dropdown__node--loading': isLoading(node.value),
      }"
      :style="{ paddingLeft: `${showLine ? 8 : 8 + node.depth * 16}px` }"
      @click.stop="nodeClick(node)"
    >
      <button
        v-if="isExpandable(node)"
        type="button"
        class="yp-tree-select-dropdown__toggle"
        :disabled="isLoading(node.value)"
        @click.stop="toggle(node.value)"
      >
        <span
          v-if="isLoading(node.value)"
          class="yp-tree-select-dropdown__spinner"
          aria-hidden="true"
        />
        <span
          v-else
          class="yp-tree-select-dropdown__chevron"
          :class="{
            'yp-tree-select-dropdown__chevron--open':
              forceExpand || expanded.has(node.value),
          }"
        />
      </button>
      <span v-else class="yp-tree-select-dropdown__toggle" />

      <span
        v-if="checkable"
        class="yp-tree-select-dropdown__check"
        @click.stop
        @mousedown.stop
      >
        <Checkbox
          :model-value="isNodeSelected(node)"
          :indeterminate="isNodeIndeterminate(node)"
          :disabled="node.disabled || disabled"
          @change="(checked) => check(node, checked)"
        />
      </span>

      <span class="yp-tree-select-dropdown__label">{{ node.label }}</span>
    </div>

    <div
      v-if="isExpandable(node)"
      class="yp-tree-select-dropdown__children"
      :class="{ 'is-open': forceExpand || expanded.has(node.value) }"
    >
      <div class="yp-tree-select-dropdown__children-inner">
        <TreeSelectNodes
          v-if="node.children?.length"
          :nodes="node.children"
          :expanded="expanded"
          :loading-keys="loadingKeys"
          :loaded-keys="loadedKeys"
          :has-loader="hasLoader"
          :checkable="checkable"
          :disabled="disabled"
          :show-line="showLine"
          :force-expand="forceExpand"
          :checked-values="checkedValues"
          :toggle="toggle"
          :node-click="nodeClick"
          :check="check"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  isTreeSelectIndeterminate,
  isTreeSelectNodeChecked,
  treeSelectNodeExpandable,
  type NormalizedTreeSelectNode,
  type TreeSelectValue,
} from 'yp-shared'
import { Checkbox } from '../checkbox'

defineOptions({ name: 'TreeSelectNodes' })

const props = defineProps<{
  nodes: NormalizedTreeSelectNode[]
  expanded: Set<TreeSelectValue>
  loadingKeys: Set<TreeSelectValue>
  loadedKeys: Set<TreeSelectValue>
  hasLoader: boolean
  checkable: boolean
  disabled: boolean
  showLine?: boolean
  forceExpand?: boolean
  /** 选中值数组（引用随选择变化，确保子树更新） */
  checkedValues: TreeSelectValue[]
  toggle: (value: TreeSelectValue) => void
  nodeClick: (node: NormalizedTreeSelectNode) => void
  check: (node: NormalizedTreeSelectNode, checked: boolean) => void
}>()

const checkedSet = computed(() => new Set(props.checkedValues))

function isNodeSelected(node: NormalizedTreeSelectNode) {
  return isTreeSelectNodeChecked(node, checkedSet.value)
}

function isNodeIndeterminate(node: NormalizedTreeSelectNode) {
  return isTreeSelectIndeterminate(node, checkedSet.value)
}

function isExpandable(node: NormalizedTreeSelectNode) {
  return treeSelectNodeExpandable(node, props.hasLoader, props.loadedKeys)
}

function isLoading(value: TreeSelectValue) {
  return props.loadingKeys.has(value)
}
</script>
