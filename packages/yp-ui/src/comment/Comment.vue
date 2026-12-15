<template>
  <article :class="rootClass">
    <div v-if="showAvatar" class="yp-comment__avatar">
      <slot name="avatar">
        <Avatar v-if="avatar" :src="avatar" :alt="author || 'avatar'" size="sm" />
      </slot>
    </div>

    <div class="yp-comment__body">
      <div class="yp-comment__content">
        <header v-if="showHeader" class="yp-comment__header">
          <span v-if="showAuthor" class="yp-comment__author">
            <slot name="author">{{ author }}</slot>
            <template v-if="showReplyTo">
              <span class="yp-comment__reply-sep" aria-hidden="true">›</span>
              <span class="yp-comment__reply-to">
                <slot name="replyTo">{{ replyTo }}</slot>
              </span>
            </template>
          </span>
          <time v-if="showDatetime" class="yp-comment__datetime">
            <slot name="datetime">{{ datetime }}</slot>
          </time>
        </header>

        <div class="yp-comment__detail">
          <slot name="content">
            <template v-if="useDefaultAsBody">
              <slot />
            </template>
            <template v-else>{{ content }}</template>
          </slot>
        </div>

        <blockquote v-if="showQuote" class="yp-comment__quote">
          <slot name="quote">{{ quote }}</slot>
        </blockquote>

        <footer v-if="showActions" class="yp-comment__actions">
          <slot name="actions" />
        </footer>
      </div>

      <div v-if="showNested" class="yp-comment__nested">
        <slot name="nested">
          <slot v-if="useDefaultAsNested" />
        </slot>
      </div>

      <div v-if="showReply" class="yp-comment__reply">
        <slot name="reply" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  commentClassName,
  resolveCommentAvatarPlacement,
  resolveCommentVariant,
  type CommentBaseProps,
  type CommentVariant,
} from 'yp-shared'
import { Avatar } from '../avatar'

defineOptions({ name: 'YpComment' })

const props = withDefaults(
  defineProps<{
    author?: string
    avatar?: string
    content?: string
    datetime?: string
    quote?: string
    replyTo?: string
    variant?: CommentVariant
    avatarPlacement?: CommentBaseProps['avatarPlacement']
  }>(),
  {
    avatarPlacement: 'left',
    variant: undefined,
  },
)

const slots = useSlots()

const placement = computed(() =>
  resolveCommentAvatarPlacement(props.avatarPlacement),
)
const variantResolved = computed(() => resolveCommentVariant(props))

const hasContentSlot = computed(() => Boolean(slots.content))
const hasContentProp = computed(
  () => props.content != null && String(props.content).length > 0,
)
const hasNestedSlot = computed(() => Boolean(slots.nested))
const hasDefaultSlot = computed(() => Boolean(slots.default))

const useDefaultAsBody = computed(
  () =>
    !hasContentSlot.value &&
    !hasContentProp.value &&
    hasDefaultSlot.value &&
    !hasNestedSlot.value,
)

const useDefaultAsNested = computed(
  () =>
    !hasNestedSlot.value &&
    hasDefaultSlot.value &&
    (hasContentSlot.value || hasContentProp.value),
)

const showAvatar = computed(
  () => Boolean(slots.avatar) || Boolean(props.avatar),
)
const showAuthor = computed(
  () => Boolean(slots.author) || Boolean(props.author),
)
const showReplyTo = computed(
  () => Boolean(slots.replyTo) || Boolean(props.replyTo),
)
const showDatetime = computed(
  () => Boolean(slots.datetime) || Boolean(props.datetime),
)
const showHeader = computed(
  () => showAuthor.value || showDatetime.value || showReplyTo.value,
)
const showQuote = computed(
  () => Boolean(slots.quote) || (props.quote != null && props.quote !== ''),
)
const showActions = computed(() => Boolean(slots.actions))
const showReply = computed(() => Boolean(slots.reply))
const showNested = computed(
  () => hasNestedSlot.value || useDefaultAsNested.value,
)

const rootClass = computed(() =>
  commentClassName({
    hasActions: showActions.value,
    hasNested: showNested.value,
    hasQuote: showQuote.value,
    hasReply: showReply.value,
    hasReplyTo: showReplyTo.value,
    variant: variantResolved.value,
    avatarPlacement: placement.value,
  }),
)
</script>
