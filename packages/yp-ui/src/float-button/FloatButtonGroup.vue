<template>
  <div
    :class="rootClass"
    :style="rootStyle"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <div
      class="yp-float-btn-group__list"
      :aria-hidden="menuMode && !open ? 'true' : undefined"
    >
      <slot />
    </div>
    <button
      v-if="menuMode"
      type="button"
      class="yp-float-btn yp-float-btn-group__trigger"
      :class="triggerClass"
      :aria-expanded="open"
      @click="onTriggerClick"
    >
      <span class="yp-float-btn__icon">
        <slot name="icon">
          <span class="yp-float-btn-group__action-icon" aria-hidden="true" />
        </slot>
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  provide,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import {
  FLOAT_BUTTON_GROUP_KEY,
  floatButtonClassName,
  floatButtonGroupClassName,
  floatButtonGroupPositionStyle,
  isFloatButtonMenuOpen,
  isFloatButtonOpenControlled,
  resolveFloatButtonPlacement,
  resolveFloatButtonShape,
  resolveFloatButtonTrigger,
  resolveFloatButtonType,
  type FloatButtonPlacement,
  type FloatButtonPosition,
  type FloatButtonShape,
  type FloatButtonTrigger,
  type FloatButtonType,
} from 'yp-shared'

defineOptions({ name: 'YpFloatButtonGroup' })

const props = withDefaults(
  defineProps<{
    shape?: FloatButtonShape
    type?: FloatButtonType
    trigger?: FloatButtonTrigger
    menuTrigger?: FloatButtonTrigger
    open?: boolean
    showMenu?: boolean
    placement?: FloatButtonPlacement
    position?: FloatButtonPosition
    left?: number | string
    right?: number | string
    top?: number | string
    bottom?: number | string
  }>(),
  {
    shape: 'circle',
    type: 'default',
    placement: 'top',
    position: 'fixed',
  },
)

const emit = defineEmits<{
  (e: 'update:open', open: boolean): void
  (e: 'update:showMenu', open: boolean): void
  (e: 'openChange', open: boolean): void
  (e: 'click', event: MouseEvent): void
}>()

const instance = getCurrentInstance()
const uncontrolled = ref(false)
const triggerMode = computed(() => resolveFloatButtonTrigger(props))
const menuMode = computed(() => !!triggerMode.value)
const openControlled = computed(() =>
  isFloatButtonOpenControlled(
    instance?.vnode.props as Record<string, unknown> | undefined,
  ),
)
const open = computed(() =>
  isFloatButtonMenuOpen(props, uncontrolled.value, openControlled.value),
)

provide(FLOAT_BUTTON_GROUP_KEY, {
  shape: resolveFloatButtonShape(props.shape),
  type: resolveFloatButtonType(props.type) as FloatButtonType,
})

const rootClass = computed(() =>
  floatButtonGroupClassName({
    shape: props.shape,
    placement: resolveFloatButtonPlacement(props.placement),
    open: open.value,
    menuMode: menuMode.value,
  }),
)

const triggerClass = computed(() =>
  floatButtonClassName({ shape: props.shape, type: props.type }),
)

const rootStyle = computed(
  () => floatButtonGroupPositionStyle(props) as CSSProperties,
)

function setOpen(next: boolean) {
  uncontrolled.value = next
  emit('update:open', next)
  emit('update:showMenu', next)
  emit('openChange', next)
}

function onTriggerClick(e: MouseEvent) {
  emit('click', e)
  if (triggerMode.value === 'click') setOpen(!open.value)
}
function onEnter() {
  if (triggerMode.value === 'hover') setOpen(true)
}
function onLeave() {
  if (triggerMode.value === 'hover') setOpen(false)
}

watch(
  () => [props.open, props.showMenu] as const,
  ([o, s]) => {
    if (o !== undefined) uncontrolled.value = o
    else if (s !== undefined) uncontrolled.value = s
  },
)
</script>
