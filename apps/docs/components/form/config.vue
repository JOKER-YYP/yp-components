<script setup lang="ts">
import { reactive, ref } from "vue";
const size = ref<"large" | "default" | "small">("default");
const labelPosition = ref<"left" | "right" | "top">("right");
const markPlacement = ref<"left" | "right">("left");
const inline = ref(false);
const hideRequiredAsterisk = ref(false);
const colon = ref(true);
const showLabel = ref(true);
const statusIcon = ref(true);
const inlineMessage = ref(false);
const disabled = ref(false);
const readonly = ref(false);
const model = reactive({
  name: "",
  region: "",
  type: [] as string[],
  resource: "",
  remember: true,
});
const rules = {
  name: [{ required: true, message: "请输入活动名称", trigger: "blur" }],
  region: [{ required: true, message: "请选择活动区域", trigger: "change" }],
};
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <div class="demo-row">
        <span class="demo-label">size</span>
        <YpRadioGroup v-model="size" option-type="button" size="sm">
          <YpRadioButton value="large">large</YpRadioButton>
          <YpRadioButton value="default">default</YpRadioButton>
          <YpRadioButton value="small">small</YpRadioButton>
        </YpRadioGroup>
      </div>
      <div class="demo-row">
        <span class="demo-label">label-position</span>
        <YpRadioGroup v-model="labelPosition" option-type="button" size="sm">
          <YpRadioButton value="left">Left</YpRadioButton>
          <YpRadioButton value="right">Right</YpRadioButton>
          <YpRadioButton value="top">Top</YpRadioButton>
        </YpRadioGroup>
      </div>
      <div class="demo-row">
        <span class="demo-label">星号位置</span>
        <YpRadioGroup v-model="markPlacement" option-type="button" size="sm">
          <YpRadioButton value="left">left</YpRadioButton>
          <YpRadioButton value="right">right</YpRadioButton>
        </YpRadioGroup>
      </div>
      <div class="demo-switches">
        <label><YpSwitch v-model="inline" size="sm" /> inline</label>
        <label
          ><YpSwitch v-model="hideRequiredAsterisk" size="sm" />
          hideRequiredAsterisk</label
        >
        <label><YpSwitch v-model="colon" size="sm" /> colon</label>
        <label><YpSwitch v-model="showLabel" size="sm" /> showLabel</label>
        <label><YpSwitch v-model="statusIcon" size="sm" /> statusIcon</label>
        <label
          ><YpSwitch v-model="inlineMessage" size="sm" /> inlineMessage</label
        >
        <label><YpSwitch v-model="disabled" size="sm" /> disabled</label>
        <label><YpSwitch v-model="readonly" size="sm" /> readonly</label>
      </div>
    </div>
    <YpForm
      :model="model"
      :rules="rules"
      :size="size"
      :inline="inline"
      :label-position="labelPosition"
      :require-mark-placement="markPlacement"
      :hide-required-asterisk="hideRequiredAsterisk"
      :colon="colon"
      :show-label="showLabel"
      :status-icon="statusIcon"
      :inline-message="inlineMessage"
      :disabled="disabled"
      :readonly="readonly"
      label-width="100px"
      style="max-width: 640px"
    >
      <YpFormItem label="活动名称" name="name" tooltip="活动对外展示名称">
        <YpInput v-model="model.name" placeholder="请输入活动名称" />
      </YpFormItem>
      <YpFormItem label="活动区域" name="region" tips="支持省市区">
        <YpInput v-model="model.region" placeholder="请选择活动区域" />
      </YpFormItem>
      <YpFormItem label="活动形式" name="type">
        <YpCheckboxGroup v-model="model.type">
          <YpCheckbox value="online" border>线上活动</YpCheckbox>
          <YpCheckbox value="promo" border>地推活动</YpCheckbox>
        </YpCheckboxGroup>
      </YpFormItem>
      <YpFormItem label="资源" name="resource">
        <YpRadioGroup v-model="model.resource">
          <YpRadio value="sponsor" border>赞助商</YpRadio>
          <YpRadio value="venue" border>场地</YpRadio>
        </YpRadioGroup>
      </YpFormItem>
      <YpFormItem label="即时生效">
        <YpSwitch v-model="model.remember" />
      </YpFormItem>
      <YpFormItem>
        <div class="demo-actions">
          <YpButton theme="primary" native-type="submit">创建</YpButton>
          <YpButton native-type="reset">重置</YpButton>
        </div>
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
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
  background: var(--yp-color-bg-secondary, #fafafa);
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.demo-label {
  min-width: 96px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
.demo-switches {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
}
.demo-switches label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--yp-color-text, #333);
}
.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
