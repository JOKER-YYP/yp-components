<script setup lang="ts">
import { ref } from 'vue'
import type { TreeSelectOption } from 'yp-shared'

const value = ref<string | number | null>(null)
const options = ref<TreeSelectOption[]>([
  { value: '0', label: 'Expand to load', isLeaf: false },
  { value: '1', label: 'Expand to load', isLeaf: false },
  { value: '2', label: 'Leaf node', isLeaf: true },
])
let id = 0
function load(
  node: { value: string | number },
  resolve: (children: TreeSelectOption[]) => void,
) {
  setTimeout(() => {
    resolve([
      {
        value: `${node.value}-0-${++id}`,
        label: `Child Node ${id}`,
        isLeaf: false,
      },
      {
        value: `${node.value}-1-${++id}`,
        label: `Child Node ${id}`,
        isLeaf: true,
      },
    ])
  }, 400)
}
</script>

<template>
  <YpTreeSelect
    v-model="value"
    v-model:options="options"
    lazy
    :load="load"
    style="max-width: 280px"
  />
</template>
