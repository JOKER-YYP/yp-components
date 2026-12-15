import {
  createElement,
  forwardRef,
  useImperativeHandle,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  resolveTextTag,
  textClassName,
  typographyMarkStyle,
  type TextBaseProps,
} from 'yp-shared'
import { useTypographyInteractive } from './useTypographyInteractive'

export interface TextProps extends TextBaseProps, Omit<HTMLAttributes<HTMLElement>, 'content'> {
  children?: ReactNode
  /** Ant / TD / Naive：delete ≡ deleted */
  delete?: boolean
}

export const Text = forwardRef<HTMLElement, TextProps>(function Text(props, ref) {
  const {
    type,
    theme,
    deleted,
    delete: deleteAlias,
    disabled,
    mark,
    underline,
    strong,
    italic,
    code,
    keyboard,
    size,
    depth,
    tag,
    as,
    ellipsis,
    truncated,
    lineClamp,
    copyable,
    editable,
    content,
    className,
    children,
    style,
    ...rest
  } = props

  const base: TextBaseProps = {
    type,
    theme,
    deleted,
    delete: deleteAlias,
    disabled,
    mark,
    underline,
    strong,
    italic,
    code,
    keyboard,
    size,
    depth,
    tag,
    as,
    ellipsis,
    truncated,
    lineClamp,
    copyable,
    editable,
    content,
  }

  const {
    contentRef,
    copied,
    editing,
    editValue,
    setEditValue,
    copyableConfig,
    editableConfig,
    ellipsisStyle,
    showExpand,
    expandLabel,
    toggleExpand,
    onCopy,
    startEdit,
    commitEdit,
    onEditKeydown,
  } = useTypographyInteractive({ ...base, children })

  useImperativeHandle(ref, () => contentRef.current as HTMLElement)

  const tagName = resolveTextTag(base)
  const mergedStyle: CSSProperties = {
    ...ellipsisStyle,
    ...typographyMarkStyle(mark),
    ...(style as CSSProperties),
  }

  if (editing) {
    return createElement(tagName, {
      ...rest,
      className: textClassName(base, className),
      style: mergedStyle,
      children: createElement('textarea', {
        className: 'yp-typography__input',
        rows: 2,
        value: editValue,
        onChange: (e: { target: HTMLTextAreaElement }) => setEditValue(e.target.value),
        onKeyDown: onEditKeydown,
        onBlur: commitEdit,
      }),
    })
  }

  return createElement(
    tagName,
    {
      ...rest,
      ref: contentRef,
      className: textClassName(base, className),
      style: mergedStyle,
    },
    createElement('span', { className: 'yp-typography__content' }, children ?? content),
    showExpand || copyableConfig || editableConfig
      ? createElement(
          'span',
          { className: 'yp-typography__ops' },
          showExpand
            ? createElement(
                'button',
                { type: 'button', className: 'yp-typography__btn', onClick: toggleExpand },
                expandLabel,
              )
            : null,
          copyableConfig
            ? createElement(
                'button',
                {
                  type: 'button',
                  className: 'yp-typography__btn',
                  title: copied ? '已复制' : '复制',
                  onClick: () => onCopy(),
                },
                copied ? '已复制' : '复制',
              )
            : null,
          editableConfig
            ? createElement(
                'button',
                { type: 'button', className: 'yp-typography__btn', onClick: startEdit },
                '编辑',
              )
            : null,
        )
      : null,
  )
})

Text.displayName = 'YpText'
