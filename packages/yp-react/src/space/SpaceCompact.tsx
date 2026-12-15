import { Children, forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { spaceCompactClassName, type SpaceCompactBaseProps } from 'yp-shared'

export interface SpaceCompactProps
  extends SpaceCompactBaseProps, HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

export const SpaceCompact = forwardRef<HTMLDivElement, SpaceCompactProps>(function SpaceCompact(
  { direction, orientation, vertical, block, size, className, children, ...rest },
  ref,
) {
  const props = { direction, orientation, vertical, block, size }
  const items = Children.toArray(children)

  return (
    <div {...rest} ref={ref} className={spaceCompactClassName(props, className)}>
      {items.map((child, index) => (
        <div key={index} className="yp-space-compact__item">
          {child}
        </div>
      ))}
    </div>
  )
})

SpaceCompact.displayName = 'YpSpaceCompact'
export default SpaceCompact
