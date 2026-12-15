import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

export type FormLayout = 'horizontal' | 'vertical' | 'inline'
export type FormLabelAlign = 'left' | 'right' | 'center'
export type FormLabelPosition = 'left' | 'right' | 'top'
export type FormRuleTrigger = 'change' | 'blur' | 'submit' | string
export type FormRuleType = 'string' | 'number' | 'boolean' | 'email' | 'url' | 'array' | 'integer' | 'float'
export type FormResetType = 'empty' | 'initial'
export type FormRequiredMark = boolean | 'optional'
export type FormVariant = 'outlined' | 'borderless' | 'filled' | 'underlined'
export type FormCol = { span?: number; offset?: number; flex?: string | number }

export interface FormRule {
  required?: boolean
  message?: string
  /** Ant / async-validator 风格类型 */
  type?: FormRuleType
  pattern?: RegExp | string
  min?: number
  max?: number
  len?: number
  /** 仅空白字符串视为空（string） */
  whitespace?: boolean
  /** 触发时机；不设则跟随 Form.validateTrigger / 全量校验 */
  trigger?: FormRuleTrigger | FormRuleTrigger[]
  /**
   * 自定义校验；可返回 false / Error / 错误文案，或 Promise。
   * 对齐 EP / Ant / Naive / TD 的 validator。
   */
  validator?: (
    rule: FormRule,
    value: unknown,
  ) => boolean | string | Error | void | Promise<boolean | string | Error | void>
}

/**
 * Form 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 * 同义项均保留，由 resolve* 归一。
 */
export interface FormBaseProps {
  layout?: FormLayout
  /** EP / Naive `inline`；等价 layout=inline */
  inline?: boolean
  /**
   * EP：label-position
   * - top：标签在上方（vertical）
   * - left / right：水平布局，并决定标签文本对齐（非标签左右换位）
   */
  labelPosition?: FormLabelPosition
  /** Naive：label-placement */
  labelPlacement?: FormLabelPosition | 'left' | 'top'
  /** Ant / Naive：标签对齐；未设时可由 labelPosition left/right 推导 */
  labelAlign?: FormLabelAlign
  /** Ant：标签是否换行 */
  labelWrap?: boolean
  /** EP：标签后缀（常与 colon 配合；默认空，colon 负责「：」） */
  labelSuffix?: string
  /** Ant：label / wrapper 栅格 class 钩子 */
  labelCol?: FormCol
  wrapperCol?: FormCol
  /** 统一下发到表单内控件（EP / Ant / Naive） */
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  /** 统一禁用表单内控件 */
  disabled?: boolean
  /** TD：整表只读，向下透传 */
  readonly?: boolean
  /** 水平布局标签宽度；支持 auto */
  labelWidth?: string | number | 'auto'
  /** 水平布局标签后冒号；默认 true */
  colon?: boolean
  /** 是否展示校验反馈；Naive show-feedback / Ant / TD showErrorMessage */
  showMessage?: boolean
  showFeedback?: boolean
  showErrorMessage?: boolean
  /** EP：校验信息行内展示（不占独立行高度） */
  inlineMessage?: boolean
  /** EP / TD：校验状态图标 */
  statusIcon?: boolean
  /** Naive：是否展示标签 */
  showLabel?: boolean
  /**
   * 必填星号：
   * - EP `showRequireMark` / `hideRequiredAsterisk`
   * - TD `requiredMark` / `showRequireMark`
   * - Ant `requiredMark`（含 'optional'）
   */
  showRequireMark?: boolean
  hideRequiredAsterisk?: boolean
  requiredMark?: FormRequiredMark
  requireMarkPlacement?: 'left' | 'right'
  /** EP `requireAsteriskPosition` / TD `requiredMarkPosition` */
  requireAsteriskPosition?: 'left' | 'right'
  requiredMarkPosition?: 'left' | 'right'
  /** 默认校验触发；默认 change + submit */
  validateTrigger?: FormRuleTrigger | FormRuleTrigger[]
  /** EP：rules 变更时是否重新校验 */
  validateOnRuleChange?: boolean
  /** 校验失败时滚动到首个错误项 */
  scrollToError?: boolean
  scrollToFirstError?: boolean
  /** EP：scrollIntoView 选项 */
  scrollIntoViewOptions?: boolean | ScrollIntoViewOptions
  /** TD：重置策略 empty | initial */
  resetType?: FormResetType
  /** TD：存在 warning 时是否仍触发 submit 成功回调 */
  submitWithWarningMessage?: boolean
  /** TD：阻止原生 submit 默认行为（默认 true） */
  preventSubmitDefault?: boolean
  /** Ant / TD：表单 id / name */
  id?: string
  name?: string
  /** Ant：初始值（reset 优先回退到此） */
  initialValues?: Record<string, unknown>
  /** Ant：控件变体，向下透传 */
  variant?: FormVariant
  /** Ant：卸载时是否清空字段值（钩子位） */
  clearOnDestroy?: boolean
  /** Ant：字段删除时是否保留值（钩子位，默认 true） */
  preserve?: boolean
  /** TD / Naive / Ant：自定义校验文案模板（字段 message 优先） */
  validateMessages?: Record<string, string>
  errorMessage?: Record<string, string>
}

export interface FormItemBaseProps {
  label?: string
  /** 字段名；EP 可用 prop，Naive 可用 path */
  name?: string
  prop?: string
  path?: string
  required?: boolean
  help?: string
  /** TD：同 help */
  tips?: string
  extra?: string
  /** Ant：额外提示气泡文案 */
  tooltip?: string
  validateStatus?: ComponentStatus
  /** TD：同 validateStatus */
  status?: ComponentStatus
  /** 覆盖 Form.size，并继续下发给本项控件 */
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  /** 覆盖 Form.colon */
  colon?: boolean
  labelWidth?: string | number | 'auto'
  labelAlign?: FormLabelAlign
  /** 覆盖 Form.labelPosition（仅本项） */
  labelPosition?: FormLabelPosition
  /** Ant：Item 级 layout */
  layout?: FormLayout
  showMessage?: boolean
  showFeedback?: boolean
  showErrorMessage?: boolean
  /** EP：校验信息是否行内 */
  inlineMessage?: boolean
  /** EP：强制错误文案 */
  error?: string
  showLabel?: boolean
  showRequireMark?: boolean
  /** TD：单项必填星号覆盖 */
  requiredMark?: boolean | 'optional'
  validateTrigger?: FormRuleTrigger | FormRuleTrigger[]
  labelCol?: FormCol
  wrapperCol?: FormCol
  /** EP `for` / Ant `htmlFor` */
  htmlFor?: string
  /** Ant / TD：状态反馈图标 */
  hasFeedback?: boolean
  statusIcon?: boolean
  /** Ant：隐藏整项（仍可参与校验） */
  hidden?: boolean
  /** Ant：无样式项（仅校验/收集） */
  noStyle?: boolean
  /** TD：成功态描边 */
  successBorder?: boolean
  /** EP：单项初始值（resetField） */
  initialValue?: unknown
}

export interface FormValidateErrorMap {
  [name: string]: string | null
}

export interface FormValidateResult {
  valid: boolean
  errors: FormValidateErrorMap
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_RE = /^(https?:)?\/\/.+/i

export function resolveFormFieldName(
  props: Pick<FormItemBaseProps, 'name' | 'prop' | 'path'>,
): string | undefined {
  return props.name ?? props.prop ?? props.path
}

export function resolveFormLayout(
  props: Pick<FormBaseProps, 'layout' | 'inline' | 'labelPosition' | 'labelPlacement'>,
): FormLayout {
  if (props.layout) return props.layout
  if (props.inline) return 'inline'
  const pos = props.labelPosition ?? props.labelPlacement
  if (pos === 'top') return 'vertical'
  if (pos === 'left' || pos === 'right') return 'horizontal'
  return 'vertical'
}

/** EP：label-position=left/right → 标签文本对齐；Ant labelAlign 优先 */
export function resolveFormLabelAlign(
  props: Pick<FormBaseProps | FormItemBaseProps, 'labelAlign' | 'labelPosition'>,
): FormLabelAlign | undefined {
  if (props.labelAlign) return props.labelAlign
  if (props.labelPosition === 'left') return 'left'
  if (props.labelPosition === 'right') return 'right'
  return undefined
}

export function resolveFormRequireMarkPlacement(
  props: Pick<
    FormBaseProps,
    'requireMarkPlacement' | 'requireAsteriskPosition' | 'requiredMarkPosition'
  >,
): 'left' | 'right' {
  return (
    props.requireMarkPlacement ??
    props.requireAsteriskPosition ??
    props.requiredMarkPosition ??
    'left'
  )
}

/** 是否展示必填星号（表单级默认） */
export function resolveFormShowRequireMark(
  props: Pick<FormBaseProps, 'showRequireMark' | 'hideRequiredAsterisk' | 'requiredMark'>,
): boolean | 'optional' {
  if (props.hideRequiredAsterisk === true) return false
  if (props.showRequireMark != null) return props.showRequireMark
  if (props.requiredMark != null) return props.requiredMark
  return true
}

/** 控件继承：自身 size > FormItem.size > Form.size */
export function resolveFormFieldSize(
  own?: ComponentSize | 'small' | 'medium' | 'large' | 'default',
  itemSize?: ComponentSize | 'small' | 'medium' | 'large' | 'default',
  formSize?: ComponentSize | 'small' | 'medium' | 'large' | 'default',
): ComponentSize | 'small' | 'medium' | 'large' | 'default' | undefined {
  return own ?? itemSize ?? formSize
}

export function resolveFormFieldDisabled(
  own?: boolean,
  formDisabled?: boolean,
): boolean {
  return Boolean(own || formDisabled)
}

export function resolveFormFieldReadonly(
  own?: boolean,
  formReadonly?: boolean,
): boolean {
  return Boolean(own || formReadonly)
}

export function resolveFormShowMessage(
  props: {
    showMessage?: boolean
    showFeedback?: boolean
    showErrorMessage?: boolean
  },
): boolean {
  if (props.showMessage != null) return props.showMessage
  if (props.showFeedback != null) return props.showFeedback
  if (props.showErrorMessage != null) return props.showErrorMessage
  return true
}

export function resolveFormScrollToError(
  props: Pick<FormBaseProps, 'scrollToError' | 'scrollToFirstError'>,
): boolean {
  return Boolean(props.scrollToError ?? props.scrollToFirstError)
}

export function resolveFormItemStatus(
  props: Pick<FormItemBaseProps, 'validateStatus' | 'status'>,
  hasError?: boolean,
): ComponentStatus {
  return props.validateStatus ?? props.status ?? (hasError ? 'error' : 'default')
}

export function resolveFormItemHelp(
  props: Pick<FormItemBaseProps, 'help' | 'tips'>,
): string | undefined {
  return props.help ?? props.tips
}

export function resolveFormItemShowStatusIcon(
  item?: Pick<FormItemBaseProps, 'hasFeedback' | 'statusIcon'>,
  formStatusIcon?: boolean,
): boolean {
  if (item?.hasFeedback != null) return item.hasFeedback
  if (item?.statusIcon != null) return item.statusIcon
  return Boolean(formStatusIcon)
}

export function resolveFormScrollIntoViewOptions(
  options?: boolean | ScrollIntoViewOptions,
): ScrollIntoViewOptions | false {
  if (options === false) return false
  if (options === true || options == null) {
    return { block: 'center', behavior: 'smooth' }
  }
  return options
}

export function normalizeLabelWidth(width?: string | number | 'auto'): string | undefined {
  if (width == null || width === '') return undefined
  if (width === 'auto') return 'auto'
  return typeof width === 'number' ? `${width}px` : String(width)
}

export function formColClass(prefix: string, col?: FormCol): string | undefined {
  if (!col) return undefined
  const parts: string[] = []
  if (col.span != null) parts.push(`${prefix}--span-${col.span}`)
  if (col.offset != null) parts.push(`${prefix}--offset-${col.offset}`)
  return parts.length ? parts.join(' ') : undefined
}

export function normalizeTriggers(
  trigger?: FormRuleTrigger | FormRuleTrigger[],
): FormRuleTrigger[] {
  if (!trigger) return []
  return Array.isArray(trigger) ? trigger : [trigger]
}

export function ruleMatchesTrigger(
  rule: FormRule,
  trigger: FormRuleTrigger | null | undefined,
  formTriggers?: FormRuleTrigger | FormRuleTrigger[],
): boolean {
  if (!trigger) return true
  const ruleTriggers = normalizeTriggers(rule.trigger)
  if (ruleTriggers.length) return ruleTriggers.includes(trigger)
  const formList = normalizeTriggers(formTriggers)
  if (formList.length) return formList.includes(trigger)
  // 无配置时：submit 全量；change/blur 也允许（提交级规则）
  return trigger === 'submit' || trigger === 'change' || trigger === 'blur'
}

export function getModelValue(model: Record<string, unknown> | undefined, name: string): unknown {
  if (!model || !name) return undefined
  if (!name.includes('.')) return model[name]
  return name.split('.').reduce<unknown>((acc, key) => {
    if (acc == null || typeof acc !== 'object') return undefined
    return (acc as Record<string, unknown>)[key]
  }, model)
}

export function setModelValue(
  model: Record<string, unknown> | undefined,
  name: string,
  value: unknown,
): void {
  if (!model || !name) return
  if (!name.includes('.')) {
    model[name] = value
    return
  }
  const keys = name.split('.')
  let cur: Record<string, unknown> = model
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i]
    if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = {}
    cur = cur[k] as Record<string, unknown>
  }
  cur[keys[keys.length - 1]] = value
}

export function isEmptyValue(value: unknown, whitespace?: boolean): boolean {
  if (value === undefined || value === null) return true
  if (typeof value === 'string') {
    if (whitespace) return value.trim() === ''
    return value === ''
  }
  if (Array.isArray(value)) return value.length === 0
  return false
}

function valueLength(value: unknown): number | null {
  if (typeof value === 'string' || Array.isArray(value)) return value.length
  if (typeof value === 'number' && !Number.isNaN(value)) return value
  return null
}

function typeMismatch(type: FormRuleType, value: unknown): boolean {
  if (value === undefined || value === null || value === '') return false
  switch (type) {
    case 'string':
      return typeof value !== 'string'
    case 'number':
    case 'integer':
    case 'float':
      return typeof value !== 'number' || Number.isNaN(value) || (type === 'integer' && !Number.isInteger(value))
    case 'boolean':
      return typeof value !== 'boolean'
    case 'array':
      return !Array.isArray(value)
    case 'email':
      return typeof value !== 'string' || !EMAIL_RE.test(value)
    case 'url':
      return typeof value !== 'string' || !URL_RE.test(value)
    default:
      return false
  }
}

/** 同步规则（不含 async validator）；保留兼容 */
export function validateRules(
  value: unknown,
  rules?: FormRule[],
  options?: { trigger?: FormRuleTrigger | null; formTriggers?: FormRuleTrigger | FormRuleTrigger[] },
): string | null {
  if (!rules?.length) return null
  for (const rule of rules) {
    if (!ruleMatchesTrigger(rule, options?.trigger, options?.formTriggers)) continue
    const msg = validateRuleSync(rule, value)
    if (msg) return msg
  }
  return null
}

function validateRuleSync(rule: FormRule, value: unknown): string | null {
  if (rule.required && isEmptyValue(value, rule.whitespace)) {
    return rule.message ?? '此字段为必填项'
  }
  if (isEmptyValue(value) && !rule.required && !rule.validator) {
    return null
  }
  if (rule.whitespace && typeof value === 'string' && value !== '' && value.trim() === '') {
    return rule.message ?? '不能只输入空白字符'
  }
  if (rule.type && typeMismatch(rule.type, value)) {
    return rule.message ?? `类型必须为 ${rule.type}`
  }
  if (rule.pattern != null && value != null && value !== '') {
    const re = typeof rule.pattern === 'string' ? new RegExp(rule.pattern) : rule.pattern
    if (!re.test(String(value))) return rule.message ?? '格式不正确'
  }
  const len = valueLength(value)
  if (len != null) {
    if (rule.len != null && len !== rule.len) {
      return rule.message ?? `长度必须为 ${rule.len}`
    }
    if (rule.min != null && len < rule.min) {
      return rule.message ?? (typeof value === 'number' ? `不能小于 ${rule.min}` : `长度不能少于 ${rule.min}`)
    }
    if (rule.max != null && len > rule.max) {
      return rule.message ?? (typeof value === 'number' ? `不能大于 ${rule.max}` : `长度不能超过 ${rule.max}`)
    }
  }
  return null
}

export async function validateRulesAsync(
  value: unknown,
  rules?: FormRule[],
  options?: { trigger?: FormRuleTrigger | null; formTriggers?: FormRuleTrigger | FormRuleTrigger[] },
): Promise<string | null> {
  if (!rules?.length) return null
  for (const rule of rules) {
    if (!ruleMatchesTrigger(rule, options?.trigger, options?.formTriggers)) continue
    const syncMsg = validateRuleSync(rule, value)
    if (syncMsg) return syncMsg
    if (!rule.validator) continue
    try {
      const result = await rule.validator(rule, value)
      if (result === false) return rule.message ?? '校验未通过'
      if (typeof result === 'string' && result) return result
      if (result instanceof Error) return result.message || (rule.message ?? '校验未通过')
    } catch (err) {
      if (err instanceof Error) return err.message || (rule.message ?? '校验未通过')
      if (typeof err === 'string') return err
      return rule.message ?? '校验未通过'
    }
  }
  return null
}

export function formClassName(props: FormBaseProps = {}, extra?: string): string {
  const layout = resolveFormLayout(props)
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const showMsg = resolveFormShowMessage(props)
  const labelAlign = resolveFormLabelAlign(props)
  const showRequire = resolveFormShowRequireMark(props)
  const markPlacement = resolveFormRequireMarkPlacement(props)
  return cx(
    'yp-form',
    `yp-form--${layout}`,
    props.disabled && 'yp-form--disabled',
    props.readonly && 'yp-form--readonly',
    labelAlign && `yp-form--label-${labelAlign}`,
    props.labelWrap && 'yp-form--label-wrap',
    props.showLabel === false && 'yp-form--hide-label',
    showRequire === false && 'yp-form--hide-required-mark',
    showRequire === 'optional' && 'yp-form--require-mark-optional',
    markPlacement === 'right' && 'yp-form--require-mark-right',
    props.inlineMessage && 'yp-form--inline-message',
    props.statusIcon && 'yp-form--status-icon',
    props.variant && `yp-form--variant-${props.variant}`,
    !showMsg && 'yp-form--hide-message',
    size !== 'md' && `yp-form--${size}`,
    formColClass('yp-form-label', props.labelCol),
    formColClass('yp-form-wrapper', props.wrapperCol),
    extra,
  )
}

export function formItemClassName(
  props: FormItemBaseProps & {
    layout?: FormLayout
    hasError?: boolean
    requiredMark?: boolean | 'optional'
    requireMarkPlacement?: 'left' | 'right'
    showStatusIcon?: boolean
    inlineMessage?: boolean
  } = {},
  extra?: string,
): string {
  const status = resolveFormItemStatus(props, props.hasError)
  return cx(
    'yp-form-item',
    props.layout && `yp-form-item--${props.layout}`,
    status !== 'default' && `yp-form-item--${status}`,
    props.requiredMark && 'yp-form-item--required',
    props.requiredMark === 'optional' && 'yp-form-item--required-optional',
    props.requireMarkPlacement === 'right' && 'yp-form-item--require-mark-right',
    props.labelAlign && `yp-form-item--label-${props.labelAlign}`,
    props.hidden && 'yp-form-item--hidden',
    props.noStyle && 'yp-form-item--no-style',
    props.successBorder && status === 'success' && 'yp-form-item--success-border',
    (props.inlineMessage ?? false) && 'yp-form-item--inline-message',
    props.showStatusIcon && 'yp-form-item--status-icon',
    formColClass('yp-form-item-label', props.labelCol),
    formColClass('yp-form-item-wrapper', props.wrapperCol),
    extra,
  )
}

export function formSizeClass(size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'): string {
  const s = normalizeSize(size === 'default' ? 'md' : size)
  return s !== 'md' ? `yp-form--${s}` : ''
}

export function mergeFieldRules(
  formRules: Record<string, FormRule[]> | undefined,
  fieldRules: Record<string, FormRule[]>,
  name: string,
  itemRules?: FormRule[],
): FormRule[] {
  const fromForm = formRules?.[name] ?? []
  const fromRegistry = fieldRules[name] ?? []
  const fromItem = itemRules ?? []
  // item / register 优先拼在后面，同名字段以更近的为准：合并去重按顺序执行
  return [...fromForm, ...fromRegistry, ...fromItem]
}
