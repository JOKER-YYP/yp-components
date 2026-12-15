<script setup lang="ts">
import { reactive, ref } from 'vue'

const resetType = ref<'initial' | 'empty'>('initial')
const INITIAL = {
  name: '张三',
  tel: '13800138000',
  course: ['vue'] as string[],
}
const model = reactive({ ...INITIAL, course: [...INITIAL.course] })
const formRef = ref<{
  resetFields: (names?: string | string[]) => void; setInitialValues: (v: Record<string, unknown>, update?: boolean) => void
} | null>(null)
const tip = ref('')

function onReset() {
  formRef.value?.resetFields()
  
tip.value = `resetFields（resetType=${resetType.value}）`
}

function onResetTel() {
  formRef.value?.resetFields('tel')
  
tip.value = '仅重置手机号'
}

function onSeed() {
  model.name = '已修改'
  model.tel = '19900001111'
  model.course = ['react', 'node']
  tip.value = '已改写表单数据，可点重置观察'
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <span class="demo-label">resetType</span>
      <YpRadioGroup v-model="resetType" option-type="button" size="sm">
        <YpRadioButton value="initial">重置为初始值</YpRadioButton>
        <YpRadioButton value="empty">重置为空</YpRadioButton>
      </YpRadioGroup>
      <YpButton size="small" @click="onSeed">改写数据</YpButton>
    </div>
    <YpForm
      ref="formRef"
      :model="model"
      :reset-type="resetType"
      :initial-values="INITIAL"
      layout="horizontal"
      label-width="100px"
      colon
      style="max-width: 480px"
      @reset="tip = 'reset 事件'"
    >
      <YpFormItem label="姓名" name="name">
        <YpInput v-model="model.name" />
      </YpFormItem>
      <YpFormItem label="手机号" name="tel">
        <YpInput v-model="model.tel" />
      </YpFormItem>
      <YpFormItem label="课程" name="course">
        <YpCheckboxGroup v-model="model.course">
          <YpCheckbox value="vue">Vue</YpCheckbox>
          <YpCheckbox value="react">React</YpCheckbox>
          <YpCheckbox value="node">Node</YpCheckbox>
        </YpCheckboxGroup>
      </YpFormItem>
      <YpFormItem>
        <div class="demo-actions">
          <YpButton theme="primary" native-type="submit">提交</YpButton>
          <YpButton native-type="reset">重置（type=reset）</YpButton>
          <YpButton @click="onReset">resetFields</YpButton>
          <YpButton @click="onResetTel">只重置手机号</YpButton>
        </div>
      </YpFormItem>
    </YpForm>
    <p v-if="tip" class="demo-result">{{ tip }}</p>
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
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.demo-result {
  margin: 0;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>
