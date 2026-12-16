<script setup lang="ts">
import { ref } from 'vue'
import type { GridLayoutItem } from 'yp-shared'

const layout = ref<GridLayoutItem[]>([
  { i: 'a', x: 0, y: 0, w: 4, h: 2 },
  { i: 'b', x: 4, y: 0, w: 4, h: 2 },
  { i: 'c', x: 8, y: 0, w: 4, h: 2 },
  { i: 'd', x: 0, y: 2, w: 6, h: 3 },
  { i: 'e', x: 6, y: 2, w: 6, h: 3 },
])
</script>

<template>
  <YpGridLayout
    v-model:layout="layout"
    :cols="12"
    :row-height="40"
    :margin="[12, 12]"
    drag-handle=".yp-grid-item__drag"
  >
    <YpGridItem
      v-for="item in layout"
      :key="item.i"
      :i="item.i"
      :x="item.x"
      :y="item.y"
      :w="item.w"
      :h="item.h"
    >
      <div class="demo-panel">
        <header class="yp-grid-item__drag demo-panel__head">
          卡片 {{ item.i.toUpperCase() }}
        </header>
        <div class="demo-panel__body">拖拽标题栏可移动</div>
      </div>
    </YpGridItem>
  </YpGridLayout>
</template>

<style scoped>
.demo-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.demo-panel__head {
  padding: 10px 12px;
  border-bottom: 1px solid var(--yp-color-border, #eee);
  font-weight: 600;
  font-size: 13px;
  cursor: grab;
  user-select: none;
}
.demo-panel__body {
  flex: 1;
  padding: 12px;
  color: var(--yp-color-text-secondary, #888);
  font-size: 13px;
}
</style>