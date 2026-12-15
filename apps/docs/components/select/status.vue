<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>("a");
const options = [
  { value: "a", label: "选项 A" },
  { value: "b", label: "选项 B" },
  { value: "c", label: "选项 C" },
];
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpSelect
        v-model="value"
        :options="options"
        placeholder="默认"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        disabled
        placeholder="禁用"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        readonly
        :model-value="'a'"
        placeholder="只读"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        :show-arrow="false"
        placeholder="无箭头"
        style="width: 180px"
      />
    </div>
    <div class="demo-row">
      <YpSelect
        :options="options"
        status="error"
        placeholder="error"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        status="warning"
        placeholder="warning"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        status="success"
        placeholder="success"
        style="width: 180px"
      />
      <YpSelect
        :options="options"
        borderless
        placeholder="borderless"
        style="width: 180px"
      />
    </div>
    <YpSelect
      :options="options"
      loading
      placeholder="加载中"
      style="width: 180px"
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
