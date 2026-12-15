<template>
  <div class="demo-row">
    <YpButton @click="noMaskClose = true">禁止点遮罩关闭</YpButton>
    <YpButton @click="loading = true">确认按钮 loading</YpButton>
    <YpDrawer
      v-model="noMaskClose"
      title="需点按钮关闭"
      :mask-closable="false"
      :keyboard="false"
      :footer="true"
      ok-text="知道了"
      @ok="noMaskClose = false"
      @cancel="noMaskClose = false"
    >
      <p>
        maskClosable=false 且 keyboard=false 时，点击遮罩或按 Esc 不会关闭。
      </p>
    </YpDrawer>
    <YpDrawer
      v-model="loading"
      title="提交中"
      :footer="true"
      :confirm-loading="confirmLoading"
      @ok="onSubmit"
      @cancel="loading = false"
    >
      <p>点击确定后模拟异步提交，confirmLoading 禁用确定按钮。</p>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const noMaskClose = ref(false);
const loading = ref(false);
const confirmLoading = ref(false);
function onSubmit() {
  confirmLoading.value = true;
  setTimeout(() => {
    confirmLoading.value = false;
    loading.value = false;
  }, 1200);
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
