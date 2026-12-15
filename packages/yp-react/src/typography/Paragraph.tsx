import {
  forwardRef,
  useImperativeHandle,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  paragraphClassName,
  typographyMarkStyle,
  type ParagraphBaseProps,
} from 'yp-shared'
import { useTypographyInteractive } from './useTypographyInteractive'

export interface ParagraphProps
  extends ParagraphBaseProps,
    Omit<HTMLAttributes<HTMLParagraphElement>, 'content'> {
  children?: ReactNode
  delete?: boolean
}

export const Paragraph = forwardRef<HTMLParagraphElement, ParagraphProps>(function Paragraph(
  props,
  ref,
) {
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

  const base: ParagraphBaseProps = {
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

  useImperativeHandle(ref, () => contentRef.current as HTMLParagraphElement)

  const mergedStyle: CSSProperties = {
    ...ellipsisStyle,
    ...typographyMarkStyle(mark),
    ...(style as CSSProperties),
  }

  if (editing) {
    return (
      <p {...rest} className={paragraphClassName(base, className)} style={mergedStyle}>
        <textarea
          className="yp-typography__input"
          rows={3}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={onEditKeydown}
          onBlur={commitEdit}
        />
      </p>
    )
  }

  return (
    <p
      {...rest}
      ref={contentRef as React.RefObject<HTMLParagraphElement>}
      className={paragraphClassName(base, className)}
      style={mergedStyle}
    >
      <span className="yp-typography__content">{children ?? content}</span>
      {(showExpand || copyableConfig || editableConfig) && (
        <span className="yp-typography__ops">
          {showExpand ? (
            <button type="button" className="yp-typography__btn" onClick={toggleExpand}>
              {expandLabel}
            </button>
          ) : null}
          {copyableConfig ? (
            <button
              type="button"
              className="yp-typography__btn"
              title={copied ? '已复制' : '复制'}
              onClick={() => onCopy()}
            >
              {copied ? '已复制' : '复制'}
            </button>
          ) : null}
          {editableConfig ? (
            <button type="button" className="yp-typography__btn" onClick={startEdit}>
              编辑
            </button>
          ) : null}
        </span>
      )}
    </p>
  )
})

Paragraph.displayName = 'YpParagraph'
