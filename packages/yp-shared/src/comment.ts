import { cx } from './common'

/**
 * Comment 评论能力并集
 * - 主对齐 Ant Design Comment（author/avatar/content/datetime/actions + children 嵌套）
 * - 并集 TDesign：quote / reply
 * - 增强：replyTo「作者B › 作者A」楼中楼样式
 * - Element Plus / Naive UI 无官方 Comment 组件
 * @see https://4x.ant.design/components/comment/
 * @see https://tdesign.tencent.com/vue-next/components/comment
 */

export type CommentVariant = 'default' | 'reply'

export interface CommentBaseProps {
  /** 作者；Vue 可用 #author 插槽 */
  author?: string
  /** 头像地址；传入字符串时渲染内置 Avatar；Vue 可用 #avatar 插槽覆盖 */
  avatar?: string
  /** 评论正文；Vue 可用 #content；无插槽时也可用默认插槽（无嵌套时） */
  content?: string
  /** 时间描述；Vue 可用 #datetime */
  datetime?: string
  /** TDesign：引用内容 */
  quote?: string
  /**
   * 回复对象（被回复的作者名）。设置后标题展示为「author › replyTo」
   */
  replyTo?: string
  /**
   * 视觉变体：reply 为灰底圆角楼中楼卡片；设置 replyTo 时默认 reply
   */
  variant?: CommentVariant
  /**
   * 头像方位（增强，官方无统一 API）
   * @default 'left'
   */
  avatarPlacement?: 'left' | 'right'
}

export function resolveCommentAvatarPlacement(
  placement?: CommentBaseProps['avatarPlacement'],
): 'left' | 'right' {
  return placement === 'right' ? 'right' : 'left'
}

export function resolveCommentVariant(
  props: Pick<CommentBaseProps, 'variant' | 'replyTo'>,
): CommentVariant {
  if (props.variant === 'reply' || props.variant === 'default') return props.variant
  if (props.replyTo) return 'reply'
  return 'default'
}

export function commentClassName(
  options?: {
    hasActions?: boolean
    hasNested?: boolean
    hasQuote?: boolean
    hasReply?: boolean
    hasReplyTo?: boolean
    variant?: CommentVariant
    avatarPlacement?: 'left' | 'right'
  },
  extra?: string,
): string {
  const variant = options?.variant ?? 'default'
  return cx(
    'yp-comment',
    options?.hasActions && 'yp-comment--has-actions',
    options?.hasNested && 'yp-comment--nested-host',
    options?.hasQuote && 'yp-comment--has-quote',
    options?.hasReply && 'yp-comment--has-reply',
    options?.hasReplyTo && 'yp-comment--reply-to',
    variant === 'reply' && 'yp-comment--reply',
    options?.avatarPlacement === 'right' && 'yp-comment--avatar-right',
    extra,
  )
}
