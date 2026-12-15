<script setup lang="ts">
import { ref } from "vue";
const tags = ref(["标签一", "标签二", "标签三"]);
const checked = ref(true);
const checkedB = ref(false);
function onClose(index: number) {
  tags.value.splice(index, 1);
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpTag
        v-for="(name, index) in tags"
        :key="name"
        theme="primary"
        closable
        @close="onClose(index)"
      >
        {{ name }}
      </YpTag>
    </div>
    <div class="demo-row">
      <YpTag checkable v-model:checked="checked">可选中 A</YpTag>
      <YpTag checkable v-model:checked="checkedB" theme="success"
        >可选中 B</YpTag
      >
      <YpTag disabled>禁用</YpTag>
    </div>
  </div>
</template>
