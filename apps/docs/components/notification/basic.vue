<template>
  <div class="demo-row">
    <YpButton @click="openBasic">基础通知</YpButton>
    <YpButton @click="openInfo">带图标 Info</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Notification } from 'yp-plus'
function openBasic() { Notification.open({ title: '通知标题', description: '这里是通知内容的详细描述。', })
}
function openInfo() { Notification.info({ title: '消息', description: '这是一条信息类通知。', })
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
