<script setup lang="ts">
import { ref } from "vue";
const collapsed = ref(false);
</script>

<template>
  <YpContainer class="box" style="height: 260px">
    <YpContainerAside
      v-model:collapsed="collapsed"
      width="200px"
      :collapsed-width="64"
      collapsible
      theme="dark"
    >
      <div class="nav">侧栏 {{ collapsed ? "折叠" : "展开" }}</div>
    </YpContainerAside>
    <YpContainer>
      <YpContainerHeader bordered>Header</YpContainerHeader>
      <YpContainerMain>主内容区，可点击侧栏底部触发器折叠</YpContainerMain>
    </YpContainer>
  </YpContainer>
</template>
<style scoped>
.box {
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  overflow: hidden;
}
.nav {
  padding: 8px 4px;
}
</style>
