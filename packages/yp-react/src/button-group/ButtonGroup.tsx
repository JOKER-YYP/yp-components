import { forwardRef, useMemo, type HTMLAttributes, type ReactNode } from 'react'
import {
  buttonGroupClassName,
  resolveButtonGroupContext,
  type ButtonGroupBaseProps,
} from 'yp-shared'
import { ButtonGroupContext } from './context'

export interface ButtonGroupProps extends ButtonGroupBaseProps, HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(function ButtonGroup(
  { size, type, theme, direction, vertical, className, children, ...rest },
  ref,
) {
  const groupProps: ButtonGroupBaseProps = { size, type, theme, direction, vertical }
  const ctx = useMemo(() => resolveButtonGroupContext(groupProps), [size, type, theme, direction, vertical])

  return (
    <ButtonGroupContext.Provider value={ctx}>
      <div
        {...rest}
        ref={ref}
        role="group"
        className={buttonGroupClassName(groupProps, className)}
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  )
})

ButtonGroup.displayName = 'YpButtonGroup'

export default ButtonGroup
