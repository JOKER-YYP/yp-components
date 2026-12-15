<script setup lang="ts">
import { reactive, ref } from "vue";
const layout = ref<"horizontal" | "vertical" | "inline">("horizontal");
const model = reactive({ name: "", password: "" });
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="layout" option-type="button" size="sm">
      <YpRadioButton value="horizontal">horizontal</YpRadioButton>
      <YpRadioButton value="vertical">vertical</YpRadioButton>
      <YpRadioButton value="inline">inline</YpRadioButton>
    </YpRadioGroup>
    <YpForm
      :model="model"
      :layout="layout"
      label-width="80px"
      colon
      style="max-width: 640px"
    >
      <YpFormItem label="姓名" name="name">
        <YpInput v-model="model.name" placeholder="姓名" style="width: 160px" />
      </YpFormItem>
      <YpFormItem label="密码" name="password">
        <YpInput
          v-model="model.password"
          type="password"
          placeholder="密码"
          style="width: 160px"
        />
      </YpFormItem>
      <YpFormItem>
        <YpButton theme="primary" native-type="submit">查询</YpButton>
      </YpFormItem>
    </YpForm>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}
</style>
