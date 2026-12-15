import type { DemoCodes } from "../button/codes";

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioGroup, Switch } from 'yp-plus'

const formRef = ref<{ validate: () => Promise<{ valid: boolean }>; resetFields: () => void } | null>(null)
const model = reactive({ name: '', password: '', tel: '', gender: '' as string, course: [] as string[], remember: false, })
const rules = { name: [{ required: true, message: '姓名必填', trigger: 'blur' }], password: [ { required: true, message: '密码必填', trigger: 'blur' }, { min: 6, message: '至少 6 位', trigger: 'blur' }, ], tel: [ { pattern: /^1\\d{10}$/, message: '请输入正确的手机号', trigger: 'blur', }, ], gender: [{ required: true, message: '请选择性别', trigger: 'change' }], }
const result = ref('')
async function onSubmit() {
const r = await formRef.value?.validate()

result.value = r?.valid ? '提交成功' : '校验未通过' }
function onReset() { formRef.value?.resetFields() 
result.value = '已重置' }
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
</style>`,
  vue2: `<script>
import { ref, reactive } from 'vue'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioGroup, Switch } from 'yp-ui'

const formRef = ref<{ validate: () => Promise<{ valid: boolean }>; resetFields: () => void } | null>(null)
const model = reactive({ name: '', password: '', tel: '', gender: '' as string, course: [] as string[], remember: false, })
const rules = { name: [{ required: true, message: '姓名必填', trigger: 'blur' }], password: [ { required: true, message: '密码必填', trigger: 'blur' }, { min: 6, message: '至少 6 位', trigger: 'blur' }, ], tel: [ { pattern: /^1\\d{10}$/, message: '请输入正确的手机号', trigger: 'blur', }, ], gender: [{ required: true, message: '请选择性别', trigger: 'change' }], }
const result = ref('')
async function onSubmit() {
const r = await formRef.value?.validate()

result.value = r?.valid ? '提交成功' : '校验未通过' }
function onReset() { formRef.value?.resetFields() 
result.value = '已重置' }
</script>

<template>
  <div class="demo-col">
    <yp-form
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
      <yp-form-item label="姓名" name="name">
        <yp-input v-model="model.name" placeholder="请输入姓名" clearable />
      </yp-form-item>
      <yp-form-item label="密码" name="password">
        <yp-input
          v-model="model.password"
          type="password"
          placeholder="请输入密码"
        />
      </yp-form-item>
      <yp-form-item label="手机号" name="tel" tips="选填，用于接收通知">
        <yp-input v-model="model.tel" placeholder="请输入手机号" />
      </yp-form-item>
      <yp-form-item label="性别" name="gender">
        <yp-radio-group v-model="model.gender">
          <yp-radio value="male">男</yp-radio>
          <yp-radio value="female">女</yp-radio>
        </yp-radio-group>
      </yp-form-item>
      <yp-form-item label="课程" name="course">
        <yp-checkbox-group v-model="model.course">
          <yp-checkbox value="vue">Vue</yp-checkbox>
          <yp-checkbox value="react">React</yp-checkbox>
          <yp-checkbox value="node">Node</yp-checkbox>
        </yp-checkbox-group>
      </yp-form-item>
      <yp-form-item label="记住我">
        <yp-switch v-model="model.remember" />
      </yp-form-item>
      <yp-form-item>
        <div class="demo-actions">
          <yp-button theme="primary" @click="onSubmit">提交</yp-button>
          <yp-button @click="onReset">重置</yp-button>
        </div>
      </yp-form-item>
    </yp-form>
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
</style>`,
  react: `import { useState } from 'react'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioGroup, Switch } from 'yp-react'

export function Demo() {
const [result, setResult] = useState('')
const formRef = ref<{ validate: () => Promise<{ valid: boolean }>; resetFields: () => void } | null>(null)
const model = reactive({ name: '', password: '', tel: '', gender: '' as string, course: [] as string[], remember: false, })
const rules = { name: [{ required: true, message: '姓名必填', trigger: 'blur' }], password: [ { required: true, message: '密码必填', trigger: 'blur' }, { min: 6, message: '至少 6 位', trigger: 'blur' }, ], tel: [ { pattern: /^1\\d{10}$/, message: '请输入正确的手机号', trigger: 'blur', }, ], gender: [{ required: true, message: '请选择性别', trigger: 'change' }], }
async function onSubmit() {
const r = await formRef.value?.validate()

result.value = r?.valid ? '提交成功' : '校验未通过' }
function onReset() { formRef.value?.resetFields() 
result.value = '已重置' }
return (
    <>
      <div className="demo-col">
          <Form
            ref="formRef"
            model={model}
            rules={rules}
            layout="horizontal"
            labelWidth="100px"
            labelAlign="right"
            colon
            status-icon
            style={{ width: 520 }}
            onFinish={() => { result = 'finish: 提交成功' }}
            onFinishFailed={() => { result = 'finishFailed' }}
          >
            <FormItem label="姓名" name="name">
              <Input vModel="model.name" placeholder="请输入姓名" clearable />
            </FormItem>
            <FormItem label="密码" name="password">
              <Input
                vModel="model.password"
                type="password"
                placeholder="请输入密码" />
            </FormItem>
            <FormItem label="手机号" name="tel" tips="选填，用于接收通知">
              <Input vModel="model.tel" placeholder="请输入手机号" />
            </FormItem>
            <FormItem label="性别" name="gender">
              <RadioGroup vModel="model.gender">
                <Radio value="male">男</Radio>
                <Radio value="female">女</Radio>
              </RadioGroup>
            </FormItem>
            <FormItem label="课程" name="course">
              <CheckboxGroup vModel="model.course">
                <Checkbox value="vue">Vue</Checkbox>
                <Checkbox value="react">React</Checkbox>
                <Checkbox value="node">Node</Checkbox>
              </CheckboxGroup>
            </FormItem>
            <FormItem label="记住我">
              <Switch vModel="model.remember" />
            </FormItem>
            <FormItem>
              <div className="demo-actions">
                <Button theme="primary" onClick={onSubmit}>提交</Button>
                <Button onClick={onReset}>重置</Button>
              </div>
            </FormItem>
          </Form>
          <p className="demo-result">{{ result }}</p>
        </div>
    </>
  )
}`,
};
export const alignCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-plus'

/** TD labelAlign：left | right | top */
const labelAlign = ref('right')
const model = reactive({ name: '', password: '',
})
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
</style>`,
  vue2: `<script>
import { ref, reactive } from 'vue'
import { Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-ui'

/** TD labelAlign：left | right | top */
const labelAlign = ref('right')
const model = reactive({ name: '', password: '',
})
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="labelAlign" option-type="button" size="sm">
      <yp-radio-button value="left">左对齐</yp-radio-button>
      <yp-radio-button value="right">右对齐</yp-radio-button>
      <yp-radio-button value="top">顶部对齐</yp-radio-button>
    </yp-radio-group>
    <yp-form
      :model="model"
      :label-align="labelAlign === 'top' ? undefined : labelAlign"
      :label-position="labelAlign === 'top' ? 'top' : labelAlign"
      label-width="100px"
      colon
      style="max-width: 480px"
    >
      <yp-form-item label="姓名" name="name">
        <yp-input v-model="model.name" placeholder="请输入姓名" />
      </yp-form-item>
      <yp-form-item label="密码" name="password">
        <yp-input
          v-model="model.password"
          type="password"
          placeholder="请输入密码"
        />
      </yp-form-item>
    </yp-form>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
const [labelAlign, setLabelAlign] = useState('right')
  /** TD labelAlign：left | right | top */
  const model = reactive({ name: '', password: '',
  })
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={labelAlign} onChange={setlabelAlign} optionType="button" size="sm">
            <RadioButton value="left">左对齐</RadioButton>
            <RadioButton value="right">右对齐</RadioButton>
            <RadioButton value="top">顶部对齐</RadioButton>
          </RadioGroup>
          <Form
            model={model}
            labelAlign={labelAlign === 'top' ? undefined : labelAlign}
            labelPosition={labelAlign === 'top' ? 'top' : labelAlign}
            labelWidth="100px"
            colon
            style={{ width: 480 }}
          >
            <FormItem label="姓名" name="name">
              <Input vModel="model.name" placeholder="请输入姓名" />
            </FormItem>
            <FormItem label="密码" name="password">
              <Input
                vModel="model.password"
                type="password"
                placeholder="请输入密码" />
            </FormItem>
          </Form>
        </div>
    </>
  )
}`,
};
export const layoutCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-plus'

const layout = ref('horizontal')
const model = reactive({ name: '', password: '',
})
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
</style>`,
  vue2: `<script>
import { Button, Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-ui'

export default {
  data() {
return {
    layout: 'horizontal')
const model = reactive({ name: '', password: '',
},
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="layout" option-type="button" size="sm">
      <yp-radio-button value="horizontal">horizontal</yp-radio-button>
      <yp-radio-button value="vertical">vertical</yp-radio-button>
      <yp-radio-button value="inline">inline</yp-radio-button>
    </yp-radio-group>
    <yp-form
      :model="model"
      :layout="layout"
      label-width="80px"
      colon
      style="max-width: 640px"
    >
      <yp-form-item label="姓名" name="name">
        <yp-input v-model="model.name" placeholder="姓名" style="width: 160px" />
      </yp-form-item>
      <yp-form-item label="密码" name="password">
        <yp-input
          v-model="model.password"
          type="password"
          placeholder="密码"
          style="width: 160px"
        />
      </yp-form-item>
      <yp-form-item>
        <yp-button theme="primary" native-type="submit">查询</yp-button>
      </yp-form-item>
    </yp-form>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
const [layout, setLayout] = useState('horizontal')
const model = reactive({ name: '', password: '',
  })
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={layout} onChange={setlayout} optionType="button" size="sm">
            <RadioButton value="horizontal">horizontal</RadioButton>
            <RadioButton value="vertical">vertical</RadioButton>
            <RadioButton value="inline">inline</RadioButton>
          </RadioGroup>
          <Form
            model={model}
            layout={layout}
            labelWidth="80px"
            colon
            style={{ width: 640 }}
          >
            <FormItem label="姓名" name="name">
              <Input vModel="model.name" placeholder="姓名" style={{ width: 160 }} />
            </FormItem>
            <FormItem label="密码" name="password">
              <Input
                vModel="model.password"
                type="password"
                placeholder="密码"
                style={{ width: 160 }} />
            </FormItem>
            <FormItem>
              <Button theme="primary" nativeType="submit">查询</Button>
            </FormItem>
          </Form>
        </div>
    </>
  )
}`,
};
export const statusCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive, computed } from 'vue'
import { Form, FormItem, Input, RadioButton, RadioGroup, Switch } from 'yp-plus'

const statusIconMode = ref('on')
const statusIcon = computed(() => statusIconMode.value === 'on')
const successBorder = ref(true)
const model = reactive({ fail: '校验不通过', warning: '警告状态', success: '成功状态', normal: '',
})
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
</style>`,
  vue2: `<script>
import { ref, reactive, computed } from 'vue'
import { Form, FormItem, Input, RadioButton, RadioGroup, Switch } from 'yp-ui'

const statusIconMode = ref('on')
const statusIcon = computed(() => statusIconMode.value === 'on')
const successBorder = ref(true)
const model = reactive({ fail: '校验不通过', warning: '警告状态', success: '成功状态', normal: '',
})
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <yp-radio-group v-model="statusIconMode" option-type="button" size="sm">
        <yp-radio-button value="on">显示校验图标</yp-radio-button>
        <yp-radio-button value="off">隐藏校验图标</yp-radio-button>
      </yp-radio-group>
      <label class="demo-switch">
        <yp-switch v-model="successBorder" size="sm" /> successBorder
      </label>
    </div>
    <yp-form
      :model="model"
      :status-icon="statusIcon"
      layout="horizontal"
      label-width="80px"
      style="max-width: 480px"
    >
      <yp-form-item
        label="失败"
        name="fail"
        status="error"
        help="校验不通过提示文字"
        has-feedback
      >
        <yp-input v-model="model.fail" />
      </yp-form-item>
      <yp-form-item
        label="警告"
        name="warning"
        status="warning"
        help="校验警告提示文字"
        has-feedback
      >
        <yp-input v-model="model.warning" />
      </yp-form-item>
      <yp-form-item
        label="成功"
        name="success"
        status="success"
        help="校验通过"
        has-feedback
        :success-border="successBorder"
      >
        <yp-input v-model="model.success" />
      </yp-form-item>
      <yp-form-item label="默认" name="normal" tips="普通提示 tips">
        <yp-input v-model="model.normal" placeholder="无校验状态" />
      </yp-form-item>
    </yp-form>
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
</style>`,
  react: `import { useState } from 'react'
import { Form, FormItem, Input, RadioButton, RadioGroup, Switch } from 'yp-react'

export function Demo() {
const [statusIconMode, setStatusIconMode] = useState('on')
const [successBorder, setSuccessBorder] = useState(true)
const statusIcon = computed(() => statusIconMode.value === 'on')
const model = reactive({ fail: '校验不通过', warning: '警告状态', success: '成功状态', normal: '',
  })
  return (
    <>
      <div className="demo-col">
          <div className="demo-toolbar">
            <RadioGroup value={statusIconMode} onChange={setstatusIconMode} optionType="button" size="sm">
              <RadioButton value="on">显示校验图标</RadioButton>
              <RadioButton value="off">隐藏校验图标</RadioButton>
            </RadioGroup>
            <label className="demo-switch">
              <Switch value={successBorder} onChange={setsuccessBorder} size="sm" /> successBorder
            </label>
          </div>
          <Form
            model={model}
            statusIcon={statusIcon}
            layout="horizontal"
            labelWidth="80px"
            style={{ width: 480 }}
          >
            <FormItem
              label="失败"
              name="fail"
              status="error"
              help="校验不通过提示文字"
              has-feedback
            >
              <Input vModel="model.fail" />
            </FormItem>
            <FormItem
              label="警告"
              name="warning"
              status="warning"
              help="校验警告提示文字"
              has-feedback
            >
              <Input vModel="model.warning" />
            </FormItem>
            <FormItem
              label="成功"
              name="success"
              status="success"
              help="校验通过"
              has-feedback
              successBorder={successBorder}
            >
              <Input vModel="model.success" />
            </FormItem>
            <FormItem label="默认" name="normal" tips="普通提示 tips">
              <Input vModel="model.normal" placeholder="无校验状态" />
            </FormItem>
          </Form>
        </div>
    </>
  )
}`,
};
export const resetCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-plus'

const resetType = ref('initial')
const INITIAL = { name: '张三', tel: '13800138000', course: ['vue'] as string[],
}
const model = reactive({ ...INITIAL, course: [...INITIAL.course] })
const formRef = ref<{ resetFields: (names?: string | string[]) => void; setInitialValues: (v: Record<string, unknown>, update?: boolean) => void
} | null>(null)
const tip = ref('')
function onReset() { formRef.value?.resetFields() 
tip.value = \`resetFields（resetType=\${resetType.value}）\`
}
function onResetTel() { formRef.value?.resetFields('tel') 
tip.value = '仅重置手机号'
}
function onSeed() { model.name = '已修改'
model.tel = '19900001111'
model.course = ['react', 'node'] tip.value = '已改写表单数据，可点重置观察'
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
</style>`,
  vue2: `<script>
import { ref, reactive } from 'vue'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-ui'

const resetType = ref('initial')
const INITIAL = { name: '张三', tel: '13800138000', course: ['vue'] as string[],
}
const model = reactive({ ...INITIAL, course: [...INITIAL.course] })
const formRef = ref<{ resetFields: (names?: string | string[]) => void; setInitialValues: (v: Record<string, unknown>, update?: boolean) => void
} | null>(null)
const tip = ref('')
function onReset() { formRef.value?.resetFields() 
tip.value = \`resetFields（resetType=\${resetType.value}）\`
}
function onResetTel() { formRef.value?.resetFields('tel') 
tip.value = '仅重置手机号'
}
function onSeed() { model.name = '已修改'
model.tel = '19900001111'
model.course = ['react', 'node'] tip.value = '已改写表单数据，可点重置观察'
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <span class="demo-label">resetType</span>
      <yp-radio-group v-model="resetType" option-type="button" size="sm">
        <yp-radio-button value="initial">重置为初始值</yp-radio-button>
        <yp-radio-button value="empty">重置为空</yp-radio-button>
      </yp-radio-group>
      <yp-button size="small" @click="onSeed">改写数据</yp-button>
    </div>
    <yp-form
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
      <yp-form-item label="姓名" name="name">
        <yp-input v-model="model.name" />
      </yp-form-item>
      <yp-form-item label="手机号" name="tel">
        <yp-input v-model="model.tel" />
      </yp-form-item>
      <yp-form-item label="课程" name="course">
        <yp-checkbox-group v-model="model.course">
          <yp-checkbox value="vue">Vue</yp-checkbox>
          <yp-checkbox value="react">React</yp-checkbox>
          <yp-checkbox value="node">Node</yp-checkbox>
        </yp-checkbox-group>
      </yp-form-item>
      <yp-form-item>
        <div class="demo-actions">
          <yp-button theme="primary" native-type="submit">提交</yp-button>
          <yp-button native-type="reset">重置（type=reset）</yp-button>
          <yp-button @click="onReset">resetFields</yp-button>
          <yp-button @click="onResetTel">只重置手机号</yp-button>
        </div>
      </yp-form-item>
    </yp-form>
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
</style>`,
  react: `import { useState } from 'react'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, RadioButton, RadioGroup } from 'yp-react'

export function Demo() {
const [resetType, setResetType] = useState('initial')
const [tip, setTip] = useState('')
const INITIAL = { name: '张三', tel: '13800138000', course: ['vue'] as string[],
  }
const model = reactive({ ...INITIAL, course: [...INITIAL.course] })
const formRef = ref<{ resetFields: (names?: string | string[]) => void; setInitialValues: (v: Record<string, unknown>, update?: boolean) => void
  } | null>(null)
function onReset() { formRef.value?.resetFields() 
tip.value = \`resetFields（resetType=\${resetType.value}）\`
  }
function onResetTel() { formRef.value?.resetFields('tel') 
tip.value = '仅重置手机号'
  }
function onSeed() { model.name = '已修改'
model.tel = '19900001111'
model.course = ['react', 'node'] tip.value = '已改写表单数据，可点重置观察'
  }
return (
    <>
      <div className="demo-col">
          <div className="demo-toolbar">
            <span className="demo-label">resetType</span>
            <RadioGroup value={resetType} onChange={setresetType} optionType="button" size="sm">
              <RadioButton value="initial">重置为初始值</RadioButton>
              <RadioButton value="empty">重置为空</RadioButton>
            </RadioGroup>
            <Button size="small" onClick={onSeed}>改写数据</Button>
          </div>
          <Form
            ref="formRef"
            model={model}
            resetType={resetType}
            initialValues={INITIAL}
            layout="horizontal"
            labelWidth="100px"
            colon
            style={{ width: 480 }}
            onReset={() => { tip = 'reset 事件' }}
          >
            <FormItem label="姓名" name="name">
              <Input vModel="model.name" />
            </FormItem>
            <FormItem label="手机号" name="tel">
              <Input vModel="model.tel" />
            </FormItem>
            <FormItem label="课程" name="course">
              <CheckboxGroup vModel="model.course">
                <Checkbox value="vue">Vue</Checkbox>
                <Checkbox value="react">React</Checkbox>
                <Checkbox value="node">Node</Checkbox>
              </CheckboxGroup>
            </FormItem>
            <FormItem>
              <div className="demo-actions">
                <Button theme="primary" nativeType="submit">提交</Button>
                <Button nativeType="reset">重置（type=reset）</Button>
                <Button onClick={onReset}>resetFields</Button>
                <Button onClick={onResetTel}>只重置手机号</Button>
              </div>
            </FormItem>
          </Form>
          <p className="demo-result">{{ tip }}</p>
        </div>
    </>
  )
}`,
};
export const extraCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Form, FormItem, Input, InputNumber, RadioButton, RadioGroup, Switch } from 'yp-plus'

const model = reactive({ email: '', password: '', age: undefined as number | undefined, })
const resetType = ref('initial')
const statusIcon = ref(true)
const rules = { email: [ { required: true, message: '请输入邮箱' }, { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }, ], password: [ { required: true, message: '请输入密码' }, { min: 6, message: '至少 6 位', trigger: 'change' }, ], age: [ { validator: async (_rule: unknown, value: unknown) => { if (value == null || value === '') return true if (typeof value === 'number' && value >= 18)
return true
return '年龄需 ≥ 18' }, trigger: 'blur', }, ], }
const formRef = ref<{ validate: () => Promise<{ valid: boolean }>; validateOnly: () => Promise<{ valid: boolean; errors: Record<string, string | null> }>; resetFields: () => void; clearValidate: () => void; scrollToField: (name: string) => void; submit: () => Promise<{ valid: boolean }>; setInitialValues: (values: Record<string, unknown>, updateFields?: boolean) => void } | null>(null)
const lastResult = ref('')
async function onValidateClick() {
const r = await formRef.value?.validate()
lastResult.value = r?.valid ? 'validate: 通过' : 'validate: 未通过' }
async function onValidateOnly() {
const r = await formRef.value?.validateOnly lastResult.value = r?.valid ? 'validateOnly: 通过（未写错误态）' : \`validateOnly: 未通过 \${JSON.stringify(r?.errors ?? {})}\` }
async function onSubmit() {
const r = await formRef.value?.submit lastResult.value = r?.valid ? 'submit: 成功' : 'submit: 失败' }
function onReset() { formRef.value?.resetFields()
lastResult.value = \`resetFields (\${resetType.value})\` }
function onScrollToEmail() { formRef.value?.scrollToField('email')
lastResult.value = 'scrollToField(email)' }
function onSetInitial() { formRef.value?.setInitialValues( { email: 'demo@yc.dev', password: '123456', age: 20 }, true, )
lastResult.value = 'setInitialValues + 回填' }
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
</style>`,
  vue2: `<script>
import { ref, reactive } from 'vue'
import { Button, Form, FormItem, Input, InputNumber, RadioButton, RadioGroup, Switch } from 'yp-ui'

const model = reactive({ email: '', password: '', age: undefined as number | undefined, })
const resetType = ref('initial')
const statusIcon = ref(true)
const rules = { email: [ { required: true, message: '请输入邮箱' }, { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }, ], password: [ { required: true, message: '请输入密码' }, { min: 6, message: '至少 6 位', trigger: 'change' }, ], age: [ { validator: async (_rule: unknown, value: unknown) => { if (value == null || value === '') return true if (typeof value === 'number' && value >= 18)
return true
return '年龄需 ≥ 18' }, trigger: 'blur', }, ], }
const formRef = ref<{ validate: () => Promise<{ valid: boolean }>; validateOnly: () => Promise<{ valid: boolean; errors: Record<string, string | null> }>; resetFields: () => void; clearValidate: () => void; scrollToField: (name: string) => void; submit: () => Promise<{ valid: boolean }>; setInitialValues: (values: Record<string, unknown>, updateFields?: boolean) => void } | null>(null)
const lastResult = ref('')
async function onValidateClick() {
const r = await formRef.value?.validate()
lastResult.value = r?.valid ? 'validate: 通过' : 'validate: 未通过' }
async function onValidateOnly() {
const r = await formRef.value?.validateOnly lastResult.value = r?.valid ? 'validateOnly: 通过（未写错误态）' : \`validateOnly: 未通过 \${JSON.stringify(r?.errors ?? {})}\` }
async function onSubmit() {
const r = await formRef.value?.submit lastResult.value = r?.valid ? 'submit: 成功' : 'submit: 失败' }
function onReset() { formRef.value?.resetFields()
lastResult.value = \`resetFields (\${resetType.value})\` }
function onScrollToEmail() { formRef.value?.scrollToField('email')
lastResult.value = 'scrollToField(email)' }
function onSetInitial() { formRef.value?.setInitialValues( { email: 'demo@yc.dev', password: '123456', age: 20 }, true, )
lastResult.value = 'setInitialValues + 回填' }
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <div class="demo-row">
        <span class="demo-label">resetType</span>
        <yp-radio-group v-model="resetType" option-type="button" size="sm">
          <yp-radio-button value="initial">initial</yp-radio-button>
          <yp-radio-button value="empty">empty</yp-radio-button>
        </yp-radio-group>
      </div>
      <label class="demo-switch">
        <yp-switch v-model="statusIcon" size="sm" /> statusIcon
      </label>
      <p v-if="lastResult" class="demo-result">{{ lastResult }}</p>
    </div>
    <yp-form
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
      <yp-form-item label="邮箱" name="email" has-feedback>
        <yp-input v-model="model.email" placeholder="name@example.com" />
      </yp-form-item>
      <yp-form-item label="密码" name="password">
        <yp-input
          v-model="model.password"
          type="password"
          placeholder="至少 6 位"
        />
      </yp-form-item>
      <yp-form-item
        label="年龄"
        name="age"
        help="自定义 async validator"
        tips="可选字段"
      >
        <yp-input-number v-model="model.age" :min="0" placeholder="可选" />
      </yp-form-item>
      <yp-form-item>
        <div class="demo-actions">
          <yp-button theme="primary" native-type="submit">提交</yp-button>
          <yp-button @click="onSubmit">submit</yp-button>
          <yp-button @click="onValidateClick">validate</yp-button>
          <yp-button @click="onValidateOnly">validateOnly</yp-button>
          <yp-button @click="onReset">resetFields</yp-button>
          <yp-button @click="formRef?.clearValidate">clearValidate</yp-button>
          <yp-button @click="onScrollToEmail">scrollToField</yp-button>
          <yp-button @click="onSetInitial">setInitialValues</yp-button>
        </div>
      </yp-form-item>
    </yp-form>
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
</style>`,
  react: `import { useState } from 'react'
import { Button, Form, FormItem, Input, InputNumber, RadioButton, RadioGroup, Switch } from 'yp-react'

export function Demo() {
const [resetType, setResetType] = useState('initial')
const [statusIcon, setStatusIcon] = useState(true)
const [lastResult, setLastResult] = useState('')
const model = reactive({ email: '', password: '', age: undefined as number | undefined, })
const rules = { email: [ { required: true, message: '请输入邮箱' }, { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }, ], password: [ { required: true, message: '请输入密码' }, { min: 6, message: '至少 6 位', trigger: 'change' }, ], age: [ { validator: async (_rule: unknown, value: unknown) => { if (value == null || value === '') return true if (typeof value === 'number' && value >= 18)
return true
return '年龄需 ≥ 18' }, trigger: 'blur', }, ], }
const formRef = ref<{ validate: () => Promise<{ valid: boolean }>; validateOnly: () => Promise<{ valid: boolean; errors: Record<string, string | null> }>; resetFields: () => void; clearValidate: () => void; scrollToField: (name: string) => void; submit: () => Promise<{ valid: boolean }>; setInitialValues: (values: Record<string, unknown>, updateFields?: boolean) => void } | null>(null)
async function onValidateClick() {
const r = await formRef.value?.validate()
lastResult.value = r?.valid ? 'validate: 通过' : 'validate: 未通过' }
async function onValidateOnly() {
const r = await formRef.value?.validateOnly lastResult.value = r?.valid ? 'validateOnly: 通过（未写错误态）' : \`validateOnly: 未通过 \${JSON.stringify(r?.errors ?? {})}\` }
async function onSubmit() {
const r = await formRef.value?.submit lastResult.value = r?.valid ? 'submit: 成功' : 'submit: 失败' }
function onReset() { formRef.value?.resetFields()
lastResult.value = \`resetFields (\${resetType.value})\` }
function onScrollToEmail() { formRef.value?.scrollToField('email')
lastResult.value = 'scrollToField(email)' }
function onSetInitial() { formRef.value?.setInitialValues( { email: 'demo@yc.dev', password: '123456', age: 20 }, true, )
lastResult.value = 'setInitialValues + 回填' }
return (
    <>
      <div className="demo-col">
          <div className="demo-toolbar">
            <div className="demo-row">
              <span className="demo-label">resetType</span>
              <RadioGroup value={resetType} onChange={setresetType} optionType="button" size="sm">
                <RadioButton value="initial">initial</RadioButton>
                <RadioButton value="empty">empty</RadioButton>
              </RadioGroup>
            </div>
            <label className="demo-switch">
              <Switch value={statusIcon} onChange={setstatusIcon} size="sm" /> statusIcon
            </label>
            <p className="demo-result">{{ lastResult }}</p>
          </div>
          <Form
            ref="formRef"
            model={model}
            rules={rules}
            resetType={resetType}
            statusIcon={statusIcon}
            layout="horizontal"
            labelWidth="88px"
            labelAlign="right"
            style={{ width: 520 }}
            scroll-to-error
            initialValues={{ email: '', password: '', age: undefined }}
            onFinish={() => { lastResult = 'finish: 提交成功' }}
            onFinishFailed={() => { lastResult = 'finishFailed: 校验失败' }}
            onReset={() => { lastResult = 'reset 事件' }}
          >
            <FormItem label="邮箱" name="email" has-feedback>
              <Input vModel="model.email" placeholder="name@example.com" />
            </FormItem>
            <FormItem label="密码" name="password">
              <Input
                vModel="model.password"
                type="password"
                placeholder="至少 6 位" />
            </FormItem>
            <FormItem
              label="年龄"
              name="age"
              help="自定义 async validator"
              tips="可选字段"
            >
              <InputNumber vModel="model.age" min={0} placeholder="可选" />
            </FormItem>
            <FormItem>
              <div className="demo-actions">
                <Button theme="primary" nativeType="submit">提交</Button>
                <Button onClick={onSubmit}>submit</Button>
                <Button onClick={onValidateClick}>validate</Button>
                <Button onClick={onValidateOnly}>validateOnly</Button>
                <Button onClick={onReset}>resetFields</Button>
                <Button onClick={() => { formRef?.clearValidate }}>clearValidate</Button>
                <Button onClick={onScrollToEmail}>scrollToField</Button>
                <Button onClick={onSetInitial}>setInitialValues</Button>
              </div>
            </FormItem>
          </Form>
        </div>
    </>
  )
}`,
};
export const disabledCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioButton, RadioGroup, Switch } from 'yp-plus'

const mode = ref('disabled')
const model = reactive({ name: '张三', gender: 'male', course: ['vue'] as string[], remember: true,
})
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
</style>`,
  vue2: `<script>
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioButton, RadioGroup, Switch } from 'yp-ui'

export default {
  data() {
return {
    mode: 'disabled')
const model = reactive({ name: '张三', gender: 'male', course: ['vue'] as string[], remember: true,
},
    }
  },
}
</script>

<template>
  <div class="demo-col">
    <yp-radio-group v-model="mode" option-type="button" size="sm">
      <yp-radio-button value="normal">正常</yp-radio-button>
      <yp-radio-button value="disabled">禁用 Form</yp-radio-button>
      <yp-radio-button value="readonly">只读 Form</yp-radio-button>
    </yp-radio-group>
    <yp-form
      :model="model"
      :disabled="mode === 'disabled'"
      :readonly="mode === 'readonly'"
      layout="horizontal"
      label-width="80px"
      style="max-width: 480px"
    >
      <yp-form-item label="姓名" name="name">
        <yp-input v-model="model.name" />
      </yp-form-item>
      <yp-form-item label="性别" name="gender">
        <yp-radio-group v-model="model.gender">
          <yp-radio value="male">男</yp-radio>
          <yp-radio value="female">女</yp-radio>
        </yp-radio-group>
      </yp-form-item>
      <yp-form-item label="课程" name="course">
        <yp-checkbox-group v-model="model.course">
          <yp-checkbox value="vue">Vue</yp-checkbox>
          <yp-checkbox value="react">React</yp-checkbox>
        </yp-checkbox-group>
      </yp-form-item>
      <yp-form-item label="开关">
        <yp-switch v-model="model.remember" />
      </yp-form-item>
      <yp-form-item>
        <yp-button theme="primary" native-type="submit">提交</yp-button>
      </yp-form-item>
    </yp-form>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}
</style>`,
  react: `import { useState } from 'react'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioButton, RadioGroup, Switch } from 'yp-react'

export function Demo() {
const [mode, setMode] = useState('disabled')
const model = reactive({ name: '张三', gender: 'male', course: ['vue'] as string[], remember: true,
  })
  return (
    <>
      <div className="demo-col">
          <RadioGroup value={mode} onChange={setmode} optionType="button" size="sm">
            <RadioButton value="normal">正常</RadioButton>
            <RadioButton value="disabled">禁用 Form</RadioButton>
            <RadioButton value="readonly">只读 Form</RadioButton>
          </RadioGroup>
          <Form
            model={model}
            disabled={mode === 'disabled'}
            readonly={mode === 'readonly'}
            layout="horizontal"
            labelWidth="80px"
            style={{ width: 480 }}
          >
            <FormItem label="姓名" name="name">
              <Input vModel="model.name" />
            </FormItem>
            <FormItem label="性别" name="gender">
              <RadioGroup vModel="model.gender">
                <Radio value="male">男</Radio>
                <Radio value="female">女</Radio>
              </RadioGroup>
            </FormItem>
            <FormItem label="课程" name="course">
              <CheckboxGroup vModel="model.course">
                <Checkbox value="vue">Vue</Checkbox>
                <Checkbox value="react">React</Checkbox>
              </CheckboxGroup>
            </FormItem>
            <FormItem label="开关">
              <Switch vModel="model.remember" />
            </FormItem>
            <FormItem>
              <Button theme="primary" nativeType="submit">提交</Button>
            </FormItem>
          </Form>
        </div>
    </>
  )
}`,
};
export const configCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioButton, RadioGroup, Switch } from 'yp-plus'

const size = ref('default')
const labelPosition = ref('right')
const markPlacement = ref('left')
const inline = ref(false)
const hideRequiredAsterisk = ref(false)
const colon = ref(true)
const showLabel = ref(true)
const statusIcon = ref(true)
const inlineMessage = ref(false)
const disabled = ref(false)
const readonly = ref(false)
const model = reactive({ name: '', region: '', type: [] as string[], resource: '', remember: true,
})
const rules = { name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }], region: [{ required: true, message: '请选择活动区域', trigger: 'change' }],
}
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
</style>`,
  vue2: `<script>
import { ref, reactive } from 'vue'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioButton, RadioGroup, Switch } from 'yp-ui'

const size = ref('default')
const labelPosition = ref('right')
const markPlacement = ref('left')
const inline = ref(false)
const hideRequiredAsterisk = ref(false)
const colon = ref(true)
const showLabel = ref(true)
const statusIcon = ref(true)
const inlineMessage = ref(false)
const disabled = ref(false)
const readonly = ref(false)
const model = reactive({ name: '', region: '', type: [] as string[], resource: '', remember: true,
})
const rules = { name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }], region: [{ required: true, message: '请选择活动区域', trigger: 'change' }],
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <div class="demo-row">
        <span class="demo-label">size</span>
        <yp-radio-group v-model="size" option-type="button" size="sm">
          <yp-radio-button value="large">large</yp-radio-button>
          <yp-radio-button value="default">default</yp-radio-button>
          <yp-radio-button value="small">small</yp-radio-button>
        </yp-radio-group>
      </div>
      <div class="demo-row">
        <span class="demo-label">label-position</span>
        <yp-radio-group v-model="labelPosition" option-type="button" size="sm">
          <yp-radio-button value="left">Left</yp-radio-button>
          <yp-radio-button value="right">Right</yp-radio-button>
          <yp-radio-button value="top">Top</yp-radio-button>
        </yp-radio-group>
      </div>
      <div class="demo-row">
        <span class="demo-label">星号位置</span>
        <yp-radio-group v-model="markPlacement" option-type="button" size="sm">
          <yp-radio-button value="left">left</yp-radio-button>
          <yp-radio-button value="right">right</yp-radio-button>
        </yp-radio-group>
      </div>
      <div class="demo-switches">
        <label><yp-switch v-model="inline" size="sm" /> inline</label>
        <label
          ><yp-switch v-model="hideRequiredAsterisk" size="sm" />
          hideRequiredAsterisk</label
        >
        <label><yp-switch v-model="colon" size="sm" /> colon</label>
        <label><yp-switch v-model="showLabel" size="sm" /> showLabel</label>
        <label><yp-switch v-model="statusIcon" size="sm" /> statusIcon</label>
        <label
          ><yp-switch v-model="inlineMessage" size="sm" /> inlineMessage</label
        >
        <label><yp-switch v-model="disabled" size="sm" /> disabled</label>
        <label><yp-switch v-model="readonly" size="sm" /> readonly</label>
      </div>
    </div>
    <yp-form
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
      <yp-form-item label="活动名称" name="name" tooltip="活动对外展示名称">
        <yp-input v-model="model.name" placeholder="请输入活动名称" />
      </yp-form-item>
      <yp-form-item label="活动区域" name="region" tips="支持省市区">
        <yp-input v-model="model.region" placeholder="请选择活动区域" />
      </yp-form-item>
      <yp-form-item label="活动形式" name="type">
        <yp-checkbox-group v-model="model.type">
          <yp-checkbox value="online" border>线上活动</yp-checkbox>
          <yp-checkbox value="promo" border>地推活动</yp-checkbox>
        </yp-checkbox-group>
      </yp-form-item>
      <yp-form-item label="资源" name="resource">
        <yp-radio-group v-model="model.resource">
          <yp-radio value="sponsor" border>赞助商</yp-radio>
          <yp-radio value="venue" border>场地</yp-radio>
        </yp-radio-group>
      </yp-form-item>
      <yp-form-item label="即时生效">
        <yp-switch v-model="model.remember" />
      </yp-form-item>
      <yp-form-item>
        <div class="demo-actions">
          <yp-button theme="primary" native-type="submit">创建</yp-button>
          <yp-button native-type="reset">重置</yp-button>
        </div>
      </yp-form-item>
    </yp-form>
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
</style>`,
  react: `import { useState } from 'react'
import { Button, Checkbox, CheckboxGroup, Form, FormItem, Input, Radio, RadioButton, RadioGroup, Switch } from 'yp-react'

export function Demo() {
const [size, setSize] = useState('default')
const [labelPosition, setLabelPosition] = useState('right')
const [markPlacement, setMarkPlacement] = useState('left')
const [inline, setInline] = useState(false)
const [hideRequiredAsterisk, setHideRequiredAsterisk] = useState(false)
const [colon, setColon] = useState(true)
const [showLabel, setShowLabel] = useState(true)
const [statusIcon, setStatusIcon] = useState(true)
const [inlineMessage, setInlineMessage] = useState(false)
const [disabled, setDisabled] = useState(false)
const [readonly, setReadonly] = useState(false)
const model = reactive({ name: '', region: '', type: [] as string[], resource: '', remember: true,
  })
const rules = { name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }], region: [{ required: true, message: '请选择活动区域', trigger: 'change' }],
  }
return (
    <>
      <div className="demo-col">
          <div className="demo-toolbar">
            <div className="demo-row">
              <span className="demo-label">size</span>
              <RadioGroup value={size} onChange={setsize} optionType="button" size="sm">
                <RadioButton value="large">large</RadioButton>
                <RadioButton value="default">default</RadioButton>
                <RadioButton value="small">small</RadioButton>
              </RadioGroup>
            </div>
            <div className="demo-row">
              <span className="demo-label">label-position</span>
              <RadioGroup value={labelPosition} onChange={setlabelPosition} optionType="button" size="sm">
                <RadioButton value="left">Left</RadioButton>
                <RadioButton value="right">Right</RadioButton>
                <RadioButton value="top">Top</RadioButton>
              </RadioGroup>
            </div>
            <div className="demo-row">
              <span className="demo-label">星号位置</span>
              <RadioGroup value={markPlacement} onChange={setmarkPlacement} optionType="button" size="sm">
                <RadioButton value="left">left</RadioButton>
                <RadioButton value="right">right</RadioButton>
              </RadioGroup>
            </div>
            <div className="demo-switches">
              <label><Switch value={inline} onChange={setinline} size="sm" /> inline</label>
              <label
                ><Switch value={hideRequiredAsterisk} onChange={sethideRequiredAsterisk} size="sm" />
                hideRequiredAsterisk</label
              >
              <label><Switch value={colon} onChange={setcolon} size="sm" /> colon</label>
              <label><Switch value={showLabel} onChange={setshowLabel} size="sm" /> showLabel</label>
              <label><Switch value={statusIcon} onChange={setstatusIcon} size="sm" /> statusIcon</label>
              <label
                ><Switch value={inlineMessage} onChange={setinlineMessage} size="sm" /> inlineMessage</label
              >
              <label><Switch value={disabled} onChange={setdisabled} size="sm" /> disabled</label>
              <label><Switch value={readonly} onChange={setreadonly} size="sm" /> readonly</label>
            </div>
          </div>
          <Form
            model={model}
            rules={rules}
            size={size}
            inline={inline}
            labelPosition={labelPosition}
            requireMarkPlacement={markPlacement}
            hideRequiredAsterisk={hideRequiredAsterisk}
            colon={colon}
            showLabel={showLabel}
            statusIcon={statusIcon}
            inlineMessage={inlineMessage}
            disabled={disabled}
            readonly={readonly}
            labelWidth="100px"
            style={{ width: 640 }}
          >
            <FormItem label="活动名称" name="name" tooltip="活动对外展示名称">
              <Input vModel="model.name" placeholder="请输入活动名称" />
            </FormItem>
            <FormItem label="活动区域" name="region" tips="支持省市区">
              <Input vModel="model.region" placeholder="请选择活动区域" />
            </FormItem>
            <FormItem label="活动形式" name="type">
              <CheckboxGroup vModel="model.type">
                <Checkbox value="online" border>线上活动</Checkbox>
                <Checkbox value="promo" border>地推活动</Checkbox>
              </CheckboxGroup>
            </FormItem>
            <FormItem label="资源" name="resource">
              <RadioGroup vModel="model.resource">
                <Radio value="sponsor" border>赞助商</Radio>
                <Radio value="venue" border>场地</Radio>
              </RadioGroup>
            </FormItem>
            <FormItem label="即时生效">
              <Switch vModel="model.remember" />
            </FormItem>
            <FormItem>
              <div className="demo-actions">
                <Button theme="primary" nativeType="submit">创建</Button>
                <Button nativeType="reset">重置</Button>
              </div>
            </FormItem>
          </Form>
        </div>
    </>
  )
}`,
};
export const advancedCodes: DemoCodes = {
  vue3: `<script setup>
import { ref, reactive } from 'vue'
import { Button, Form, FormItem, Input, Switch } from 'yp-plus'

const model = reactive({ title: '示例标题', nick: '', secret: 'hidden-value', note: '',
})
const showHidden = ref(false)
const forceError = ref(false)
const successBorder = ref(true)
const rules = { title: [{ required: true, message: '标题必填', trigger: 'blur' }], nick: [{ required: true, message: '昵称必填', trigger: 'blur' }],
}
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
</style>`,
  vue2: `<script>
import { ref, reactive } from 'vue'
import { Button, Form, FormItem, Input, Switch } from 'yp-ui'

const model = reactive({ title: '示例标题', nick: '', secret: 'hidden-value', note: '',
})
const showHidden = ref(false)
const forceError = ref(false)
const successBorder = ref(true)
const rules = { title: [{ required: true, message: '标题必填', trigger: 'blur' }], nick: [{ required: true, message: '昵称必填', trigger: 'blur' }],
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <label
        ><yp-switch v-model="showHidden" size="sm" /> 显示 hidden 字段</label
      >
      <label
        ><yp-switch v-model="forceError" size="sm" /> FormItem.error()
        强制错误</label
      >
      <label
        ><yp-switch v-model="successBorder" size="sm" /> successBorder</label
      >
    </div>
    <yp-form
      :model="model"
      :rules="rules"
      layout="horizontal"
      label-width="96px"
      status-icon
      style="max-width: 560px"
    >
      <yp-form-item
        label="标题"
        name="title"
        tooltip="Ant tooltip"
        :success-border="successBorder"
        validate-status="success"
        has-feedback
      >
        <yp-input v-model="model.title" />
      </yp-form-item>
      <yp-form-item
        label="昵称"
        name="nick"
        tips="TD tips 别名"
        :error="forceError ? '这是强制错误文案' : undefined"
        inline-message
      >
        <yp-input v-model="model.nick" placeholder="必填" />
      </yp-form-item>
      <yp-form-item
        label="密钥"
        name="secret"
        :hidden="!showHidden"
        help="hidden 时仍可参与校验/收集"
      >
        <yp-input v-model="model.secret" />
      </yp-form-item>
      <yp-form-item name="note" no-style>
        <yp-input
          v-model="model.note"
          placeholder="noStyle：无标签无边距，仅收集"
        />
      </yp-form-item>
      <yp-form-item label="说明" extra="extra 额外说明文案">
        <yp-input
          v-model="model.note"
          placeholder="与 noStyle 共用 note 字段示例"
        />
      </yp-form-item>
      <yp-form-item>
        <yp-button theme="primary" native-type="submit">提交</yp-button>
      </yp-form-item>
    </yp-form>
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
</style>`,
  react: `import { useState } from 'react'
import { Button, Form, FormItem, Input, Switch } from 'yp-react'

export function Demo() {
const [showHidden, setShowHidden] = useState(false)
const [forceError, setForceError] = useState(false)
const [successBorder, setSuccessBorder] = useState(true)
const model = reactive({ title: '示例标题', nick: '', secret: 'hidden-value', note: '',
  })
const rules = { title: [{ required: true, message: '标题必填', trigger: 'blur' }], nick: [{ required: true, message: '昵称必填', trigger: 'blur' }],
  }
return (
    <>
      <div className="demo-col">
          <div className="demo-toolbar">
            <label
              ><Switch value={showHidden} onChange={setshowHidden} size="sm" /> 显示 hidden 字段</label
            >
            <label
              ><Switch value={forceError} onChange={setforceError} size="sm" /> FormItem.error()
              强制错误</label
            >
            <label
              ><Switch value={successBorder} onChange={setsuccessBorder} size="sm" /> successBorder</label
            >
          </div>
          <Form
            model={model}
            rules={rules}
            layout="horizontal"
            labelWidth="96px"
            status-icon
            style={{ width: 560 }}
          >
            <FormItem
              label="标题"
              name="title"
              tooltip="Ant tooltip"
              successBorder={successBorder}
              validateStatus="success"
              has-feedback
            >
              <Input vModel="model.title" />
            </FormItem>
            <FormItem
              label="昵称"
              name="nick"
              tips="TD tips 别名"
              error={forceError ? '这是强制错误文案' : undefined}
              inline-message
            >
              <Input vModel="model.nick" placeholder="必填" />
            </FormItem>
            <FormItem
              label="密钥"
              name="secret"
              hidden={!showHidden}
              help="hidden 时仍可参与校验/收集"
            >
              <Input vModel="model.secret" />
            </FormItem>
            <FormItem name="note" no-style>
              <Input
                vModel="model.note"
                placeholder="noStyle：无标签无边距，仅收集" />
            </FormItem>
            <FormItem label="说明" extra="extra 额外说明文案">
              <Input
                vModel="model.note"
                placeholder="与 noStyle 共用 note 字段示例" />
            </FormItem>
            <FormItem>
              <Button theme="primary" nativeType="submit">提交</Button>
            </FormItem>
          </Form>
        </div>
    </>
  )
}`,
};
