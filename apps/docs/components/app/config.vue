<script setup lang="ts">
import { Message } from "yp-plus";
</script>

<template>
  <YpApp
    :message="{ max: 2, duration: 2500, placement: 'bottom' }"
    :notification="{ placement: 'bottomRight', duration: 3000 }"
  >
    <div class="actions">
      <YpButton
        type="primary"
        @click="Message.info('底部消息 · max=2 · duration=2500')"
      >
        打开 Message
      </YpButton>
      <YpButton @click="Message.success('可连点观察 maxCount')"
        >再开一条</YpButton
      >
    </div>
    <p class="tip">
      通过 <code>message</code> /
      <code>notification</code> 写入全局反馈配置（Ant App / EP
      ConfigProvider.message）。
    </p>
  </YpApp>
</template>
<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tip {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
