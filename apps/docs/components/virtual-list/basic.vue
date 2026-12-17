<script setup lang="ts">
const items = Array.from({ length: 2000 }, (_, i) => ({
  id: i + 1,
  title: `列表项 #${i + 1}`,
}))

function titleOf(item: unknown) {
  return (item as { title?: string } | null)?.title ?? ''
}
</script>

<template>
  <YpVirtualList :items="items" :item-height="44" :height="280" item-key="id">
    <template #default="{ item, index }">
      <div
        style="
          height: 100%;
          display: flex;
          align-items: center;
          padding: 0 12px;
          border-bottom: 1px solid #f0f0f0;
          box-sizing: border-box;
        "
      >
        <span style="width: 64px; color: #8b95a5">#{{ index + 1 }}</span>
        <span>{{ titleOf(item) }}</span>
      </div>
    </template>
  </YpVirtualList>
</template>
