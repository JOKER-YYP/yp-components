import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import {
  inputAdornmentClassName,
  resolveAdornmentAppend,
  resolveAdornmentPrepend,
  type InputAdornmentBaseProps,
} from 'yp-shared'

export interface InputAdornmentProps
  extends Omit<InputAdornmentBaseProps, 'prepend' | 'append' | 'addonBefore' | 'addonAfter'>,
    HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  /** TD prepend；EP 同名 */
  prepend?: ReactNode
  /** TD append；EP 同名 */
  append?: ReactNode
  /** Ant addonBefore（别名 prepend） */
  addonBefore?: ReactNode
  /** Ant addonAfter（别名 append） */
  addonAfter?: ReactNode
}

export const InputAdornment = forwardRef<HTMLDivElement, InputAdornmentProps>(
  function InputAdornment(props, ref) {
    const {
      size,
      className,
      children,
      prepend,
      append,
      addonBefore,
      addonAfter,
      disabled,
      status,
      borderless,
      block,
      ...rest
    } = props

    const prependNode = resolveAdornmentPrepend({ prepend, addonBefore }) as ReactNode
    const appendNode = resolveAdornmentAppend({ append, addonAfter }) as ReactNode
    const hasPrepend = prependNode != null && prependNode !== false
    const hasAppend = appendNode != null && appendNode !== false

    return (
      <div
        {...rest}
        ref={ref}
        className={inputAdornmentClassName(
          {
            size,
            disabled,
            status,
            borderless,
            block,
            hasPrepend,
            hasAppend,
          },
          className,
        )}
      >
        {hasPrepend ? (
          <span className="yp-input-adornment__prepend">{prependNode}</span>
        ) : null}
        <div className="yp-input-adornment__main">{children}</div>
        {hasAppend ? (
          <span className="yp-input-adornment__append">{appendNode}</span>
        ) : null}
      </div>
    )
  },
)

InputAdornment.displayName = 'YpInputAdornment'
export default InputAdornment
