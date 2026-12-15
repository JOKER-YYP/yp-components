<script setup lang="ts">
import { ref } from 'vue'
const current = ref(1)
const items = [ { title: '填写信息', description: '基本信息' }, { title: '确认提交', description: '核对内容' }, { title: '完成', description: '提交成功' },
]
function next() { current.value = current.value >= items.length ? 0 :
current.value + 1
}
</script>

<template>
  <div class="demo-steps">
    <YpSteps v-model:current="current" :items="items" />
    <YpButton size="sm" @click="next">下一步</YpButton>
  </div>
</template>
<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 720px;
}
</style>
