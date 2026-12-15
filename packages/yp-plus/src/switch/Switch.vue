<template>
  <div :class="wrapClasses" @click="onWrapClick">
    <span
      v-if="!inlinePrompt && hasInactiveContent"
      class="yp-switch-wrap__label yp-switch-wrap__label--inactive"
      :class="{ 'is-active': !isChecked }"
    >
      <slot name="inactive">
        <slot name="unchecked">{{ inactiveText }}</slot>
      </slot>
    </span>

    <button
      type="button"
      role="switch"
      :id="id"
      :name="name"
      :class="classes"
      :style="railStyle"
      :aria-checked="isChecked"
      :aria-disabled="isInteractionLocked || undefined"
      :disabled="nativeDisabled"
      :tabindex="resolvedTabindex"
      @click.stop="onToggle"
      @keydown.enter.prevent="onToggle"
      @keydown.space.prevent="onToggle"
    >
      <span v-if="inlinePrompt && hasInnerText" class="yp-switch__inner" aria-hidden="true">
        <span class="yp-switch__inner-on">{{ activeText }}</span>
        <span class="yp-switch__inner-off">{{ inactiveText }}</span>
      </span>
      <span class="yp-switch__handle">
        <slot v-if="isChecked" name="active-action" />
        <slot v-else name="inactive-action" />
      </span>
    </button>

    <span
      v-if="!inlinePrompt && hasActiveContent"
      class="yp-switch-wrap__label"
      :class="{ 'is-active': isChecked }"
    >
      <slot name="active">
        <slot name="checked">{{ activeText }}</slot>
      </slot>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots } from 'vue'
import {
  isSwitchChecked,
  resolveSwitchActiveText,
  resolveSwitchActiveValue,
  resolveSwitchInactiveText,
  resolveSwitchInactiveValue,
  resolveSwitchWidth,
  runSwitchBeforeChange,
  switchClassName,
  type SwitchBaseProps,
  type SwitchValue,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'

defineOptions({ name: 'YpSwitch' })

const props = withDefaults(
  defineProps<
    SwitchBaseProps & {
      modelValue?: SwitchValue
    }
  >(),
  {
    round: true,
    inlinePrompt: false,
    // 防止 Vue 把 [String,Number,Boolean] 未传值铸成 false
    modelValue: undefined,
    value: undefined,
    activeValue: undefined,
    checkedValue: undefined,
    trueValue: undefined,
    inactiveValue: undefined,
    uncheckedValue: undefined,
    falseValue: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: SwitchValue]
  'update:checked': [checked: boolean]
  change: [value: SwitchValue]
}>()

const slots = useSlots()
const form = useFormContext()
const formItem = useFormItemContext()
const pending = ref(false)

const mergedSize = computed(() => props.size ?? formItem?.size.value ?? form?.size.value)
const mergedDisabled = computed(() => Boolean(props.disabled || form?.disabled.value))

const activeVal = computed(() => resolveSwitchActiveValue(props))
const inactiveVal = computed(() => resolveSwitchInactiveValue(props))
const activeText = computed(() => resolveSwitchActiveText(props))
const inactiveText = computed(() => resolveSwitchInactiveText(props))

const boundValue = computed(() =>
  props.modelValue !== undefined ? props.modelValue : props.value,
)

const isChecked = computed(() =>
  isSwitchChecked(boundValue.value, activeVal.value, props.checked),
)

const isReadonly = computed(() => Boolean(props.readonly))
const isInteractionLocked = computed(
  () => Boolean(mergedDisabled.value || props.loading || pending.value || isReadonly.value),
)
/** pending 时不置 native disabled，避免异步切换被浏览器吞掉 click */
const nativeDisabled = computed(() => Boolean(mergedDisabled.value || props.loading))

const hasActiveContent = computed(
  () => Boolean(activeText.value || slots.active || slots.checked),
)
const hasInactiveContent = computed(
  () => Boolean(inactiveText.value || slots.inactive || slots.unchecked),
)
const hasInnerText = computed(() => Boolean(activeText.value || inactiveText.value))

const classes = computed(() =>
  switchClassName({
    ...props,
    size: mergedSize.value,
    checked: isChecked.value,
    disabled: mergedDisabled.value,
    loading: props.loading || pending.value,
    readonly: isReadonly.value,
  }),
)

const wrapClasses = computed(() =>
  [
    'yp-switch-wrap',
    (mergedDisabled.value || props.loading) && 'yp-switch-wrap--disabled',
    isReadonly.value && 'yp-switch-wrap--readonly',
  ]
    .filter(Boolean)
    .join(' '),
)

const railStyle = computed(() => {
  const style: Record<string, string> = {}
  const w = resolveSwitchWidth(props.width)
  if (w) style['--yp-switch-width'] = w
  if (props.activeColor) style['--yp-switch-on-color'] = props.activeColor
  if (props.inactiveColor) style['--yp-switch-off-color'] = props.inactiveColor
  return style
})

const resolvedTabindex = computed(() => {
  if (mergedDisabled.value) return -1
  if (props.tabindex !== undefined) return Number(props.tabindex)
  return 0
})

async function onToggle() {
  if (mergedDisabled.value || props.loading || isReadonly.value || pending.value) return

  if (!props.beforeChange) {
    const next = isChecked.value ? inactiveVal.value : activeVal.value
    emit('update:modelValue', next)
    emit('update:checked', !isChecked.value)
    emit('change', next)
    return
  }

  pending.value = true
  try {
    const ok = await runSwitchBeforeChange(props.beforeChange)
    if (!ok) return
    const next = isChecked.value ? inactiveVal.value : activeVal.value
    emit('update:modelValue', next)
    emit('update:checked', !isChecked.value)
    emit('change', next)
  } finally {
    pending.value = false
  }
}

function onWrapClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (target?.closest('button.yp-switch')) return
  void onToggle()
}
</script>
