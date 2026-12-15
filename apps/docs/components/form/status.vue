<script setup lang="ts">
import { computed, reactive, ref } from "vue";
const statusIconMode = ref<"on" | "off">("on");
const statusIcon = computed(() => statusIconMode.value === "on");
const successBorder = ref(true);
const model = reactive({
  fail: "校验不通过",
  warning: "警告状态",
  success: "成功状态",
  normal: "",
});
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <YpRadioGroup v-model="statusIconMode" option-type="button" size="sm">
        <YpRadioButton value="on">显示校验图标</YpRadioButton>
        <YpRadioButton value="off">隐藏校验图标</YpRadioButton>
      </YpRadioGroup>
      <label class="demo-switch">
        <YpSwitch v-model="successBorder" size="sm" /> successBorder
      </label>
    </div>
    <YpForm
      :model="model"
      :status-icon="statusIcon"
      layout="horizontal"
      label-width="80px"
      style="max-width: 480px"
    >
      <YpFormItem
        label="失败"
        name="fail"
        status="error"
        help="校验不通过提示文字"
        has-feedback
      >
        <YpInput v-model="model.fail" />
      </YpFormItem>
      <YpFormItem
        label="警告"
        name="warning"
        status="warning"
        help="校验警告提示文字"
        has-feedback
      >
        <YpInput v-model="model.warning" />
      </YpFormItem>
      <YpFormItem
        label="成功"
        name="success"
        status="success"
        help="校验通过"
        has-feedback
        :success-border="successBorder"
      >
        <YpInput v-model="model.success" />
      </YpFormItem>
      <YpFormItem label="默认" name="normal" tips="普通提示 tips">
        <YpInput v-model="model.normal" placeholder="无校验状态" />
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
.demo-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
.demo-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}
</style>
