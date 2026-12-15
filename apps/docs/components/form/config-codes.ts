import type { DemoCodes } from "../button/codes";

export const configCodes: DemoCodes = {
  vue3: `<template> <div> <div> <span>size</span> <YpRadioGroup v-model="size" option-type="button" size="sm"> <YpRadioButton value="large">large</YpRadioButton> <YpRadioButton value="default">default</YpRadioButton> <YpRadioButton value="small">small</YpRadioButton> </YpRadioGroup> </div> <div> <span>label-position</span> <YpRadioGroup v-model="labelPosition" option-type="button" size="sm"> <YpRadioButton value="left">Left</YpRadioButton> <YpRadioButton value="right">Right</YpRadioButton> <YpRadioButton value="top">Top</YpRadioButton> </YpRadioGroup> </div> <div> <span>星号位置</span> <YpRadioGroup v-model="markPlacement" option-type="button" size="sm"> <YpRadioButton value="left">left</YpRadioButton> <YpRadioButton value="right">right</YpRadioButton> </YpRadioGroup> </div> <div> <label><YpSwitch v-model="inline" size="sm" /> inline</label> <label><YpSwitch v-model="hideRequiredAsterisk" size="sm" /> hideRequiredAsterisk</label> <label><YpSwitch v-model="colon" size="sm" /> colon</label> <label><YpSwitch v-model="showLabel" size="sm" /> showLabel</label> <label><YpSwitch v-model="statusIcon" size="sm" /> statusIcon</label> <label><YpSwitch v-model="inlineMessage" size="sm" /> inlineMessage</label> <label><YpSwitch v-model="disabled" size="sm" /> disabled</label> <label><YpSwitch v-model="readonly" size="sm" /> readonly</label> </div> <YpForm :model="model" :rules="rules" :size="size" :inline="inline" :label-position="labelPosition" :require-mark-placement="markPlacement" :hide-required-asterisk="hideRequiredAsterisk" :colon="colon" :show-label="showLabel" :status-icon="statusIcon" :inline-message="inlineMessage" :disabled="disabled" :readonly="readonly" label-width="100px" > <YpFormItem label="活动名称" name="name" tooltip="活动对外展示名称"> <YpInput v-model="model.name" placeholder="请输入活动名称" /> </YpFormItem> <YpFormItem label="活动区域" name="region" tips="支持省市区"> <YpInput v-model="model.region" placeholder="请选择活动区域" /> </YpFormItem> <YpFormItem label="活动形式" name="type"> <YpCheckboxGroup v-model="model.type"> <YpCheckbox value="online" border>线上活动</YpCheckbox> <YpCheckbox value="promo" border>地推活动</YpCheckbox> </YpCheckboxGroup> </YpFormItem> <YpFormItem label="资源" name="resource"> <YpRadioGroup v-model="model.resource"> <YpRadio value="sponsor" border>赞助商</YpRadio> <YpRadio value="venue" border>场地</YpRadio> </YpRadioGroup> </YpFormItem> <YpFormItem label="即时生效"> <YpSwitch v-model="model.remember" /> </YpFormItem> <YpFormItem> <YpButton theme="primary" native-type="submit">提交</YpButton> <YpButton native-type="reset">重置</YpButton> </YpFormItem> </YpForm> </div>
</template> <script setup>
import { reactive, ref } from 'vue'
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
const model = reactive({ name: '', region: '', type: [], resource: '', remember: true,
})
const rules = { name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }], region: [{ required: true, message: '请选择活动区域', trigger: 'change' }],
}
</script>`,
  vue2: `<template> <div> <yp-radio-group v-model="size" option-type="button"> <yp-radio-button value="large">large</yp-radio-button> <yp-radio-button value="default">default</yp-radio-button> <yp-radio-button value="small">small</yp-radio-button> </yp-radio-group> <yp-form :model="model" :rules="rules" :size="size" :label-position="labelPosition" :hide-required-asterisk="hideRequiredAsterisk" :status-icon="statusIcon" :disabled="disabled" :readonly="readonly" label-width="100px" > <yp-form-item label="活动名称" prop="name"> <yp-input v-model="model.name" /> </yp-form-item> <yp-form-item label="活动区域" prop="region"> <yp-input v-model="model.region" /> </yp-form-item> </yp-form> </div>
</template> <script>
export default { data { return { size: 'default', labelPosition: 'right', hideRequiredAsterisk: false, statusIcon: true, disabled: false, readonly: false, model: { name: '', region: '', type: [], resource: '', remember: true }, rules: { name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }], region: [{ required: true, message: '请选择活动区域', trigger: 'change' }], }, } },
}
</script>`,
  react: `import { useState } from 'react'
import { Form, Input, Switch, Radio, Checkbox, Button } from 'yp-react'

export function Demo() { const [size, setSize] = useState('default')
const [labelPosition, setLabelPosition] = useState('right')
const [statusIcon, setStatusIcon] = useState(true)
const [disabled, setDisabled] = useState(false)
const [readonly, setReadonly] = useState(false)
const [model, setModel] = useState({ name: '', region: '', type: [], resource: '', remember: true, }) return ( <div> <Switch checked={statusIcon} onChange={setStatusIcon} /> statusIcon <Switch checked={disabled} onChange={setDisabled} /> disabled <Switch checked={readonly} onChange={setReadonly} /> readonly <Form model={model} size={size} labelPosition={labelPosition} statusIcon={statusIcon} disabled={disabled} readonly={readonly} labelWidth={100} rules={{ name: [{ required: true, message: '请输入活动名称' }], region: [{ required: true, message: '请选择活动区域' }], }} > <Form.Item label="活动名称" name="name" tooltip="活动对外展示名称"> <Input value={model.name} onChange={(v) => setModel({ ...model, name: v })} placeholder="请输入活动名称" /> </Form.Item> <Form.Item label="活动区域" name="region" tips="支持省市区"> <Input value={model.region} onChange={(v) => setModel({ ...model, region: v })} placeholder="请选择活动区域" /> </Form.Item> <Form.Item> <Button theme="primary" htmlType="submit">提交</Button> <Button htmlType="reset">重置</Button> </Form.Item> </Form> </div> )
}`,
};
export const advancedCodes: DemoCodes = {
  vue3: `<template> <div> <div> <label><YpSwitch v-model="showHidden" size="sm" /> 显示 hidden 字段</label> <label><YpSwitch v-model="forceError" size="sm" /> FormItem.error() 强制错误</label> <label><YpSwitch v-model="successBorder" size="sm" /> successBorder</label> </div> <YpForm :model="model" :rules="rules" layout="horizontal" label-width="96px" status-icon> <YpFormItem label="标题" name="title" tooltip="Ant tooltip" :success-border="successBorder" validate-status="success" has-feedback > <YpInput v-model="model.title" /> </YpFormItem> <YpFormItem label="昵称" name="nick" tips="TD tips 别名" :error="forceError ? '这是强制错误文案' : undefined" inline-message > <YpInput v-model="model.nick" placeholder="必填" /> </YpFormItem> <YpFormItem label="密钥" name="secret" :hidden="!showHidden" help="hidden 时仍可参与校验/收集"> <YpInput v-model="model.secret" /> </YpFormItem> <YpFormItem name="note" no-style> <YpInput v-model="model.note" placeholder="noStyle：无标签无边距，仅收集" /> </YpFormItem> <YpFormItem label="说明" extra="extra 额外说明文案"> <YpInput v-model="model.note" placeholder="与 noStyle 共用 note 字段示例" /> </YpFormItem> <YpFormItem> <YpButton theme="primary" native-type="submit">提交</YpButton> </YpFormItem> </YpForm> </div>
</template> <script setup>
import { reactive, ref } from 'vue'
const model = reactive({ title: '示例标题', nick: '', secret: 'hidden-value', note: '',
})
const showHidden = ref(false)
const forceError = ref(false)
const successBorder = ref(true)
const rules = { title: [{ required: true, message: '标题必填', trigger: 'blur' }], nick: [{ required: true, message: '昵称必填', trigger: 'blur' }],
}
</script>`,
  vue2: `<template> <div> <label><yp-switch v-model="showHidden" /> 显示 hidden 字段</label> <label><yp-switch v-model="forceError" /> FormItem.error() 强制错误</label> <yp-form :model="model" :rules="rules" layout="horizontal" status-icon label-width="96px"> <yp-form-item label="标题" prop="title" tooltip="提示" has-feedback> <yp-input v-model="model.title" /> </yp-form-item> <yp-form-item label="昵称" prop="nick" :error="forceError ? '这是强制错误文案' : undefined" inline-message > <yp-input v-model="model.nick" /> </yp-form-item> <yp-form-item label="密钥" prop="secret" :hidden="!showHidden"> <yp-input v-model="model.secret" /> </yp-form-item> </yp-form> </div>
</template> <script>
export default { data { return { showHidden: false, forceError: false, model: { title: '示例标题', nick: '', secret: 'hidden-value', note: '' }, rules: { title: [{ required: true, message: '标题必填', trigger: 'blur' }], nick: [{ required: true, message: '昵称必填', trigger: 'blur' }], }, } },
}
</script>`,
  react: `import { useState } from 'react'
import { Form, Input, Switch, Button } from 'yp-react'

export function Demo() { const [model, setModel] = useState({ title: '示例标题', nick: '', secret: 'hidden-value', note: '', })
const [showHidden, setShowHidden] = useState(false)
const [forceError, setForceError] = useState(false)
const [successBorder, setSuccessBorder] = useState(true) return ( <div> <Switch checked={showHidden} onChange={setShowHidden} /> 显示 hidden 字段 <Switch checked={forceError} onChange={setForceError} /> FormItem.error() 强制错误 <Switch checked={successBorder} onChange={setSuccessBorder} /> successBorder <Form model={model} layout="horizontal" labelWidth={96} statusIcon rules={{ title: [{ required: true, message: '标题必填' }], nick: [{ required: true, message: '昵称必填' }], }} > <Form.Item label="标题" name="title" tooltip="Ant tooltip" successBorder={successBorder} validateStatus="success" hasFeedback > <Input value={model.title} onChange={(v) => setModel({ ...model, title: v })} /> </Form.Item> <Form.Item label="昵称" name="nick" tips="TD tips 别名" error={forceError ? '这是强制错误文案' : undefined} inlineMessage > <Input value={model.nick} onChange={(v) => setModel({ ...model, nick: v })} /> </Form.Item> <Form.Item label="密钥" name="secret" hidden={!showHidden}> <Input value={model.secret} onChange={(v) => setModel({ ...model, secret: v })} /> </Form.Item> <Form.Item name="note" noStyle> <Input value={model.note} onChange={(v) => setModel({ ...model, note: v })} /> </Form.Item> <Form.Item> <Button theme="primary" htmlType="submit">提交</Button> </Form.Item> </Form> </div> )
}`,
};
