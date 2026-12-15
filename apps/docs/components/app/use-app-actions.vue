<script setup lang="ts">
import { useApp } from 'yp-plus'
const { message, notification, modal } = useApp()
function openMessage() { message.success('来自 useApp.message')
}
function openNotification() { notification.info({ title: '通知', content: '来自 useApp.notification', })
}
function openModal() { modal.confirm({ title: '确认操作', content: '来自 useApp.modal.confirm', onOk: () => { message.success('已确认') }, })
}
</script>

<template>
  <div class="actions">
    <YpButton type="primary" @click="openMessage">Message</YpButton>
    <YpButton @click="openNotification">Notification</YpButton>
    <YpButton @click="openModal">Modal.confirm</YpButton>
  </div>
</template>
<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
