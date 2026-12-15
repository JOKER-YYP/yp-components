<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const size = ref<"small" | "medium" | "large">("medium");
const path = ref<Array<string | number>>(["zhejiang", "hangzhou", "xihu"]);
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">small</YpRadioButton>
      <YpRadioButton value="medium">medium</YpRadioButton>
      <YpRadioButton value="large">large</YpRadioButton>
    </YpRadioGroup>
    <div class="demo-row">
      <YpCascader
        v-model="path"
        :options="regionOptions"
        :size="size"
        placeholder="默认"
        style="width: 200px"
      />
      <YpCascader
        :options="regionOptions"
        :size="size"
        disabled
        placeholder="禁用"
        style="width: 200px"
      />
      <YpCascader
        :options="regionOptions"
        :size="size"
        :show-arrow="false"
        placeholder="无箭头"
        style="width: 200px"
      />
    </div>
    <div class="demo-row">
      <YpCascader
        :options="regionOptions"
        status="error"
        placeholder="error"
        style="width: 180px"
      />
      <YpCascader
        :options="regionOptions"
        status="warning"
        placeholder="warning"
        style="width: 180px"
      />
      <YpCascader
        :options="regionOptions"
        status="success"
        placeholder="success"
        style="width: 180px"
      />
      <YpCascader
        :options="regionOptions"
        borderless
        placeholder="borderless"
        style="width: 180px"
      />
    </div>
    <YpCascader
      :options="regionOptions"
      loading
      placeholder="加载中"
      style="width: 200px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
