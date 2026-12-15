import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  ellipsisClassName,
  measureEllipsisTruncated,
  resolveEllipsisCollapsible,
  resolveEllipsisExpandable,
  resolveEllipsisLines,
  resolveEllipsisMaxWidth,
  resolveEllipsisSymbol,
  resolveEllipsisTooltipEnabled,
  type EllipsisBaseProps,
} from 'yp-shared'
import { Tooltip } from '../tooltip'

export interface EllipsisProps
  extends EllipsisBaseProps,
    Omit<HTMLAttributes<HTMLSpanElement>, 'content'> {
  children?: ReactNode
  onExpand?: (expanded: boolean) => void
  onEllipsis?: (truncated: boolean) => void
  onExpandedChange?: (expanded: boolean) => void
  symbolNode?: ReactNode | ((expanded: boolean) => ReactNode)
}

export interface EllipsisRef {
  isTruncated: boolean
  expand: () => void
  collapse: () => void
  toggle: () => void
}

export const Ellipsis = forwardRef<EllipsisRef, EllipsisProps>(function Ellipsis(
  props,
  ref,
) {
  const {
    lines: linesProp,
    lineClamp,
    truncated,
    expandable = false,
    collapsible = true,
    expandTrigger,
    expanded: expandedProp,
    defaultExpanded = false,
    symbol,
    expandText,
    collapseText,
    suffix,
    tooltip,
    tooltipOnOverflow,
    tooltipContent,
    maxWidth,
    content,
    className,
    style,
    children,
    onExpand,
    onEllipsis,
    onExpandedChange,
    symbolNode,
    onClick,
    ...rest
  } = props

  const textRef = useRef<HTMLSpanElement>(null)
  const [isTruncated, setIsTruncated] = useState(false)
  const [innerExpanded, setInnerExpanded] = useState(defaultExpanded)

  const lines = resolveEllipsisLines({ lines: linesProp, lineClamp, truncated })
  const multiline = lines > 1
  const expandableResolved = resolveEllipsisExpandable({
    expandable,
    expandTrigger,
  })
  const collapsibleResolved = resolveEllipsisCollapsible({
    collapsible,
    expandable,
  })
  const tooltipEnabled = resolveEllipsisTooltipEnabled({
    tooltip,
    tooltipOnOverflow,
  })
  const maxWidthCss = resolveEllipsisMaxWidth(maxWidth)
  const expanded =
    expandedProp !== undefined ? Boolean(expandedProp) : innerExpanded

  const measure = useCallback(() => {
    const next = measureEllipsisTruncated(textRef.current, lines, expanded)
    setIsTruncated((prev) => {
      if (prev !== next) onEllipsis?.(next)
      return next
    })
  }, [lines, expanded, onEllipsis])

  useEffect(() => {
    measure()
    const el = textRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => measure())
    ro.observe(el)
    return () => ro.disconnect()
  }, [measure, children, content, suffix, maxWidth])

  const setExpanded = useCallback(
    (next: boolean) => {
      if (next && !expandableResolved) return
      if (!next && !collapsibleResolved && expanded) return
      if (expandedProp === undefined) setInnerExpanded(next)
      onExpandedChange?.(next)
      onExpand?.(next)
    },
    [
      expandableResolved,
      collapsibleResolved,
      expanded,
      expandedProp,
      onExpandedChange,
      onExpand,
    ],
  )

  const toggleExpand = useCallback(() => {
    if (expanded) {
      if (!collapsibleResolved) return
      setExpanded(false)
    } else setExpanded(true)
  }, [expanded, collapsibleResolved, setExpanded])

  useImperativeHandle(
    ref,
    () => ({
      isTruncated,
      expand: () => setExpanded(true),
      collapse: () => setExpanded(false),
      toggle: toggleExpand,
    }),
    [isTruncated, setExpanded, toggleExpand],
  )

  const showExpandButton =
    expandableResolved &&
    expandTrigger !== 'click' &&
    (expanded ? collapsibleResolved : isTruncated || symbolNode != null)

  const symbolLabel = resolveEllipsisSymbol(
    { symbol, expandText, collapseText },
    expanded,
  )

  const text = children ?? content
  const tip =
    tooltipContent ||
    (typeof text === 'string' ? text : undefined) ||
    (typeof content === 'string' ? content : undefined)

  const textCls = ellipsisClassName(
    {
      expanded,
      multiline,
      clickable: expandTrigger === 'click' && (isTruncated || expanded),
      truncated: !expanded && isTruncated,
    },
    className,
  )

  const textStyle: CSSProperties = {
    ...(!expanded && multiline ? { WebkitLineClamp: lines } : null),
    ...(style || {}),
  }

  const textNode = (
    <span
      {...rest}
      ref={textRef}
      className={textCls}
      style={textStyle}
      onClick={(e) => {
        onClick?.(e)
        if (expandTrigger === 'click') {
          if (!isTruncated && !expanded) return
          toggleExpand()
        }
      }}
    >
      {text}
      {suffix && !expanded ? (
        <span className="yp-ellipsis__suffix">{suffix}</span>
      ) : null}
    </span>
  )

  const wrapped = tooltipEnabled ? (
    <Tooltip disabled={!isTruncated || expanded} title={tip}>
      {textNode}
    </Tooltip>
  ) : (
    textNode
  )

  const renderedSymbol =
    typeof symbolNode === 'function' ? symbolNode(expanded) : symbolNode

  return (
    <span className="yp-ellipsis-wrap" style={{ maxWidth: maxWidthCss }}>
      {wrapped}
      {showExpandButton ? (
        <button
          type="button"
          className="yp-ellipsis__expand"
          onClick={(e) => {
            e.stopPropagation()
            toggleExpand()
          }}
        >
          {renderedSymbol ?? symbolLabel}
        </button>
      ) : null}
    </span>
  )
})

Ellipsis.displayName = 'YpEllipsis'
export default Ellipsis
