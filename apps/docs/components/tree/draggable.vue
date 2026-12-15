<script setup lang="ts">
import { ref } from "vue";
import type { TreeDataNode, TreeDragDropContext } from "yp-shared";
const treeData = ref<TreeDataNode[]>([
  {
    key: "0",
    label: "一级 1",
    children: [
      { key: "0-0", label: "二级 1-1" },
      { key: "0-1", label: "二级 1-2" },
    ],
  },
  {
    key: "1",
    label: "一级 2",
    children: [
      { key: "1-0", label: "二级 2-1" },
      { key: "1-1", label: "二级 2-2" },
    ],
  },
  { key: "2", label: "一级 3" },
]);
function onDrop(ctx: TreeDragDropContext) {
  treeData.value = ctx.newData;
}
</script>

<template>
  <YpTree
    draggable
    default-expand-all
    :tree-data="treeData"
    style="max-width: 360px"
    @drop="onDrop"
  />
</template>
