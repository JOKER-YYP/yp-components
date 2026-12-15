<script setup lang="ts">
import { ref } from "vue";
const title = ref("可编辑标题：点击「编辑」修改");
function onTitleChange(v: string) {
  title.value = v;
}
</script>

<template>
  <div class="demo-col">
    <YpParagraph copyable>
      这段文字可复制。点击右侧「复制」将内容写入剪贴板。
    </YpParagraph>
    <YpTitle :level="4" :editable="{ onChange: onTitleChange }">
      {{ title }}
    </YpTitle>
    <YpText content="也可通过 content 传入文案" copyable />
  </div>
</template>
