import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import {
  dividerClassName,
  dividerInlineStyle,
  resolveDividerProps,
  type DividerBaseProps,
} from 'yp-shared'

export interface DividerProps extends DividerBaseProps, Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  children?: ReactNode
}

export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  {
    direction,
    type,
    layout,
    orientation,
    vertical,
    contentPosition,
    titlePlacement,
    align,
    dashed,
    borderStyle,
    variant,
    plain,
    size,
    orientationMargin,
    content,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const props: DividerBaseProps = {
    direction,
    type,
    layout,
    orientation,
    vertical,
    contentPosition,
    titlePlacement,
    align,
    dashed,
    borderStyle,
    variant,
    plain,
    size,
    orientationMargin,
    content,
  }
  const resolved = resolveDividerProps(props)
  const hasChildren = children != null && children !== false && children !== true
  const showText =
    resolved.direction === 'horizontal' && (hasChildren || (content != null && content !== ''))

  return (
    <div
      {...rest}
      ref={ref}
      role="separator"
      aria-orientation={resolved.direction}
      className={dividerClassName(props, { hasContent: showText, extra: className })}
      style={{ ...dividerInlineStyle(props), ...(style as CSSProperties) }}
    >
      {showText ? (
        <>
          <div className="yp-divider__line yp-divider__line--left" aria-hidden />
          <span className="yp-divider__text">{hasChildren ? children : content}</span>
          <div className="yp-divider__line yp-divider__line--right" aria-hidden />
        </>
      ) : null}
    </div>
  )
})

Divider.displayName = 'YpDivider'
export default Divider
