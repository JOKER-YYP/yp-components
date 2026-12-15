<script setup lang="ts">
import { ref } from 'vue'
const count = ref(0)
const items = [ { title: '首页', to: '/' }, { title: '覆盖路由', to: '/menu', replace: true }, { title: '外链', href: 'https://tdesign.tencent.com/', target: '_blank', }, { title: '禁用项', href: '/x', disabled: true }, { title: '自定义点击', onClick: () => { count.value += 1 }, }, ]
function onClick(payload: { item: { title?: string } }) { if (payload.item.title === '自定义点击') return count.value += 1 }
</script>

<template>
  <div class="demo-bc">
    <YpBreadcrumb :items="items" @click="onClick" />
    <div class="demo-bc__hint">点击计数：{{ count }}</div>
  </div>
</template>
<style scoped>
.demo-bc {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-bc__hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
}
</style>
