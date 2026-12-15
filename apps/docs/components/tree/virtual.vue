<script setup lang="ts">
import type { TreeDataNode } from 'yp-shared'

function buildNodes(count: number): TreeDataNode[] {
  const roots: TreeDataNode[] = []
  for (let i = 0; i < count; i++) {
    const children: TreeDataNode[] = []
    for (let j = 0; j < 5; j++) {
      children.push({ key: `${i}-${j}`, label: `节点 ${i}-${j}` })
    }
    roots.push({ key: String(i), label: `分组 ${i}`, children })
  }
  return roots
}

const treeData = buildNodes(200)
</script>

<template>
  <YpTree
    virtual
    :height="280"
    :row-height="32"
    default-expand-all
    :tree-data="treeData"
    style="max-width: 360px"
  />
</template>
