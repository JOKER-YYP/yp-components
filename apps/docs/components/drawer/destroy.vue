<template>
  <div class="demo-row">
    <YpButton @click="open = true">关闭时销毁</YpButton>
    <YpButton @click="keep = true">关闭后保留</YpButton>
    <YpDrawer
      v-model="open"
      title="destroyOnClose"
      destroy-on-close
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>关闭后从 DOM 销毁内容（含退出动画结束后）。</p>
      <YpInput v-model="textA" placeholder="输入后关闭再打开会重置" block />
    </YpDrawer>
    <YpDrawer
      v-model="keep"
      title="保留节点"
      :footer="true"
      @ok="keep = false"
      @cancel="keep = false"
    >
      <p>默认关闭后保留节点，再次打开可保留输入。</p>
      <YpInput v-model="textB" placeholder="输入内容会保留" block />
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
const keep = ref(false);
const textA = ref("");
const textB = ref("");
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
