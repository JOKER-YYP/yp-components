import {
  Children,
  Fragment,
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  resolveSpaceProps,
  spaceClassName,
  spaceInlineStyle,
  type SpaceBaseProps,
} from 'yp-shared'
import { SpaceCompact } from './SpaceCompact'

export interface SpaceProps extends SpaceBaseProps, Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  children?: ReactNode
  /** 分隔符节点（优先于 separator 字符串） */
  separatorNode?: ReactNode
}

const SpaceInner = forwardRef<HTMLDivElement, SpaceProps>(function Space(
  {
    direction,
    orientation,
    vertical,
    size,
    align,
    alignment,
    justify,
    wrap,
    breakLine,
    fill,
    fillRatio,
    inline,
    reverse,
    wrapItem,
    separator,
    spacer,
    split,
    separatorNode,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const props: SpaceBaseProps = {
    direction,
    orientation,
    vertical,
    size,
    align,
    alignment,
    justify,
    wrap,
    breakLine,
    fill,
    fillRatio,
    inline,
    reverse,
    wrapItem,
    separator,
    spacer,
    split,
  }
  const resolved = resolveSpaceProps(props)
  const items = Children.toArray(children)
  const sep = separatorNode ?? resolved.separator

  return (
    <div
      {...rest}
      ref={ref}
      className={spaceClassName(props, className)}
      style={{ ...spaceInlineStyle(props), ...(style as CSSProperties) }}
    >
      {items.map((child, index) => (
        <Fragment key={index}>
          {resolved.wrapItem ? <div className="yp-space__item">{child}</div> : child}
          {index < items.length - 1 && sep != null && sep !== false ? (
            <div className="yp-space__separator" aria-hidden>
              {sep}
            </div>
          ) : null}
        </Fragment>
      ))}
    </div>
  )
})

SpaceInner.displayName = 'YpSpace'

export const Space = Object.assign(SpaceInner, { Compact: SpaceCompact })
export default Space
