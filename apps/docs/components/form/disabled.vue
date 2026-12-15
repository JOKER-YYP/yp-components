<script setup lang="ts">
import { reactive, ref } from "vue";
const mode = ref<"normal" | "disabled" | "readonly">("disabled");
const model = reactive({
  name: "张三",
  gender: "male",
  course: ["vue"] as string[],
  remember: true,
});
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="mode" option-type="button" size="sm">
      <YpRadioButton value="normal">正常</YpRadioButton>
      <YpRadioButton value="disabled">禁用 Form</YpRadioButton>
      <YpRadioButton value="readonly">只读 Form</YpRadioButton>
    </YpRadioGroup>
    <YpForm
      :model="model"
      :disabled="mode === 'disabled'"
      :readonly="mode === 'readonly'"
      layout="horizontal"
      label-width="80px"
      style="max-width: 480px"
    >
      <YpFormItem label="姓名" name="name">
        <YpInput v-model="model.name" />
      </YpFormItem>
      <YpFormItem label="性别" name="gender">
        <YpRadioGroup v-model="model.gender">
          <YpRadio value="male">男</YpRadio>
          <YpRadio value="female">女</YpRadio>
        </YpRadioGroup>
      </YpFormItem>
      <YpFormItem label="课程" name="course">
        <YpCheckboxGroup v-model="model.course">
          <YpCheckbox value="vue">Vue</YpCheckbox>
          <YpCheckbox value="react">React</YpCheckbox>
        </YpCheckboxGroup>
      </YpFormItem>
      <YpFormItem label="开关">
        <YpSwitch v-model="model.remember" />
      </YpFormItem>
      <YpFormItem>
        <YpButton theme="primary" native-type="submit">提交</YpButton>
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
