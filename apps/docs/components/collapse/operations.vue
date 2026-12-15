<script setup lang="ts">
import { ref } from "vue";
const disable0 = ref(false);
const disable1 = ref(true);
const disable2 = ref(false);
const disable3 = ref(true);
const panelText =
  "这部分是每个折叠面板折叠或展开的内容，可根据不同业务或用户的使用诉求，进行自定义填充。可以是纯文本、图文、子列表等内容形式。";
</script>

<template>
  <YpCollapse :default-active-key="['0']">
    <YpCollapsePanel
      panel-key="0"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable0"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable0" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
    <YpCollapsePanel
      panel-key="1"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable1"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable1" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
    <YpCollapsePanel
      panel-key="2"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable2"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable2" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
    <YpCollapsePanel
      panel-key="3"
      header="这是一个折叠标题可以设置右侧操作区域"
      :disabled="disable3"
    >
      <template #extra>
        <YpSpace size="small" align="center">
          <YpCheckbox v-model="disable3" @click.stop>禁用</YpCheckbox>
          <YpButton size="small" @click.stop>操作</YpButton>
        </YpSpace>
      </template>
      {{ panelText }}
    </YpCollapsePanel>
  </YpCollapse>
</template>
