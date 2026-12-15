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
      }"
      :style="{ paddingLeft: (showLine ? 8 : 8 + node.depth * 16) + 'px' }"
      @click.stop="$emit('node-click', node)"
    >
      <button
        v-if="isExpandable(node)"
        type="button"
        class="yp-tree-select-dropdown__toggle"
        :disabled="isLoading(node.value)"
        @click.stop="$emit('toggle', node.value)"
      >
        <span v-if="isLoading(node.value)" class="yp-tree-select-dropdown__spinner" />
        <span
          v-else
          class="yp-tree-select-dropdown__chevron"
          :class="{
            'yp-tree-select-dropdown__chevron--open': forceExpand || isExpanded(node.value),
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
          :checked="isNodeSelected(node)"
          :disabled="node.disabled || disabled"
          @change="$emit('check', node, $event)"
        />
      </span>

      <span class="yp-tree-select-dropdown__label">{{ node.label }}</span>
    </div>

    <div
      v-if="isExpandable(node)"
      class="yp-tree-select-dropdown__children"
      :class="{ 'is-open': forceExpand || isExpanded(node.value) }"
    >
      <div class="yp-tree-select-dropdown__children-inner">
        <tree-select-nodes
          v-if="node.children && node.children.length"
          :nodes="node.children"
          :expanded-map="expandedMap"
          :loading-map="loadingMap"
          :loaded-map="loadedMap"
          :has-loader="hasLoader"
          :checkable="checkable"
          :disabled="disabled"
          :show-line="showLine"
          :force-expand="forceExpand"
          :checked-values="checkedValues"
          @toggle="$emit('toggle', $event)"
          @node-click="$emit('node-click', $event)"
          @check="onChildCheck"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
import {
  isTreeSelectNodeChecked,
  treeSelectNodeExpandable,
  type NormalizedTreeSelectNode,
  type TreeSelectValue,
} from 'yp-shared'
import Checkbox from '../checkbox'

export default Vue.extend({
  name: 'TreeSelectNodes',
  components: { Checkbox },
  props: {
    nodes: { type: Array as PropType<NormalizedTreeSelectNode[]>, required: true },
    expandedMap: { type: Object as PropType<Record<string, boolean>>, required: true },
    loadingMap: { type: Object as PropType<Record<string, boolean>>, default: () => ({}) },
    loadedMap: { type: Object as PropType<Record<string, boolean>>, default: () => ({}) },
    hasLoader: Boolean,
    checkable: Boolean,
    disabled: Boolean,
    showLine: Boolean,
    forceExpand: Boolean,
    checkedValues: { type: Array as PropType<TreeSelectValue[]>, default: () => [] },
  },
  methods: {
    isNodeSelected(node: NormalizedTreeSelectNode) {
      return isTreeSelectNodeChecked(node, new Set(this.checkedValues))
    },
    isExpanded(value: TreeSelectValue) {
      return !!this.expandedMap[value as string]
    },
    isLoading(value: TreeSelectValue) {
      return !!this.loadingMap[value as string]
    },
    isExpandable(node: NormalizedTreeSelectNode) {
      const loaded = new Set(
        Object.keys(this.loadedMap).filter((k) => this.loadedMap[k]) as TreeSelectValue[],
      )
      return treeSelectNodeExpandable(node, this.hasLoader, loaded)
    },
    onChildCheck(node: NormalizedTreeSelectNode, checked: boolean) {
      this.$emit('check', node, checked)
    },
  },
})
</script>
