<template>
  <Transition v-if="animated" :name="slideName">
    <div
      v-if="mounted && isActive"
      class="yp-tabs__pane"
      role="tabpanel"
      :aria-hidden="false"
    >
      <slot />
    </div>
  </Transition>
  <div
    v-else-if="mounted"
    v-show="isActive"
    class="yp-tabs__pane"
    role="tabpanel"
    :aria-hidden="!isActive"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  inject,
  onBeforeUnmount,
  ref,
  watch,
  type ComputedRef,
  type Ref,
} from 'vue'
import {
  resolveTabsDestroyOnHidden,
  tabItemFromProps,
  tabsSlideTransitionName,
  type TabItemBase,
  type TabsPaneRegister,
  type TabsPaneUnregister,
  type TabsSlideDirection,
} from 'yp-shared'

defineOptions({ name: 'YpTabPane' })

const props = defineProps({
  tabKey: String,
  name: String,
  value: String,
  label: String,
  tab: String,
  disabled: Boolean,
  closable: { type: Boolean, default: undefined },
  removable: { type: Boolean, default: undefined },
  renamable: { type: Boolean, default: undefined },
  forceRender: Boolean,
  destroyOnHide: { type: Boolean, default: undefined },
  destroyOnHidden: { type: Boolean, default: undefined },
  destroyInactiveTabPane: { type: Boolean, default: undefined },
})

const paneKey = computed(
  () => props.tabKey || props.name || props.value || '',
)

const activeKey = inject<ComputedRef<string> | { value: string } | null>(
  'yp-tabs-active',
  null,
)
const animatedRef = inject<
  ComputedRef<boolean> | { value: boolean } | null
>('yp-tabs-animated', null)
const slideDir = inject<Ref<TabsSlideDirection> | { value: TabsSlideDirection } | null>(
  'yp-tabs-slide-dir',
  null,
)
const destroyDefault = inject<ComputedRef<boolean> | { value: boolean } | null>(
  'yp-tabs-destroy',
  null,
)
const visitedSet = inject<Ref<Set<string>> | null>('yp-tabs-visited', null)
const animated = computed(() =>
  Boolean(
    animatedRef && 'value' in animatedRef ? animatedRef.value : false,
  ),
)
const slideName = computed(() =>
  tabsSlideTransitionName(
    slideDir && 'value' in slideDir ? slideDir.value : 'next',
  ),
)
const registerPane = inject<TabsPaneRegister | null>('yp-tabs-register', null)
const unregisterPane = inject<TabsPaneUnregister | null>(
  'yp-tabs-unregister',
  null,
)

const isActive = computed(() => {
  const current =
    activeKey && 'value' in activeKey ? activeKey.value : undefined
  return !!paneKey.value && current === paneKey.value
})

const destroy = computed(() =>
  resolveTabsDestroyOnHidden(
    {
      destroyOnHidden:
        destroyDefault && 'value' in destroyDefault
          ? destroyDefault.value
          : undefined,
    },
    props as never,
  ),
)

const everActive = ref(false)
watch(
  isActive,
  (v) => {
    if (!v || !paneKey.value) return
    everActive.value = true
    visitedSet?.value?.add(paneKey.value)
  },
  { immediate: true },
)

const mounted = computed(() => {
  if (props.forceRender) return true
  if (destroy.value) return isActive.value
  return isActive.value || everActive.value
})

watch(
  () =>
    [
      props.tabKey,
      props.name,
      props.value,
      props.label,
      props.tab,
      props.disabled,
      props.closable,
      props.removable,
      props.renamable,
      props.forceRender,
      props.destroyOnHide,
      props.destroyOnHidden,
      props.destroyInactiveTabPane,
    ] as const,
  () => {
    const item = tabItemFromProps({
      tabKey: props.tabKey,
      name: props.name,
      value: props.value,
      label: props.label,
      tab: props.tab,
      disabled: props.disabled,
      closable: props.closable,
      removable: props.removable,
      renamable: props.renamable,
      forceRender: props.forceRender,
      destroyOnHide: props.destroyOnHide,
      destroyOnHidden: props.destroyOnHidden,
      destroyInactiveTabPane: props.destroyInactiveTabPane,
    } as Record<string, unknown>)
    if (item) registerPane?.(item)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (paneKey.value) unregisterPane?.(paneKey.value)
})
</script>
