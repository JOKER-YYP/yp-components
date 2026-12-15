<template>
  <div class="demo-row">
    <YpButton @click="open = true">打开无蒙层抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      :mask="false"
      :show-overlay="false"
      :lock-scroll="false"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>
        通过 <code>mask</code> / <code>showOverlay</code> 控制是否显示蒙层。
      </p>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
