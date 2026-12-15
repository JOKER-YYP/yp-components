<script setup lang="ts">
import { reactive, ref } from 'vue'

const formRef = ref<{
  validate: () => Promise<{ valid: boolean }>; resetFields: () => void
} | null>(null)

const model = reactive({
  name: '',
  password: '',
  tel: '',
  gender: '' as string,
  course: [] as string[],
  remember: false,
})

const rules = {
  name: [{ required: true, message: '姓名必填', trigger: 'blur' }],
  password: [
    { required: true, message: '密码必填', trigger: 'blur' },
    { min: 6, message: '至少 6 位', trigger: 'blur' },
  ],
  tel: [
    {
      pattern: /^1\d{10}$/,
      message: '请输入正确的手机号',
      trigger: 'blur',
    },
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
}

const result = ref('')

async function onSubmit() {
  const r = await formRef.value?.validate()
  
result.value = r?.valid ? '提交成功' : '校验未通过'
}

function onReset() {
  formRef.value?.resetFields()
  
result.value = '已重置'
}
</script>

<template>
  <div class="demo-col">
    <YpForm
      ref="formRef"
      :model="model"
      :rules="rules"
      layout="horizontal"
      label-width="100px"
      label-align="right"
      colon
      status-icon
      style="max-width: 520px"
      @finish="result = 'finish: 提交成功'"
      @finish-failed="result = 'finishFailed'"
    >
      <YpFormItem label="姓名" name="name">
        <YpInput v-model="model.name" placeholder="请输入姓名" clearable />
      </YpFormItem>
      <YpFormItem label="密码" name="password">
        <YpInput
          v-model="model.password"
          type="password"
          placeholder="请输入密码"
        />
      </YpFormItem>
      <YpFormItem label="手机号" name="tel" tips="选填，用于接收通知">
        <YpInput v-model="model.tel" placeholder="请输入手机号" />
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
          <YpCheckbox value="node">Node</YpCheckbox>
        </YpCheckboxGroup>
      </YpFormItem>
      <YpFormItem label="记住我">
        <YpSwitch v-model="model.remember" />
      </YpFormItem>
      <YpFormItem>
        <div class="demo-actions">
          <YpButton theme="primary" @click="onSubmit">提交</YpButton>
          <YpButton @click="onReset">重置</YpButton>
        </div>
      </YpFormItem>
    </YpForm>
    <p v-if="result" class="demo-result">{{ result }}</p>
  </div>
</template>
<style scoped>
.demo-col {
  width: 100%;
}
.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.demo-result {
  margin: 8px 0 0;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>
