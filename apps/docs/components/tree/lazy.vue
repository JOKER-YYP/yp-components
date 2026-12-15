<script setup lang="ts">
import type { TreeDataNode } from 'yp-shared'
const treeData: TreeDataNode[] = [ { key: '1', label: '一级节点 1', children: true }, { key: '2', label: '一级节点 2', isLeaf: false }, { key: '3', label: '叶子节点', isLeaf: true }, ]
async function load(node: TreeDataNode) {
await new Promise((r) => setTimeout(r, 600))
return [ { key: `${node.key}-0`, label: `${node.label} - 子节点 A`, isLeaf: true }, { key: `${node.key}-1`, label: `${node.label} - 子节点 B`, children: true }, ] }
</script>

<template>
  <YpTree lazy :tree-data="treeData" :load="load" style="max-width: 360px" />
</template>
