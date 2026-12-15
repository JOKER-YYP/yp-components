<template>
  <div class="demo-row">
    <YpButton @click="openDuration">自定义时长</YpButton>
    <YpButton @click="openPlain">plain 描边</YpButton>
    <YpButton @click="openCustomIcon">自定义图标</YpButton>
    <YpButton @click="updateByKey">同 key 更新</YpButton>
    <YpButton @click="Notification.closeAll">关闭全部</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Notification } from 'yp-plus'
function openDuration() { Notification.open({ title: '较长展示', description: '6 秒后关闭；也可 duration=0 常驻。', type: 'info', duration: 6000, })
}
function openPlain() { Notification.open({ title: '描边样式', description: 'variant / plain 白底描边。', type: 'success', plain: true, })
}
function openCustomIcon() { Notification.open({ title: '自定义图标', description: 'icon 可传 emoji / 组件 / 节点。', type: 'warning', icon: '🔔', })
}
function updateByKey() { Notification.open({ key: 'ntf-demo', title: '处理中', description: '请稍候…', type: 'info', duration: 5000, }) 
setTimeout(() => { Notification.open({ key: 'ntf-demo', title: '已完成', description: '同 key 已更新为成功。', type: 'success', duration: 3000, }) }, 1000)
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
