import {
  createElement,
  forwardRef,
  useImperativeHandle,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  normalizeTitleLevel,
  titleClassName,
  typographyMarkStyle,
  type TitleBaseProps,
} from 'yp-shared'
import { useTypographyInteractive } from './useTypographyInteractive'

export interface TitleProps extends TitleBaseProps, Omit<HTMLAttributes<HTMLHeadingElement>, 'content'> {
  children?: ReactNode
  delete?: boolean
}

export const Title = forwardRef<HTMLHeadingElement, TitleProps>(function Title(props, ref) {
  const {
    level = 1,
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
    ellipsis,
    copyable,
    editable,
    content,
    className,
    children,
    style,
    ...rest
  } = props

  const base: TitleBaseProps = {
    level,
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
    ellipsis,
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

  useImperativeHandle(ref, () => contentRef.current as HTMLHeadingElement)

  const tag = `h${normalizeTitleLevel(level)}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  const mergedStyle: CSSProperties = {
    ...ellipsisStyle,
    ...typographyMarkStyle(mark),
    ...(style as CSSProperties),
  }

  if (editing) {
    return createElement(tag, {
      ...rest,
      className: titleClassName(base, className),
      style: mergedStyle,
      children: createElement('input', {
        className: 'yp-typography__input',
        value: editValue,
        onChange: (e: { target: HTMLInputElement }) => setEditValue(e.target.value),
        onKeyDown: onEditKeydown,
        onBlur: commitEdit,
      }),
    })
  }

  return createElement(
    tag,
    {
      ...rest,
      ref: contentRef,
      className: titleClassName(base, className),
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

Title.displayName = 'YpTitle'
