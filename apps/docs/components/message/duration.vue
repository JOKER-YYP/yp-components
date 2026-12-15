<template>
  <div class="demo-row">
    <YpButton @click="Message.open({ content: '5 秒后关闭', duration: 5000 })">
      自定义时长 5s
    </YpButton>
    <YpButton @click="showLoading">Loading</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Message } from 'yp-plus'
function showLoading() { const close = Message.loading('加载中...', { duration: 0 }) 
setTimeout(() => { close()
  
Message.success('加载完成') }, 2000) }
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
