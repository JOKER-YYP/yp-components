<template>
  <div :class="collapsePanelClassName(active, panelDisabled)">
    <div
      class="yp-collapse__header"
      role="button"
      :tabindex="panelDisabled ? -1 : 0"
      :aria-expanded="active"
      :aria-disabled="panelDisabled || undefined"
      @click="onHeaderClick"
      @keydown.enter.prevent="onHeaderClick"
      @keydown.space.prevent="onHeaderClick"
    >
      <span
        v-if="showIcon && iconPlacement === 'left'"
        class="yp-collapse__arrow"
        :class="{ 'yp-collapse__arrow--active': active }"
        aria-hidden="true"
        @click.stop="onIconClick"
      />
      <span class="yp-collapse__title">
        <slot name="header">
          <slot name="title">{{ resolvedHeader }}</slot>
        </slot>
      </span>
      <span
        v-if="$slots.extra || $slots.headerRightContent || resolvedExtra"
        class="yp-collapse__extra"
        @click.stop="onExtraClick"
      >
        <slot name="extra">
          <slot name="headerRightContent">{{ resolvedExtra }}</slot>
        </slot>
      </span>
      <span
        v-if="showIcon && iconPlacement === 'right'"
        class="yp-collapse__arrow"
        :class="{ 'yp-collapse__arrow--active': active }"
        aria-hidden="true"
        @click.stop="onIconClick"
      />
    </div>
    <transition
      name="yp-collapse-motion"
      @before-enter="menuCollapseBeforeEnter"
      @enter="menuCollapseEnter"
      @after-enter="menuCollapseAfterEnter"
      @before-leave="menuCollapseBeforeLeave"
      @leave="menuCollapseLeave"
      @after-leave="menuCollapseAfterLeave"
    >
      <div
        v-if="shouldMount"
        v-show="destroyMode || active"
        class="yp-collapse__body"
      >
        <div class="yp-collapse__content">
          <slot />
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { computed, defineComponent, inject, ref, watch } from 'vue'
import {
  canCollapseToggleByArea,
  collapsePanelClassName,
  menuCollapseAfterEnter,
  menuCollapseAfterLeave,
  menuCollapseBeforeEnter,
  menuCollapseBeforeLeave,
  menuCollapseEnter,
  menuCollapseLeave,
  resolveCollapsePanelDestroy,
  resolveCollapsePanelExtra,
  resolveCollapsePanelHeader,
  shouldShowCollapseExpandIcon,
} from 'yp-shared'

export default defineComponent({
  name: 'YpCollapsePanel',
  props: {
    panelKey: [String, Number],
    name: [String, Number],
    value: [String, Number],
    header: String,
    title: String,
    label: String,
    extra: String,
    headerRightContent: String,
    disabled: Boolean,
    showArrow: { type: Boolean, default: undefined },
    expandIcon: { type: Boolean, default: undefined },
    forceRender: Boolean,
    destroyOnCollapse: Boolean,
    displayDirective: String,
    collapsible: String,
  },
  setup(props) {
    const activeKeys = inject('yp-collapse-active')
    const toggle = inject('yp-collapse-toggle')
    const ctx = inject(
      'yp-collapse-ctx',
      computed(() => ({})),
    )

    const resolvedKey = computed(() =>
      String(
        props.panelKey != null
          ? props.panelKey
          : props.name != null
            ? props.name
            : props.value != null
              ? props.value
              : '',
      ),
    )

    const resolvedHeader = computed(() =>
      resolveCollapsePanelHeader({
        header: props.header,
        title: props.title,
        label: props.label,
      }),
    )

    const resolvedExtra = computed(() =>
      resolveCollapsePanelExtra({
        extra: props.extra,
        headerRightContent: props.headerRightContent,
      }),
    )

    const active = computed(() =>
      (activeKeys.value || []).includes(resolvedKey.value),
    )
    const everOpened = ref(false)

    watch(
      active,
      (v) => {
        if (v) everOpened.value = true
      },
      { immediate: true },
    )

    const panelDisabled = computed(() => {
      if (ctx.value.disabled || props.disabled) return true
      const mode = props.collapsible || ctx.value.collapsible
      return mode === 'disabled'
    })

    const showIcon = computed(() =>
      shouldShowCollapseExpandIcon(
        { showArrow: props.showArrow, expandIcon: props.expandIcon },
        ctx.value.expandIcon !== false,
      ),
    )

    const iconPlacement = computed(
      () => ctx.value.expandIconPlacement || 'left',
    )

    const destroyMode = computed(() =>
      resolveCollapsePanelDestroy(
        {
          destroyOnCollapse: props.destroyOnCollapse,
          displayDirective: props.displayDirective,
        },
        ctx.value.destroyInactivePanel || ctx.value.displayDirective === 'if',
      ),
    )

    const shouldMount = computed(() => {
      if (props.forceRender) return true
      if (destroyMode.value) return active.value
      return active.value || everOpened.value
    })

    const areas = computed(() => ctx.value.triggerAreas || ['main', 'arrow'])

    function onIconClick(e) {
      if (panelDisabled.value) return
      if (
        !canCollapseToggleByArea(
          'arrow',
          areas.value,
          props.collapsible || ctx.value.collapsible,
        )
      ) {
        return
      }
      toggle(resolvedKey.value, e)
    }

    function onExtraClick(e) {
      if (panelDisabled.value) return
      if (
        !canCollapseToggleByArea(
          'extra',
          areas.value,
          props.collapsible || ctx.value.collapsible,
        )
      ) {
        return
      }
      toggle(resolvedKey.value, e)
    }

    function onHeaderClick(e) {
      if (panelDisabled.value) return
      if (
        !canCollapseToggleByArea(
          'main',
          areas.value,
          props.collapsible || ctx.value.collapsible,
        )
      ) {
        return
      }
      toggle(resolvedKey.value, e)
    }

    return {
      collapsePanelClassName,
      active,
      panelDisabled,
      resolvedHeader,
      resolvedExtra,
      showIcon,
      iconPlacement,
      destroyMode,
      shouldMount,
      onIconClick,
      onExtraClick,
      onHeaderClick,
      menuCollapseBeforeEnter,
      menuCollapseEnter,
      menuCollapseAfterEnter,
      menuCollapseBeforeLeave,
      menuCollapseLeave,
      menuCollapseAfterLeave,
    }
  },
})
</script>
