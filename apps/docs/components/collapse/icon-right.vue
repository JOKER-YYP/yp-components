<script setup lang="ts">
import { ref } from "vue";
const placement = ref<"left" | "right">("left");
const onlyIcon = ref(false);
const panelText =
  "这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。";
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse
      :expand-icon-placement="placement"
      :expand-on-row-click="!onlyIcon"
      :default-active-key="['0']"
    >
      <YpCollapsePanel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="1" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
    </YpCollapse>
    <YpSpace align="center" wrap>
      <YpRadioGroup v-model="placement">
        <YpRadio value="left">图标在左</YpRadio>
        <YpRadio value="right">图标在右</YpRadio>
      </YpRadioGroup>
      <YpCheckbox v-model="onlyIcon">仅图标响应点击</YpCheckbox>
    </YpSpace>
  </div>
</template>
<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
