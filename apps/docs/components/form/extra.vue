<script setup lang="ts">
import { reactive, ref } from 'vue'

const model = reactive({
  email: '',
  password: '',
  age: undefined as number | undefined,
})
const resetType = ref<'initial' | 'empty'>('initial')
const statusIcon = ref(true)

const rules = {
  email: [
    { required: true, message: '请输入邮箱' },
    { type: 'email' as const, message: '邮箱格式不正确', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码' },
    { min: 6, message: '至少 6 位', trigger: 'change' },
  ],
  age: [
    {
      validator: async (_rule: unknown, value: unknown) => {
        if (value == null || value === '') return true
        if (typeof value === 'number' && value >= 18) return true
        return '年龄需 ≥ 18'
      },
      trigger: 'blur',
    },
  ],
}

const formRef = ref<{
  validate: () => Promise<{ valid: boolean }>; validateOnly: () => Promise<{
    valid: boolean
    errors: Record<string, string | null>
  }>; resetFields: () => void; clearValidate: () => void; scrollToField: (name: string) => void; submit: () => Promise<{ valid: boolean }>; setInitialValues: (
    values: Record<string, unknown>,
    updateFields?: boolean,
  ) => void
} | null>(null)

const lastResult = ref('')

async function onValidateClick() {
  const r = await formRef.value?.validate()
  lastResult.value = r?.valid ? 'validate: 通过' : 'validate: 未通过'
}

async function onValidateOnly() {
  const r = await formRef.value?.validateOnly()
  lastResult.value = r?.valid
    ? 'validateOnly: 通过（未写错误态）'
    : `validateOnly: 未通过 ${JSON.stringify(r?.errors ?? {})}`
}

async function onSubmit() {
  const r = await formRef.value?.submit()
  lastResult.value = r?.valid ? 'submit: 成功' : 'submit: 失败'
}

function onReset() {
  formRef.value?.resetFields()
  lastResult.value = `resetFields (${resetType.value})`
}

function onScrollToEmail() {
  formRef.value?.scrollToField('email')
  lastResult.value = 'scrollToField(email)'
}

function onSetInitial() {
  formRef.value?.setInitialValues(
    { email: 'demo@yc.dev', password: '123456', age: 20 },
    true,
  )
  lastResult.value = 'setInitialValues + 回填'
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <div class="demo-row">
        <span class="demo-label">resetType</span>
        <YpRadioGroup v-model="resetType" option-type="button" size="sm">
          <YpRadioButton value="initial">initial</YpRadioButton>
          <YpRadioButton value="empty">empty</YpRadioButton>
        </YpRadioGroup>
      </div>
      <label class="demo-switch">
        <YpSwitch v-model="statusIcon" size="sm" /> statusIcon
      </label>
      <p v-if="lastResult" class="demo-result">{{ lastResult }}</p>
    </div>
    <YpForm
      ref="formRef"
      :model="model"
      :rules="rules"
      :reset-type="resetType"
      :status-icon="statusIcon"
      layout="horizontal"
      label-width="88px"
      label-align="right"
      style="max-width: 520px"
      scroll-to-error
      :initial-values="{ email: '', password: '', age: undefined }"
      @finish="lastResult = 'finish: 提交成功'"
      @finish-failed="lastResult = 'finishFailed: 校验失败'"
      @reset="lastResult = 'reset 事件'"
    >
      <YpFormItem label="邮箱" name="email" has-feedback>
        <YpInput v-model="model.email" placeholder="name@example.com" />
      </YpFormItem>
      <YpFormItem label="密码" name="password">
        <YpInput
          v-model="model.password"
          type="password"
          placeholder="至少 6 位"
        />
      </YpFormItem>
      <YpFormItem
        label="年龄"
        name="age"
        help="自定义 async validator"
        tips="可选字段"
      >
        <YpInputNumber v-model="model.age" :min="0" placeholder="可选" />
      </YpFormItem>
      <YpFormItem>
        <div class="demo-actions">
          <YpButton theme="primary" native-type="submit">提交</YpButton>
          <YpButton @click="onSubmit">submit</YpButton>
          <YpButton @click="onValidateClick">validate</YpButton>
          <YpButton @click="onValidateOnly">validateOnly</YpButton>
          <YpButton @click="onReset">resetFields</YpButton>
          <YpButton @click="formRef?.clearValidate">clearValidate</YpButton>
          <YpButton @click="onScrollToEmail">scrollToField</YpButton>
          <YpButton @click="onSetInitial">setInitialValues</YpButton>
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
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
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
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
.demo-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}
.demo-result {
  margin: 0;
  width: 100%;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
