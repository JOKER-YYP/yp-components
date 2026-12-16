<script setup lang="ts">
import { ref } from 'vue'
import type { GridLayoutItem } from 'yp-shared'

const initialLayout: GridLayoutItem[] = [
  { i: 'a', x: 0, y: 0, w: 4, h: 2, minW: 2, minH: 2, maxW: 8, maxH: 5 },
  { i: 'b', x: 4, y: 0, w: 4, h: 2, minW: 2, minH: 2 },
  /** static：固定卡，不可拖拽/缩放 */
  { i: 'c', x: 8, y: 0, w: 4, h: 2, static: true },
  { i: 'd', x: 0, y: 2, w: 6, h: 3, minW: 3, minH: 2, maxW: 10 },
  { i: 'e', x: 6, y: 2, w: 6, h: 3, minW: 3, minH: 2 },
]

const layout = ref<GridLayoutItem[]>(initialLayout.map((item) => ({ ...item })))

function resetLayout() {
  layout.value = initialLayout.map((item) => ({ ...item }))
}

function itemMeta(item: GridLayoutItem) {
  if (item.static) return '固定 · 不可拖拽/缩放'
  const parts = [`min ${item.minW ?? 1}×${item.minH ?? 1}`]
  if (item.maxW != null || item.maxH != null) {
    parts.push(`max ${item.maxW ?? '∞'}×${item.maxH ?? '∞'}`)
  }
  return `可缩放 · ${parts.join(' · ')}`
}
</script>

<template>
  <div class="feat">
    <div class="feat__toolbar">
      <p class="feat__tip">
        开启 <code>is-resizable</code> 后拖右下角缩放；角标 <code>w×h</code> 随缩放实时更新。
        卡片 C 为 <code>static</code>。
      </p>
      <YpButton size="sm" variant="outline" @click="resetLayout">重置布局</YpButton>
    </div>

    <YpGridLayout
      v-model:layout="layout"
      :cols="12"
      :row-height="40"
      :margin="[12, 12]"
      :is-resizable="true"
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
        :min-w="item.minW"
        :min-h="item.minH"
        :max-w="item.maxW"
        :max-h="item.maxH"
        :static="item.static"
      >
        <div class="demo-panel">
          <header
            class="demo-panel__head"
            :class="{ 'yp-grid-item__drag': !item.static }"
          >
            <span>卡片 {{ item.i.toUpperCase() }}</span>
            <span class="demo-panel__size">
              {{ item.static ? 'static' : `${item.w}×${item.h}` }}
            </span>
          </header>
          <div class="demo-panel__body">{{ itemMeta(item) }}</div>
        </div>
      </YpGridItem>
    </YpGridLayout>
  </div>
</template>

<style scoped>
.feat__toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.feat__tip {
  margin: 0;
  flex: 1;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #667085);
  line-height: 1.6;
}
.demo-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.demo-panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--yp-color-border, #eee);
  font-weight: 600;
  font-size: 13px;
  cursor: grab;
  user-select: none;
}
.demo-panel__head:not(.yp-grid-item__drag) {
  cursor: default;
}
.demo-panel__size {
  flex-shrink: 0;
  padding: 1px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--yp-color-primary, #1677ff) 12%, #fff);
  color: var(--yp-color-primary, #1677ff);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.demo-panel__body {
  flex: 1;
  padding: 12px;
  color: var(--yp-color-text-secondary, #888);
  font-size: 13px;
}
</style>
