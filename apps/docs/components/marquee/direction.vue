<script setup lang="ts">
const text = "方向演示 · Direction Demo · 左右上下均可滚动";
</script>

<template>
  <div class="stack">
    <div>
      <div class="label">left / horizontal</div>
      <YpMarquee direction="left" :speed="50">
        <span class="item">{{ text }}</span>
      </YpMarquee>
    </div>
    <div>
      <div class="label">right</div>
      <YpMarquee direction="right" :speed="50">
        <span class="item">{{ text }}</span>
      </YpMarquee>
    </div>
    <div>
      <div class="label">up / vertical</div>
      <YpMarquee direction="vertical" :speed="30" class="vertical">
        <span class="item">第一条公告：系统将于今晚维护</span>
        <span class="item">第二条公告：新版本功能已上线</span>
        <span class="item">第三条公告：欢迎反馈使用体验</span>
      </YpMarquee>
    </div>
  </div>
</template>
<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.label {
  margin-bottom: 6px;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #666);
}
.item {
  padding-right: 40px;
}
.vertical {
  height: 36px;
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 6px;
  padding: 0 12px;
}
.vertical .item {
  display: block;
  padding-right: 0;
  line-height: 36px;
}
</style>
