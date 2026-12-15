<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FloatButtonMagnet } from 'yp-shared'
const magnetKey = ref<'off' | 'x' | 'y' | 'xy'>('x')
const gap = ref(16)
const magnetOptions = [ { label: '关闭', value: 'off' }, { label: '左右（默认）', value: 'x' }, { label: '上下', value: 'y' }, { label: '四边', value: 'xy' },
]
const magnet = computed<FloatButtonMagnet>(() => magnetKey.value === 'off' ? false :
magnetKey.value,
)
</script>

<template>
  <div class="demo-fab-drag">
    <div class="toolbar">
      <label>
        贴边方向
        <YpSelect
          v-model="magnetKey"
          :options="magnetOptions"
          size="small"
          style="width: 140px"
        />
      </label>
      <label>
        贴边距离
        <input v-model.number="gap" type="number" min="0" max="48" step="4" />
        px
      </label>
      <span class="hint">拖拽按钮，松手后按配置吸附；不会拖出虚线区域</span>
    </div>
    <div class="stage">
      <YpFloatButton
        position="absolute"
        :right="24"
        :bottom="24"
        type="primary"
        draggable
        :magnet="magnet"
        :magnet-distance="gap"
        :bounds="8"
      >
        拖
      </YpFloatButton>
    </div>
  </div>
</template>
<style scoped>
.demo-fab-drag {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  align-items: center;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.toolbar label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.toolbar input[type="number"] {
  width: 64px;
  padding: 2px 6px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 4px;
}
.hint {
  opacity: 0.85;
}
.stage {
  position: relative;
  height: 240px;
  overflow: hidden;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>
