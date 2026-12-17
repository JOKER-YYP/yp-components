<template>
  <div
    :class="rootClass"
    role="checkbox"
    :aria-checked="checked"
    :aria-disabled="disabled || undefined"
    tabindex="0"
    @click="onToggle"
    @keydown.enter.prevent="onToggle"
    @keydown.space.prevent="onToggle"
  >
    <span v-if="checked" class="yp-check-card__badge" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="10" height="10" fill="none">
        <path
          d="M3.2 8.2 6.4 11.4 12.8 4.6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </span>
    <div v-if="avatar || $slots.avatar" class="yp-check-card__avatar">
      <slot name="avatar">
        <img v-if="avatar" :src="avatar" alt="" />
      </slot>
    </div>
    <div class="yp-check-card__body">
      <div v-if="title || $slots.title" class="yp-check-card__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="description || $slots.description" class="yp-check-card__desc">
        <slot name="description">{{ description }}</slot>
      </div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch, type Ref } from 'vue'
import {
  checkCardClassName,
  isCheckCardChecked,
  type CheckCardValue,
} from 'yp-shared'

defineOptions({ name: 'YpCheckCard' })

const props = withDefaults(
  defineProps<{
    value?: CheckCardValue
    title?: string
    description?: string
    avatar?: string
    disabled?: boolean
    checked?: boolean
    defaultChecked?: boolean
    checkable?: boolean
  }>(),
  {
    value: undefined,
    title: undefined,
    description: undefined,
    avatar: undefined,
    disabled: false,
    checked: undefined,
    defaultChecked: false,
    checkable: true,
  },
)

const emit = defineEmits<{
  'update:checked': [checked: boolean]
  change: [checked: boolean]
}>()

interface GroupCtx {
  multiple: Ref<boolean>
  disabled: Ref<boolean>
  value: Ref<CheckCardValue | CheckCardValue[] | null>
  toggle: (v: CheckCardValue) => void
}

const group = inject<GroupCtx | null>('ypCheckCardGroup', null)
const innerChecked = ref(Boolean(props.defaultChecked))

watch(
  () => props.checked,
  (v) => {
    if (v !== undefined) innerChecked.value = Boolean(v)
  },
)

const disabled = computed(
  () => props.disabled === true || group?.disabled.value === true,
)

const checked = computed(() => {
  if (group && props.value !== undefined) {
    return isCheckCardChecked(
      props.value,
      group.value.value,
      group.multiple.value,
    )
  }
  return props.checked !== undefined ? Boolean(props.checked) : innerChecked.value
})

const rootClass = computed(() =>
  checkCardClassName({
    checked: checked.value,
    disabled: disabled.value,
  }),
)

function onToggle() {
  if (disabled.value || props.checkable === false) return
  if (group && props.value !== undefined) {
    group.toggle(props.value)
    return
  }
  const next = !checked.value
  innerChecked.value = next
  emit('update:checked', next)
  emit('change', next)
}
</script>
