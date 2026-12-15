<template>
  <div class="demo-row">
    <YpButton @click="Message.info('默认 SVG 图标')">默认图标</YpButton>
    <YpButton @click="openEmoji">自定义 emoji</YpButton>
    <YpButton @click="openHide">隐藏图标</YpButton>
  </div>
</template>
<script setup lang="ts">
import { Message } from 'yp-plus'
function openEmoji() { Message.open({ content: '自定义图标（emoji）', type: 'success', icon: '🎉', }) }
function openHide() { Message.open({ content: '无图标提示', type: 'info', icon: false, }) }
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
