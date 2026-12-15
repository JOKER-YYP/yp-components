<template>
  <li
    :class="['yp-list__item', clickable && 'yp-list__item--clickable']"
    @click="$emit('click', $event)"
  >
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
          <span v-for="(act, i) in actionList" :key="i" class="yp-list__action">{{
            act
          }}</span>
        </slot>
      </slot>
    </div>
    <div v-if="extra != null || $slots.extra" class="yp-list__extra" @click.stop>
      <slot name="extra">{{ extra }}</slot>
    </div>
  </li>
</template>

<script>
import { resolveListItemActions } from 'yp-shared'

export default {
  name: 'YpListItem',
  props: {
    action: String,
    actions: Array,
    extra: String,
    clickable: { type: Boolean, default: false },
  },
  computed: {
    actionList() {
      return resolveListItemActions(this)
    },
  },
}
</script>
