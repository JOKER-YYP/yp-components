import {
  createElement,
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  createDefaultGridScreens,
  resolveGutterPair,
  rowClassName,
  rowInlineStyle,
  subscribeGridScreens,
  type RowBaseProps,
} from 'yp-shared'
import { RowGutterContext } from '../constants'

export interface RowProps extends RowBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
}

export const Row = forwardRef<HTMLElement, RowProps>(function Row(
  { gutter, justify, align, wrap = true, tag = 'div', className, style, children, ...rest },
  ref,
) {
  const [screens, setScreens] = useState(createDefaultGridScreens)

  useEffect(() => subscribeGridScreens(setScreens), [])

  const props: RowBaseProps = { gutter, justify, align, wrap, tag }
  const gutterX = useMemo(() => resolveGutterPair(gutter, screens)[0], [gutter, screens])

  return (
    <RowGutterContext.Provider value={gutterX}>
      {createElement(
        tag || 'div',
        {
          ...rest,
          ref,
          className: rowClassName(props, className),
          style: { ...rowInlineStyle(props, screens), ...(style as CSSProperties) },
        },
        children,
      )}
    </RowGutterContext.Provider>
  )
})

Row.displayName = 'YpRow'
export default Row
