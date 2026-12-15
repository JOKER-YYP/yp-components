<script setup lang="ts">
import { reactive, ref } from "vue"; /** TD labelAlign：left | right | top */
const labelAlign = ref<"left" | "right" | "top">("right");
const model = reactive({ name: "", password: "" });
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="labelAlign" option-type="button" size="sm">
      <YpRadioButton value="left">左对齐</YpRadioButton>
      <YpRadioButton value="right">右对齐</YpRadioButton>
      <YpRadioButton value="top">顶部对齐</YpRadioButton>
    </YpRadioGroup>
    <YpForm
      :model="model"
      :label-align="labelAlign === 'top' ? undefined : labelAlign"
      :label-position="labelAlign === 'top' ? 'top' : labelAlign"
      label-width="100px"
      colon
      style="max-width: 480px"
    >
      <YpFormItem label="姓名" name="name">
        <YpInput v-model="model.name" placeholder="请输入姓名" />
      </YpFormItem>
      <YpFormItem label="密码" name="password">
        <YpInput
          v-model="model.password"
          type="password"
          placeholder="请输入密码"
        />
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
