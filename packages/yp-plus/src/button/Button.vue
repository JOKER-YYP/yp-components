<template>
  <component
    :is="resolved.tag"
    :class="classes"
    :style="inlineStyle"
    :type="resolved.tag === 'button' ? resolved.nativeType : undefined"
    :disabled="resolved.tag === 'button' ? mergedProps.disabled || loading : undefined"
    :href="resolved.tag === 'a' ? resolved.href : undefined"
    :target="resolved.tag === 'a' ? resolved.target : undefined"
    :autofocus="resolved.autofocus || undefined"
    :tabindex="tabIndex"
    role="button"
    @click="onClick"
    @keydown="onKeydown"
  >
    <span v-if="loading" class="yp-btn__loading">
      <slot name="loading" />
    </span>
    <span v-if="$slots.icon && !loading" class="yp-btn__icon">
      <slot name="icon" />
    </span>
    <span v-if="$slots.default" class="yp-btn__content">
      <slot />
    </span>
    <span v-if="$slots.suffix" class="yp-btn__suffix">
      <slot name="suffix" />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  buttonClassName,
  buttonInlineStyle,
  mergeButtonWithGroup,
  resolveButtonProps,
  resolveConfigSize,
  type ButtonBaseProps,
  type ButtonIconPlacement,
  type ButtonNativeType,
  type ButtonShape,
  type ButtonSize,
  type ButtonTag,
  type ButtonTheme,
  type ButtonType,
  type ButtonVariant,
} from 'yp-shared'
import { useButtonGroup } from '../button-group/context'
import { useFormContext, useFormItemContext } from '../form/context'
import { useConfig } from '../config-provider/useConfig'

defineOptions({ name: 'YpButton' })

const props = withDefaults(
  defineProps<{
    theme?: ButtonTheme
    type?: ButtonType
    variant?: ButtonVariant
    color?: string
    danger?: boolean
    shape?: ButtonShape
    round?: boolean
    circle?: boolean
    size?: ButtonSize | 'small' | 'medium' | 'large'
    disabled?: boolean
    loading?: boolean
    block?: boolean
    ghost?: boolean
    plain?: boolean
    text?: boolean
    link?: boolean
    dashed?: boolean
    bg?: boolean
    secondary?: boolean
    quaternary?: boolean
    strong?: boolean
    bordered?: boolean
    iconPlacement?: ButtonIconPlacement
    autoInsertSpace?: boolean
    focusable?: boolean
    keyboard?: boolean
    autofocus?: boolean
    tag?: ButtonTag
    href?: string
    target?: string
    nativeType?: ButtonNativeType
  }>(),
  {
    bordered: true,
    focusable: true,
    keyboard: true,
    iconPlacement: 'left',
  },
)

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const group = useButtonGroup()
const form = useFormContext()
const formItem = useFormItemContext()
const config = useConfig()

const mergedProps = computed(() => {
  const withForm: ButtonBaseProps = {
    ...(props as ButtonBaseProps),
    size: resolveConfigSize({
      size: (props.size ??
        formItem?.size.value ??
        form?.size.value ??
        config.value.size) as ButtonSize | undefined,
    }),
    disabled: Boolean(
      props.disabled || form?.disabled.value || config.value.componentDisabled,
    ),
  }
  return mergeButtonWithGroup(withForm, group?.value) as ButtonBaseProps
})

const resolved = computed(() => resolveButtonProps(mergedProps.value))
const classes = computed(() => buttonClassName(mergedProps.value))
const inlineStyle = computed(() => buttonInlineStyle(props.color))
const tabIndex = computed(() => {
  if (!resolved.value.focusable || mergedProps.value.disabled || props.loading) return -1
  return 0
})

function onClick(event: MouseEvent) {
  if (mergedProps.value.disabled || props.loading) {
    event.preventDefault()
    return
  }
  emit('click', event)
}

function onKeydown(event: KeyboardEvent) {
  if (!resolved.value.keyboard) return
  if (mergedProps.value.disabled || props.loading) return
  if (resolved.value.tag === 'button') return
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    ;(event.currentTarget as HTMLElement).click()
  }
}
</script>
