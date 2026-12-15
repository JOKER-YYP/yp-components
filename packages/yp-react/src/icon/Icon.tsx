import {
  forwardRef,
  createElement,
  type ComponentType,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { iconClassName, iconInlineStyle, type IconBaseProps } from 'yp-shared'

export interface IconProps extends IconBaseProps, Omit<HTMLAttributes<HTMLSpanElement>, 'color'> {
  /** Ant / Naive：以组件形式传入图标 */
  component?: ComponentType<{ className?: string }>
  children?: ReactNode
}

export const Icon = forwardRef<HTMLSpanElement, IconProps>(function Icon(
  { size, color, spin = false, rotate, depth, component, className, style, children, onClick, ...rest },
  ref,
) {
  const resolved = { size, color, spin, rotate, depth }
  const content = component
    ? createElement(component, { className: 'yp-icon__inner' })
    : children

  const handleClick = (event: MouseEvent<HTMLSpanElement>) => {
    onClick?.(event)
  }

  return (
    <span
      {...rest}
      ref={ref}
      role="img"
      aria-hidden={content != null ? true : undefined}
      className={iconClassName(resolved, className)}
      style={{ ...iconInlineStyle(resolved), ...(style as object) }}
      onClick={handleClick}
    >
      {content}
    </span>
  )
})

Icon.displayName = 'YpIcon'
export default Icon
