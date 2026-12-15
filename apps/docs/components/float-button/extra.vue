<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <div class="demo-fab">
    <YpFloatButtonGroup
      position="absolute"
      :right="24"
      :bottom="24"
      trigger="click"
      placement="top"
      type="primary"
      v-model:open="open"
    >
      <YpFloatButton>写</YpFloatButton> <YpFloatButton>读</YpFloatButton>
      <YpFloatButton :badge="3">信</YpFloatButton>
    </YpFloatButtonGroup>
    <YpFloatButtonGroup
      position="absolute"
      :right="96"
      :bottom="24"
      shape="square"
    >
      <YpFloatButton>A</YpFloatButton>
      <YpFloatButton type="primary">B</YpFloatButton>
    </YpFloatButtonGroup>
  </div>
</template>
<style scoped>
.demo-fab {
  position: relative;
  height: 220px;
  border: 1px dashed var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: var(--yp-color-fill-quaternary, #fafafa);
}
</style>
