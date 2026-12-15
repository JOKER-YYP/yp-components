<script setup lang="ts">
import { ref } from "vue";
const size = ref<"small" | "medium" | "large">("medium");
const panelText =
  "这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。";
</script>

<template>
  <div class="collapse-demo">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <YpCollapse :size="size" :default-active-key="['1']">
      <YpCollapsePanel panel-key="1" header="一致性 Consistency">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="反馈 Feedback">
        {{ panelText }}
      </YpCollapsePanel>
    </YpCollapse>
  </div>
</template>
<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
