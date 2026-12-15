<script setup lang="ts">
import { ref } from "vue";
const disabled = ref(false);
const borderless = ref(true);
const showArrow = ref(true);
const panelText =
  "这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。";
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse
      :disabled="disabled"
      :borderless="borderless"
      :expand-icon="showArrow"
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
      <YpCollapsePanel panel-key="3" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
    </YpCollapse>
    <YpSpace align="center" wrap>
      <YpCheckbox v-model="disabled">全部禁用</YpCheckbox>
      <YpCheckbox v-model="borderless">无边框模式</YpCheckbox>
      <YpCheckbox v-model="showArrow">显示箭头</YpCheckbox>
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
