<script setup lang="ts">
import { ref } from "vue";
const current = ref<string>("0");
const panelText =
  "这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。";
</script>

<template>
  <div class="collapse-demo">
    <YpCollapse v-model="current" expand-mutex>
      <YpCollapsePanel panel-key="0" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="1">
        <template #header>这是一个折叠标题</template> {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="2" header="这是一个折叠标题">
        {{ panelText }}
      </YpCollapsePanel>
      <YpCollapsePanel panel-key="3" header="这是一个折叠标题">
        {{ panelText }}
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
