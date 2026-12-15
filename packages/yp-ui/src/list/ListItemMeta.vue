<template>
  <div class="yp-list__meta">
    <div v-if="avatarSrc || $slots.avatar || $slots.image" class="yp-list__meta-avatar">
      <slot name="avatar">
        <slot name="image">
          <Avatar v-if="avatarSrc" :src="avatarSrc" size="sm" />
        </slot>
      </slot>
    </div>
    <div class="yp-list__meta-content">
      <div v-if="title != null || $slots.title" class="yp-list__meta-title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="description != null || $slots.description" class="yp-list__meta-desc">
        <slot name="description">{{ description }}</slot>
      </div>
    </div>
  </div>
</template>

<script>
import { resolveListItemAvatar } from 'yp-shared'
import { Avatar } from '../avatar'

export default {
  name: 'YpListItemMeta',
  components: { Avatar },
  props: {
    title: String,
    description: String,
    avatar: String,
    image: String,
  },
  computed: {
    avatarSrc() {
      return resolveListItemAvatar(this)
    },
  },
}
</script>
