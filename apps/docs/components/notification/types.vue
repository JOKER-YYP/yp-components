<template>
  <div class="demo-row">
    <YpButton
      @click="Notification.success({ title: '成功', description: '已保存' })"
    >
      成功
    </YpButton>
    <YpButton
      @click="Notification.warning({ title: '警告', description: '磁盘将满' })"
    >
      警告
    </YpButton>
    <YpButton
      theme="danger"
      @click="Notification.error({ title: '错误', description: '请求失败' })"
    >
      错误
    </YpButton>
    <YpButton
      @click="
        Notification.primary({ title: '主题色', description: 'primary 类型' })
      "
    >
      Primary
    </YpButton>
  </div>
</template>
<script setup lang="ts">
import { Notification } from "yp-plus";
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
