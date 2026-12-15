import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  commentClassName,
  resolveCommentAvatarPlacement,
  resolveCommentVariant,
  type CommentBaseProps,
  type CommentVariant,
} from 'yp-shared'
import { Avatar } from '../avatar'

export interface CommentProps
  extends Omit<
      CommentBaseProps,
      'author' | 'avatar' | 'content' | 'datetime' | 'quote' | 'replyTo'
    >,
    Omit<HTMLAttributes<HTMLElement>, 'content'> {
  author?: ReactNode
  avatar?: ReactNode
  content?: ReactNode
  datetime?: ReactNode
  actions?: ReactNode
  quote?: ReactNode
  reply?: ReactNode
  /** 被回复作者；展示为 author › replyTo */
  replyTo?: ReactNode
  variant?: CommentVariant
  children?: ReactNode
  nested?: ReactNode
}

function isAvatarSrc(avatar: ReactNode): avatar is string {
  return typeof avatar === 'string' && avatar.length > 0
}

export const Comment = forwardRef<HTMLElement, CommentProps>(function Comment(
  props,
  ref,
) {
  const {
    author,
    avatar,
    content,
    datetime,
    actions,
    quote,
    reply,
    replyTo,
    nested,
    children,
    variant,
    avatarPlacement = 'left',
    className,
    ...rest
  } = props

  const placement = resolveCommentAvatarPlacement(avatarPlacement)
  const variantResolved = resolveCommentVariant({
    variant,
    replyTo: typeof replyTo === 'string' ? replyTo : replyTo ? 'x' : undefined,
  })

  const hasContent = content != null && content !== false
  const body = hasContent ? content : children
  const nestedNodes = nested ?? (hasContent ? children : null)

  const showAvatar = avatar != null && avatar !== false && avatar !== ''
  const showAuthor = author != null && author !== false && author !== ''
  const showReplyTo = replyTo != null && replyTo !== false && replyTo !== ''
  const showDatetime = datetime != null && datetime !== false && datetime !== ''
  const showHeader = showAuthor || showDatetime || showReplyTo
  const showQuote = quote != null && quote !== false && quote !== ''
  const showActions = actions != null && actions !== false
  const showReply = reply != null && reply !== false
  const showNested = nestedNodes != null && nestedNodes !== false

  const rootCls = commentClassName(
    {
      hasActions: Boolean(showActions),
      hasNested: Boolean(showNested),
      hasQuote: Boolean(showQuote),
      hasReply: Boolean(showReply),
      hasReplyTo: Boolean(showReplyTo),
      variant: variantResolved,
      avatarPlacement: placement,
    },
    className,
  )

  return (
    <article {...rest} ref={ref} className={rootCls}>
      {showAvatar ? (
        <div className="yp-comment__avatar">
          {isAvatarSrc(avatar) ? (
            <Avatar
              src={avatar}
              size="sm"
              alt={typeof author === 'string' ? author : 'avatar'}
            />
          ) : (
            avatar
          )}
        </div>
      ) : null}

      <div className="yp-comment__body">
        <div className="yp-comment__content">
          {showHeader ? (
            <header className="yp-comment__header">
              {showAuthor || showReplyTo ? (
                <span className="yp-comment__author">
                  {showAuthor ? author : null}
                  {showReplyTo ? (
                    <>
                      <span className="yp-comment__reply-sep" aria-hidden>
                        ›
                      </span>
                      <span className="yp-comment__reply-to">{replyTo}</span>
                    </>
                  ) : null}
                </span>
              ) : null}
              {showDatetime ? (
                <time className="yp-comment__datetime">{datetime}</time>
              ) : null}
            </header>
          ) : null}

          <div className="yp-comment__detail">{body}</div>

          {showQuote ? (
            <blockquote className="yp-comment__quote">{quote}</blockquote>
          ) : null}

          {showActions ? (
            <footer className="yp-comment__actions">{actions}</footer>
          ) : null}
        </div>

        {showNested ? (
          <div className="yp-comment__nested">{nestedNodes}</div>
        ) : null}

        {showReply ? <div className="yp-comment__reply">{reply}</div> : null}
      </div>
    </article>
  )
})

Comment.displayName = 'YpComment'
export default Comment
