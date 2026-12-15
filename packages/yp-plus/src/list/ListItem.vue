<template>
  <li :class="['yp-list__item', clickable && 'yp-list__item--clickable']" @click="onClick">
    <div class="yp-list__item-main">
      <slot />
    </div>
    <div
      v-if="actionList.length || $slots.action || $slots.actions"
      class="yp-list__actions"
      @click.stop
    >
      <slot name="actions">
        <slot name="action">
          <span
            v-for="(act, i) in actionList"
            :key="i"
            class="yp-list__action"
            >{{ act }}</span
          >
        </slot>
      </slot>
    </div>
    <div v-if="extra != null || $slots.extra" class="yp-list__extra" @click.stop>
      <slot name="extra">{{ extra }}</slot>
    </div>
  </li>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { resolveListItemActions } from 'yp-shared'

defineOptions({ name: 'YpListItem' })

const props = withDefaults(
  defineProps<{
    action?: string
    actions?: string[]
    extra?: string
    clickable?: boolean
  }>(),
  {
    clickable: false,
  },
)

const emit = defineEmits<{
  click: [e: MouseEvent]
}>()

const actionList = computed(() => resolveListItemActions(props))

function onClick(e: MouseEvent) {
  emit('click', e)
}
</script>
