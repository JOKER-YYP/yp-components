<script setup lang="ts">
const treeData = [
  {
    key: "0",
    label: "道生一",
    children: [
      {
        key: "0-0",
        label: "一生二",
        children: [
          {
            key: "0-0-0",
            label: "二生三",
            children: [
              { key: "0-0-0-0", label: "三生万物" },
              { key: "0-0-0-1", label: "三生万物" },
              { key: "0-0-0-2", label: "三生万物" },
              { key: "0-0-0-3", label: "三生万物" },
              { key: "0-0-0-4", label: "三生万物" },
            ],
          },
          {
            key: "0-0-1",
            label: "二生三",
            children: [{ key: "0-0-1-0", label: "三生万物" }],
          },
          {
            key: "0-0-2",
            label: "二生三",
            children: [{ key: "0-0-2-0", label: "三生万物" }],
          },
          {
            key: "0-0-3",
            label: "二生三",
            children: [{ key: "0-0-3-0", label: "三生万物" }],
          },
        ],
      },
      {
        key: "0-1",
        label: "一生二",
        children: [{ key: "0-1-0", label: "二生三" }],
      },
      {
        key: "0-2",
        label: "一生二",
        children: [{ key: "0-2-0", label: "二生三" }],
      },
    ],
  },
  { key: "1", label: "道生一", children: [{ key: "1-0", label: "一生二" }] },
];
</script>

<template>
  <YpTree
    :tree-data="treeData"
    show-line
    checkable
    default-expand-all
    style="max-width: 360px"
  />
</template>
