<script setup lang="ts">
import { reactive, ref } from "vue";
const model = reactive({
  title: "示例标题",
  nick: "",
  secret: "hidden-value",
  note: "",
});
const showHidden = ref(false);
const forceError = ref(false);
const successBorder = ref(true);
const rules = {
  title: [{ required: true, message: "标题必填", trigger: "blur" }],
  nick: [{ required: true, message: "昵称必填", trigger: "blur" }],
};
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <label
        ><YpSwitch v-model="showHidden" size="sm" /> 显示 hidden 字段</label
      >
      <label
        ><YpSwitch v-model="forceError" size="sm" /> FormItem.error()
        强制错误</label
      >
      <label
        ><YpSwitch v-model="successBorder" size="sm" /> successBorder</label
      >
    </div>
    <YpForm
      :model="model"
      :rules="rules"
      layout="horizontal"
      label-width="96px"
      status-icon
      style="max-width: 560px"
    >
      <YpFormItem
        label="标题"
        name="title"
        tooltip="Ant tooltip"
        :success-border="successBorder"
        validate-status="success"
        has-feedback
      >
        <YpInput v-model="model.title" />
      </YpFormItem>
      <YpFormItem
        label="昵称"
        name="nick"
        tips="TD tips 别名"
        :error="forceError ? '这是强制错误文案' : undefined"
        inline-message
      >
        <YpInput v-model="model.nick" placeholder="必填" />
      </YpFormItem>
      <YpFormItem
        label="密钥"
        name="secret"
        :hidden="!showHidden"
        help="hidden 时仍可参与校验/收集"
      >
        <YpInput v-model="model.secret" />
      </YpFormItem>
      <YpFormItem name="note" no-style>
        <YpInput
          v-model="model.note"
          placeholder="noStyle：无标签无边距，仅收集"
        />
      </YpFormItem>
      <YpFormItem label="说明" extra="extra 额外说明文案">
        <YpInput
          v-model="model.note"
          placeholder="与 noStyle 共用 note 字段示例"
        />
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
.demo-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 12px;
  border: 1px solid var(--yp-color-border, #e5e5e5);
  border-radius: 8px;
  background: var(--yp-color-bg-secondary, #fafafa);
}
.demo-toolbar label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}
</style>
