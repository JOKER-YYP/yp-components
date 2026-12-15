<template>
  <div class="demo-row">
    <YpButton @click="updateByKey">同 key 更新</YpButton>
    <YpButton @click="setMax">maxCount=2</YpButton>
    <YpButton @click="Message.closeAll">关闭全部</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Message } from 'yp-plus'
function updateByKey() { Message.open({ key: 'demo-key', content: '第一条内容', type: 'info', duration: 4000 }) 
setTimeout(() => { Message.open({ key: 'demo-key', content: '已更新为成功状态', type: 'success', duration: 3000 }) }, 800)
}
function setMax() { Message.config({ maxCount: 2 }) 
Message.info('消息 1') 
Message.success('消息 2') 
Message.warning('消息 3（会挤掉最早的）')
}
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
