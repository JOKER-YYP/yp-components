<script setup lang="ts">
import { ref } from "vue";
const current = ref<string[]>(["0"]);
const panelText =
  "这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。";
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse v-model="current">
      <YpCollapsePanel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="1" header="设置默认展开项">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="自定义折叠面板内容">
        <YpSpace>
          <YpTag>Vue</YpTag> <YpTag>React</YpTag>
          <YpTag theme="primary">YP UI</YpTag>
        </YpSpace>
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="3" header="嵌套折叠面板">
        <YpCollapse default-expand-all>
          <YpCollapsePanel panel-key="3-1" header="子面板 1"
            >这是子面板 1</YpCollapsePanel
          >
          <YpCollapsePanel panel-key="3-2" header="子面板 2"
            >这是子面板 2</YpCollapsePanel
          >
          <YpCollapsePanel panel-key="3-3" header="子面板 3"
            >这是子面板 3</YpCollapsePanel
          >
        </YpCollapse>
      </YpCollapsePanel>
    </YpCollapse>
    <p class="collapse-demo__status">当前展开项：{{ current }}</p>
  </div>
</template>
<style scoped>
.collapse-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.collapse-demo__status {
  margin: 0;
  color: var(--yp-color-text-secondary);
  font-size: 13px;
}
</style>
