<template>
  <div class="demo-row">
    <YpButton @click="footerOpen = true">自定义页脚</YpButton>
    <YpButton @click="fullOpen = true">全屏</YpButton>
    <YpButton @click="noMaskClose = true">禁止点遮罩关闭</YpButton>
    <YpModal v-model="footerOpen" title="编辑" :width="640">
      <p>内容区域</p>
      <template #footer>
        <YpButton @click="footerOpen = false">关闭</YpButton>
        <YpButton theme="primary" @click="footerOpen = false">保存</YpButton>
      </template>
    </YpModal>
    <YpModal
      v-model="fullOpen"
      title="全屏对话框"
      fullscreen
      @ok="fullOpen = false"
      @cancel="fullOpen = false"
    >
      <p>fullscreen 占满视口。</p>
    </YpModal>
    <YpModal
      v-model="noMaskClose"
      title="需点按钮关闭"
      :mask-closable="false"
      :keyboard="false"
      ok-text="知道了"
      @ok="noMaskClose = false"
      @cancel="noMaskClose = false"
    >
      <p>点击遮罩或按 Esc 不会关闭（演示 maskClosable / keyboard）。</p>
    </YpModal>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const footerOpen = ref(false);
const fullOpen = ref(false);
const noMaskClose = ref(false);
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
